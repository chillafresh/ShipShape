import AppHeader from "@/components/app-header";
import Barcode from "@/components/barcode";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function TruckCreatedPage({ params }: { params: { id: string } }) {
  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex items-center justify-center flex-1">
        <div className="container max-w-2xl py-8 mx-auto">
           <Card className="text-center">
            <CardHeader>
                <div className="flex items-center justify-center gap-2">
                    <CheckCircle2 className="size-8 text-green-600" />
                    <CardTitle className="text-3xl font-headline">Truck Created</CardTitle>
                </div>
              <CardDescription>The new truck is now in the system and ready for receiving.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-6">
                <div className="flex flex-col items-center gap-2 p-4 border rounded-lg bg-background">
                    <p className="text-sm font-medium text-muted-foreground">Truck ID</p>
                    <Barcode value={params.id} />
                </div>
              <Button asChild>
                <Link href="/dashboard">Back to Main Menu</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
