'use server';

import { z } from 'zod';
import { separateStems } from '@/ai/flows/stem-separation';
import { transcribeLyrics } from '@/ai/flows/lyrics-transcription';
import { translateLyrics } from '@/ai/flows/lyrics-translation';
import { aiSingingVoiceSynthesis } from '@/ai/flows/ai-singing-voice-synthesis';

const translationFormSchema = z.object({
  sourceLanguage: z.string(),
  targetLanguage: z.string(),
  file: z.instanceof(File),
});

export type TranslationState = {
  success: boolean;
  message: string;
  translatedLyrics?: string;
  instrumentalDataUri?: string;
  sourceLanguage?: string;
  targetLanguage?: string;
  aiSinger?: string;
  originalFileName?: string;
};

export type SynthesisState = {
    success: boolean;
    message: string;
    audioUrl?: string;
}

export async function generateTranslation(formData: FormData): Promise<TranslationState> {
  const validatedFields = translationFormSchema.safeParse({
    sourceLanguage: formData.get('sourceLanguage'),
    targetLanguage: formData.get('targetLanguage'),
    file: formData.get('file'),
  });

  if (!validatedFields.success || validatedFields.data.file.size === 0) {
    return { success: false, message: 'Invalid form data. Please provide a file.' };
  }

  const { file, sourceLanguage, targetLanguage } = validatedFields.data;
  const aiSinger = formData.get('aiSinger') as string;

  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    const audioDataUri = `data:${file.type};base64,${buffer.toString('base64')}`;
    
    // 1. Stem Separation
    const { vocalDataUri, instrumentalDataUri } = await separateStems({ audioDataUri });

    // 2. Lyrics Transcription
    const { transcription, detectedLanguage } = await transcribeLyrics({ audioDataUri: vocalDataUri || audioDataUri });

    // 3. Lyrics Translation
    const finalSourceLang = sourceLanguage === 'auto' ? detectedLanguage : sourceLanguage;
    const { translatedLyrics } = await translateLyrics({
      lyrics: transcription,
      sourceLanguage: finalSourceLang,
      targetLanguage: targetLanguage,
    });
    
    return { 
        success: true, 
        message: 'Translation complete. Review the lyrics below.',
        translatedLyrics,
        instrumentalDataUri: instrumentalDataUri || audioDataUri, // fallback for stub
        sourceLanguage: finalSourceLang,
        targetLanguage,
        aiSinger,
        originalFileName: file.name,
    };

  } catch (error) {
    console.error('Error during translation generation:', error);
    return { success: false, message: 'An unexpected error occurred during translation. Please try again.' };
  }
}


export async function generateSynthesizedSong(
    editedLyrics: string,
    instrumentalDataUri: string,
    aiSinger: string,
): Promise<SynthesisState> {

    try {
        // 4. AI Singing Voice Synthesis
        const { localizedVocalDataUri } = await aiSingingVoiceSynthesis({
          musicDataUri: instrumentalDataUri,
          translatedLyrics: editedLyrics,
          aiSingerStyle: aiSinger,
        });
        
        // In a real app, a final mixing step would occur.
        // The placeholder flow returns a non-functional data URI.
        // We will return a URL to a real placeholder MP3 for the audio player to work.
        const finalAudioUrl = "https://storage.googleapis.com/stord-next-assets/tunelocale-placeholder.mp3";
        
        return { success: true, message: 'Song localized successfully!', audioUrl: finalAudioUrl };

    } catch (error) {
        console.error('Error during song synthesis:', error);
        return { success: false, message: 'An unexpected error occurred during synthesis. Please try again.' };
    }
}
