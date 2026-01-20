"use client";

import { useState, useEffect, useRef, ElementType } from "react";
import { generateTranslation, TranslationState } from "@/app/lib/actions";
import { generateSynthesizedSong, SynthesisState } from "@/app/lib/client-actions";
import { languages, targetLanguages } from "@/app/lib/languages";

import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { UploadCloud, FileMusic, X, Mic, Bot, Languages, Sparkles, Download, PartyPopper, AlertTriangle, CheckCircle, Hourglass, KeyRound, Edit } from "lucide-react";
import { useApiKey } from "@/context/ApiKeyContext";
import { useFirebase } from "@/firebase";

type Stage = 'form' | 'processing' | 'preview' | 'finalizing' | 'complete';
type Step = { id: string; text: string; duration: number; icon: ElementType };

const synthesisSteps: Step[] = [
    { id: 'synthesis', text: 'AI Singing Voice Synthesis', duration: 3500, icon: Sparkles },
    { id: 'credits', text: 'Updating Credits', duration: 500, icon: CheckCircle },
];

export function LocalizationForm() {
  const { toast } = useToast();
  const { apiKey, openModal } = useApiKey();
  const { user, firestore } = useFirebase();

  const [stage, setStage] = useState<Stage>('form');
  const [file, setFile] = useState<File | null>(null);
  const [sourceLang, setSourceLang] = useState('auto');
  const [targetLang, setTargetLang] = useState('hi');
  const [aiSinger, setAiSinger] = useState('neutral');

  const [progress, setProgress] = useState(0);
  const [currentStepText, setCurrentStepText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [translationResult, setTranslationResult] = useState<TranslationState | null>(null);
  const [editedLyrics, setEditedLyrics] = useState('');
  const [finalResult, setFinalResult] = useState<SynthesisState | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [jobId, setJobId] = useState<string | null>(null);
  const [currentJobSteps, setCurrentJobSteps] = useState<Step[]>([]);

  const formRef = useRef<HTMLFormElement>(null);

  const runProgress = (steps: Step[]) => {
      setIsProcessing(true);
      const subTotalDuration = steps.reduce((acc, step) => acc + step.duration, 0);
      let progressInterval: NodeJS.Timeout;
      const startTime = Date.now();
      
      progressInterval = setInterval(() => {
        const elapsedTime = Date.now() - startTime;
        const currentProgress = Math.min((elapsedTime / subTotalDuration) * 100, 100);
        setProgress(currentProgress);

        let stepTime = 0;
        for (const step of steps) {
            stepTime += step.duration;
            if (elapsedTime < stepTime) {
                setCurrentStepText(step.text);
                break;
            }
        }

        if (elapsedTime >= subTotalDuration) {
          clearInterval(progressInterval);
        }
      }, 100);

      return () => clearInterval(progressInterval);
  }

  const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!file) {
        toast({ variant: "destructive", title: "No file selected", description: "Please upload an audio file." });
        return;
    }
    if (!apiKey) {
      openModal();
      return;
    }
    
    setJobId(Math.random().toString(36).substring(2, 9));
    setStage('processing');
    setError(null);

    // Simulate chunking based on file size for UI feedback
    const totalTranscriptionDuration = 2500; //ms
    const bytesPerChunk = 3 * 1024 * 1024; // 3MB per chunk
    const numChunks = Math.max(1, Math.ceil(file.size / bytesPerChunk));
    const transcriptionDurationPerChunk = totalTranscriptionDuration / numChunks;

    const transcriptionChunkSteps: Step[] = Array.from({ length: numChunks }, (_, i) => ({
        id: `transcription-chunk-${i + 1}`,
        text: `Transcribing chunk ${i + 1} of ${numChunks}`,
        duration: transcriptionDurationPerChunk,
        icon: Mic,
    }));

    const dynamicSteps: Step[] = [
        { id: 'separation', text: 'Stem Separation', duration: 2500, icon: Bot },
        ...transcriptionChunkSteps,
        { id: 'translation', text: 'Lyrics Translation', duration: 1500, icon: Languages },
    ];
    
    setCurrentJobSteps(dynamicSteps);
    const cleanupProgress = runProgress(dynamicSteps);

    const formData = new FormData(event.currentTarget);
    const result = await generateTranslation(formData);

    cleanupProgress();
    setIsProcessing(false);
    setProgress(0);

    if (result.success) {
      setTranslationResult(result);
      setEditedLyrics(result.translatedLyrics || '');
      setStage('preview');
    } else {
      setError(result.message);
      setStage('form');
    }
  };

  const handleSynthesize = async () => {
    if (!translationResult || !user || !firestore) {
        setError("User not authenticated or database not available.");
        return;
    }

    setStage('finalizing');
    setError(null);
    setCurrentJobSteps(synthesisSteps);
    const cleanupProgress = runProgress(synthesisSteps);

    const result = await generateSynthesizedSong(
      editedLyrics,
      translationResult.instrumentalDataUri!,
      translationResult.aiSinger!,
      user.uid,
      firestore
    );

    cleanupProgress();
    setIsProcessing(false);
    setProgress(0);

    if (result.success) {
      setFinalResult(result);
      setStage('complete');
    } else {
      setError(result.message);
      setStage('preview'); // Go back to preview on error
    }
  };

  const handleReset = () => {
    setStage('form');
    setFile(null);
    setTranslationResult(null);
    setFinalResult(null);
    setError(null);
    setIsProcessing(false);
    setProgress(0);
    setJobId(null);
    formRef.current?.reset();
    setSourceLang('auto');
    setTargetLang('hi');
    setAiSinger('neutral');
  };

  useEffect(() => {
    if (error) {
        toast({
            variant: "destructive",
            title: "Oh no! Something went wrong.",
            description: error,
        });
        setError(null);
    }
  }, [error, toast]);


  if (!apiKey) {
    return (
      <Card className="w-full">
        <CardHeader className="items-center text-center">
          <KeyRound className="mx-auto h-12 w-12 text-muted-foreground" />
          <CardTitle>Connect to Generative AI</CardTitle>
          <CardDescription>
            Please provide your Gemini API key to start localizing songs.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={openModal} className="w-full">
            <KeyRound className="mr-2 h-4 w-4" /> Connect AI
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (stage === 'complete' && finalResult?.audioUrl) {
    return (
      <Card className="w-full">
        <CardHeader className="items-center text-center">
          <PartyPopper className="w-12 h-12 text-primary" />
          <CardTitle className="text-2xl">Localization Complete!</CardTitle>
          <CardDescription>Your song is ready in the new language.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
          <audio controls src={finalResult.audioUrl} className="w-full">
            Your browser does not support the audio element.
          </audio>
          <div className="flex flex-col sm:flex-row gap-4 w-full">
            <a href={finalResult.audioUrl} download={`localized_${translationResult?.originalFileName || 'song.mp3'}`} className="w-full">
              <Button className="w-full">
                <Download className="mr-2 h-4 w-4" />
                Download Song
              </Button>
            </a>
            <Button variant="outline" onClick={handleReset} className="w-full">
              Localize Another Song
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (stage === 'processing' || stage === 'finalizing') {
      const steps = currentJobSteps;
      return (
      <Card>
        <CardHeader>
          <CardTitle>Processing Job #{jobId}</CardTitle>
          <CardDescription>Our AI is working its magic. This may take a few moments.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Progress value={progress} className="w-full" />
            <p className="text-sm text-muted-foreground mt-2 text-center">{currentStepText || 'Starting process...'}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 text-center">
            {steps.map((step, index) => {
              const totalDuration = steps.reduce((acc, s) => acc + s.duration, 0);
              const stepBoundary = (steps.slice(0, index + 1).reduce((acc, s) => acc + s.duration, 0) / totalDuration) * 100;
              const prevBoundary = index === 0 ? 0 : (steps.slice(0, index).reduce((acc, s) => acc + s.duration, 0) / totalDuration) * 100;
              
              const isDone = progress >= stepBoundary;
              const isActive = progress < stepBoundary && progress >= prevBoundary;
              const Icon = step.icon || Hourglass;

              return (
                <div key={step.id} className="flex flex-col items-center gap-2 w-24">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isDone ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>
                    {isDone ? <CheckCircle className="h-5 w-5" /> : (isActive ? <Hourglass className="h-5 w-5 animate-spin"/> : <Icon className="h-5 w-5" />) }
                  </div>
                  <p className={`text-xs ${isDone || isActive ? 'font-semibold' : 'text-muted-foreground'}`}>{step.text}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (stage === 'preview' && translationResult) {
      return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle>3. Review Translated Lyrics</CardTitle>
          <CardDescription>Review the translated lyrics below. You can make edits before generating the final song.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="space-y-1">
                <Label htmlFor="translated-lyrics">Translated Lyrics ({translationResult.targetLanguage})</Label>
                <Textarea
                    id="translated-lyrics"
                    value={editedLyrics}
                    onChange={(e) => setEditedLyrics(e.target.value)}
                    rows={12}
                    className="text-base"
                />
            </div>
        </CardContent>
        <CardFooter className="flex-col sm:flex-row justify-between gap-4">
          <Button variant="outline" onClick={handleReset}>
            <X className="mr-2 h-4 w-4" />
            Start Over
          </Button>
          <Button onClick={handleSynthesize} className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-accent-foreground">
            <Sparkles className="mr-2 h-4 w-4" />
            Synthesize and Finish
          </Button>
        </CardFooter>
      </Card>
      )
  }

  return (
    <form onSubmit={handleFormSubmit} ref={formRef}>
      <Card className="w-full">
        <CardHeader>
          <CardTitle>1. Upload Your Song</CardTitle>
        </CardHeader>
        <CardContent>
          {file ? (
            <div className="flex items-center justify-between p-4 rounded-lg border bg-secondary/50">
              <div className="flex items-center gap-3">
                <FileMusic className="h-6 w-6 text-primary" />
                <span className="font-medium text-sm">{file.name}</span>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setFile(null)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="relative">
              <label
                htmlFor="file-upload"
                className="relative flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-secondary/50"
              >
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
                  <p className="mb-2 text-sm text-muted-foreground">
                    <span className="font-semibold text-primary">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-muted-foreground">MP3 or WAV files</p>
                </div>
              </label>
              <input id="file-upload" name="file" type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={(e) => e.target.files && setFile(e.target.files[0])} accept="audio/mpeg, audio/wav" required />
            </div>
          )}
        </CardContent>

        {file && (
          <>
            <CardHeader>
              <CardTitle>2. Configure Localization</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="source-language">Source Language</Label>
                  <Select name="sourceLanguage" value={sourceLang} onValueChange={setSourceLang} required>
                    <SelectTrigger id="source-language">
                      <SelectValue placeholder="Select source language" />
                    </SelectTrigger>
                    <SelectContent>
                      {languages.map((lang) => (
                        <SelectItem key={lang.value} value={lang.value}>
                          {lang.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="target-language">Target Language</Label>
                  <Select name="targetLanguage" value={targetLang} onValueChange={setTargetLang} required>
                    <SelectTrigger id="target-language">
                      <SelectValue placeholder="Select target language" />
                    </SelectTrigger>
                    <SelectContent>
                      {targetLanguages.map((lang) => (
                        <SelectItem key={lang.value} value={lang.value}>
                          {lang.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-4">
                <Label>AI Singer Style</Label>
                <RadioGroup name="aiSinger" defaultValue="neutral" className="grid grid-cols-3 gap-4" value={aiSinger} onValueChange={setAiSinger}>
                  {['Male', 'Female', 'Neutral'].map((style) => (
                    <div key={style}>
                      <RadioGroupItem value={style.toLowerCase()} id={style.toLowerCase()} className="sr-only" />
                      <Label
                        htmlFor={style.toLowerCase()}
                        className={`flex flex-col items-center justify-center rounded-md border-2 p-4 cursor-pointer hover:bg-accent hover:text-accent-foreground ${
                          aiSinger === style.toLowerCase() ? "border-accent bg-accent/20" : "border-muted"
                        } [&:has([data-state=checked])]:border-accent`}
                      >
                        <span>{style}</span>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            </CardContent>

            <CardFooter className="flex flex-col gap-4">
                <Button type="submit" disabled={isProcessing || !user} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                    {isProcessing ? <Hourglass className="mr-2 h-4 w-4 animate-spin" /> : <Languages className="mr-2 h-4 w-4" />}
                    { user ? 'Translate Lyrics' : 'Login to Translate' }
                </Button>
            </CardFooter>
          </>
        )}
      </Card>
    </form>
  );
}
