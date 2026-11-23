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
      className={`relative overflow-hidden bg-[#FCE8E0] ${aspectClass} ${maskClass} ${className}`}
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
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#FCE8E0] px-4 text-center text-[#C82F1B]">
          <Compass className="h-7 w-7 opacity-65" strokeWidth={1.5} />
          <span className="max-w-xs text-xs font-medium text-[#6B5A55]">{alt}</span>
        </div>
      )}
      {!loaded && !errored && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#FCE8E0] via-[#F4CFC2] to-[#FCE8E0]"
        />
      )}
    </div>
  );
};
