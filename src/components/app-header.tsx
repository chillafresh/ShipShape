"use client";

import Link from "next/link";
import AppLogo from "./app-logo";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface AppHeaderProps {
  className?: string;
}

export default function AppHeader({ className }: AppHeaderProps) {
  const [language, setLanguage] = useState("en");

  return (
    <header className={cn("sticky top-0 z-50 w-full border-b bg-card transition-colors", className)}>
      <div className="container flex items-center justify-between h-16 max-w-7xl">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="size-10">
            <AppLogo />
          </div>
          <h1 className="text-2xl font-bold font-headline text-primary-foreground">ShipShape</h1>
        </Link>
        <div className="flex items-center gap-4">
          <Select value={language} onValueChange={setLanguage}>
            <SelectTrigger className="w-[120px] text-primary-foreground bg-primary/20 border-primary-foreground/50">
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
  );
}
