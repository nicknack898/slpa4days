'use client';

import Image from 'next/image';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export function ProductGallery({ images, title }: { images: string[]; title: string }) {
  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div className="space-y-4">
      <div className="card-surface overflow-hidden bg-brand-cream">
        <Image src={selectedImage} alt={title} width={1200} height={1350} className="aspect-[4/4.5] w-full object-cover" />
      </div>
      <div className="grid grid-cols-4 gap-3">
        {images.map((image) => (
          <button
            key={image}
            type="button"
            onClick={() => setSelectedImage(image)}
            className={cn('focus-ring overflow-hidden rounded-2xl border bg-white', selectedImage === image && 'border-foreground')}
          >
            <Image src={image} alt={`${title} preview`} width={300} height={300} className="aspect-square w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
