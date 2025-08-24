
"use client";

import AppHeader from "@/components/app-header";
import Barcode from "@/components/barcode";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/context/i18n-context";

export default function TruckCreatedPage({ params }: { params: { id: string } }) {
  const { t } = useI18n();

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex items-center justify-center flex-1">
        <div className="container max-w-2xl py-8 mx-auto">
           <Card className="text-center">
            <CardHeader>
                <div className="flex items-center justify-center gap-2">
                    <CheckCircle2 className="size-8 text-green-600" />
                    <CardTitle className="text-3xl font-headline">{t('truckCreated')}</CardTitle>
                </div>
              <CardDescription>{t('truckCreatedDescription')}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-6">
                <div className="flex flex-col items-center gap-2 p-4 border rounded-lg bg-background">
                    <p className="text-sm font-medium text-muted-foreground">{t('truckId')}</p>
                    <Barcode value={params.id} />
                </div>
              <Button asChild>
                <Link href="/dashboard">{t('backToMainMenu')}</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
