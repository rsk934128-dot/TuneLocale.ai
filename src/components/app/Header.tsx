"use client";

import Link from "next/link";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { useApiKey } from "@/context/ApiKeyContext";
import { KeyRound, CheckCircle } from "lucide-react";

export function Header() {
  const { apiKey, openModal } = useApiKey();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Logo />
          <span className="font-bold">TuneLocale.ai</span>
        </Link>
        <div className="ml-auto">
          <Button variant="outline" onClick={openModal}>
            {apiKey ? (
              <>
                <CheckCircle className="text-green-500" />
                <span>AI Connected</span>
              </>
            ) : (
              <>
                <KeyRound />
                <span>Connect AI</span>
              </>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
