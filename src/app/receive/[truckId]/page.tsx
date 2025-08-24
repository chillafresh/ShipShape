
"use client";

import AppHeader from "@/components/app-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import ReceiveForm from "@/components/receive-form";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { I18nProvider, useI18n } from "@/context/i18n-context";

function ReceiveTruckPageContent({ params }: { params: { truckId: string }}) {
  const { t } = useI18n();
  const searchParams = useSearchParams();
  const program = searchParams.get("program") || t('unknownProgram');

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader className="bg-purple-600" />
      <main className="flex-1">
        <div className="container max-w-3xl py-8 mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">{t('receive')} ({program})</CardTitle>
              <CardDescription>
                {t('truckId')}: <span className="font-semibold font-code">{params.truckId}</span>
              </CardDescription>
            </CardHeader>
            <CardContent>
                <ReceiveForm truckId={params.truckId} program={program} />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}


function ReceiveTruckPageWithProvider({ params }: { params: { truckId: string } }) {
    return (
        <I18nProvider>
            <ReceiveTruckPageContent params={params} />
        </I18nProvider>
    )
}

export default function ReceiveTruckPage({ params }: { params: { truckId: string } }) {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ReceiveTruckPageWithProvider params={params} />
        </Suspense>
    )
}
