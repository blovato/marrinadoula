import { useState } from 'react';

export default function EditorialImage({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-light-surface-container-low border border-light-outline-variant rounded-md flex flex-col items-center justify-center text-center p-xl min-h-[260px] ${className}`}
      >
        <span className="font-label text-label-sm uppercase text-light-primary tracking-widest mb-sm">
          Photo Placeholder
        </span>
        <p className="font-body text-body-md text-light-on-surface-variant max-w-xs text-pretty">
          {alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={`bg-light-surface-container-low ${className}`}
    />
  );
}
