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
import { useI18n } from "@/context/i18n-context";

const LINES = [
    { value: "Line A", labelKey: "lineACreateTruck" },
    { value: "Line B", labelKey: "lineBFindTruck" },
    { value: "Line C", labelKey: "lineCReceiveTarget" },
    { value: "Line D", labelKey: "lineDReceiveSams" },
    { value: "Line E", labelKey: "lineEReceiveAmazon" },
];
const PROGRAMS = ["Target", "Amazon", "Sam's Club", "Walmart", "Dollar General"];

export default function LineAdminPage() {
  const { t } = useI18n();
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
            title: t('missingInformation'),
            description: t('selectLineAndProgram'),
        });
        return;
    }
    localStorage.setItem("shipshape_device_line", selectedLine);
    localStorage.setItem("shipshape_device_program", defaultProgram);
    setSavedSettings({ line: selectedLine, program: defaultProgram });
    setShowSuccess(true);
    toast({
        title: t('settingsSaved'),
        description: `${t('deviceBoundTo')} ${getLineLabel(selectedLine)}.`,
    });
    router.push("/dashboard");
  };
  
  const getLineLabel = (value: string) => {
    const line = LINES.find(line => line.value === value);
    return line ? t(line.labelKey as any) : value;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader className="bg-pink-600" />
      <main className="flex-1">
        <div className="container max-w-2xl py-8 mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">{t('deviceLineAdmin')}</CardTitle>
              <CardDescription>{t('bindDeviceDescription')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
               <div className="p-4 border rounded-lg bg-background">
                    <div className="flex items-center gap-3">
                        <MonitorSmartphone className="text-muted-foreground size-8" />
                        <div>
                            <Label>{t('currentDeviceID')}</Label>
                            <p className="font-semibold font-code">{deviceId}</p>
                        </div>
                    </div>
               </div>
                
              {showSuccess && (
                <Alert variant="default" className="bg-green-100 border-green-300 text-green-800">
                  <CheckCircle className="h-4 w-4 !text-green-800" />
                  <AlertTitle>{t('settingsSaved')}!</AlertTitle>
                  <AlertDescription>
                    {t('deviceBoundTo')} {getLineLabel(savedSettings?.line || '')}. {t('redirecting')}...
                  </AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="line-select">{t('selectLine')}</Label>
                <Select value={selectedLine} onValueChange={setSelectedLine}>
                  <SelectTrigger id="line-select">
                    <SelectValue placeholder={t('chooseALine')} />
                  </SelectTrigger>
                  <SelectContent>
                    {LINES.map((line) => (
                      <SelectItem key={line.value} value={line.value}>{t(line.labelKey as any)}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="program-select">{t('defaultProgramForLine')}</Label>
                <Select value={defaultProgram} onValueChange={setDefaultProgram}>
                  <SelectTrigger id="program-select">
                    <SelectValue placeholder={t('chooseAProgram')} />
                  </SelectTrigger>
                  <SelectContent>
                    {PROGRAMS.map((program) => (
                      <SelectItem key={program} value={program}>{program}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex justify-end">
                <Button onClick={handleSave}>{t('saveSettings')}</Button>
              </div>

            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
