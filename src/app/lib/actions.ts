'use server';

import { z } from 'zod';
import { separateStems } from '@/ai/flows/stem-separation';
import { transcribeLyrics } from '@/ai/flows/lyrics-transcription';
import { translateLyrics } from '@/ai/flows/lyrics-translation';
import { aiSingingVoiceSynthesis } from '@/ai/flows/ai-singing-voice-synthesis';
import { Firestore, doc, getDoc, updateDoc, increment, collection, addDoc, serverTimestamp, query, where, limit, getDocs, setDoc } from 'firebase/firestore';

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

export type UpgradeState = {
  success: boolean;
  message: string;
};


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
    userId: string,
    db: Firestore
): Promise<SynthesisState> {

    try {
        const minutes = 2; // Example: Song is 2 minutes long
        const userRef = doc(db, "users", userId);
        const userDoc = await getDoc(userRef);

        if (!userDoc.exists() || (userDoc.data().credits || 0) < minutes) {
            return { success: false, message: "Not enough credits to process this song." };
        }

        // 4. AI Singing Voice Synthesis
        const { localizedVocalDataUri } = await aiSingingVoiceSynthesis({
          musicDataUri: instrumentalDataUri,
          translatedLyrics: editedLyrics,
          aiSingerStyle: aiSinger,
        });

        // 5. Deduct credits and add usage record
        await updateDoc(userRef, {
            credits: increment(-minutes)
        });
        await addDoc(collection(db, "usage"), {
            userId,
            minutesUsed: minutes,
            createdAt: serverTimestamp()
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


export async function createNewUser(db: Firestore, uid: string, email: string, referralCode?: string | null) {
  const newUserRef = doc(db, 'users', uid);

  function generateReferralCode() {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  }

  const newReferralCode = generateReferralCode();
  let credits = 10; // Default credits for Free plan
  let referredBy = null;

  if (referralCode) {
    const usersRef = collection(db, 'users');
    const q = query(usersRef, where('referralCode', '==', referralCode), limit(1));
    const inviterSnapshot = await getDocs(q);

    if (!inviterSnapshot.empty) {
      const inviterDoc = inviterSnapshot.docs[0];
      referredBy = inviterDoc.id;
      const inviterRef = doc(db, 'users', referredBy);
      
      // Add credits to inviter
      updateDoc(inviterRef, {
        credits: increment(10)
      });
      
      credits += 10; // Add bonus credits to new user
    }
  }

  await setDoc(newUserRef, {
    email,
    plan: 'free',
    credits,
    referralCode: newReferralCode,
    referredBy,
    createdAt: serverTimestamp(),
  });
}


export async function upgradePlan(planName: string, userId: string, db: Firestore): Promise<UpgradeState> {
  // For simulation, we're not processing payments.
  // In a real app, this would be triggered by a Stripe webhook after successful payment.

  const planDetails: { [key: string]: { credits: number } } = {
    'free': { credits: 10 },
    'starter': { credits: 100 },
    'pro': { credits: 500 }
  };

  const selectedPlan = planName.toLowerCase();
  const newPlan = planDetails[selectedPlan];

  if (!newPlan) {
    return { success: false, message: 'Invalid plan selected.' };
  }

  try {
    const userRef = doc(db, "users", userId);
    await updateDoc(userRef, {
      plan: selectedPlan,
      credits: newPlan.credits // This resets credits to the plan's amount.
    });
    
    return { success: true, message: `Successfully upgraded to ${planName} plan!` };

  } catch (error) {
    console.error('Error upgrading plan:', error);
    return { success: false, message: 'An unexpected error occurred during the upgrade. Please try again.' };
  }
}
