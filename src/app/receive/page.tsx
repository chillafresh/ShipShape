"use client";

import AppHeader from "@/components/app-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter, useSearchParams } from "next/navigation";
import type { FormEvent } from "react";
import { Suspense } from "react";
import { I18nProvider, useI18n } from "@/context/i18n-context";

function ReceivePageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = useI18n();
  const program = searchParams.get("program") || t('unknownProgram');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const truckId = formData.get("truckId") as string;
    if (truckId) {
      router.push(`/receive/${truckId}?program=${program}`);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader className="bg-purple-600" />
      <main className="flex items-center justify-center flex-1">
        <div className="container max-w-md py-8 mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">{t('receive')} ({program})</CardTitle>
              <CardDescription>{t('scanOrTypeTruckId')}</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="flex items-end gap-2">
                <div className="flex-1 space-y-2">
                  <Label htmlFor="truckId">{t('truckId')}</Label>
                  <Input name="truckId" id="truckId" placeholder={t('scanOrType')} autoFocus required />
                </div>
                <Button type="submit">{t('continue')}</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

function ReceivePageWithProvider() {
    return (
        <I18nProvider>
            <ReceivePageContent />
        </I18nProvider>
    )
}

export default function ReceivePage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ReceivePageWithProvider />
        </Suspense>
    )
}
