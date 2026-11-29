import { useState } from "react";

export default function SmartImage({ src, alt, className = "", fallbackText = "" }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-brand-700 text-xs font-semibold tracking-widest text-white/80 ${className}`}
      >
        {fallbackText}
      </div>
    );
  }

  return (
    <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`object-cover ${className}`} />
  );
}