import { Header } from "@/components/app/Header";
import { PlayCircle } from "lucide-react";

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Watch TuneLocale.ai in Action
          </h1>
          <p className="mt-2 max-w-2xl mx-auto text-lg text-muted-foreground">
            See how you can localize any song in just a few minutes. This demo covers the entire workflow from uploading your track to getting the final translated version.
          </p>
        </div>
        
        <div className="aspect-video max-w-4xl mx-auto rounded-lg border bg-card shadow-lg overflow-hidden">
          {/* Placeholder for YouTube/Vimeo embed */}
          <div className="w-full h-full flex items-center justify-center bg-secondary">
             <div className="text-center text-muted-foreground">
                <PlayCircle className="mx-auto h-16 w-16" />
                <p className="mt-4 font-semibold">Demo Video Coming Soon</p>
                <p className="text-sm">We are preparing a high-quality video walkthrough of our platform.</p>
             </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto mt-12">
          <h2 className="text-2xl font-bold text-center mb-6">What you'll see in the demo:</h2>
          <ul className="space-y-4 text-muted-foreground list-disc list-inside bg-card p-6 rounded-lg border">
            <li><span className="font-semibold text-foreground">Seamless Song Upload:</span> How to easily upload your MP3 or WAV files.</li>
            <li><span className="font-semibold text-foreground">AI-Powered Transcription:</span> Watch the AI automatically transcribe lyrics and detect the original language.</li>
            <li><span className="font-semibold text-foreground">Rhythm-Friendly Translation:</span> See how our AI translates lyrics while respecting the song's structure.</li>
            <li><span className="font-semibold text-foreground">Live Lyrics Editing:</span> Discover how you can tweak the AI-generated translation for the perfect output.</li>
            <li><span className="font-semibold text-foreground">Final Song Synthesis:</span> A preview of the final step where the new vocals are generated and merged.</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
