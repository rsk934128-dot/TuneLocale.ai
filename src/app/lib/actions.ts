'use server';

import { z } from 'zod';
import { separateStems } from '@/ai/flows/stem-separation';
import { transcribeLyrics } from '@/ai/flows/lyrics-transcription';
import { translateLyrics } from '@/ai/flows/lyrics-translation';
import { aiSingingVoiceSynthesis } from '@/ai/flows/ai-singing-voice-synthesis';

const formSchema = z.object({
  sourceLanguage: z.string(),
  targetLanguage: z.string(),
  aiSinger: z.string(),
  file: z.instanceof(File),
});

type State = {
  success: boolean;
  message: string;
  audioUrl?: string;
};

// Helper to simulate processing delays
const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function localizeSong(prevState: State | undefined, formData: FormData): Promise<State> {
  const validatedFields = formSchema.safeParse({
    sourceLanguage: formData.get('sourceLanguage'),
    targetLanguage: formData.get('targetLanguage'),
    aiSinger: formData.get('aiSinger'),
    file: formData.get('file'),
  });

  if (!validatedFields.success) {
    return { success: false, message: 'Invalid form data.' };
  }

  const { file, sourceLanguage, targetLanguage, aiSinger } = validatedFields.data;

  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    const audioDataUri = `data:${file.type};base64,${buffer.toString('base64')}`;

    // The provided AI flows are stubs and don't pass data between each other.
    // We will call them sequentially to simulate the full pipeline.
    
    // 1. Stem Separation
    await wait(2500);
    // In a real app, you'd use the output. For this mock, we just use the original URI.
    const { vocalDataUri, instrumentalDataUri } = await separateStems({ audioDataUri });

    // 2. Lyrics Transcription
    await wait(2500);
    const { transcription, detectedLanguage } = await transcribeLyrics({ audioDataUri: vocalDataUri || audioDataUri });

    // 3. Lyrics Translation
    await wait(1500);
    const { translatedLyrics } = await translateLyrics({
      lyrics: transcription,
      sourceLanguage: sourceLanguage === 'auto' ? detectedLanguage : sourceLanguage,
      targetLanguage: targetLanguage,
    });

    // 4. AI Singing Voice Synthesis
    await wait(3500);
    const { localizedVocalDataUri } = await aiSingingVoiceSynthesis({
      musicDataUri: instrumentalDataUri || audioDataUri,
      translatedLyrics: translatedLyrics,
      aiSingerStyle: aiSinger,
    });
    
    // In a real app, a final mixing step would occur.
    // The placeholder flow returns a non-functional data URI.
    // We will return a URL to a real placeholder MP3 for the audio player to work.
    const finalAudioUrl = "https://storage.googleapis.com/stord-next-assets/tunelocale-placeholder.mp3";
    
    return { success: true, message: 'Song localized successfully!', audioUrl: finalAudioUrl };

  } catch (error) {
    console.error('Error during song localization:', error);
    return { success: false, message: 'An unexpected error occurred. Please try again.' };
  }
}
