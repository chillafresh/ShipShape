"use client";

import AppHeader from "@/components/app-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { useI18n } from "@/context/i18n-context";

export default function CreateTruckPage() {
  const router = useRouter();
  const { t } = useI18n();

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const newTruckId = `TRUCK${Math.floor(Math.random() * 90000) + 10000}`;
    router.push(`/truck/created/${newTruckId}`);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader className="bg-blue-600" />
      <main className="flex-1">
        <div className="container max-w-2xl py-8 mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">{t('createTruck')}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="vendor">{t('vendor')}</Label>
                    <Input id="vendor" placeholder={t('vendorPlaceholder')} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="program">{t('program')}</Label>
                     <Select required>
                      <SelectTrigger id="program">
                        <SelectValue placeholder={t('selectAProgram')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="target">Target</SelectItem>
                        <SelectItem value="amazon">Amazon</SelectItem>
                        <SelectItem value="sams">Sam's Club</SelectItem>
                        <SelectItem value="walmart">Walmart</SelectItem>
                        <SelectItem value="dg">Dollar General</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="site">{t('site')}</Label>
                    <Input id="site" placeholder={t('sitePlaceholder')} required />
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="bol">BOL</Label>
                    <Input id="bol" placeholder={t('bolPlaceholder')} required />
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="po">PO</Label>
                    <Input id="po" placeholder={t('poPlaceholder')} />
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button type="submit">{t('create')}</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
