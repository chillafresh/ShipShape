"use client";

import { useState, useRef, useEffect, useCallback, type KeyboardEvent } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Camera, CheckCircle } from "lucide-react";
import CameraOverlay from './camera-overlay';
import Image from 'next/image';
import { useI18n } from '@/context/i18n-context';

interface ReceiveFormProps {
  truckId: string;
  program: string;
}

type ReceivedItem = {
  barcode: string;
  creditReason: string;
  condition: string;
  photos: string[];
};

export default function ReceiveForm({ truckId, program }: ReceiveFormProps) {
  const { t } = useI18n();
  const [creditReason, setCreditReason] = useState('no-credit');
  const [condition, setCondition] = useState('new');
  const [itemBarcode, setItemBarcode] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [lastSubmitted, setLastSubmitted] = useState<ReceivedItem | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const barcodeInputRef = useRef<HTMLInputElement>(null);

  const [receivedItems, setReceivedItems] = useState<Record<string, ReceivedItem>>({});

  const requiresCredit = creditReason !== 'no-credit';

  const focusBarcode = useCallback(() => {
    barcodeInputRef.current?.focus();
    barcodeInputRef.current?.select();
  }, []);

  useEffect(() => {
    focusBarcode();
  }, [focusBarcode]);

  const resetForm = useCallback(() => {
    setItemBarcode('');
    setPhotos([]);
    focusBarcode();
  }, [focusBarcode]);
  
  const handleSubmit = useCallback(() => {
    if (!itemBarcode) return;
    
    const newItem: ReceivedItem = {
      barcode: itemBarcode,
      creditReason,
      condition,
      photos,
    };
    
    setReceivedItems(prev => ({ ...prev, [itemBarcode]: newItem }));
    
    setLastSubmitted(newItem);
    setShowSuccess(true);

    console.log('Submitted Item:', newItem, 'to truck:', truckId);

    setTimeout(() => setShowSuccess(false), 2000);

    resetForm();
  }, [itemBarcode, creditReason, condition, photos, truckId, resetForm]);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (!requiresCredit && itemBarcode) {
        handleSubmit();
      }
    }
  };

  const handlePhotosDone = (capturedPhotos: string[]) => {
    setPhotos(capturedPhotos);
    setIsCameraOpen(false);
    focusBarcode();
  };

  return (
    <>
      <div className="space-y-6">
        {showSuccess && (
          <Alert variant="default" className="bg-green-100 border-green-300 text-green-800">
            <CheckCircle className="h-4 w-4 !text-green-800" />
            <AlertTitle>{t(receivedItems[lastSubmitted?.barcode || ''] ? 'itemUpdated' : 'itemReceived')}!</AlertTitle>
            <AlertDescription>
              {t('barcode')}: {lastSubmitted?.barcode} - {lastSubmitted?.creditReason !== 'no-credit' ? `${t('credit')} (${lastSubmitted?.photos.length} ${t('photos')})` : t('noCredit')}
            </AlertDescription>
          </Alert>
        )}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-2">
                <Label htmlFor="credit-reason">{t('credit')}</Label>
                <Select value={creditReason} onValueChange={setCreditReason}>
                    <SelectTrigger id="credit-reason">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="no-credit">{t('noCredit')}</SelectItem>
                        <SelectItem value="broken">{t('broken')}</SelectItem>
                        <SelectItem value="missing-parts">{t('missingParts')}</SelectItem>
                        <SelectItem value="wrong-item">{t('wrongItem')}</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
                <Label htmlFor="condition">{t('condition')}</Label>
                <Select value={condition} onValueChange={setCondition} disabled={!requiresCredit}>
                    <SelectTrigger id="condition">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="new">{t('new')}</SelectItem>
                        <SelectItem value="used-good">{t('usedGood')}</SelectItem>
                        <SelectItem value="used-fair">{t('usedFair')}</SelectItem>
                        <SelectItem value="salvage">{t('salvage')}</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>
        <div className="space-y-2">
            <Label htmlFor="item-barcode">{t('itemBarcode')}</Label>
            <Input 
                id="item-barcode"
                ref={barcodeInputRef}
                value={itemBarcode}
                onChange={(e) => setItemBarcode(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={t('scanItem')}
            />
        </div>
        
        {requiresCredit && (
            <div className="p-4 border rounded-lg bg-background space-y-4">
                <h3 className="font-semibold">{t('creditEvidence')}</h3>
                <Button type="button" variant="outline" onClick={() => setIsCameraOpen(true)}>
                    <Camera className="mr-2" />
                    {photos.length > 0 ? `${t('editPhotos')} (${photos.length})` : t('openCamera')}
                </Button>
                {photos.length > 0 && (
                     <div className="flex gap-2 flex-wrap">
                        {photos.map((photo, index) => (
                             <Image key={index} src={photo} alt={`${t('evidence')} ${index + 1}`} width={80} height={60} className="object-cover rounded" />
                        ))}
                    </div>
                )}
            </div>
        )}

        <div className="flex justify-end">
            {requiresCredit ? (
                <Button type="button" onClick={handleSubmit} disabled={photos.length === 0 || !itemBarcode}>
                    {t('submitItemForCredit')}
                </Button>
            ) : (
                <Button type="button" onClick={handleSubmit} disabled={!itemBarcode}>
                    {t('submitItem')}
                </Button>
            )}
        </div>
      </div>
      <CameraOverlay 
        isOpen={isCameraOpen}
        onClose={() => {
            setIsCameraOpen(false);
            focusBarcode();
        }}
        onDone={handlePhotosDone}
      />
    </>
  );
}
