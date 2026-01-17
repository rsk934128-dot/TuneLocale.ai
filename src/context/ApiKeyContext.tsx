"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ApiKeyModal } from '@/components/app/ApiKeyModal';

type ApiKeyContextType = {
  apiKey: string | null;
  setApiKey: (key: string | null) => void;
  isModalOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
};

const ApiKeyContext = createContext<ApiKeyContextType | undefined>(undefined);

export function ApiKeyProvider({ children }: { children: ReactNode }) {
  const [apiKey, setApiKeyState] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const storedKey = localStorage.getItem('gemini_api_key');
    if (storedKey) {
      setApiKeyState(storedKey);
    } else {
      setIsModalOpen(true); // Open modal on first load if no key
    }
  }, []);

  const setApiKey = (key: string | null) => {
    setApiKeyState(key);
    if (key) {
      localStorage.setItem('gemini_api_key', key);
      closeModal();
    } else {
      localStorage.removeItem('gemini_api_key');
    }
  };
  
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const value = { apiKey, setApiKey, isModalOpen, openModal, closeModal };

  return (
    <ApiKeyContext.Provider value={value}>
      {children}
      <ApiKeyModal />
    </ApiKeyContext.Provider>
  );
}

export function useApiKey() {
  const context = useContext(ApiKeyContext);
  if (context === undefined) {
    throw new Error('useApiKey must be used within an ApiKeyProvider');
  }
  return context;
}
