import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { ApiKeyProvider } from '@/context/ApiKeyContext';
import { FirebaseClientProvider } from '@/firebase';

export const metadata: Metadata = {
  title: 'TuneLocale.ai | AI-Powered Music Localization',
  description: 'Localize any song into any language — without touching the music.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.Node;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <FirebaseClientProvider>
          <ApiKeyProvider>
            {children}
            <Toaster />
          </ApiKeyProvider>
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
