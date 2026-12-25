import { useState } from 'react';

interface BrandLogoProps {
  className?: string;
}

export default function BrandLogo({ className = '' }: BrandLogoProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {!imageFailed && (
        <img
          src="/images/logo.png"
          alt=""
          width={28}
          height={28}
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageFailed(true)}
          className={imageLoaded ? 'h-7 w-7 rounded-md object-contain' : 'hidden'}
        />
      )}
      <span className="font-mono text-[15px] font-semibold tracking-tight sm:text-base">
        <span className="text-muted">dev_</span>
        <span className="text-foreground">webdev</span>
      </span>
    </span>
  );
}
