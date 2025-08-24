"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import AppHeader from "@/components/app-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CheckCircle, MonitorSmartphone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const LINES = [
    { value: "Line A", label: "Line A - Create Truck" },
    { value: "Line B", label: "Line B - Find Truck" },
    { value: "Line C", label: "Line C - Receive Target" },
    { value: "Line D", label: "Line D - Receive Sam's" },
    { value: "Line E", label: "Line E - Receive Amazon" },
];
const PROGRAMS = ["Target", "Amazon", "Sam's Club", "Walmart", "Dollar General"];

export default function LineAdminPage() {
  const [deviceId, setDeviceId] = useState<string>("");
  const [selectedLine, setSelectedLine] = useState<string>("");
  const [defaultProgram, setDefaultProgram] = useState<string>("");
  const [savedSettings, setSavedSettings] = useState<{ line: string; program: string } | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    // Generate a pseudo-unique ID for the device/browser session.
    const getDeviceId = () => {
      let id = localStorage.getItem("shipshape_device_id");
      if (!id) {
        id = `DEV-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
        localStorage.setItem("shipshape_device_id", id);
      }
      return id;
    };
    setDeviceId(getDeviceId());

    // Load saved settings for this device
    const savedLine = localStorage.getItem("shipshape_device_line");
    const savedProgram = localStorage.getItem("shipshape_device_program");
    if (savedLine && savedProgram) {
      setSelectedLine(savedLine);
      setDefaultProgram(savedProgram);
      setSavedSettings({ line: savedLine, program: savedProgram });
    }
  }, []);

  const handleSave = () => {
    if (!selectedLine || !defaultProgram) {
        toast({
            variant: "destructive",
            title: "Missing Information",
            description: "Please select both a line and a default program.",
        });
        return;
    }
    localStorage.setItem("shipshape_device_line", selectedLine);
    localStorage.setItem("shipshape_device_program", defaultProgram);
    setSavedSettings({ line: selectedLine, program: defaultProgram });
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      router.push("/dashboard");
    }, 2000); // Navigate after 2 seconds to allow user to see the message
  };
  
  const getLineLabel = (value: string) => {
    return LINES.find(line => line.value === value)?.label || value;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader className="bg-pink-600" />
      <main className="flex-1">
        <div className="container max-w-2xl py-8 mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Device/Line Admin</CardTitle>
              <CardDescription>Bind this device to a line and set its default program.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
               <div className="p-4 border rounded-lg bg-background">
                    <div className="flex items-center gap-3">
                        <MonitorSmartphone className="text-muted-foreground size-8" />
                        <div>
                            <Label>Current Device ID</Label>
                            <p className="font-semibold font-code">{deviceId}</p>
                        </div>
                    </div>
               </div>
                
              {showSuccess && (
                <Alert variant="default" className="bg-green-100 border-green-300 text-green-800">
                  <CheckCircle className="h-4 w-4 !text-green-800" />
                  <AlertTitle>Settings Saved!</AlertTitle>
                  <AlertDescription>
                    This device is now bound to {getLineLabel(savedSettings?.line || '')}. Redirecting...
                  </AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="line-select">Select Line</Label>
                <Select value={selectedLine} onValueChange={setSelectedLine}>
                  <SelectTrigger id="line-select">
                    <SelectValue placeholder="Choose a line..." />
                  </SelectTrigger>
                  <SelectContent>
                    {LINES.map((line) => (
                      <SelectItem key={line.value} value={line.value}>{line.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="program-select">Default Program for Line</Label>
                <Select value={defaultProgram} onValueChange={setDefaultProgram}>
                  <SelectTrigger id="program-select">
                    <SelectValue placeholder="Choose a program..." />
                  </SelectTrigger>
                  <SelectContent>
                    {PROGRAMS.map((program) => (
                      <SelectItem key={program} value={program}>{program}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex justify-end">
                <Button onClick={handleSave}>Save Settings</Button>
              </div>

            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
