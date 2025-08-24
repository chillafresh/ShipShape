"use client";

import AppHeader from "@/components/app-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter, useSearchParams } from "next/navigation";
import type { FormEvent } from "react";
import { Suspense } from "react";

function ReceivePageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const program = searchParams.get("program") || "Unknown Program";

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
              <CardTitle className="font-headline">Receive ({program})</CardTitle>
              <CardDescription>Scan or type the Truck ID to begin receiving items.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="flex items-end gap-2">
                <div className="flex-1 space-y-2">
                  <Label htmlFor="truckId">Truck ID</Label>
                  <Input name="truckId" id="truckId" placeholder="Scan or type..." autoFocus required />
                </div>
                <Button type="submit">Continue</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

export default function ReceivePage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ReceivePageContent />
        </Suspense>
    )
}
