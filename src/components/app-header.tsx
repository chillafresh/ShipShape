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

export default function AppHeader() {
  const [language, setLanguage] = useState("en");

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card">
      <div className="container flex items-center justify-between h-16 max-w-7xl">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="size-10">
            <AppLogo />
          </div>
          <h1 className="text-2xl font-bold text-foreground font-headline">ShipShape</h1>
        </Link>
        <div className="flex items-center gap-4">
          <Select value={language} onValueChange={setLanguage}>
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
  );
}
