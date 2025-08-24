import AppHeader from "@/components/app-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export default function FindTruckPage() {
    const demoResults = [
        { id: "TRUCK12345", vendor: "Vendor A", program: "Target" },
        { id: "TRUCK88888", vendor: "Vendor B", program: "Amazon" },
        { id: "TRUCK99999", vendor: "Vendor C", program: "Sam's" },
    ];

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex-1">
        <div className="container max-w-4xl py-8 mx-auto space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Find Truck</CardTitle>
              <CardDescription>Search for an existing truck shipment.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                  <div className="space-y-2">
                    <Label htmlFor="vendor">Vendor</Label>
                    <Input id="vendor" placeholder="Vendor" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="program">Program</Label>
                     <Select>
                      <SelectTrigger id="program">
                        <SelectValue placeholder="Program" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="target">Target</SelectItem>
                        <SelectItem value="amazon">Amazon</SelectItem>
                        <SelectItem value="sams">Sam's Club</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="site">Site</Label>
                    <Input id="site" placeholder="Site" />
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="bol">BOL</Label>
                    <Input id="bol" placeholder="BOL #" />
                  </div>
                  <div className="flex items-end">
                    <Button type="button" className="w-full">Search</Button>
                  </div>
              </form>
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
              <CardTitle className="font-headline">Results</CardTitle>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Truck ID</TableHead>
                            <TableHead>Vendor</TableHead>
                            <TableHead>Program</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {demoResults.map(truck => (
                        <TableRow key={truck.id}>
                            <TableCell className="font-medium font-code">{truck.id}</TableCell>
                            <TableCell>{truck.vendor}</TableCell>
                            <TableCell>{truck.program}</TableCell>
                            <TableCell className="text-right">
                               <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button variant="outline" size="sm" disabled>View</Button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>Viewing truck details is coming soon.</p>
                                    </TooltipContent>
                                </Tooltip>
                               </TooltipProvider>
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
