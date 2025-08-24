"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "./ui/dialog";
import { Camera, RefreshCw, X } from "lucide-react";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";
import { useI18n } from "@/context/i18n-context";

interface CameraOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onDone: (photos: string[]) => void;
}

export default function CameraOverlay({ isOpen, onClose, onDone }: CameraOverlayProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [currentDeviceId, setCurrentDeviceId] = useState<string | undefined>();
  const [capturedPhotos, setCapturedPhotos] = useState<string[]>([]);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const { toast } = useToast();
  const { t } = useI18n();

  const startStream = useCallback(async (deviceId?: string) => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }

    try {
      const newStream = await navigator.mediaDevices.getUserMedia({
        video: { deviceId: deviceId ? { exact: deviceId } : undefined, width: 1280, height: 720 },
      });
      setStream(newStream);
      if (videoRef.current) {
        videoRef.current.srcObject = newStream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      toast({
        variant: "destructive",
        title: t('cameraError'),
        description: t('cameraErrorDescription'),
      });
      onClose();
    }
  }, [stream, toast, onClose, t]);

  useEffect(() => {
    const getDevices = async () => {
      try {
        const availableDevices = await navigator.mediaDevices.enumerateDevices();
        const videoDevices = availableDevices.filter(device => device.kind === "videoinput");
        setDevices(videoDevices);
        if (videoDevices.length > 0 && !currentDeviceId) {
          setCurrentDeviceId(videoDevices[0].deviceId);
        }
      } catch (err) {
        console.error("Error enumerating devices:", err);
      }
    };
    if (isOpen) {
        getDevices();
    }
  }, [isOpen, currentDeviceId]);

  useEffect(() => {
    if (isOpen && currentDeviceId) {
      startStream(currentDeviceId);
    }
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [isOpen, currentDeviceId, startStream, stream]);


  const handleSwitchCamera = () => {
    if (devices.length > 1) {
      const currentIndex = devices.findIndex(device => device.deviceId === currentDeviceId);
      const nextIndex = (currentIndex + 1) % devices.length;
      setCurrentDeviceId(devices[nextIndex].deviceId);
    }
  };

  const handleTakePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext("2d");
      context?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
      const dataUrl = canvas.toDataURL("image/jpeg");
      setCapturedPhotos(prev => [...prev, dataUrl]);
    }
  };
  
  const handleRemovePhoto = (index: number) => {
    setCapturedPhotos(prev => prev.filter((_, i) => i !== index));
  };

  const handleDone = () => {
    onDone(capturedPhotos);
    setCapturedPhotos([]);
    onClose();
  };

  const handleClose = () => {
      setCapturedPhotos([]);
      onClose();
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle className="font-headline">{t('captureEvidence')}</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative col-span-2 aspect-video bg-muted rounded-lg overflow-hidden">
            <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
            <canvas ref={canvasRef} className="hidden" />
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex justify-center gap-2">
              {devices.length > 1 &&
                <Button variant="outline" onClick={handleSwitchCamera}>
                    <RefreshCw className="mr-2" /> {t('switchCamera')}
                </Button>
              }
              <Button onClick={handleTakePhoto} className="flex-1">
                <Camera className="mr-2" /> {t('takePhoto')}
              </Button>
            </div>
            <div className="flex-1 p-2 border rounded-lg bg-background min-h-[100px]">
              <h3 className="mb-2 text-sm font-medium">{t('captured')}: {capturedPhotos.length}</h3>
              {capturedPhotos.length > 0 ? (
                <div className="grid grid-cols-3 gap-2">
                  {capturedPhotos.map((photo, index) => (
                    <div key={index} className="relative group">
                      <Image src={photo} alt={`${t('capture')} ${index + 1}`} width={100} height={75} className="object-cover rounded" />
                      <Button variant="destructive" size="icon" className="absolute top-1 right-1 h-6 w-6 opacity-0 group-hover:opacity-100" onClick={() => handleRemovePhoto(index)}>
                          <X className="size-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">{t('noPhotosTaken')}.</p>
              )}
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={handleClose}>{t('cancel')}</Button>
          <Button onClick={handleDone}>{t('done')}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
