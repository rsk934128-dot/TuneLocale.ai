'use server';
/**
 * @fileOverview A lyrics translation AI agent.
 *
 * - translateLyrics - A function that handles the lyrics translation process.
 * - TranslateLyricsInput - The input type for the translateLyrics function.
 * - TranslateLyricsOutput - The return type for the translateLyrics function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranslateLyricsInputSchema = z.object({
  lyrics: z.string().describe('The lyrics of the song to translate.'),
  sourceLanguage: z.string().describe('The original language of the lyrics.'),
  targetLanguage: z.string().describe('The language to translate the lyrics to.'),
});
export type TranslateLyricsInput = z.infer<typeof TranslateLyricsInputSchema>;

const TranslateLyricsOutputSchema = z.object({
  translatedLyrics: z.string().describe('The translated lyrics, considering rhyme and rhythm.'),
});
export type TranslateLyricsOutput = z.infer<typeof TranslateLyricsOutputSchema>;

export async function translateLyrics(input: TranslateLyricsInput): Promise<TranslateLyricsOutput> {
  return translateLyricsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'translateLyricsPrompt',
  input: {schema: TranslateLyricsInputSchema},
  output: {schema: TranslateLyricsOutputSchema},
  prompt: `You are a skilled translator specializing in song lyrics, able to translate while maintaining rhyme and rhythm.

Translate the following lyrics from {{sourceLanguage}} to {{targetLanguage}}, ensuring the translated lyrics are singable and maintain the original song's feeling and structure as much as possible:

Lyrics:
{{lyrics}}`,
});

const translateLyricsFlow = ai.defineFlow(
  {
    name: 'translateLyricsFlow',
    inputSchema: TranslateLyricsInputSchema,
    outputSchema: TranslateLyricsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
