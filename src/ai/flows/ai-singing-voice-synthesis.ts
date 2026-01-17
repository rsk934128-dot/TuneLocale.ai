'use server';
/**
 * @fileOverview An AI-powered flow for synthesizing singing voices in different languages.
 *
 * - aiSingingVoiceSynthesis - A function that handles the singing voice synthesis process.
 * - AISingingVoiceSynthesisInput - The input type for the aiSingingVoiceSynthesis function.
 * - AISingingVoiceSynthesisOutput - The return type for the aiSingingVoiceSynthesis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AISingingVoiceSynthesisInputSchema = z.object({
  musicDataUri: z
    .string()
    .describe(
      'The original song music, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // TODO: Check
    ),
  translatedLyrics: z.string().describe('The translated lyrics in the target language.'),
  aiSingerStyle: z.string().describe('The desired style of the AI singer (e.g., male, female, neutral).'),
});
export type AISingingVoiceSynthesisInput = z.infer<typeof AISingingVoiceSynthesisInputSchema>;

const AISingingVoiceSynthesisOutputSchema = z.object({
  localizedVocalDataUri: z
    .string()
    .describe(
      'The synthesized vocal track in the target language, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // TODO: Check
    ),
});
export type AISingingVoiceSynthesisOutput = z.infer<typeof AISingingVoiceSynthesisOutputSchema>;

export async function aiSingingVoiceSynthesis(input: AISingingVoiceSynthesisInput): Promise<AISingingVoiceSynthesisOutput> {
  return aiSingingVoiceSynthesisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiSingingVoiceSynthesisPrompt',
  input: {schema: AISingingVoiceSynthesisInputSchema},
  output: {schema: AISingingVoiceSynthesisOutputSchema},
  prompt: `You are an AI that synthesizes singing voices.

You will receive a song, translated lyrics, and a desired AI singer style.  You will then generate a new vocal track in the target language using the AI singer, matching the melody and tempo of the original song.

Original Song: {{musicDataUri}}
Translated Lyrics: {{{translatedLyrics}}}
AI Singer Style: {{{aiSingerStyle}}}

Output the synthesized vocal track in the target language.`, // TODO: Refine prompt
});

const aiSingingVoiceSynthesisFlow = ai.defineFlow(
  {
    name: 'aiSingingVoiceSynthesisFlow',
    inputSchema: AISingingVoiceSynthesisInputSchema,
    outputSchema: AISingingVoiceSynthesisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
