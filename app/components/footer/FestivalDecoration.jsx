import React from 'react';
import { buildFestiveSceneSvg } from './festiveScenes';

/**
 * Reusable SVG icon motifs for all 20+ festivals.
 * Every graphic is local inline SVG (no external image URLs).
 */
export function MotifSvg({ type, color = '#FDE68A', secondary = '#FB923C', size = 44, className = '' }) {
  const s = size;
  const props = {
    width: s,
    height: s,
    viewBox: '0 0 64 64',
    fill: 'none',
    className,
    'aria-hidden': 'true',
  };

  switch (type) {
    case 'snowflakes':
      return (
        <svg {...props}>
          <g stroke={color} strokeWidth="2.5" strokeLinecap="round">
            <line x1="32" y1="6" x2="32" y2="58" />
            <line x1="6" y1="32" x2="58" y2="32" />
            <line x1="13" y1="13" x2="51" y2="51" />
            <line x1="51" y1="13" x2="13" y2="51" />
            <polyline points="26,13 32,19 38,13" />
            <polyline points="26,51 32,45 38,51" />
            <polyline points="13,26 19,32 13,38" />
            <polyline points="51,26 45,32 51,38" />
            <circle cx="32" cy="32" r="5" fill={color} fillOpacity="0.25" />
          </g>
        </svg>
      );

    case 'trees':
      return (
        <svg {...props}>
          <polygon points="32,8 16,28 48,28" fill="#16A34A" fillOpacity="0.9" stroke={secondary} strokeWidth="1.5" />
          <polygon points="32,19 12,42 52,42" fill="#15803D" fillOpacity="0.92" stroke={secondary} strokeWidth="1.5" />
          <polygon points="32,31 9,53 55,53" fill="#166534" stroke={secondary} strokeWidth="1.5" />
          <rect x="28" y="53" width="8" height="7" rx="1" fill="#78350F" />
          <circle cx="32" cy="7" r="3.5" fill={secondary} />
          <circle cx="24" cy="36" r="2.2" fill="#EF4444" />
          <circle cx="39" cy="39" r="2.2" fill={secondary} />
          <circle cx="22" cy="48" r="2.3" fill={secondary} />
          <circle cx="42" cy="47" r="2.2" fill="#F8FAFC" />
        </svg>
      );

    case 'gifts':
      return (
        <svg {...props}>
          <rect x="12" y="26" width="40" height="30" rx="3" fill={color} fillOpacity="0.28" stroke={color} strokeWidth="2.4" />
          <rect x="9" y="19" width="46" height="9" rx="2" fill={color} fillOpacity="0.4" stroke={color} strokeWidth="2.2" />
          <rect x="29" y="19" width="6" height="37" fill={secondary} />
          <rect x="12" y="37" width="40" height="5" fill={secondary} />
          <path d="M32 19C26 9 16 11 20 19H32ZM32 19C38 9 48 11 44 19H32Z" fill={secondary} fillOpacity="0.85" />
        </svg>
      );

    case 'diyas':
      return (
        <svg {...props}>
          <ellipse cx="32" cy="20" rx="8" ry="12" fill="#FDE047" fillOpacity="0.28" />
          <path d="M32 8C37 16 39 22 32 28C25 22 27 16 32 8Z" fill="#FB923C" />
          <path d="M32 14C34.5 19 35.5 22.5 32 26C28.5 22.5 29.5 19 32 14Z" fill="#FEF08A" />
          <path d="M10 34C10 47 20 55 32 55C44 55 54 47 54 34H10Z" fill={secondary} stroke={color} strokeWidth="2" />
          <ellipse cx="32" cy="34" rx="22" ry="6" fill={color} fillOpacity="0.35" stroke={color} strokeWidth="2" />
          <path d="M18 44Q32 52 46 44" stroke={color} strokeWidth="2" strokeLinecap="round" fill="none" />
          <circle cx="23" cy="40" r="1.8" fill="#FEF08A" />
          <circle cx="32" cy="43" r="1.8" fill="#FEF08A" />
          <circle cx="41" cy="40" r="1.8" fill="#FEF08A" />
        </svg>
      );

    case 'rangoli':
      return (
        <svg {...props}>
          <g transform="translate(32,32)">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-16"
                rx="6"
                ry="11"
                fill={deg % 90 === 0 ? color : secondary}
                fillOpacity="0.65"
                stroke={color}
                strokeWidth="1.2"
                transform={`rotate(${deg})`}
              />
            ))}
            <circle cx="0" cy="0" r="9" fill={secondary} stroke={color} strokeWidth="2" />
            <circle cx="0" cy="0" r="4" fill="#FEF9C3" />
          </g>
        </svg>
      );

    case 'hearts':
      return (
        <svg {...props}>
          <path
            d="M32 54C32 54 10 40 10 23.5C10 16.2 15.8 11 22.5 11C26.7 11 30.2 13.3 32 16.6C33.8 13.3 37.3 11 41.5 11C48.2 11 54 16.2 54 23.5C54 40 32 54 32 54Z"
            fill={color}
            fillOpacity="0.72"
            stroke={secondary}
            strokeWidth="2"
          />
          <path d="M20 20C21.5 17 24.5 16 26.5 16.8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" fill="none" strokeOpacity="0.75" />
        </svg>
      );

    case 'roses':
      return (
        <svg {...props}>
          <path d="M32 36V58" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
          <path d="M32 48C25 46 21 42 21 38C26 39 30 42 32 48Z" fill="#22C55E" />
          <path d="M32 52C39 49 43 45 43 41C38 42 34 45 32 52Z" fill="#16A34A" />
          <circle cx="32" cy="24" r="14" fill={color} fillOpacity="0.82" />
          <path d="M24 23C24 18 29 14 34 15C39 16 41 21 39 26C37 31 30 33 26 29C23 26 25 21 29 20C33 19 36 22 35 25" stroke={secondary} strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'stars':
      return (
        <svg {...props}>
          <path
            d="M32 6L38.2 23.5L56 24.2L42 35.4L46.8 53L32 42.7L17.2 53L22 35.4L8 24.2L25.8 23.5L32 6Z"
            fill={color}
            fillOpacity="0.75"
            stroke={secondary}
            strokeWidth="1.6"
          />
          <circle cx="32" cy="30" r="3" fill="#FFFFFF" fillOpacity="0.8" />
        </svg>
      );

    case 'pumpkins':
      return (
        <svg {...props}>
          <path d="M32 10C32 10 35 13 34 19" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="22" cy="38" rx="12" ry="16" fill="#C2410C" stroke={color} strokeWidth="1.6" />
          <ellipse cx="42" cy="38" rx="12" ry="16" fill="#C2410C" stroke={color} strokeWidth="1.6" />
          <ellipse cx="32" cy="38" rx="13" ry="17" fill={color} stroke="#9A3412" strokeWidth="1.4" />
          <polygon points="24,33 28,29 30,35" fill="#FEF08A" />
          <polygon points="40,33 36,29 34,35" fill="#FEF08A" />
          <path d="M22 44L26 47L29 44L32 47L35 44L38 47L42 44" stroke="#FEF08A" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'bats':
      return (
        <svg {...props}>
          <path
            d="M32 25C28 21 26 17 26 17L28 24C21 20 12 20 4 27C10 29 12 34 13 38C17 34 21 35 24 39C27 36 30 37 32 41C34 37 37 36 40 39C43 35 47 34 51 38C52 34 54 29 60 27C52 20 43 20 36 24L38 17C38 17 36 21 32 25Z"
            fill={secondary}
            fillOpacity="0.88"
            stroke={color}
            strokeWidth="1.2"
          />
          <circle cx="29.5" cy="29" r="1.4" fill="#FEF08A" />
          <circle cx="34.5" cy="29" r="1.4" fill="#FEF08A" />
        </svg>
      );

    case 'lanterns':
      return (
        <svg {...props}>
          <line x1="32" y1="4" x2="32" y2="14" stroke={color} strokeWidth="2.2" />
          <rect x="24" y="13" width="16" height="5" rx="1.5" fill={color} />
          <ellipse cx="32" cy="33" rx="16" ry="17" fill="#DC2626" fillOpacity="0.85" stroke={color} strokeWidth="2" />
          <ellipse cx="32" cy="33" rx="8" ry="17" stroke={color} strokeWidth="1.5" fill="none" strokeOpacity="0.7" />
          <ellipse cx="32" cy="33" rx="5" ry="6" fill="#FEF08A" fillOpacity="0.55" />
          <rect x="25" y="48" width="14" height="4" rx="1" fill={color} />
          <line x1="32" y1="52" x2="32" y2="61" stroke={color} strokeWidth="2.2" />
          <line x1="28" y1="52" x2="27" y2="59" stroke={secondary} strokeWidth="1.6" />
          <line x1="36" y1="52" x2="37" y2="59" stroke={secondary} strokeWidth="1.6" />
        </svg>
      );

    case 'flowers':
      return (
        <svg {...props}>
          <g transform="translate(32,32)">
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-14"
                rx="8"
                ry="12"
                fill={color}
                fillOpacity="0.75"
                stroke={secondary}
                strokeWidth="1.2"
                transform={`rotate(${deg})`}
              />
            ))}
            <circle cx="0" cy="0" r="7" fill="#FDE047" stroke={secondary} strokeWidth="1.5" />
          </g>
        </svg>
      );

    case 'lotus':
      return (
        <svg {...props}>
          <path d="M32 10C40 22 42 35 32 45C22 35 24 22 32 10Z" fill={secondary} fillOpacity="0.85" stroke={color} strokeWidth="1.6" />
          <path d="M18 19C28 24 33 34 32 45C21 43 14 32 18 19Z" fill={color} fillOpacity="0.75" stroke={color} strokeWidth="1.4" />
          <path d="M46 19C36 24 31 34 32 45C43 43 50 32 46 19Z" fill={color} fillOpacity="0.75" stroke={color} strokeWidth="1.4" />
          <path d="M8 31C18 30 28 36 32 46C20 48 11 42 8 31Z" fill={secondary} fillOpacity="0.65" />
          <path d="M56 31C46 30 36 36 32 46C44 48 53 42 56 31Z" fill={secondary} fillOpacity="0.65" />
          <path d="M14 50Q32 58 50 50" stroke={color} strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'confetti':
      return (
        <svg {...props}>
          <rect x="10" y="14" width="10" height="5" rx="2" fill={color} transform="rotate(28 15 16)" />
          <rect x="38" y="12" width="12" height="5" rx="2" fill={secondary} transform="rotate(-32 44 14)" />
          <circle cx="28" cy="28" r="3.5" fill={color} />
          <polygon points="48,34 55,40 46,45" fill="#F472B6" />
          <rect x="14" y="42" width="11" height="5" rx="2" fill="#34D399" transform="rotate(-20 19 44)" />
          <circle cx="35" cy="49" r="3" fill={secondary} />
          <path d="M22 10Q28 16 22 22" stroke={secondary} strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'fireworks':
      return (
        <svg {...props}>
          <g transform="translate(32,32)">
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, idx) => (
              <line
                key={deg}
                x1="0"
                y1="-7"
                x2="0"
                y2={idx % 2 === 0 ? '-25' : '-18'}
                stroke={idx % 2 === 0 ? color : secondary}
                strokeWidth={idx % 2 === 0 ? '2.4' : '1.8'}
                strokeLinecap="round"
                transform={`rotate(${deg})`}
              />
            ))}
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <circle key={deg} cx="0" cy="-27" r="2.2" fill="#FFFFFF" transform={`rotate(${deg})`} />
            ))}
            <circle cx="0" cy="0" r="3.5" fill={color} />
          </g>
        </svg>
      );

    case 'crescent':
      return (
        <svg {...props}>
          <path
            d="M42 12A20 20 0 1 0 50 45A16 16 0 1 1 42 12Z"
            fill={color}
            fillOpacity="0.9"
          />
          <path
            d="M46 18L48 23L53 23.5L49 27L50.5 32L46 29L41.5 32L43 27L39 23.5L44 23L46 18Z"
            fill={secondary}
          />
          <circle cx="38" cy="14" r="1.8" fill={color} />
        </svg>
      );

    case 'geometric':
      return (
        <svg {...props}>
          <g transform="translate(32,32)">
            <rect x="-18" y="-18" width="36" height="36" fill="none" stroke={color} strokeWidth="2" />
            <rect x="-18" y="-18" width="36" height="36" fill="none" stroke={color} strokeWidth="2" transform="rotate(45)" />
            <circle cx="0" cy="0" r="10" fill="none" stroke={secondary} strokeWidth="2" />
            <circle cx="0" cy="0" r="3.5" fill={color} />
          </g>
        </svg>
      );

    case 'leaves':
      return (
        <svg {...props}>
          <path
            d="M32 8L36 22L46 18L42 29L54 32L40 39L43 46L32 42L21 46L24 39L10 32L22 29L18 18L28 22L32 8Z"
            fill={color}
            fillOpacity="0.86"
            stroke={secondary}
            strokeWidth="1.6"
          />
          <line x1="32" y1="22" x2="32" y2="57" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'eggs':
      return (
        <svg {...props}>
          <ellipse cx="32" cy="34" rx="18" ry="23" fill={color} fillOpacity="0.3" stroke={color} strokeWidth="2.4" />
          <path d="M16 28Q24 22 32 28T48 28" stroke={secondary} strokeWidth="3" fill="none" />
          <path d="M15 39Q24 34 32 39T49 39" stroke={color} strokeWidth="3" fill="none" />
          <circle cx="24" cy="20" r="2.3" fill={secondary} />
          <circle cx="39" cy="20" r="2.3" fill={secondary} />
          <circle cx="32" cy="48" r="2.6" fill={secondary} />
        </svg>
      );

    case 'shamrocks':
      return (
        <svg {...props}>
          <circle cx="32" cy="18" r="10" fill={color} fillOpacity="0.88" />
          <circle cx="20" cy="30" r="10" fill={color} fillOpacity="0.88" />
          <circle cx="44" cy="30" r="10" fill={color} fillOpacity="0.88" />
          <path d="M32 32C32 44 35 52 40 57" stroke={secondary} strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <circle cx="32" cy="27" r="3" fill={secondary} fillOpacity="0.8" />
        </svg>
      );

    case 'rakhi':
      return (
        <svg {...props}>
          <path d="M4 32H18M46 32H60" stroke={secondary} strokeWidth="3.5" strokeDasharray="4 3" strokeLinecap="round" />
          <circle cx="32" cy="32" r="15" fill={color} fillOpacity="0.85" stroke={secondary} strokeWidth="2.4" />
          <circle cx="32" cy="32" r="9" fill="#FEF3C7" stroke={secondary} strokeWidth="1.8" />
          <circle cx="32" cy="32" r="4" fill={color} />
          <circle cx="14" cy="32" r="3" fill={secondary} />
          <circle cx="50" cy="32" r="3" fill={secondary} />
        </svg>
      );

    case 'tricolor':
      return (
        <svg {...props}>
          <path d="M8 22Q32 10 56 22" stroke="#FF9933" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M8 32Q32 20 56 32" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M8 42Q32 30 56 42" stroke="#138808" strokeWidth="6" strokeLinecap="round" fill="none" />
          <circle cx="32" cy="27" r="6" fill="none" stroke="#1E3A8A" strokeWidth="1.8" />
          {[0, 30, 60, 90, 120, 150].map((deg) => (
            <line key={deg} x1="32" y1="21" x2="32" y2="33" stroke="#1E3A8A" strokeWidth="1" transform={`rotate(${deg} 32 27)`} />
          ))}
        </svg>
      );

    case 'garba':
      return (
        <svg {...props}>
          <path d="M4 16Q32 42 60 16" stroke={color} strokeWidth="2.4" fill="none" />
          {[14, 32, 50].map((x, idx) => (
            <g key={x}>
              <circle cx={x} cy={idx === 1 ? 30 : 23} r={idx === 1 ? 8 : 6} fill={idx === 1 ? secondary : color} fillOpacity="0.88" stroke="#FFFFFF" strokeWidth="1.2" />
              <path d={`M${x - 4} ${idx === 1 ? 42 : 33} L${x} ${idx === 1 ? 52 : 42} L${x + 4} ${idx === 1 ? 42 : 33} Z`} fill={color} />
            </g>
          ))}
        </svg>
      );

    case 'clouds':
      return (
        <svg {...props}>
          <path
            d="M14 42H48A10 10 0 0 0 46 22A14 14 0 0 0 20 26A9 9 0 0 0 14 42Z"
            fill="none"
            stroke={color}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M22 36C24 31 31 31 33 35" stroke={secondary} strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'sale':
      return (
        <svg {...props}>
          <polygon points="32,4 40,18 56,14 48,28 60,38 44,44 46,59 32,50 18,59 20,44 4,38 16,28 8,14 24,18" fill={color} fillOpacity="0.88" />
          <text x="32" y="37" textAnchor="middle" fill="#09090B" fontSize="13" fontWeight="800" fontFamily="Poppins, Arial, sans-serif">
            SALE
          </text>
        </svg>
      );

    case 'splashes':
      return (
        <svg {...props}>
          <circle cx="24" cy="30" r="14" fill="#EC4899" fillOpacity="0.65" />
          <circle cx="40" cy="26" r="12" fill="#22D3EE" fillOpacity="0.62" />
          <circle cx="34" cy="40" r="11" fill="#FACC15" fillOpacity="0.7" />
          <circle cx="14" cy="14" r="4" fill="#A855F7" fillOpacity="0.8" />
          <circle cx="52" cy="16" r="3.5" fill="#4ADE80" fillOpacity="0.8" />
          <circle cx="50" cy="48" r="4" fill="#FB923C" fillOpacity="0.8" />
        </svg>
      );

    case 'menorah':
      return (
        <svg {...props}>
          <g stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="32" y1="16" x2="32" y2="54" />
            <path d="M12 24C12 36 21 40 32 40C43 40 52 36 52 24" />
            <path d="M18 24C18 33 24 36 32 36C40 36 46 33 46 24" />
            <path d="M24 24C24 30 27.5 32 32 32C36.5 32 40 30 40 24" />
            <line x1="22" y1="54" x2="42" y2="54" strokeWidth="3" />
            <line x1="26" y1="50" x2="38" y2="50" strokeWidth="2.4" />
          </g>
          {[12, 18, 24, 32, 40, 46, 52].map((x) => (
            <g key={x}>
              <line x1={x} y1={x === 32 ? 11 : 17} x2={x} y2={x === 32 ? 17 : 24} stroke={secondary} strokeWidth="2.2" strokeLinecap="round" />
              <path
                d={`M${x} ${x === 32 ? 5 : 11}C${x + 2.2} ${x === 32 ? 8 : 14} ${x + 2} ${x === 32 ? 11 : 17} ${x} ${x === 32 ? 12 : 18}C${x - 2} ${x === 32 ? 11 : 17} ${x - 2.2} ${x === 32 ? 8 : 14} ${x} ${x === 32 ? 5 : 11}Z`}
                fill="#FEF08A"
                stroke="#F59E0B"
                strokeWidth="0.6"
              />
            </g>
          ))}
        </svg>
      );

    default:
      return null;
  }
}

