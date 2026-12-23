import { useEffect, useState } from 'react';
import { Layers } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function StudioImage({ src, alt, className = '', fallbackLabel, loading = 'lazy' }: StudioImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-studio-dark to-light-primary-container text-on-studio-dark/80 ${className}`}
      >
        <Layers className="w-6 h-6 text-dark-tertiary" aria-hidden="true" />
        {fallbackLabel && (
          <span className="font-label text-label-sm px-3 text-center truncate max-w-full">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={loading}
      decoding="async"
      fetchPriority={loading === 'eager' ? 'high' : 'auto'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
