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
  const [creditReason, setCreditReason] = useState('no-credit');
  const [condition, setCondition] = useState('new');
  const [itemBarcode, setItemBarcode] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [lastSubmitted, setLastSubmitted] = useState<ReceivedItem | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const barcodeInputRef = useRef<HTMLInputElement>(null);

  // In-memory store for items to handle re-scans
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
    // Do not reset credit reason or condition to allow for batching similar items.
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
    
    // TODO: Implement offline queue with Background Sync. For now, we use local state.
    const isRescan = !!receivedItems[itemBarcode];
    setReceivedItems(prev => ({ ...prev, [itemBarcode]: newItem }));
    
    setLastSubmitted(newItem);
    setShowSuccess(true);

    console.log('Submitted Item:', newItem, 'to truck:', truckId);

    setTimeout(() => setShowSuccess(false), 2000);

    resetForm();
  }, [itemBarcode, creditReason, condition, photos, receivedItems, truckId, resetForm]);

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
            <AlertTitle>Item {receivedItems[lastSubmitted?.barcode || ''] ? 'Updated' : 'Received'}!</AlertTitle>
            <AlertDescription>
              Barcode: {lastSubmitted?.barcode} - {lastSubmitted?.creditReason !== 'no-credit' ? `Credit (${lastSubmitted?.photos.length} photos)` : 'No Credit'}
            </AlertDescription>
          </Alert>
        )}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-2">
                <Label htmlFor="credit-reason">Credit</Label>
                <Select value={creditReason} onValueChange={setCreditReason}>
                    <SelectTrigger id="credit-reason">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="no-credit">No Credit</SelectItem>
                        <SelectItem value="broken">Broken</SelectItem>
                        <SelectItem value="missing-parts">Missing Parts</SelectItem>
                        <SelectItem value="wrong-item">Wrong Item</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
                <Label htmlFor="condition">Condition</Label>
                <Select value={condition} onValueChange={setCondition} disabled={!requiresCredit}>
                    <SelectTrigger id="condition">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="new">New</SelectItem>
                        <SelectItem value="used-good">Used - Good</SelectItem>
                        <SelectItem value="used-fair">Used - Fair</SelectItem>
                        <SelectItem value="salvage">Salvage</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>
        <div className="space-y-2">
            <Label htmlFor="item-barcode">Item Barcode</Label>
            <Input 
                id="item-barcode"
                ref={barcodeInputRef}
                value={itemBarcode}
                onChange={(e) => setItemBarcode(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Scan item..."
            />
        </div>
        
        {requiresCredit && (
            <div className="p-4 border rounded-lg bg-background space-y-4">
                <h3 className="font-semibold">Credit Evidence</h3>
                <Button type="button" variant="outline" onClick={() => setIsCameraOpen(true)}>
                    <Camera className="mr-2" />
                    {photos.length > 0 ? `Edit Photos (${photos.length})` : 'Open Camera'}
                </Button>
                {photos.length > 0 && (
                     <div className="flex gap-2 flex-wrap">
                        {photos.map((photo, index) => (
                             <Image key={index} src={photo} alt={`Evidence ${index + 1}`} width={80} height={60} className="object-cover rounded" />
                        ))}
                    </div>
                )}
            </div>
        )}

        <div className="flex justify-end">
            {requiresCredit ? (
                <Button type="button" onClick={handleSubmit} disabled={photos.length === 0 || !itemBarcode}>
                    Submit Item for Credit
                </Button>
            ) : (
                <Button type="button" onClick={handleSubmit} disabled={!itemBarcode}>
                    Submit Item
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
