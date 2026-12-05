import React, { useState } from 'react';
import { Compass } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  maskVariant?: 'default' | 'arch' | 'pill';
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  aspectClass = 'aspect-[16/10]',
  className = '',
  imgClassName = '',
  priority = false,
  maskVariant = 'default',
}) => {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  const maskClass =
    maskVariant === 'arch'
      ? 'rounded-t-[999px] rounded-b-2xl'
      : maskVariant === 'pill'
      ? 'rounded-[999px]'
      : '';

  return (
    <div
      className={`relative overflow-hidden bg-[#F3F4F6] ${aspectClass} ${maskClass} ${className}`}
    >
      {!errored ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={`h-full w-full object-cover transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#F3F4F6] px-4 text-center text-[#CC2E18]">
          <Compass className="h-7 w-7 opacity-65" strokeWidth={1.5} />
          <span className="max-w-xs text-xs font-medium text-[#5A5F66]">{alt}</span>
        </div>
      )}
      {!loaded && !errored && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#F3F4F6] via-[#E5E7EB] to-[#F3F4F6]"
        />
      )}
    </div>
  );
};
