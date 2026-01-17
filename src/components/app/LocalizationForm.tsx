"use client";

import { useState, useEffect, useRef, useActionState } from "react";
import { useFormStatus } from "react-dom";
import { localizeSong } from "@/app/lib/actions";
import { languages, targetLanguages } from "@/app/lib/languages";

import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { UploadCloud, FileMusic, X, Mic, Bot, Languages, Sparkles, Download, PartyPopper, AlertTriangle, CheckCircle, Hourglass, KeyRound } from "lucide-react";
import { useApiKey } from "@/context/ApiKeyContext";

const initialState = {
  success: false,
  message: "",
};

const processingSteps = [
  { id: 'separation', text: 'Stem Separation (Music/Vocal)', icon: Mic, duration: 2500 },
  { id: 'transcription', text: 'Lyrics Transcription', icon: Bot, duration: 2500 },
  { id: 'translation', text: 'Lyrics Translation', icon: Languages, duration: 1500 },
  { id: 'synthesis', text: 'AI Singing Voice Synthesis', icon: Sparkles, duration: 3500 },
];

const totalDuration = processingSteps.reduce((acc, step) => acc + step.duration, 0);

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
      {pending ? (
        <>
          <Hourglass className="mr-2 h-4 w-4 animate-spin" />
          Localizing...
        </>
      ) : (
        "Localize Song"
      )}
    </Button>
  );
}

export function LocalizationForm() {
  const [formState, formAction] = useActionState(localizeSong, initialState);
  const { toast } = useToast();
  const [file, setFile] = useState<File | null>(null);
  const [sourceLang, setSourceLang] = useState('auto');
  const [targetLang, setTargetLang] = useState('hi');
  const [aiSinger, setAiSinger] = useState('neutral');
  const [progress, setProgress] = useState(0);
  const [currentStepText, setCurrentStepText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const { pending } = useFormStatus();
  const { apiKey, openModal } = useApiKey();

  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (pending) {
      setIsProcessing(true);
      let cumulativeTime = 0;
      let progressInterval: NodeJS.Timeout;

      const startTime = Date.now();
      
      progressInterval = setInterval(() => {
        const elapsedTime = Date.now() - startTime;
        const currentProgress = Math.min((elapsedTime / totalDuration) * 100, 100);
        setProgress(currentProgress);

        let stepTime = 0;
        for (const step of processingSteps) {
            stepTime += step.duration;
            if (elapsedTime < stepTime) {
                setCurrentStepText(step.text);
                break;
            }
        }

        if (elapsedTime >= totalDuration) {
          clearInterval(progressInterval);
        }
      }, 100);

      return () => clearInterval(progressInterval);
    }
  }, [pending]);

  useEffect(() => {
    if (!formState.message) return;
    if (formState.success) {
      // Success toast is handled by displaying result
    } else {
      toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description: formState.message,
      });
    }
    setIsProcessing(false);
    setProgress(0);
  }, [formState, toast]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleReset = () => {
    setFile(null);
    formState.audioUrl = undefined;
    formState.message = "";
    setIsProcessing(false);
    setProgress(0);
    formRef.current?.reset();
  };

  if (formState.success && formState.audioUrl) {
    return (
      <Card className="w-full">
        <CardHeader className="items-center text-center">
          <PartyPopper className="w-12 h-12 text-primary" />
          <CardTitle className="text-2xl">Localization Complete!</CardTitle>
          <CardDescription>Your song is ready in the new language.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
          <audio controls src={formState.audioUrl} className="w-full">
            Your browser does not support the audio element.
          </audio>
          <div className="flex flex-col sm:flex-row gap-4 w-full">
            <a href={formState.audioUrl} download={`localized_${file?.name || 'song.mp3'}`} className="w-full">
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

  if (isProcessing) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Your masterpiece is in the making...</CardTitle>
          <CardDescription>Our AI is working its magic. This may take a few moments.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Progress value={progress} className="w-full" />
            <p className="text-sm text-muted-foreground mt-2 text-center">{currentStepText || 'Starting process...'}</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {processingSteps.map((step, index) => {
              const stepBoundary = (processingSteps.slice(0, index + 1).reduce((acc, s) => acc + s.duration, 0) / totalDuration) * 100;
              const isDone = progress >= stepBoundary;
              const isActive = progress < stepBoundary && progress >= ( (processingSteps.slice(0, index).reduce((acc, s) => acc + s.duration, 0)) / totalDuration) * 100;

              return (
                <div key={step.id} className="flex flex-col items-center gap-2">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isDone ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>
                    {isDone ? <CheckCircle className="h-5 w-5" /> : (isActive ? <Hourglass className="h-5 w-5 animate-spin"/> : <step.icon className="h-5 w-5" />) }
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

  return (
    <form action={formAction} ref={formRef}>
      <input type="hidden" name="apiKey" value={apiKey || ''} />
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
              <input id="file-upload" name="file" type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={handleFileChange} accept="audio/mpeg, audio/wav" required />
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
                        className={`flex flex-col items-center justify-center rounded-md border-2 p-4 hover:bg-accent hover:text-accent-foreground ${
                          aiSinger === style.toLowerCase() ? "border-accent" : "border-muted"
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
                {!formState.success && formState.message && (
                  <div className="flex items-center text-sm text-destructive font-medium">
                    <AlertTriangle className="h-4 w-4 mr-2" /> {formState.message}
                  </div>
                )}
                <SubmitButton />
            </CardFooter>
          </>
        )}
      </Card>
    </form>
  );
}
