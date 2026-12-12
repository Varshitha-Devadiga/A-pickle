import React, { useState } from 'react';

function PlaceholderIllustration({ type, className = '' }) {
  switch (type) {
    case 'grandma':
      return (
        <svg
          viewBox="0 0 260 320"
          className={`w-full h-full select-none ${className}`}
          role="img"
          aria-label="Illustration of Sharadamma Ajji smiling with her palm open"
        >
          <circle cx="118" cy="148" r="104" fill="#FDEFD9" stroke="#F4A922" strokeWidth="3" strokeDasharray="8 6" />
          <path d="M74 186 C74 172, 162 172, 162 186 L170 236 H66 Z" fill="#174E45" />
          <circle cx="92" cy="196" r="3" fill="#FFF8EC" opacity="0.8" />
          <circle cx="144" cy="195" r="3" fill="#FFF8EC" opacity="0.8" />
          <circle cx="84" cy="215" r="2.8" fill="#A7F3D0" opacity="0.75" />
          <circle cx="150" cy="215" r="2.8" fill="#A7F3D0" opacity="0.75" />
          <path d="M62 298 C64 234, 74 214, 118 214 C160 214, 172 234, 176 298 Z" fill="#C83226" />
          <path d="M74 298 L152 214 L168 218 L104 298 Z" fill="#F4A922" opacity="0.92" />
          <path d="M62 284 H176 V298 H62 Z" fill="#8E1D15" />
          <path d="M97 174 Q118 218 139 174" fill="none" stroke="#F4A922" strokeWidth="2.2" />
          <circle cx="118" cy="204" r="4.5" fill="#F4A922" stroke="#D48806" strokeWidth="1" />
          <circle cx="118" cy="108" r="44" fill="#D1D5DB" stroke="#9CA3AF" strokeWidth="2" />
          <circle cx="118" cy="114" r="39" fill="#D49562" />
          <path
            d="M79 108 C80 72, 112 68, 118 82 C124 68, 156 72, 157 108 C148 88, 128 84, 118 88 C108 84, 88 88, 79 108 Z"
            fill="#E5E7EB"
          />
          <line x1="118" y1="74" x2="118" y2="88" stroke="#9CA3AF" strokeWidth="1.8" />
          <circle cx="118" cy="94" r="4.2" fill="#C83226" />
          <circle cx="104" cy="112" r="3.4" fill="#4A2511" />
          <circle cx="132" cy="112" r="3.4" fill="#4A2511" />
          <path d="M98 104 Q104 100 110 104" fill="none" stroke="#6B7280" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M126 104 Q132 100 138 104" fill="none" stroke="#6B7280" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="94" cy="123" r="5" fill="#C83226" opacity="0.22" />
          <circle cx="142" cy="123" r="5" fill="#C83226" opacity="0.22" />
          <path d="M107 130 Q118 140 129 130" fill="none" stroke="#4A2511" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M78 194 Q64 222 72 246" fill="none" stroke="#D49562" strokeWidth="14" strokeLinecap="round" />
          <path d="M74 186 Q66 202 68 214" fill="none" stroke="#174E45" strokeWidth="18" strokeLinecap="round" />
          <path d="M156 196 Q192 200 220 176" fill="none" stroke="#D49562" strokeWidth="15" strokeLinecap="round" />
          <path d="M154 188 Q170 194 182 195" fill="none" stroke="#174E45" strokeWidth="19" strokeLinecap="round" />
          <ellipse cx="226" cy="174" rx="16" ry="7.5" fill="#D49562" stroke="#B77B49" strokeWidth="1.5" />
          <path d="M236 173 Q246 170 245 166" fill="none" stroke="#D49562" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="202" y1="181" x2="210" y2="191" stroke="#C83226" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="196" y1="184" x2="204" y2="194" stroke="#F4A922" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'hogplum':
      return (
        <svg
          viewBox="0 0 180 140"
          className={`w-full h-full select-none drop-shadow-md ${className}`}
          role="img"
          aria-label="Three small oval green hog plums"
        >
          <defs>
            <linearGradient id="hogPlum1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#84CC16" />
              <stop offset="55%" stopColor="#4D7C0F" />
              <stop offset="100%" stopColor="#EAB308" />
            </linearGradient>
            <linearGradient id="hogPlum2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#65A30D" />
              <stop offset="65%" stopColor="#3F6212" />
              <stop offset="100%" stopColor="#CA8A04" />
            </linearGradient>
          </defs>
          <g transform="translate(52, 56) rotate(-18)">
            <ellipse cx="0" cy="0" rx="22" ry="30" fill="url(#hogPlum2)" stroke="#2D6A3E" strokeWidth="2.5" />
            <path d="M0 -30 Q2 -38 7 -41" fill="none" stroke="#4A2511" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="-7" cy="-10" rx="4" ry="11" fill="rgba(255,255,255,0.32)" />
          </g>
          <g transform="translate(122, 58) rotate(20)">
            <ellipse cx="0" cy="0" rx="21" ry="29" fill="url(#hogPlum1)" stroke="#2D6A3E" strokeWidth="2.5" />
            <path d="M0 -29 Q-2 -37 -6 -40" fill="none" stroke="#4A2511" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="-6" cy="-9" rx="4" ry="10" fill="rgba(255,255,255,0.32)" />
          </g>
          <g transform="translate(88, 86) rotate(4)">
            <ellipse cx="0" cy="0" rx="23" ry="32" fill="url(#hogPlum1)" stroke="#2D6A3E" strokeWidth="2.5" />
            <path d="M0 -32 Q3 -40 8 -42" fill="none" stroke="#4A2511" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="-8" cy="-11" rx="4.5" ry="12" fill="rgba(255,255,255,0.38)" />
          </g>
        </svg>
      );

    case 'plate':
      return (
        <svg
          viewBox="0 0 260 110"
          className={`w-full h-full select-none drop-shadow-md ${className}`}
          role="img"
          aria-label="Plate with kitchen knife"
        >
          {/* Steel plate */}
          <ellipse cx="122" cy="70" rx="98" ry="28" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="3" />
          <ellipse cx="122" cy="68" rx="76" ry="18" fill="#F9FAFB" stroke="#D1D5DB" strokeWidth="2" />
          {/* Kitchen knife resting on plate edge */}
          <g transform="translate(132, 18) rotate(12)">
            <path d="M0 16 L66 10 Q74 18 64 26 L0 24 Z" fill="#D1D5DB" stroke="#6B7280" strokeWidth="2" />
            <rect x="-34" y="14" width="36" height="11" rx="4" fill="#78350F" stroke="#4A2511" strokeWidth="2" />
          </g>
        </svg>
      );

    case 'hogplum-pieces':
      return (
        <svg
          viewBox="0 0 220 130"
          className={`w-full h-full select-none drop-shadow-md ${className}`}
          role="img"
          aria-label="Chopped green hog plum pieces"
        >
          <g transform="translate(26, 40) rotate(-12)">
            <path d="M0 24 Q18 -2 46 12 L34 42 Q12 44 0 24 Z" fill="#ECFCCB" stroke="#4D7C0F" strokeWidth="3.5" />
            <path d="M2 26 Q14 44 34 42" fill="none" stroke="#2D6A3E" strokeWidth="5" strokeLinecap="round" />
          </g>
          <g transform="translate(84, 22) rotate(8)">
            <path d="M4 22 Q28 -4 52 18 L38 48 Q12 46 4 22 Z" fill="#FEF08A" stroke="#4D7C0F" strokeWidth="3.5" />
            <ellipse cx="26" cy="24" rx="8" ry="5" fill="#D97706" opacity="0.55" />
            <path d="M6 24 Q18 46 38 46" fill="none" stroke="#2D6A3E" strokeWidth="5" strokeLinecap="round" />
          </g>
          <g transform="translate(140, 44) rotate(22)">
            <path d="M0 20 Q20 -2 44 14 L30 42 Q10 40 0 20 Z" fill="#D9F99D" stroke="#4D7C0F" strokeWidth="3.5" />
            <path d="M2 22 Q12 40 30 40" fill="none" stroke="#2D6A3E" strokeWidth="4.5" strokeLinecap="round" />
          </g>
          <g transform="translate(76, 70) rotate(-6)">
            <path d="M2 18 Q24 -2 46 14 L34 38 Q12 40 2 18 Z" fill="#FEF9C3" stroke="#4D7C0F" strokeWidth="3.5" />
            <path d="M4 20 Q16 38 34 36" fill="none" stroke="#2D6A3E" strokeWidth="4.5" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'masala':
      return (
        <svg
          viewBox="0 0 220 110"
          className={`w-full h-full select-none drop-shadow-md ${className}`}
          role="img"
          aria-label="Traditional spice masala: chilli powder, mustard, turmeric, rock salt, and oil"
        >
          {/* Chilli powder mound */}
          <path d="M18 76 Q44 36 72 76 Z" fill="#C83226" />
          <circle cx="38" cy="48" r="3" fill="#C83226" />
          <circle cx="52" cy="42" r="2.5" fill="#8E1D15" />
          {/* Turmeric mound */}
          <path d="M68 78 Q94 42 120 78 Z" fill="#F4A922" />
          <circle cx="94" cy="44" r="3" fill="#F4A922" />
          {/* Mustard seeds */}
          <circle cx="132" cy="64" r="4" fill="#4A2511" />
          <circle cx="144" cy="70" r="3.5" fill="#78350F" />
          <circle cx="138" cy="54" r="3.5" fill="#4A2511" />
          <circle cx="152" cy="60" r="4" fill="#78350F" />
          {/* Rock salt crystals */}
          <rect x="166" y="54" width="10" height="10" rx="2" transform="rotate(14 171 59)" fill="#FFFBEB" stroke="#FCD34D" strokeWidth="1.5" />
          <rect x="180" y="64" width="9" height="9" rx="2" transform="rotate(-12 184 68)" fill="#FFFFFF" stroke="#FCD34D" strokeWidth="1.5" />
          {/* Oil droplets */}
          <path d="M110 22 Q117 34 110 40 Q103 34 110 22 Z" fill="#F59E0B" />
          <path d="M74 26 Q80 36 74 41 Q68 36 74 26 Z" fill="#FBBF24" />
        </svg>
      );

    case 'pickle-mix':
      return (
        <svg
          viewBox="0 0 220 130"
          className={`w-full h-full select-none drop-shadow-md ${className}`}
          role="img"
          aria-label="Hog plum pieces coated in crimson pickle masala"
        >
          <ellipse cx="110" cy="84" rx="82" ry="28" fill="#8E1D15" opacity="0.25" />
          <g transform="translate(34, 42) rotate(-10)">
            <path d="M0 24 Q20 -2 50 14 L36 44 Q12 46 0 24 Z" fill="#C83226" stroke="#8E1D15" strokeWidth="3" />
            <path d="M8 24 Q24 10 40 20" fill="none" stroke="#F4A922" strokeWidth="4" strokeLinecap="round" />
          </g>
          <g transform="translate(88, 28) rotate(12)">
            <path d="M0 22 Q24 -4 52 16 L36 48 Q12 46 0 22 Z" fill="#DC2626" stroke="#8E1D15" strokeWidth="3" />
            <ellipse cx="26" cy="24" rx="9" ry="5" fill="#F59E0B" opacity="0.7" />
          </g>
          <g transform="translate(136, 46) rotate(22)">
            <path d="M0 20 Q22 -2 46 14 L32 42 Q10 42 0 20 Z" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="3" />
            <circle cx="20" cy="22" r="2.5" fill="#4A2511" />
            <circle cx="30" cy="28" r="2" fill="#4A2511" />
          </g>
          <g transform="translate(76, 66) rotate(-5)">
            <path d="M0 20 Q22 -2 48 14 L34 40 Q12 42 0 20 Z" fill="#C83226" stroke="#8E1D15" strokeWidth="3" />
            <circle cx="22" cy="22" r="2.5" fill="#FDE68A" />
          </g>
        </svg>
      );

    case 'jar':
      return (
        <svg
          viewBox="0 0 200 250"
          className={`w-full h-full select-none ${className}`}
          role="img"
          aria-label="Empty glass pickle jar"
        >
          <rect x="52" y="34" width="96" height="24" rx="6" fill="rgba(255,255,255,0.55)" stroke="#78350F" strokeWidth="3" />
          <path
            d="M44 58 Q30 66 30 88 V212 Q30 236 56 236 H144 Q170 236 170 212 V88 Q170 66 156 58 Z"
            fill="rgba(255, 255, 255, 0.35)"
            stroke="#78350F"
            strokeWidth="3.5"
          />
          <path d="M46 86 V206" stroke="rgba(255,255,255,0.7)" strokeWidth="5" strokeLinecap="round" />
          <path d="M154 96 V190" stroke="rgba(255,255,255,0.45)" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'jar-full':
      return (
        <svg
          viewBox="0 0 200 250"
          className={`w-full h-full select-none ${className}`}
          role="img"
          aria-label="Finished full glass jar of Ambate Uppinakayi"
        >
          {/* Closed golden lid */}
          <rect x="48" y="16" width="104" height="24" rx="8" fill="#D48806" stroke="#4A2511" strokeWidth="3" />
          <rect x="58" y="20" width="84" height="6" rx="3" fill="#FDE68A" opacity="0.6" />
          {/* Jar glass body */}
          <path
            d="M44 44 Q30 52 30 76 V212 Q30 236 56 236 H144 Q170 236 170 212 V76 Q170 52 156 44 Z"
            fill="#FFF8EC"
            stroke="#78350F"
            strokeWidth="3.5"
          />
          {/* Rich crimson pickle contents */}
          <path
            d="M36 80 H164 V210 Q164 228 144 228 H56 Q36 228 36 210 Z"
            fill="#C83226"
          />
          <rect x="36" y="76" width="128" height="10" fill="#F4A922" opacity="0.85" />
          {/* Visible hog plum & spice chunks */}
          <circle cx="64" cy="116" r="10" fill="#8E1D15" />
          <circle cx="132" cy="128" r="11" fill="#A16207" />
          <circle cx="96" cy="196" r="10" fill="#8E1D15" />
          <circle cx="136" cy="186" r="8" fill="#F4A922" opacity="0.65" />
          <circle cx="62" cy="176" r="9" fill="#991B1B" />
          {/* Specular glass reflection */}
          <path d="M46 66 V206" stroke="rgba(255,255,255,0.65)" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    case 'upi-qr':
      return (
        <svg
          viewBox="0 0 120 120"
          className={`w-full h-full select-none ${className}`}
          role="img"
          aria-label="UPI QR Code placeholder"
        >
          <rect width="120" height="120" rx="12" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
          {/* Finder squares */}
          <rect x="14" y="14" width="28" height="28" rx="4" fill="none" stroke="#4A2511" strokeWidth="5" />
          <rect x="23" y="23" width="10" height="10" fill="#C83226" />
          <rect x="78" y="14" width="28" height="28" rx="4" fill="none" stroke="#4A2511" strokeWidth="5" />
          <rect x="87" y="23" width="10" height="10" fill="#C83226" />
          <rect x="14" y="78" width="28" height="28" rx="4" fill="none" stroke="#4A2511" strokeWidth="5" />
          <rect x="23" y="87" width="10" height="10" fill="#C83226" />
          {/* Data modules */}
          <rect x="54" y="18" width="10" height="10" fill="#4A2511" />
          <rect x="54" y="34" width="10" height="10" fill="#4A2511" />
          <rect x="18" y="54" width="10" height="10" fill="#4A2511" />
          <rect x="34" y="54" width="12" height="10" fill="#4A2511" />
          <rect x="54" y="54" width="12" height="12" fill="#2D6A3E" />
          <rect x="74" y="54" width="10" height="10" fill="#4A2511" />
          <rect x="92" y="54" width="12" height="10" fill="#4A2511" />
          <rect x="54" y="74" width="10" height="12" fill="#4A2511" />
          <rect x="74" y="76" width="12" height="10" fill="#4A2511" />
          <rect x="92" y="74" width="12" height="12" fill="#4A2511" />
          <rect x="54" y="94" width="14" height="10" fill="#4A2511" />
          <rect x="78" y="94" width="10" height="10" fill="#4A2511" />
          <rect x="94" y="94" width="10" height="10" fill="#4A2511" />
        </svg>
      );

    default:
      return (
        <div
          className={`w-full h-full rounded-2xl bg-turmeric/25 border-2 border-dashed border-turmeric flex items-center justify-center text-xs font-semibold text-tamarind/70 p-2 text-center ${className}`}
        >
          {type || 'Illustration'}
        </div>
      );
  }
}

export default function SafeImage({
  src,
  alt,
  fallbackType,
  className = '',
  imgClassName = '',
  style,
  loading = 'lazy',
  onFallback,
}) {
  const [failed, setFailed] = useState(false);

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const resolvedSrc = `${normalizedBase}${src.replace(/^\/+/, '')}`;

  if (failed) {
    return <PlaceholderIllustration type={fallbackType} className={className} />;
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      style={style}
      onError={() => {
        setFailed(true);
        if (onFallback) onFallback();
      }}
      className={`${className} ${imgClassName}`.trim()}
      loading={loading}
      decoding="async"
    />
  );
}
