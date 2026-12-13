import React, { useEffect, useState } from 'react';

export function resolvePublicUrl(path) {
  if (!path) return '';
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${path.replace(/^\/+/, '')}`;
}

function Soft3DPlaceholder({ type, alt, className = '' }) {
  switch (type) {
    case 'hogplum-bunch':
      return (
        <svg viewBox="0 0 240 200" className={`w-full h-full select-none drop-shadow-xl ${className}`} role="img" aria-label={alt}>
          <defs>
            <radialGradient id="hp3d" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#BEF264" />
              <stop offset="48%" stopColor="#65A30D" />
              <stop offset="100%" stopColor="#365314" />
            </radialGradient>
          </defs>
          <ellipse cx="82" cy="100" rx="25" ry="33" transform="rotate(-16 82 100)" fill="url(#hp3d)" />
          <ellipse cx="158" cy="100" rx="24" ry="32" transform="rotate(18 158 100)" fill="url(#hp3d)" />
          <ellipse cx="120" cy="116" rx="26" ry="34" fill="url(#hp3d)" />
        </svg>
      );

    case 'hogplum-half-a':
      return (
        <svg viewBox="0 0 140 160" className={`w-full h-full select-none drop-shadow-lg ${className}`} role="img" aria-label={alt}>
          <path d="M90 16 C40 16, 20 52, 20 82 C20 118, 46 144, 90 144 Z" fill="#4D7C0F" />
          <path d="M90 24 C50 24, 32 54, 32 82 C32 112, 52 136, 90 136 Z" fill="#ECFCCB" />
          <ellipse cx="82" cy="82" rx="14" ry="22" fill="#D4A373" />
        </svg>
      );

    case 'hogplum-half-b':
      return (
        <svg viewBox="0 0 140 160" className={`w-full h-full select-none drop-shadow-lg ${className}`} role="img" aria-label={alt}>
          <path d="M50 16 C100 16, 120 52, 120 82 C120 118, 94 144, 50 144 Z" fill="#65A30D" />
          <path d="M50 24 C90 24, 108 54, 108 82 C108 112, 88 136, 50 136 Z" fill="#FEF9C3" />
          <ellipse cx="62" cy="82" rx="11" ry="18" fill="#D9F99D" opacity="0.8" />
        </svg>
      );

    case 'bowl-red':
      return (
        <svg viewBox="0 0 260 180" className={`w-full h-full select-none drop-shadow-xl ${className}`} role="img" aria-label={alt}>
          <path d="M28 74 H232 C226 138, 186 154, 130 154 C74 154, 34 138, 28 74 Z" fill="#9CA3AF" stroke="#E5E7EB" strokeWidth="3" />
          <ellipse cx="130" cy="74" rx="102" ry="28" fill="#D1D5DB" stroke="#F3F4F6" strokeWidth="3" />
          <ellipse cx="130" cy="76" rx="88" ry="21" fill="#991B1B" />
        </svg>
      );

    case 'jar-full':
      return (
        <svg viewBox="0 0 200 250" className={`w-full h-full select-none drop-shadow-2xl ${className}`} role="img" aria-label={alt}>
          <rect x="48" y="16" width="104" height="24" rx="8" fill="#C23B2B" stroke="#7F1D1D" strokeWidth="2.5" />
          <path d="M44 44 Q30 52 30 76 V212 Q30 236 56 236 H144 Q170 236 170 212 V76 Q170 52 156 44 Z" fill="rgba(255,255,255,0.22)" stroke="#F3F4F6" strokeWidth="3" />
          <path d="M36 74 H164 V210 Q164 228 144 228 H56 Q36 228 36 210 Z" fill="#991B1B" />
        </svg>
      );

    case 'upi-qr':
      return (
        <svg viewBox="0 0 120 120" className={`w-full h-full select-none ${className}`} role="img" aria-label={alt}>
          <rect width="120" height="120" rx="10" fill="#FFFFFF" />
          <rect x="12" y="12" width="28" height="28" rx="4" fill="none" stroke="#16100C" strokeWidth="5" />
          <rect x="21" y="21" width="10" height="10" fill="#C23B2B" />
          <rect x="80" y="12" width="28" height="28" rx="4" fill="none" stroke="#16100C" strokeWidth="5" />
          <rect x="89" y="21" width="10" height="10" fill="#C23B2B" />
          <rect x="12" y="80" width="28" height="28" rx="4" fill="none" stroke="#16100C" strokeWidth="5" />
          <rect x="21" y="89" width="10" height="10" fill="#C23B2B" />
          <rect x="52" y="16" width="10" height="10" fill="#16100C" />
          <rect x="52" y="34" width="12" height="10" fill="#16100C" />
          <rect x="16" y="52" width="12" height="10" fill="#16100C" />
          <rect x="34" y="52" width="12" height="10" fill="#16100C" />
          <rect x="54" y="54" width="12" height="12" fill="#4D7C52" />
          <rect x="74" y="52" width="10" height="10" fill="#16100C" />
          <rect x="92" y="52" width="12" height="10" fill="#16100C" />
          <rect x="52" y="74" width="10" height="12" fill="#16100C" />
          <rect x="74" y="76" width="12" height="10" fill="#16100C" />
          <rect x="92" y="74" width="12" height="12" fill="#16100C" />
          <rect x="52" y="94" width="14" height="10" fill="#16100C" />
          <rect x="78" y="94" width="10" height="10" fill="#16100C" />
          <rect x="94" y="94" width="10" height="10" fill="#16100C" />
        </svg>
      );

    default:
      return null;
  }
}

export function OptionalImage({ src, alt, className = '', loading = 'eager' }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) return null;

  return (
    <img
      src={resolvePublicUrl(src)}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function LayeredImage({
  src,
  fallbackType,
  alt,
  className = '',
  loading = 'lazy',
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return <Soft3DPlaceholder type={fallbackType} alt={alt} className={className} />;
  }

  return (
    <img
      src={resolvePublicUrl(src)}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function MediaImage({
  src,
  alt,
  label,
  className = '',
  loading = 'lazy',
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-cocoa via-espresso to-obsidian ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_40%_35%,rgba(229,169,59,0.16),transparent_65%)]"
        />
        {label && (
          <span className="relative z-10 px-6 text-center font-serif text-sm italic text-cream-muted/80">
            {label}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={resolvePublicUrl(src)}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
