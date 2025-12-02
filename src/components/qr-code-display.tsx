"use client";

import Image from 'next/image';
import { QrCode } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function QrCodeDisplay() {
  const qrCodeImage = PlaceHolderImages.find((img) => img.id === 'qr-code');

  if (!qrCodeImage) {
    return null;
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="flex items-center gap-2">
          <QrCode className="h-4 w-4" />
          <span>Show QR</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-2">
        <Image
          src={qrCodeImage.imageUrl}
          alt={qrCodeImage.description}
          width={200}
          height={200}
          data-ai-hint={qrCodeImage.imageHint}
        />
      </PopoverContent>
    </Popover>
  );
}