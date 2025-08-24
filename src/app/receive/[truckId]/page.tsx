import AppHeader from "@/components/app-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import ReceiveForm from "@/components/receive-form";
import { Suspense } from "react";

function ReceiveTruckPageContent({ params, searchParams }: { params: { truckId: string }, searchParams: { [key: string]: string | string[] | undefined } }) {
  const program = typeof searchParams.program === 'string' ? searchParams.program : "Unknown Program";

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader className="bg-purple-600" />
      <main className="flex-1">
        <div className="container max-w-3xl py-8 mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Receive ({program})</CardTitle>
              <CardDescription>
                Truck ID: <span className="font-semibold font-code">{params.truckId}</span>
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


export default function ReceiveTruckPage({ params, searchParams }: { params: { truckId: string }, searchParams: { [key: string]: string | string[] | undefined } }) {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ReceiveTruckPageContent params={params} searchParams={searchParams} />
        </Suspense>
    )
}
