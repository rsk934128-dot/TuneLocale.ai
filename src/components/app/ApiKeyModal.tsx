'use client';

import { useState } from 'react';
import { useApiKey } from '@/context/ApiKeyContext';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { KeyRound } from 'lucide-react';

export function ApiKeyModal() {
  const { isModalOpen, closeModal, setApiKey } = useApiKey();
  const [key, setKey] = useState('');

  const handleSave = () => {
    if (key) {
      setApiKey(key);
    }
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={(open) => !open && closeModal()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <KeyRound className="h-5 w-5" />
            Connect to Generative AI
          </DialogTitle>
          <DialogDescription>
            Please provide your Gemini API key to proceed. Your key will be stored in your browser's local storage.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-2">
          <Label htmlFor="api-key">Gemini API Key</Label>
          <Input id="api-key" type="password" value={key} onChange={(e) => setKey(e.target.value)} placeholder="Enter your API key" />
          <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground hover:underline">
            Get an API key from Google AI Studio
          </a>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={closeModal}>Cancel</Button>
          <Button onClick={handleSave} disabled={!key}>Save and Connect</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
