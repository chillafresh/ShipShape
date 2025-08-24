
"use client";

import AppHeader from "@/components/app-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useI18n } from "@/context/i18n-context";

export default function ItemDetailsPage({ params }: { params: { id: string, itemId: string } }) {
  const { t } = useI18n();
  // In a real app, you would fetch this data from a server
  const itemDetails = {
    id: params.itemId,
    truckId: params.id,
    credit: t('broken'),
    condition: t('usedFair'),
    notes: t('itemHasLargeCrack'),
    photos: [
      { src: "https://placehold.co/600x400.png", hint: "damaged product" },
      { src: "https://placehold.co/600x400.png", hint: "close up crack" },
      { src: "https://placehold.co/600x400.png", hint: "shipping box" },
    ]
  };

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader className="bg-indigo-600" />
      <main className="flex-1">
        <div className="container max-w-4xl py-8 mx-auto space-y-8">
          <Button variant="outline" asChild>
            <Link href={`/truck/${params.id}`}>
              <ChevronLeft className="mr-2" />
              {t('backToTruck')} {params.id}
            </Link>
          </Button>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">{t('itemDetails')}</CardTitle>
              <CardDescription>
                {t('itemId')}: <span className="font-semibold font-code">{itemDetails.id}</span>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 mb-6 md:grid-cols-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{t('creditReason')}</p>
                  <p className="font-semibold">{itemDetails.credit}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{t('condition')}</p>
                  <p className="font-semibold">{itemDetails.condition}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm font-medium text-muted-foreground">{t('notes')}</p>
                  <p className="font-semibold">{itemDetails.notes}</p>
                </div>
              </div>
              
              <h3 className="mb-4 text-lg font-semibold font-headline">{t('evidencePhotos')}</h3>
              {itemDetails.photos.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                  {itemDetails.photos.map((photo, index) => (
                    <div key={index} className="overflow-hidden border rounded-lg">
                       <Image 
                        src={photo.src}
                        alt={`${t('evidencePhoto')} ${index + 1} ${t('forItem')} ${itemDetails.id}`} 
                        width={600} 
                        height={400} 
                        className="object-cover w-full aspect-video"
                        data-ai-hint={photo.hint}
                       />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">{t('noPhotosCaptured')}</p>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
