
"use client";

import { useState, useEffect } from "react";
import AppHeader from "@/components/app-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import Link from "next/link";
import { Settings } from "lucide-react";

const ALL_MENU_ITEMS = [
    { href: "/truck/create", label: "Create Truck", line: "Line A" },
    { href: "/truck/find", label: "Find Truck", line: "Line B" },
    { href: "/receive?program=Target", label: "Receive Target", line: "Line C" },
    { href: "/receive?program=Sam's", label: "Receive Sam's", line: "Line D" },
    { href: "/receive?program=Amazon", label: "Receive Amazon", line: "Line E" },
    { href: "/line-admin", label: "Device/Line Admin", line: null },
    { href: "/reconciliation", label: "Reconciliation", line: null },
];

export default function Dashboard() {
  const [menuItems, setMenuItems] = useState(ALL_MENU_ITEMS);
  const [boundLine, setBoundLine] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // This code runs only on the client, after the component has mounted.
    const line = localStorage.getItem("shipshape_device_line");
    setBoundLine(line);

    if (line) {
      const lineMenuItem = ALL_MENU_ITEMS.find(item => item.line === line);
      setMenuItems(lineMenuItem ? [lineMenuItem] : []);
    } else {
      // If no line is bound, show all items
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
                <p>Loading...</p>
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
              <CardTitle className="font-headline">Main Menu</CardTitle>
            </CardHeader>
            <CardContent>
              {!boundLine && (
                 <Alert variant="default" className="mb-6 bg-yellow-100 border-yellow-300 text-yellow-800">
                  <Settings className="h-4 w-4 !text-yellow-800" />
                  <AlertTitle>Device Not Configured</AlertTitle>
                  <AlertDescription>
                    This device has not been bound to a line. Please go to {' '}
                    <Link href="/line-admin" className="font-semibold underline">Device/Line Admin</Link> to configure it.
                  </AlertDescription>
                </Alert>
              )}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                {menuItems.map((item) => (
                  <Button key={item.href} asChild className="h-24 text-lg font-semibold">
                    <Link href={item.href}>{item.label}</Link>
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
