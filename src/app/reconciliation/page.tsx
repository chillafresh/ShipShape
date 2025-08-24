"use client";

import AppHeader from "@/components/app-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarIcon, Download } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import type { DateRange } from "react-day-picker";
import * as XLSX from "xlsx";


export default function ReconciliationPage() {
    const demoShipments = [
        { id: "TRUCK12345", date: "08/22/2024", items: 150, credits: 12 },
        { id: "TRUCK88888", date: "08/22/2024", items: 230, credits: 5 },
        { id: "TRUCK99999", date: "08/23/2024", items: 95, credits: 21 },
        { id: "TRUCK45678", date: "08/24/2024", items: 310, credits: 8 },
    ];
    
    const [selected, setSelected] = useState<string[]>([]);
    const [date, setDate] = useState<DateRange | undefined>();

    const handleSelectAll = (checked: boolean | 'indeterminate') => {
        setSelected(checked ? demoShipments.map(s => s.id) : []);
    };
    
    const handleSelectOne = (id: string, checked: boolean) => {
        if (checked) {
            setSelected([...selected, id]);
        } else {
            setSelected(selected.filter(sId => sId !== id));
        }
    }

    const handleDownloadReport = () => {
        // Mock data for the report based on selected shipments
        const selectedShipments = demoShipments.filter(s => selected.includes(s.id));
        
        const reportData = selectedShipments.flatMap(shipment => 
            Array.from({ length: 5 }, (_, i) => ({ // Generate 5 dummy items per shipment
                "Truck ID": shipment.id,
                "Item LP": `LP${Math.floor(Math.random() * 900000) + 100000}`,
                "Credit Reason": i % 3 === 0 ? "Broken" : "No Credit",
                "Condition": i % 3 === 0 ? "Used - Fair" : "New",
                "Notes": i % 3 === 0 ? "Item visibly damaged during transit." : "",
            }))
        );

        const summaryData = selectedShipments.map(shipment => ({
            "Truck ID": shipment.id,
            "Date": shipment.date,
            "Total Items": shipment.items,
            "Total Credits": shipment.credits
        }));

        // Create worksheets
        const reportWs = XLSX.utils.json_to_sheet(reportData);
        const summaryWs = XLSX.utils.json_to_sheet(summaryData);

        // Create a new workbook
        const wb = XLSX.utils.book_new();

        // Append worksheets to the workbook
        XLSX.utils.book_append_sheet(wb, reportWs, "Manifest Details");
        XLSX.utils.book_append_sheet(wb, summaryWs, "Credits Summary");

        // Generate XLSX file and trigger download
        XLSX.writeFile(wb, "Reconciliation_Report.xlsx");
    };


  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader className="bg-teal-600" />
      <main className="flex-1">
        <div className="container max-w-5xl py-8 mx-auto space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Reconciliation & Exports</CardTitle>
                    <CardDescription>Produce credit packets for submission.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a program" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="target">Target</SelectItem>
                            <SelectItem value="amazon">Amazon</SelectItem>
                            <SelectItem value="sams">Sam's Club</SelectItem>
                          </SelectContent>
                        </Select>
                    </div>
                    <div className="flex-1">
                         <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                id="date"
                                variant={"outline"}
                                className={cn(
                                  "w-full justify-start text-left font-normal",
                                  !date && "text-muted-foreground"
                                )}
                              >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {date?.from ? (
                                  date.to ? (
                                    <>
                                      {format(date.from, "LLL dd, y")} -{" "}
                                      {format(date.to, "LLL dd, y")}
                                    </>
                                  ) : (
                                    format(date.from, "LLL dd, y")
                                  )
                                ) : (
                                  <span>Pick a date range</span>
                                )}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                initialFocus
                                mode="range"
                                defaultMonth={date?.from}
                                selected={date}
                                onSelect={setDate}
                                numberOfMonths={2}
                              />
                            </PopoverContent>
                          </Popover>
                    </div>
                    <Button>Load Shipments</Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle className="font-headline">Shipments</CardTitle>
                        <CardDescription>{selected.length} of {demoShipments.length} selected.</CardDescription>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" disabled={selected.length === 0}>
                            <Download className="mr-2"/> Download Photos ZIP
                        </Button>
                        <Button 
                            variant="outline" 
                            disabled={selected.length === 0}
                            onClick={handleDownloadReport}
                        >
                           <Download className="mr-2"/> Download Report (XLSX)
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[50px]">
                                    <Checkbox 
                                        checked={selected.length === demoShipments.length}
                                        onCheckedChange={handleSelectAll}
                                    />
                                </TableHead>
                                <TableHead>Truck ID</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Items</TableHead>
                                <TableHead>Credits</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {demoShipments.map(shipment => (
                            <TableRow key={shipment.id} data-state={selected.includes(shipment.id) && "selected"}>
                                <TableCell>
                                    <Checkbox 
                                        checked={selected.includes(shipment.id)}
                                        onCheckedChange={(checked) => handleSelectOne(shipment.id, !!checked)}
                                    />
                                </TableCell>
                                <TableCell className="font-medium font-code">{shipment.id}</TableCell>
                                <TableCell>{shipment.date}</TableCell>
                                <TableCell>{shipment.items}</TableCell>
                                <TableCell>{shipment.credits}</TableCell>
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
