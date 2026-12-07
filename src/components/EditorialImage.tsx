import { useState } from 'react';
import { Film } from 'lucide-react';

interface EditorialImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  ariaHidden?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className = 'w-full h-full object-cover object-center',
  fallbackTitle,
  fallbackSubtitle,
  ariaHidden = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role={ariaHidden ? undefined : 'img'}
        aria-label={ariaHidden ? undefined : alt}
        aria-hidden={ariaHidden || undefined}
        className="w-full h-full bg-light-surface-container-high flex flex-col items-center justify-center p-6 text-center gap-2 border border-light-outline-variant/40"
      >
        <Film className="w-6 h-6 text-light-primary/70" aria-hidden="true" />
        {fallbackTitle && (
          <span className="font-headline italic text-title-lg text-light-on-surface text-balance">
            {fallbackTitle}
          </span>
        )}
        {fallbackSubtitle && (
          <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
            {fallbackSubtitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={ariaHidden ? '' : alt}
      aria-hidden={ariaHidden || undefined}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
