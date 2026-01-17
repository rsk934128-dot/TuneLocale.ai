import { config } from 'dotenv';
config();

import '@/ai/flows/lyrics-transcription.ts';
import '@/ai/flows/ai-singing-voice-synthesis.ts';
import '@/ai/flows/lyrics-translation.ts';
import '@/ai/flows/stem-separation.ts';