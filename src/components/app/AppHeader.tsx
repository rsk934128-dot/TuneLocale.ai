"use client";

import Link from "next/link";
import { Logo } from "./Logo";
import { useApiKey } from "@/context/ApiKeyContext";
import { KeyRound, CheckCircle } from "lucide-react";
import { UserNav } from "./UserNav";
import { useUser } from "@/firebase";
import { Button } from "../ui/button";

export function AppHeader() {
  const { apiKey, openModal } = useApiKey();
  const { user, isUserLoading } = useUser();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Logo />
          <span className="font-bold">TuneLocale.ai</span>
        </Link>
        <div className="flex flex-1 items-center justify-end space-x-4">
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
            {isUserLoading ? null : user ? <UserNav /> : (
                <Button asChild>
                    <Link href="/login">Login</Link>
                </Button>
            )}
        </div>
      </div>
    </header>
  );
}
