
"use client";

import AppHeader from "@/components/app-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Link from "next/link";
import { useI18n } from "@/context/i18n-context";

export default function FindTruckPage() {
    const { t } = useI18n();
    const demoResults = [
        { id: "TRUCK12345", vendor: "Vendor A", program: "Target" },
        { id: "TRUCK88888", vendor: "Vendor B", program: "Amazon" },
        { id: "TRUCK99999", vendor: "Vendor C", program: "Sam's" },
    ];

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader className="bg-indigo-600" />
      <main className="flex-1">
        <div className="container max-w-4xl py-8 mx-auto space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">{t('findTruck')}</CardTitle>
              <CardDescription>{t('findTruckDescription')}</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                  <div className="space-y-2">
                    <Label htmlFor="vendor">{t('vendor')}</Label>
                    <Input id="vendor" placeholder={t('vendor')} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="program">{t('program')}</Label>
                     <Select>
                      <SelectTrigger id="program">
                        <SelectValue placeholder={t('program')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="target">Target</SelectItem>
                        <SelectItem value="amazon">Amazon</SelectItem>
                        <SelectItem value="sams">Sam's Club</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="site">{t('site')}</Label>
                    <Input id="site" placeholder={t('site')} />
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="bol">BOL</Label>
                    <Input id="bol" placeholder={t('bolPlaceholder')} />
                  </div>
                  <div className="flex items-end">
                    <Button type="button" className="w-full">{t('search')}</Button>
                  </div>
              </form>
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
              <CardTitle className="font-headline">{t('results')}</CardTitle>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>{t('truckId')}</TableHead>
                            <TableHead>{t('vendor')}</TableHead>
                            <TableHead>{t('program')}</TableHead>
                            <TableHead className="text-right">{t('action')}</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {demoResults.map(truck => (
                        <TableRow key={truck.id}>
                            <TableCell className="font-medium font-code">{truck.id}</TableCell>
                            <TableCell>{truck.vendor}</TableCell>
                            <TableCell>{truck.program}</TableCell>
                            <TableCell className="text-right">
                               <Button variant="outline" size="sm" asChild>
                                <Link href={`/truck/${truck.id}`}>{t('view')}</Link>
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
