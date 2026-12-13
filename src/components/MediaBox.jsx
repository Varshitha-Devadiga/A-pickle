import React, { forwardRef, useEffect, useState } from 'react';

export function resolvePublicUrl(path) {
  if (!path) return '';
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${path.replace(/^\/+/, '')}`;
}

function Soft3DPlaceholder({ type, alt, className = '' }) {
  switch (type) {
    case 'grandma-hands':
      return (
        <svg viewBox="0 0 320 220" className={`w-full h-full select-none ${className}`} role="img" aria-label={alt}>
          <defs>
            <radialGradient id="skinGlow" cx="45%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#E6AE7C" />
              <stop offset="100%" stopColor="#B87645" />
            </radialGradient>
            <linearGradient id="sareeSleeve" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#26634B" />
              <stop offset="100%" stopColor="#143D2D" />
            </linearGradient>
          </defs>
          {/* Soft studio shadow */}
          <ellipse cx="160" cy="198" rx="115" ry="16" fill="rgba(42,24,16,0.14)" />
          {/* Left & right forearms in green floral sleeves */}
          <path d="M24 205 L95 142 L124 168 L62 215 Z" fill="url(#sareeSleeve)" />
          <path d="M296 205 L225 142 L196 168 L258 215 Z" fill="url(#sareeSleeve)" />
          {/* Cupped hands */}
          <path d="M88 144 C104 122, 134 126, 160 134 C186 126, 216 122, 232 144 C224 176, 194 186, 160 186 C126 186, 96 176, 88 144 Z" fill="url(#skinGlow)" />
          {/* Gold bangles */}
          <ellipse cx="102" cy="162" rx="8" ry="18" transform="rotate(-35 102 162)" fill="none" stroke="#E5A93B" strokeWidth="5" />
          <ellipse cx="218" cy="162" rx="8" ry="18" transform="rotate(35 218 162)" fill="none" stroke="#E5A93B" strokeWidth="5" />
        </svg>
      );

    case 'hogplum-bunch':
      return (
        <svg viewBox="0 0 240 200" className={`w-full h-full select-none drop-shadow-xl ${className}`} role="img" aria-label={alt}>
          <defs>
            <radialGradient id="hp3d" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#BEF264" />
              <stop offset="48%" stopColor="#65A30D" />
              <stop offset="100%" stopColor="#365314" />
            </radialGradient>
            <radialGradient id="hp3dWarm" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#D9F99D" />
              <stop offset="50%" stopColor="#84CC16" />
              <stop offset="100%" stopColor="#4D7C0F" />
            </radialGradient>
          </defs>
          {/* Leaves & branch */}
          <path d="M118 22 Q118 54 96 74 M118 26 Q134 56 148 74 M118 26 L120 82" stroke="#4A2511" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <path d="M114 26 Q76 8 58 32 Q88 48 114 26 Z" fill="#2D6A3E" />
          <path d="M124 28 Q162 12 180 36 Q150 50 124 28 Z" fill="#3F7D4C" />
          {/* 5 studio-lit 3D oval hog plums */}
          <ellipse cx="78" cy="100" rx="25" ry="33" transform="rotate(-16 78 100)" fill="url(#hp3d)" />
          <ellipse cx="162" cy="100" rx="24" ry="32" transform="rotate(18 162 100)" fill="url(#hp3dWarm)" />
          <ellipse cx="100" cy="134" rx="26" ry="34" transform="rotate(-6 100 134)" fill="url(#hp3dWarm)" />
          <ellipse cx="144" cy="134" rx="25" ry="33" transform="rotate(8 144 134)" fill="url(#hp3d)" />
          <ellipse cx="120" cy="96" rx="24" ry="32" fill="url(#hp3dWarm)" />
          {/* Specular highlights */}
          <ellipse cx="112" cy="84" rx="6" ry="12" transform="rotate(-10 112 84)" fill="rgba(255,255,255,0.42)" />
          <ellipse cx="90" cy="122" rx="5" ry="11" transform="rotate(-12 90 122)" fill="rgba(255,255,255,0.36)" />
        </svg>
      );

    case 'hogplum-whole':
      return (
        <svg viewBox="0 0 180 180" className={`w-full h-full select-none drop-shadow-xl ${className}`} role="img" aria-label={alt}>
          <defs>
            <radialGradient id="whole3d" cx="32%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#D9F99D" />
              <stop offset="48%" stopColor="#65A30D" />
              <stop offset="100%" stopColor="#365314" />
            </radialGradient>
          </defs>
          <ellipse cx="64" cy="96" rx="34" ry="46" transform="rotate(-12 64 96)" fill="url(#whole3d)" />
          <ellipse cx="122" cy="98" rx="32" ry="44" transform="rotate(14 122 98)" fill="url(#whole3d)" />
          <ellipse cx="52" cy="78" rx="8" ry="16" transform="rotate(-12 52 78)" fill="rgba(255,255,255,0.4)" />
          <ellipse cx="110" cy="80" rx="7" ry="15" transform="rotate(14 110 80)" fill="rgba(255,255,255,0.4)" />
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

    case 'juice-drop':
      return (
        <svg viewBox="0 0 80 80" className={`w-full h-full select-none ${className}`} role="img" aria-label={alt}>
          <path d="M40 8 C54 28, 64 40, 64 52 A24 24 0 0 1 16 52 C16 40, 26 28, 40 8 Z" fill="#A3E635" opacity="0.85" />
          <ellipse cx="32" cy="48" rx="5" ry="9" fill="rgba(255,255,255,0.55)" />
        </svg>
      );

    case 'spice-chilli':
      return (
        <svg viewBox="0 0 140 120" className={`w-full h-full select-none drop-shadow-lg ${className}`} role="img" aria-label={alt}>
          <defs>
            <radialGradient id="chilliHeap" cx="45%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#7F1D1D" />
            </radialGradient>
          </defs>
          <path d="M18 96 Q70 20 122 96 Z" fill="url(#chilliHeap)" />
          <path d="M22 96 Q50 86 72 96 Q98 88 118 96 Z" fill="#991B1B" />
        </svg>
      );

    case 'spice-mustard':
      return (
        <svg viewBox="0 0 140 120" className={`w-full h-full select-none drop-shadow-lg ${className}`} role="img" aria-label={alt}>
          <circle cx="70" cy="68" r="38" fill="#78350F" opacity="0.2" />
          <circle cx="54" cy="70" r="9" fill="#92400E" />
          <circle cx="72" cy="56" r="10" fill="#B45309" />
          <circle cx="88" cy="72" r="9.5" fill="#78350F" />
          <circle cx="66" cy="82" r="10" fill="#451A03" />
          <circle cx="82" cy="86" r="8" fill="#D97706" />
        </svg>
      );

    case 'spice-turmeric':
      return (
        <svg viewBox="0 0 140 120" className={`w-full h-full select-none drop-shadow-lg ${className}`} role="img" aria-label={alt}>
          <defs>
            <radialGradient id="turmHeap" cx="45%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#B45309" />
            </radialGradient>
          </defs>
          <path d="M20 96 Q70 22 120 96 Z" fill="url(#turmHeap)" />
        </svg>
      );

    case 'spice-salt':
      return (
        <svg viewBox="0 0 140 120" className={`w-full h-full select-none drop-shadow-lg ${className}`} role="img" aria-label={alt}>
          <path d="M22 96 Q70 28 118 96 Z" fill="#F9FAFB" stroke="#E5E7EB" strokeWidth="2" />
          <rect x="54" y="64" width="12" height="12" rx="2" transform="rotate(18 60 70)" fill="#FFFFFF" stroke="#D1D5DB" />
          <rect x="74" y="72" width="10" height="10" rx="2" transform="rotate(-14 79 77)" fill="#FFFFFF" stroke="#D1D5DB" />
        </svg>
      );

    case 'spice-oil':
      return (
        <svg viewBox="0 0 120 140" className={`w-full h-full select-none drop-shadow-lg ${className}`} role="img" aria-label={alt}>
          <rect x="48" y="14" width="24" height="14" rx="4" fill="#78350F" />
          <path d="M48 28 L34 58 V116 Q34 128 48 128 H72 Q86 128 86 116 V58 L72 28 Z" fill="rgba(255,255,255,0.3)" stroke="#E5E7EB" strokeWidth="2.5" />
          <path d="M38 66 H82 V114 Q82 123 72 123 H48 Q38 123 38 114 Z" fill="#F59E0B" opacity="0.88" />
        </svg>
      );

    case 'bowl-cut':
      return (
        <svg viewBox="0 0 260 180" className={`w-full h-full select-none drop-shadow-xl ${className}`} role="img" aria-label={alt}>
          <ellipse cx="130" cy="148" rx="95" ry="18" fill="rgba(0,0,0,0.28)" />
          <path d="M28 74 H232 C226 138, 186 154, 130 154 C74 154, 34 138, 28 74 Z" fill="#9CA3AF" stroke="#E5E7EB" strokeWidth="3" />
          <ellipse cx="130" cy="74" rx="102" ry="28" fill="#D1D5DB" stroke="#F3F4F6" strokeWidth="3" />
          <ellipse cx="130" cy="76" rx="88" ry="21" fill="#3F6212" opacity="0.2" />
          {/* Fresh cut green hog plum pieces */}
          <ellipse cx="96" cy="72" rx="22" ry="13" transform="rotate(-12 96 72)" fill="#BEF264" />
          <ellipse cx="138" cy="68" rx="24" ry="13" transform="rotate(8 138 68)" fill="#ECFCCB" />
          <ellipse cx="166" cy="78" rx="20" ry="12" transform="rotate(20 166 78)" fill="#A3E635" />
          <ellipse cx="114" cy="84" rx="21" ry="11" transform="rotate(-5 114 84)" fill="#D9F99D" />
        </svg>
      );

    case 'bowl-red':
      return (
        <svg viewBox="0 0 260 180" className={`w-full h-full select-none drop-shadow-xl ${className}`} role="img" aria-label={alt}>
          <ellipse cx="130" cy="148" rx="95" ry="18" fill="rgba(0,0,0,0.32)" />
          <path d="M28 74 H232 C226 138, 186 154, 130 154 C74 154, 34 138, 28 74 Z" fill="#9CA3AF" stroke="#E5E7EB" strokeWidth="3" />
          <ellipse cx="130" cy="74" rx="102" ry="28" fill="#D1D5DB" stroke="#F3F4F6" strokeWidth="3" />
          <ellipse cx="130" cy="76" rx="88" ry="21" fill="#991B1B" />
          <ellipse cx="98" cy="72" rx="22" ry="12" transform="rotate(-12 98 72)" fill="#DC2626" />
          <ellipse cx="140" cy="68" rx="24" ry="13" transform="rotate(8 140 68)" fill="#C23B2B" />
          <ellipse cx="164" cy="78" rx="20" ry="12" transform="rotate(18 164 78)" fill="#B91C1C" />
          <ellipse cx="118" cy="82" rx="21" ry="11" fill="#EF4444" opacity="0.85" />
        </svg>
      );

    case 'jar-empty':
      return (
        <svg viewBox="0 0 200 250" className={`w-full h-full select-none drop-shadow-xl ${className}`} role="img" aria-label={alt}>
          <rect x="52" y="34" width="96" height="22" rx="6" fill="rgba(255,255,255,0.35)" stroke="#E5E7EB" strokeWidth="2.5" />
          <path d="M44 56 Q30 66 30 88 V212 Q30 236 56 236 H144 Q170 236 170 212 V88 Q170 66 156 56 Z" fill="rgba(255,255,255,0.18)" stroke="#F3F4F6" strokeWidth="3" />
          <path d="M46 86 V206" stroke="rgba(255,255,255,0.55)" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    case 'jar-full':
      return (
        <svg viewBox="0 0 200 250" className={`w-full h-full select-none drop-shadow-2xl ${className}`} role="img" aria-label={alt}>
          <rect x="48" y="16" width="104" height="24" rx="8" fill="#C23B2B" stroke="#7F1D1D" strokeWidth="2.5" />
          <path d="M44 44 Q30 52 30 76 V212 Q30 236 56 236 H144 Q170 236 170 212 V76 Q170 52 156 44 Z" fill="rgba(255,255,255,0.22)" stroke="#F3F4F6" strokeWidth="3" />
          <path d="M36 74 H164 V210 Q164 228 144 228 H56 Q36 228 36 210 Z" fill="#991B1B" />
          <rect x="36" y="70" width="128" height="10" fill="#E5A93B" opacity="0.85" />
          <circle cx="68" cy="116" r="13" fill="#DC2626" />
          <circle cx="132" cy="128" r="14" fill="#B91C1C" />
          <circle cx="98" cy="176" r="15" fill="#C23B2B" />
          <circle cx="136" cy="192" r="11" fill="#7F1D1D" />
          <path d="M46 66 V206" stroke="rgba(255,255,255,0.55)" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    default:
      return (
        <div
          className={`relative flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-cocoa via-espresso to-obsidian ${className}`}
          role="img"
          aria-label={alt}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_40%_35%,rgba(229,169,59,0.18),transparent_65%)]" />
        </div>
      );
  }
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
  fallbackSrc,
  alt,
  label,
  className = '',
  loading = 'lazy',
}) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setFailed(false);
  }, [src]);

  if (failed || !currentSrc) {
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
          <span className="relative z-10 px-4 text-center font-serif text-sm italic text-cream-muted/75">
            {label}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={resolvePublicUrl(currentSrc)}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => {
        if (fallbackSrc && currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        } else {
          setFailed(true);
        }
      }}
      className={className}
    />
  );
}

export const MediaVideo = forwardRef(function MediaVideo(
  {
    src,
    poster,
    alt,
    className = '',
    autoPlay = false,
    loop = false,
    onUnavailable,
  },
  ref
) {
  const [unavailable, setUnavailable] = useState(false);
  const onUnavailableRef = React.useRef(onUnavailable);
  onUnavailableRef.current = onUnavailable;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setUnavailable(true);
      if (onUnavailableRef.current) onUnavailableRef.current();
    }
  }, []);

  if (unavailable || !src) return null;

  return (
    <video
      ref={ref}
      src={resolvePublicUrl(src)}
      poster={poster ? resolvePublicUrl(poster) : undefined}
      muted
      playsInline
      preload="metadata"
      autoPlay={autoPlay}
      loop={loop}
      aria-label={alt}
      onError={() => {
        setUnavailable(true);
        if (onUnavailableRef.current) onUnavailableRef.current();
      }}
      className={className}
    />
  );
});
