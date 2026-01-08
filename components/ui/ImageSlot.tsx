'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ImageIcon } from 'lucide-react';

interface ImageSlotProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  placeholderTitle?: string;
  placeholderText?: string;
  priority?: boolean;
}

export default function ImageSlot({
  src,
  alt,
  className = '',
  imageClassName = 'object-cover',
  fill = false,
  width,
  height,
  placeholderTitle,
  placeholderText,
  priority = false,
}: ImageSlotProps) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div 
        className={`flex flex-col items-center justify-center bg-zinc-900 border border-zinc-800 p-6 text-center overflow-hidden ${fill ? 'w-full h-full' : ''} ${className}`}
        style={!fill && width && height ? { width, height } : {}}
      >
        <ImageIcon className="w-8 h-8 text-zinc-700 mb-2" />
        {placeholderTitle && (
          <div className="text-zinc-400 font-mono text-xs font-medium break-all max-w-full">
            {placeholderTitle}
          </div>
        )}
        {placeholderText && (
          <div className="text-zinc-600 text-[10px] mt-1 max-w-full">
            {placeholderText}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-zinc-900 ${fill ? 'w-full h-full' : ''} ${className}`} style={!fill && width && height ? { width, height } : {}}>
      <Image
        src={src}
        alt={alt}
        fill={fill}
        width={!fill ? width : undefined}
        height={!fill ? height : undefined}
        className={`${imageClassName} transition-opacity duration-500 ${fill ? 'absolute inset-0' : ''}`}
        onError={() => setError(true)}
        priority={priority}
        unoptimized // Ensure it works even without image optimization set up perfectly
      />
    </div>
  );
}