/**
 * Subtle decorative background pattern overlay tailored per festival.
 */
export function FestivalBackgroundPattern({ variant, accent = '#FDE68A', secondary = '#FFFFFF' }) {
  if (!variant || variant === 'none') return null;

  const patternId = `ff-pat-${variant}-${accent.replace(/[^a-zA-Z0-9]/g, '')}`;

  if (variant === 'splashes') {
    return (
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30" aria-hidden="true">
        <circle cx="8%" cy="22%" r="72" fill="#22D3EE" />
        <circle cx="92%" cy="18%" r="88" fill="#FACC15" />
        <circle cx="78%" cy="85%" r="64" fill="#EC4899" />
        <circle cx="24%" cy="90%" r="58" fill="#4ADE80" />
        <circle cx="52%" cy="12%" r="44" fill="#FB923C" />
      </svg>
    );
  }

  if (variant === 'mandala' || variant === 'lotus') {
    return (
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.11]" aria-hidden="true" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(720, 160)" stroke={accent} fill="none" strokeWidth="1.5">
          {[40, 75, 110, 145, 180].map((r) => (
            <circle key={r} cx="0" cy="0" r={r} strokeDasharray={r % 2 === 0 ? '6 6' : undefined} />
          ))}
          {Array.from({ length: 16 }).map((_, i) => (
            <ellipse key={i} cx="0" cy="-95" rx="18" ry="45" transform={`rotate(${i * 22.5})`} />
          ))}
        </g>
        <g transform="translate(60, 260)" stroke={accent} fill="none" strokeWidth="1.4">
          {[35, 68, 100].map((r) => (
            <circle key={r} cx="0" cy="0" r={r} />
          ))}
        </g>
      </svg>
    );
  }

  if (variant === 'chakra-subtle') {
    return (
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.07]" aria-hidden="true" viewBox="0 0 800 300" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(400, 150)" stroke="#1E3A8A" fill="none">
          <circle cx="0" cy="0" r="105" strokeWidth="4" />
          <circle cx="0" cy="0" r="18" strokeWidth="3" />
          {Array.from({ length: 24 }).map((_, i) => (
            <line key={i} x1="0" y1="-18" x2="0" y2="-105" strokeWidth="1.8" transform={`rotate(${i * 15})`} />
          ))}
        </g>
      </svg>
    );
  }

  if (variant === 'sale-grid') {
    return (
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.12]" aria-hidden="true">
        <defs>
          <pattern id={patternId} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke={accent} strokeWidth="0.9" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    );
  }

  if (variant === 'islamic-geo') {
    return (
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.09]" aria-hidden="true">
        <defs>
          <pattern id={patternId} width="56" height="56" patternUnits="userSpaceOnUse">
            <rect x="14" y="14" width="28" height="28" fill="none" stroke={accent} strokeWidth="1.2" />
            <rect x="14" y="14" width="28" height="28" fill="none" stroke={accent} strokeWidth="1.2" transform="rotate(45 28 28)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    );
  }

  if (variant === 'pinstripe') {
    return (
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.08]" aria-hidden="true">
        <defs>
          <pattern id={patternId} width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="24" stroke={accent} strokeWidth="1.2" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    );
  }

  if (variant === 'dots' || variant === 'clover') {
    return (
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.12]" aria-hidden="true">
        <defs>
          <pattern id={patternId} width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="8" cy="8" r="2.2" fill={accent} />
            <circle cx="24" cy="24" r="1.8" fill={secondary} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    );
  }

  if (variant === 'cobweb') {
    return (
      <svg className="absolute top-0 right-0 w-44 h-44 pointer-events-none opacity-25" viewBox="0 0 160 160" aria-hidden="true">
        <g stroke={accent} fill="none" strokeWidth="1.2">
          <line x1="160" y1="0" x2="0" y2="0" />
          <line x1="160" y1="0" x2="10" y2="65" />
          <line x1="160" y1="0" x2="50" y2="120" />
          <line x1="160" y1="0" x2="110" y2="155" />
          <line x1="160" y1="0" x2="160" y2="160" />
          <path d="M125 0Q120 20 160 35" />
          <path d="M90 0Q82 40 160 72" />
          <path d="M52 0Q48 64 160 112" />
        </g>
      </svg>
    );
  }

  if (variant === 'arch') {
    return (
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.09]" aria-hidden="true" viewBox="0 0 900 320" preserveAspectRatio="xMidYMid slice">
        <path d="M120 320V160Q120 60 220 60Q320 60 320 160V320" fill="none" stroke={accent} strokeWidth="2" />
        <path d="M350 320V150Q350 35 450 35Q550 35 550 150V320" fill="none" stroke={accent} strokeWidth="2.4" />
        <path d="M580 320V160Q580 60 680 60Q780 60 780 160V320" fill="none" stroke={accent} strokeWidth="2" />
      </svg>
    );
  }

  // Fallback subtle festive radial glow for snowdrift, hearts, starburst, garba, sunburst, floral, harvest, clouds
  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background: `radial-gradient(ellipse at 12% 10%, ${accent}22 0%, transparent 45%), radial-gradient(ellipse at 88% 92%, ${accent}1c 0%, transparent 50%)`,
      }}
      aria-hidden="true"
    />
  );
}

