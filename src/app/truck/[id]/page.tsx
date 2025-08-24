
"use client";

import AppHeader from "@/components/app-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/context/i18n-context";

export default function TruckDetailsPage({ params }: { params: { id: string } }) {
  const { t } = useI18n();
  // In a real app, you would fetch this data from a server based on the params.id
  const truckDetails = {
    id: params.id,
    vendor: "Vendor A",
    program: "Target",
    site: "Site 1",
    bol: "BOL123456",
    po: "PO7891011",
    status: "Receiving",
    receivedItems: [
        { id: "LP123", credit: t('broken'), condition: t('usedFair') },
        { id: "LP456", credit: t('noCredit'), condition: t('new') },
        { id: "LP789", credit: t('noCredit'), condition: t('new') },
        { id: "LP101", credit: t('missingParts'), condition: t('usedGood') },
    ]
  };

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader className="bg-indigo-600" />
      <main className="flex-1">
        <div className="container max-w-4xl py-8 mx-auto space-y-8">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="font-headline">{t('truckDetails')}</CardTitle>
                <Badge variant={truckDetails.status === 'Receiving' ? 'default' : 'secondary'}>{t('receiving')}</Badge>
              </div>
              <CardDescription>
                {t('truckId')}: <span className="font-semibold font-code">{truckDetails.id}</span>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 mb-6 md:grid-cols-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{t('vendor')}</p>
                  <p className="font-semibold">{truckDetails.vendor}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{t('program')}</p>
                  <p className="font-semibold">{truckDetails.program}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">BOL</p>
                  <p className="font-semibold">{truckDetails.bol}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">PO</p>
                  <p className="font-semibold">{truckDetails.po}</p>
                </div>
              </div>

              <h3 className="mb-4 text-lg font-semibold font-headline">{t('receivedItems')}</h3>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t('itemId')}</TableHead>
                    <TableHead>{t('creditReason')}</TableHead>
                    <TableHead>{t('condition')}</TableHead>
                    <TableHead className="text-right">{t('action')}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {truckDetails.receivedItems.map(item => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium font-code">{item.id}</TableCell>
                      <TableCell>{item.credit}</TableCell>
                      <TableCell>{item.condition}</TableCell>
                      <TableCell className="text-right">
                         <Button variant="outline" size="sm" asChild>
                           <Link href={`/truck/${truckDetails.id}/item/${item.id}`}>{t('view')}</Link>
                         </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
