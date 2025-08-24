
"use client";

import { useState, useEffect } from "react";
import AppHeader from "@/components/app-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import Link from "next/link";
import { Settings } from "lucide-react";
import { useI18n } from "@/context/i18n-context";

const ALL_MENU_ITEMS = [
    { href: "/truck/create", labelKey: "createTruck", line: "Line A" },
    { href: "/truck/find", labelKey: "findTruck", line: "Line B" },
    { href: "/receive?program=Target", labelKey: "receiveTarget", line: "Line C" },
    { href: "/receive?program=Sam's", labelKey: "receiveSams", line: "Line D" },
    { href: "/receive?program=Amazon", labelKey: "receiveAmazon", line: "Line E" },
    { href: "/line-admin", labelKey: "deviceLineAdmin", line: null },
    { href: "/reconciliation", labelKey: "reconciliation", line: null },
];

export default function Dashboard() {
  const { t } = useI18n();
  const [menuItems, setMenuItems] = useState(ALL_MENU_ITEMS);
  const [boundLine, setBoundLine] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const line = localStorage.getItem("shipshape_device_line");
    setBoundLine(line);

    if (line) {
      const lineMenuItem = ALL_MENU_ITEMS.find(item => item.line === line);
      setMenuItems(lineMenuItem ? [lineMenuItem] : []);
    } else {
      setMenuItems(ALL_MENU_ITEMS);
    }
    setIsLoading(false);
  }, []);
  
  if (isLoading) {
    return (
        <div className="flex flex-col min-h-screen">
          <AppHeader />
          <main className="flex-1">
            <div className="container py-8 mx-auto max-w-7xl">
                <p>{t('loading')}...</p>
            </div>
           </main>
        </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex-1">
        <div className="container py-8 mx-auto max-w-7xl">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">{t('mainMenu')}</CardTitle>
            </CardHeader>
            <CardContent>
              {!boundLine && (
                 <Alert variant="default" className="mb-6 bg-yellow-100 border-yellow-300 text-yellow-800">
                  <Settings className="h-4 w-4 !text-yellow-800" />
                  <AlertTitle>{t('deviceNotConfigured')}</AlertTitle>
                  <AlertDescription>
                    {t('deviceNotBoundMessage')} {' '}
                    <Link href="/line-admin" className="font-semibold underline">{t('deviceLineAdmin')}</Link> {t('toConfigureIt')}.
                  </AlertDescription>
                </Alert>
              )}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                {menuItems.map((item) => (
                  <Button key={item.href} asChild className="h-24 text-lg font-semibold">
                    <Link href={item.href}>{t(item.labelKey as any)}</Link>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
