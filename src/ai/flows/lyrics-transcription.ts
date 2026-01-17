'use server';

/**
 * @fileOverview A lyrics transcription AI agent.
 *
 * - transcribeLyrics - A function that handles the lyrics transcription process.
 * - TranscribeLyricsInput - The input type for the transcribeLyrics function.
 * - TranscribeLyricsOutput - The return type for the transcribeLyrics function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranscribeLyricsInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      'An audio file of a song, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // Corrected description
    ),
});
export type TranscribeLyricsInput = z.infer<typeof TranscribeLyricsInputSchema>;

const TranscribeLyricsOutputSchema = z.object({
  transcription: z.string().describe('The transcribed lyrics of the song.'),
  detectedLanguage: z.string().describe('The detected language of the lyrics as a two-letter ISO 639-1 code (e.g., "en", "es", "hi").'),
});
export type TranscribeLyricsOutput = z.infer<typeof TranscribeLyricsOutputSchema>;

export async function transcribeLyrics(input: TranscribeLyricsInput): Promise<TranscribeLyricsOutput> {
  return transcribeLyricsFlow(input);
}

const transcribeLyricsPrompt = ai.definePrompt({
  name: 'transcribeLyricsPrompt',
  input: {schema: TranscribeLyricsInputSchema},
  output: {schema: TranscribeLyricsOutputSchema},
  prompt: `You are an AI that transcribes the lyrics of a song from an audio file and detects the language.

Analyze the following audio file. Transcribe the lyrics and identify the language of the lyrics.

Provide the language as a two-letter ISO 639-1 code.

{{media url=audioDataUri}}`,
});

const transcribeLyricsFlow = ai.defineFlow(
  {
    name: 'transcribeLyricsFlow',
    inputSchema: TranscribeLyricsInputSchema,
    outputSchema: TranscribeLyricsOutputSchema,
  },
  async input => {
    const {output} = await transcribeLyricsPrompt(input);
    return output!;
  }
);