/**
 * Top decorative border style for the footer container.
 */
export function FestivalBorder({ style = 'solid', color = '#FDE68A' }) {
  if (!style || style === 'none') return null;

  if (style === 'tricolor') {
    return (
      <div className="w-full h-2.5 flex shrink-0" aria-hidden="true">
        <div className="flex-1 bg-[#FF9933]" />
        <div className="flex-1 bg-white" />
        <div className="flex-1 bg-[#138808]" />
      </div>
    );
  }

  if (style === 'diagonal') {
    return (
      <div
        className="w-full h-2.5 shrink-0"
        style={{
          backgroundImage: `repeating-linear-gradient(-45deg, ${color}, ${color} 10px, transparent 10px, transparent 20px)`,
        }}
        aria-hidden="true"
      />
    );
  }

  if (style === 'scallop') {
    return (
      <div
        className="w-full h-3 shrink-0"
        style={{
          backgroundImage: `radial-gradient(circle at 12px 12px, transparent 10px, ${color} 10.5px, ${color} 13px, transparent 13.5px)`,
          backgroundSize: '24px 12px',
          opacity: 0.78,
        }}
        aria-hidden="true"
      />
    );
  }

  if (style === 'zigzag') {
    return (
      <div className="w-full h-3 shrink-0 overflow-hidden" aria-hidden="true">
        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 120 12">
          <polyline
            points="0,10 6,2 12,10 18,2 24,10 30,2 36,10 42,2 48,10 54,2 60,10 66,2 72,10 78,2 84,10 90,2 96,10 102,2 108,10 114,2 120,10"
            fill="none"
            stroke={color}
            strokeWidth="2.2"
          />
        </svg>
      </div>
    );
  }

  if (style === 'garland') {
    return (
      <div className="w-full flex items-center justify-around px-3 py-1.5 border-t border-white/15 shrink-0" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className="w-2.5 h-2.5 rounded-full shadow-sm"
            style={{
              backgroundColor: i % 3 === 0 ? color : i % 3 === 1 ? '#FB923C' : '#FEF9C3',
              boxShadow: `0 0 8px ${color}`,
            }}
          />
        ))}
      </div>
    );
  }

  if (style === 'ornate') {
    return (
      <div className="w-full flex items-center shrink-0" aria-hidden="true">
        <div className="flex-1 h-[2px]" style={{ backgroundColor: color, opacity: 0.75 }} />
        <div className="px-2 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rotate-45 inline-block" style={{ backgroundColor: color }} />
          <span className="w-2.5 h-2.5 rotate-45 inline-block" style={{ backgroundColor: color }} />
          <span className="w-1.5 h-1.5 rotate-45 inline-block" style={{ backgroundColor: color }} />
        </div>
        <div className="flex-1 h-[2px]" style={{ backgroundColor: color, opacity: 0.75 }} />
      </div>
    );
  }

  if (style === 'double') {
    return (
      <div className="w-full h-2 border-t-2 border-b-2 shrink-0" style={{ borderColor: color, opacity: 0.85 }} aria-hidden="true" />
    );
  }

  if (style === 'dashed') {
    return (
      <div className="w-full border-t-[3px] border-dashed shrink-0" style={{ borderColor: color, opacity: 0.8 }} aria-hidden="true" />
    );
  }

  if (style === 'dotted') {
    return (
      <div className="w-full border-t-[4px] border-dotted shrink-0" style={{ borderColor: color, opacity: 0.8 }} aria-hidden="true" />
    );
  }

  // solid
  return <div className="w-full h-[3px] shrink-0" style={{ backgroundColor: color, opacity: 0.9 }} aria-hidden="true" />;
}

