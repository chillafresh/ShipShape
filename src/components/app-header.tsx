"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import AppLogo from "./app-logo";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import AuthModal from "./auth-modal";
import { cn } from "@/lib/utils";
import { LockOpen } from "lucide-react";
import { useI18n } from "@/context/i18n-context";
import type { Language } from "@/context/i18n-context";

interface AppHeaderProps {
  className?: string;
}

export default function AppHeader({ className }: AppHeaderProps) {
  const { language, setLanguage, t } = useI18n();
  const [isBound, setIsBound] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  useEffect(() => {
    // Client-side check for the localStorage item
    const line = localStorage.getItem("shipshape_device_line");
    setIsBound(!!line);

    // Listen for storage changes to update the header if the line is cleared
    const handleStorageChange = () => {
       const line = localStorage.getItem("shipshape_device_line");
       setIsBound(!!line);
    };
    window.addEventListener('storage', handleStorageChange);
    return () => {
        window.removeEventListener('storage', handleStorageChange);
    };

  }, []);

  const handleUnlockSuccess = () => {
    setIsAuthModalOpen(false);
    localStorage.removeItem("shipshape_device_line");
    localStorage.removeItem("shipshape_device_program");
    window.dispatchEvent(new Event('storage')); 
    window.location.reload();
  };
  
  const handleLanguageChange = (value: string) => {
    setLanguage(value as Language);
  }

  return (
    <>
      <header className={cn("sticky top-0 z-50 w-full border-b bg-card transition-colors", className)}>
        <div className="container flex items-center justify-between h-16 max-w-7xl">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="size-10">
              <AppLogo />
            </div>
            <h1 className="text-2xl font-bold font-headline text-primary">ShipShape</h1>
          </Link>
          <div className="flex items-center gap-4">
            {isBound && (
              <Button variant="outline" onClick={() => setIsAuthModalOpen(true)}>
                <LockOpen className="mr-2" />
                {t('disableLockdown')}
              </Button>
            )}
            <Select value={language} onValueChange={handleLanguageChange}>
              <SelectTrigger className="w-[120px]">
                <SelectValue placeholder="Lang" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="es">Español</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </header>
      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={handleUnlockSuccess}
      />
    </>
  );
}
