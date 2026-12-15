import { cn } from '@/lib/utils';

interface ItalianArtBackdropProps {
  variant?: 'destacados' | 'carta';
  className?: string;
}

/**
 * Artistic sunlit Italian Venetian-plaster (intonaco) & botanical engraving canvas.
 * Evokes warm Tuscan travertine, Mediterranean golden-hour light, classical villa arches,
 * and delicate olive & Limache lemon branch line art — zero harsh borders, zero black heaviness.
 */
export function ItalianArtBackdrop({
  variant = 'destacados',
  className,
}: ItalianArtBackdropProps) {
  const isCarta = variant === 'carta';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden select-none',
        className
      )}
    >
      {/* 1. Base sunlit Venetian lime-wash plaster gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: isCarta
            ? [
                'radial-gradient(ellipse 72% 58% at 18% 12%, rgba(255, 251, 242, 0.96) 0%, rgba(246, 238, 224, 0) 68%)',
                'radial-gradient(ellipse 68% 64% at 86% 18%, rgba(226, 198, 134, 0.24) 0%, rgba(246, 238, 224, 0) 64%)',
                'radial-gradient(ellipse 66% 56% at 82% 88%, rgba(198, 128, 86, 0.16) 0%, rgba(246, 238, 224, 0) 66%)',
                'radial-gradient(ellipse 62% 54% at 14% 86%, rgba(102, 134, 96, 0.13) 0%, rgba(246, 238, 224, 0) 64%)',
                'linear-gradient(180deg, #F8F3E8 0%, #F2E9D8 52%, #EDE2CE 100%)',
              ].join(', ')
            : [
                'radial-gradient(ellipse 68% 58% at 24% 46%, rgba(255, 252, 245, 0.92) 0%, rgba(246, 239, 226, 0) 68%)',
                'radial-gradient(ellipse 58% 62% at 84% 24%, rgba(224, 191, 124, 0.22) 0%, rgba(246, 239, 226, 0) 64%)',
                'radial-gradient(ellipse 62% 56% at 78% 88%, rgba(196, 122, 82, 0.15) 0%, rgba(246, 239, 226, 0) 66%)',
                'radial-gradient(ellipse 54% 52% at 12% 92%, rgba(98, 128, 92, 0.11) 0%, rgba(246, 239, 226, 0) 64%)',
                'linear-gradient(180deg, #F6F0E4 0%, #F3EBDC 50%, #EFE6D5 100%)',
              ].join(', '),
        }}
      />

      {/* 2. Soft diagonal Tuscan afternoon sunbeam filtering across plaster */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(124deg, rgba(255, 250, 238, 0.48) 0%, rgba(255, 248, 230, 0.12) 28%, rgba(255, 248, 230, 0) 52%, rgba(214, 174, 108, 0.08) 82%, rgba(188, 126, 86, 0.08) 100%)',
        }}
      />

      {/* 3. Architectural Tuscan villa arch & soft watercolor fresco washes */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id={`arch-wash-${variant}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D7C3A1" stopOpacity="0.22" />
            <stop offset="65%" stopColor="#E4D4B9" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#F5EFE4" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`arch-side-${variant}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C9A86A" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#F5EFE4" stopOpacity="0" />
          </linearGradient>
          <filter id={`plaster-grain-${variant}`}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.72"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>

        {/* Classical Tuscan colonnade archways bathed in warm mist (pure tonal fills, zero borders) */}
        {isCarta ? (
          <g>
            <path
              d="M 420 900 L 420 340 C 420 175 554 68 720 68 C 886 68 1020 175 1020 340 L 1020 900 Z"
              fill={`url(#arch-wash-${variant})`}
            />
            <path
              d="M -60 900 L -60 400 C -60 250 56 165 190 165 C 324 165 370 250 370 400 L 370 900 Z"
              fill={`url(#arch-side-${variant})`}
              opacity="0.65"
            />
            <path
              d="M 1070 900 L 1070 400 C 1070 250 1186 165 1320 165 C 1454 165 1500 250 1500 400 L 1500 900 Z"
              fill={`url(#arch-side-${variant})`}
              opacity="0.65"
            />
          </g>
        ) : (
          <g>
            <path
              d="M 860 900 L 860 320 C 860 140 1005 32 1175 32 C 1345 32 1490 140 1490 320 L 1490 900 Z"
              fill={`url(#arch-wash-${variant})`}
            />
            <circle cx="340" cy="460" r="350" fill="rgba(255, 252, 245, 0.55)" />
          </g>
        )}

        {/* Delicate Italian botanical olive branch etching — upper left */}
        <g
          fill="none"
          stroke="#6F6046"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={isCarta ? 0.16 : 0.13}
          transform="translate(-18 -14) rotate(8)"
        >
          <path d="M 10 220 C 85 182 156 135 234 94 C 284 68 334 52 392 42" />
          <path d="M 105 168 C 122 126 142 96 178 72" />
          <path d="M 185 120 C 216 134 252 138 294 132" />
          {/* Olive leaves */}
          <path d="M 88 176 C 68 148 74 118 98 106 C 108 130 104 156 88 176 Z" fill="#6F7D56" fillOpacity="0.22" />
          <path d="M 134 146 C 118 118 128 88 156 76 C 164 102 154 130 134 146 Z" fill="#6F7D56" fillOpacity="0.22" />
          <path d="M 164 132 C 194 128 220 142 232 164 C 204 166 178 154 164 132 Z" fill="#6F7D56" fillOpacity="0.22" />
          <path d="M 218 102 C 206 72 222 44 252 38 C 258 66 244 90 218 102 Z" fill="#6F7D56" fillOpacity="0.22" />
          <path d="M 254 84 C 284 82 308 98 318 122 C 290 122 266 108 254 84 Z" fill="#6F7D56" fillOpacity="0.22" />
          <path d="M 308 62 C 304 34 324 14 352 12 C 352 38 334 56 308 62 Z" fill="#6F7D56" fillOpacity="0.22" />
          <path d="M 352 50 C 378 52 400 66 410 86 C 384 84 364 70 352 50 Z" fill="#6F7D56" fillOpacity="0.22" />
          {/* Olives */}
          <ellipse cx="146" cy="176" rx="8.5" ry="11.5" transform="rotate(-18 146 176)" fill="#586342" fillOpacity="0.3" />
          <ellipse cx="268" cy="146" rx="8" ry="11" transform="rotate(14 268 146)" fill="#586342" fillOpacity="0.3" />
          <ellipse cx="236" cy="116" rx="7.5" ry="10" transform="rotate(-10 236 116)" fill="#586342" fillOpacity="0.26" />
        </g>

        {/* Delicate Limache / Amalfi lemon branch botanical engraving — lower right */}
        <g
          fill="none"
          stroke="#7A6542"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={isCarta ? 0.17 : 0.14}
          transform="translate(1060 595)"
        >
          <path d="M 410 295 C 328 242 252 198 172 158 C 118 131 66 112 18 98" />
          <path d="M 244 196 C 216 154 198 122 188 76" />
          <path d="M 162 154 C 134 176 96 196 52 204" />
          {/* Lemon leaves */}
          <path d="M 280 212 C 254 174 264 134 300 118 C 314 156 306 190 280 212 Z" fill="#6C7F52" fillOpacity="0.22" />
          <path d="M 206 172 C 180 132 192 92 228 76 C 242 114 232 150 206 172 Z" fill="#6C7F52" fillOpacity="0.2" />
          <path d="M 136 142 C 98 134 68 152 54 182 C 88 188 120 170 136 142 Z" fill="#6C7F52" fillOpacity="0.2" />
          <path d="M 96 122 C 74 88 86 52 118 38 C 128 72 120 104 96 122 Z" fill="#6C7F52" fillOpacity="0.18" />
          {/* Limache Lemons */}
          <path
            d="M 252 214 C 232 216 218 234 220 256 C 222 278 242 292 264 288 C 286 284 298 264 294 242 C 290 222 272 212 252 214 Z"
            fill="#C9A84C"
            fillOpacity="0.34"
          />
          <path
            d="M 148 168 C 130 172 118 188 122 208 C 126 226 144 238 162 234 C 180 230 190 212 186 194 C 182 176 166 164 148 168 Z"
            fill="#C9A84C"
            fillOpacity="0.3"
          />
          {/* Small citrus blossom */}
          <circle cx="186" cy="74" r="5" fill="#FBF7EE" fillOpacity="0.6" />
          <circle cx="176" cy="70" r="4" />
          <circle cx="196" cy="70" r="4" />
          <circle cx="180" cy="83" r="4" />
          <circle cx="192" cy="83" r="4" />
        </g>

        {/* Fine Venetian lime-wash plaster paper texture */}
        <rect
          width="1440"
          height="900"
          filter={`url(#plaster-grain-${variant})`}
          opacity="0.032"
        />
      </svg>
    </div>
  );
}