/**
 * Corner / edge decorative SVG placement layer.
 */
export function FestivalDecoration({ decoration, compact = false }) {
  if (!decoration?.enabled || decoration?.type === 'none') return null;

  const {
    type,
    secondaryType = 'none',
    size = 'md',
    color = '#FDE68A',
    secondaryColor = '#FB923C',
    opacity = 0.8,
    position = 'corners',
    density = 'medium',
  } = decoration;

  const baseSize = size === 'sm' ? 30 : size === 'lg' ? 56 : 42;
  const scaled = compact ? Math.round(baseSize * 0.62) : baseSize;
  const secType = secondaryType && secondaryType !== 'none' ? secondaryType : type;

  const items = [];

  if (position === 'corners' || position === 'full') {
    items.push(
      { key: 'tl', style: { top: compact ? 8 : 14, left: compact ? 8 : 14 }, motif: type, s: scaled },
      { key: 'tr', style: { top: compact ? 8 : 14, right: compact ? 8 : 14 }, motif: secType, s: scaled },
      { key: 'bl', style: { bottom: compact ? 8 : 14, left: compact ? 8 : 16 }, motif: secType, s: Math.round(scaled * 0.88) },
      { key: 'br', style: { bottom: compact ? 8 : 14, right: compact ? 8 : 16 }, motif: type, s: Math.round(scaled * 0.92) }
    );
  }

  if (position === 'top-bottom' || position === 'full') {
    items.push(
      { key: 'tc', style: { top: compact ? 6 : 10, left: '50%', transform: 'translateX(-50%)' }, motif: type, s: Math.round(scaled * 0.86) },
      { key: 'bc', style: { bottom: compact ? 6 : 10, left: '50%', transform: 'translateX(-50%)' }, motif: secType, s: Math.round(scaled * 0.72) }
    );
  }

  if (position === 'sides') {
    items.push(
      { key: 'ml', style: { top: '50%', left: compact ? 6 : 12, transform: 'translateY(-50%)' }, motif: type, s: scaled },
      { key: 'mr', style: { top: '50%', right: compact ? 6 : 12, transform: 'translateY(-50%)' }, motif: secType, s: scaled }
    );
  }

  if ((density === 'high' || position === 'full') && !compact) {
    items.push(
      { key: 'tm1', style: { top: 18, left: '28%' }, motif: secType, s: Math.round(scaled * 0.56) },
      { key: 'tm2', style: { top: 18, right: '28%' }, motif: type, s: Math.round(scaled * 0.56) }
    );
  }

  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden select-none"
      style={{ opacity }}
      aria-hidden="true"
    >
      {items.map((item) => (
        <div key={item.key} className="absolute" style={item.style}>
          <MotifSvg type={item.motif} color={color} secondary={secondaryColor} size={item.s} />
        </div>
      ))}
    </div>
  );
}

