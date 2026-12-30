import { useState, type ImgHTMLAttributes } from 'react';
import { Compass } from 'lucide-react';

interface SafeImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  fallbackSrc,
  fallbackLabel,
  alt,
  className = '',
  ...props
}: SafeImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [usedFallback, setUsedFallback] = useState(false);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const handleError = () => {
    if (!usedFallback && fallbackSrc && currentSrc !== fallbackSrc) {
      setUsedFallback(true);
      setCurrentSrc(fallbackSrc);
      return;
    }
    setFailed(true);
  };

  if (failed || !currentSrc) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#181B20] via-[#121417] to-[#0B0C0E] text-[#8E95A0] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Compass className="h-7 w-7 text-[#C8A97E]/60 mb-2" strokeWidth={1.3} />
        {fallbackLabel && (
          <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#8E95A0]/80 px-4 text-center">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={handleError}
      onLoad={() => setLoaded(true)}
      className={`transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-80'} ${className}`}
      {...props}
    />
  );
}