/**
 * Lightweight, footer-scoped CSS keyframe animation overlay.
 */
const PARTICLE_SEEDS = [
  { left: 6, delay: 0, drift: 22, size: 11 },
  { left: 14, delay: 1.8, drift: -18, size: 13 },
  { left: 23, delay: 3.1, drift: 26, size: 10 },
  { left: 32, delay: 0.9, drift: -22, size: 12 },
  { left: 41, delay: 2.5, drift: 16, size: 14 },
  { left: 50, delay: 4.0, drift: -14, size: 11 },
  { left: 59, delay: 1.2, drift: 20, size: 13 },
  { left: 68, delay: 3.6, drift: -26, size: 10 },
  { left: 77, delay: 0.4, drift: 18, size: 12 },
  { left: 85, delay: 2.2, drift: -16, size: 14 },
  { left: 93, delay: 3.9, drift: 14, size: 11 },
  { left: 19, delay: 4.5, drift: 24, size: 10 },
  { left: 45, delay: 5.1, drift: -20, size: 12 },
  { left: 73, delay: 2.8, drift: 22, size: 11 },
];

export function FestivalSceneLayer({ themeId, accentColor = '#FDE68A', secondaryColor = '#FB923C', compact = false }) {
  const svg = buildFestiveSceneSvg(themeId, accentColor, secondaryColor);
  if (!svg) return null;

  return (
    <div
      className={`ff-scene-layer ${compact ? 'ff-scene-layer--compact' : ''}`}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

export function FestivalAnimationLayer({ animation, accentColor = '#FDE68A', secondaryColor = '#FB923C', compact = false }) {
  if (!animation?.enabled || !animation?.type || animation.type === 'none' || compact) return null;

  const { type, speed = 1, intensity = 0.6 } = animation;
  const count = Math.max(4, Math.min(PARTICLE_SEEDS.length, Math.round(PARTICLE_SEEDS.length * intensity)));
  const clampedSpeed = Math.max(0.4, Math.min(2.2, Number(speed) || 1));

  const baseDurations = {
    snow: 9,
    hearts: 8,
    diyas: 2.8,
    stars: 3.2,
    confetti: 6.5,
    lanterns: 6,
    leaves: 10,
    fireworks: 3.6,
  };

  const duration = (baseDurations[type] || 8) / clampedSpeed;
  const animClass = `ff-anim-${type}`;
  const confettiColors = [accentColor, secondaryColor, '#F472B6', '#38BDF8', '#4ADE80', '#FEF08A'];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none" aria-hidden="true">
      {PARTICLE_SEEDS.slice(0, count).map((p, idx) => {
        const isStationary = type === 'stars' || type === 'diyas' || type === 'fireworks';
        const topPos = isStationary ? `${14 + ((idx * 19) % 68)}%` : type === 'lanterns' ? `${10 + ((idx * 13) % 28)}%` : '0%';

        return (
          <div
            key={`${type}-${idx}`}
            className={`absolute ${animClass}`}
            style={{
              left: `${p.left}%`,
              top: topPos,
              animationDelay: `${(p.delay / clampedSpeed).toFixed(2)}s`,
              '--ff-duration': `${(duration + (idx % 3) * 0.7).toFixed(2)}s`,
              '--ff-drift': `${p.drift}px`,
              '--ff-particle-opacity': Math.min(0.92, 0.38 + intensity * 0.52).toFixed(2),
            }}
          >
            {type === 'snow' && (
              <span
                className="block rounded-full bg-white"
                style={{ width: p.size * 0.65, height: p.size * 0.65, boxShadow: '0 0 6px rgba(255,255,255,0.75)' }}
              />
            )}
            {type === 'hearts' && (
              <svg width={p.size + 4} height={p.size + 4} viewBox="0 0 24 24" fill={idx % 2 === 0 ? accentColor : '#FDA4AF'}>
                <path d="M12 21s-7-4.5-7-10.2C5 7.5 7.5 5 10.2 5c1.5 0 2.9.8 3.8 2 .9-1.2 2.3-2 3.8-2C20.5 5 23 7.5 23 10.8 23 16.5 12 21 12 21z" transform="translate(-2,-1) scale(0.92)" />
              </svg>
            )}
            {type === 'stars' && (
              <svg width={p.size + 4} height={p.size + 4} viewBox="0 0 24 24" fill={idx % 2 === 0 ? accentColor : '#FFFFFF'}>
                <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z" />
              </svg>
            )}
            {type === 'diyas' && (
              <svg width={p.size + 8} height={p.size + 8} viewBox="0 0 24 24">
                <path d="M12 2C15 7 16 11 12 15C8 11 9 7 12 2Z" fill="#FB923C" />
                <path d="M12 6C13.5 9 14 11 12 13.5C10 11 10.5 9 12 6Z" fill="#FEF08A" />
              </svg>
            )}
            {type === 'confetti' && (
              <span
                className="block rounded-sm"
                style={{
                  width: p.size * 0.85,
                  height: p.size * 0.45,
                  backgroundColor: confettiColors[idx % confettiColors.length],
                }}
              />
            )}
            {type === 'lanterns' && (
              <svg width={p.size + 10} height={p.size + 14} viewBox="0 0 24 30">
                <line x1="12" y1="0" x2="12" y2="5" stroke={accentColor} strokeWidth="1.5" />
                <ellipse cx="12" cy="14" rx="7" ry="8" fill={idx % 2 === 0 ? '#DC2626' : '#F59E0B'} stroke={accentColor} strokeWidth="1.2" />
                <ellipse cx="12" cy="14" rx="3" ry="3.5" fill="#FEF08A" fillOpacity="0.85" />
                <line x1="12" y1="22" x2="12" y2="29" stroke={accentColor} strokeWidth="1.4" />
              </svg>
            )}
            {type === 'leaves' && (
              <svg width={p.size + 6} height={p.size + 6} viewBox="0 0 24 24" fill={idx % 2 === 0 ? accentColor : secondaryColor}>
                <path d="M12 2L14.5 9L20 7.5L16.5 13L21 15.5L14 17L12 22L10 17L3 15.5L7.5 13L4 7.5L9.5 9L12 2Z" />
              </svg>
            )}
            {type === 'fireworks' && (
              <svg width={p.size + 16} height={p.size + 16} viewBox="0 0 32 32">
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                  <line
                    key={deg}
                    x1="16"
                    y1="10"
                    x2="16"
                    y2="3"
                    stroke={idx % 2 === 0 ? accentColor : secondaryColor}
                    strokeWidth="2"
                    strokeLinecap="round"
                    transform={`rotate(${deg} 16 16)`}
                  />
                ))}
              </svg>
            )}
          </div>
        );
      })}
    </div>
  );
}
