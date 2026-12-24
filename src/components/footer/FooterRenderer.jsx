import React, { useState } from 'react';
import {
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  Share2,
  Mail,
  Phone,
  MapPin,
  Check,
} from 'lucide-react';
import { DEFAULT_STORE_CONTENT } from '../../data/defaultFooter';
import { buildBackgroundStyle } from '../../utils/helpers';
import {
  FestivalBackgroundPattern,
  FestivalBorder,
  FestivalDecoration,
  FestivalAnimationLayer,
} from './FestivalDecoration';
import { PaymentIcons } from './PaymentIcons';

const SOCIAL_ICON_MAP = {
  instagram: Instagram,
  facebook: Facebook,
  twitter: Twitter,
  youtube: Youtube,
  pinterest: Share2,
};

/**
 * Single reusable Festive Footer renderer.
 *
 * Accepts ANY theme configuration JSON + optional store content overrides.
 * `viewportMode` ('desktop' | 'tablet' | 'mobile') lets the live preview
 * accurately emulate responsive breakpoints inside scaled frames.
 * `compact` renders lightweight thumbnails for the Theme Library & My Designs.
 */
export function FooterRenderer({
  theme,
  storeContent = DEFAULT_STORE_CONTENT,
  storeNameOverride,
  animationsEnabledGlobal = true,
  viewportMode = 'desktop',
  compact = false,
}) {
  const [demoEmail, setDemoEmail] = useState('');
  const [demoSubscribed, setDemoSubscribed] = useState(false);

  if (!theme) return null;

  const {
    background = {},
    colors = {},
    text = {},
    typography = {},
    decoration = {},
    animation = {},
    layout = {},
    visibility = {},
  } = theme;

  const storeName = storeNameOverride || storeContent.storeName || 'Aura Goods Co.';
  const bgStyle = buildBackgroundStyle(background);

  const isMobile = viewportMode === 'mobile';
  const isTablet = viewportMode === 'tablet';

  const resolvedColumns = compact
    ? 4
    : isMobile
      ? 1
      : isTablet
        ? Math.min(2, layout.columns || 4)
        : Math.max(2, Math.min(4, layout.columns || 4));

  const gridTemplateColumns =
    resolvedColumns === 1
      ? 'minmax(0, 1fr)'
      : resolvedColumns === 2
        ? 'repeat(2, minmax(0, 1fr))'
        : resolvedColumns === 3
          ? 'minmax(0, 1.3fr) minmax(0, 0.85fr) minmax(0, 0.85fr)'
          : 'minmax(0, 1.35fr) minmax(0, 0.8fr) minmax(0, 0.85fr) minmax(0, 1.15fr)';

  const alignClass =
    typography.align === 'center' || layout.contentAlign === 'center'
      ? 'text-center items-center'
      : typography.align === 'right' || layout.contentAlign === 'right'
        ? 'text-right items-end'
        : 'text-left items-start';

  const justifyAlign =
    typography.align === 'center' || layout.contentAlign === 'center'
      ? 'justify-center'
      : typography.align === 'right' || layout.contentAlign === 'right'
        ? 'justify-end'
        : 'justify-start';

  const dividerBorderStyle = layout.dividerStyle || 'solid';
  const showDecorations = visibility.decorations !== false && decoration.enabled !== false;
  const shouldAnimate = animationsEnabledGlobal && animation.enabled && animation.type !== 'none' && !compact;

  const headingFontSize = compact
    ? 17
    : isMobile
      ? Math.max(18, Math.round((typography.headingSize || 24) * 0.84))
      : typography.headingSize || 24;

  const bodyFontSize = compact ? 10 : typography.bodySize || 13;

  const handleDemoSubscribe = (e) => {
    e.preventDefault();
    if (!demoEmail.trim()) return;
    setDemoSubscribed(true);
    setDemoEmail('');
    setTimeout(() => setDemoSubscribed(false), 3000);
  };

  const year = new Date().getFullYear();
  const copyrightText = (storeContent.copyrightTemplate || '© {year} {storeName}. All rights reserved.')
    .replace('{year}', year)
    .replace('{storeName}', storeName);

  const linkStyle = {
    color: colors.link || colors.body || '#E5E7EB',
    '--ff-link-hover': colors.linkHover || colors.accent || '#FDE68A',
  };

  return (
    <footer
      className="relative w-full overflow-hidden flex flex-col justify-between transition-all duration-300"
      style={{
        ...bgStyle,
        color: colors.body || '#E5E7EB',
        fontFamily: typography.fontFamily || "'Inter', ui-sans-serif, system-ui, sans-serif",
        minHeight: compact ? 190 : layout.minHeight || 290,
        borderRadius: compact ? 0 : `${layout.borderRadius || 0}px`,
      }}
      data-theme-id={theme.id}
    >
      {/* Optional custom uploaded background image */}
      {background.image && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `url("${background.image}")`,
            backgroundPosition: background.imagePosition || 'center',
            backgroundSize: background.imageSize || 'cover',
            backgroundRepeat: 'no-repeat',
            opacity: background.imageOpacity ?? 0.25,
          }}
          aria-hidden="true"
        />
      )}

      {/* Subtle festival pattern layer */}
      {showDecorations && (
        <FestivalBackgroundPattern
          variant={decoration.patternVariant}
          accent={decoration.color || colors.accent}
          secondary={decoration.secondaryColor || colors.link}
        />
      )}

      {/* Decorative SVG corner/edge motifs */}
      {showDecorations && <FestivalDecoration decoration={decoration} compact={compact} />}

      {/* Lightweight CSS animation layer */}
      {shouldAnimate && (
        <FestivalAnimationLayer
          animation={animation}
          accentColor={decoration.color || colors.accent}
          secondaryColor={decoration.secondaryColor || colors.linkHover}
          compact={compact}
        />
      )}

      {/* Top decorative border */}
      {showDecorations && decoration.borderStyle && decoration.borderStyle !== 'none' && (
        <div className="relative z-10">
          <FestivalBorder style={decoration.borderStyle} color={colors.borderAccent || colors.accent} />
        </div>
      )}

      {/* Main Content Container */}
      <div
        className="relative z-10 w-full mx-auto flex-1 flex flex-col justify-between"
        style={{
          paddingTop: compact ? 22 : isMobile ? Math.max(32, Math.round((layout.paddingTop || 56) * 0.72)) : layout.paddingTop || 56,
          paddingBottom: compact ? 16 : isMobile ? Math.max(22, Math.round((layout.paddingBottom || 34) * 0.78)) : layout.paddingBottom || 34,
          paddingLeft: compact ? 18 : isMobile ? 20 : layout.paddingX || 38,
          paddingRight: compact ? 18 : isMobile ? 20 : layout.paddingX || 38,
          fontSize: `${bodyFontSize}px`,
          letterSpacing: `${typography.letterSpacing || 0}px`,
        }}
      >
        <div
          className="grid w-full"
          style={{
            gridTemplateColumns,
            gap: compact ? 14 : isMobile ? 24 : layout.columnGap || 32,
          }}
        >
          {/* Column 1: Brand + Festive Greeting */}
          <div className={`flex flex-col gap-2.5 min-w-0 ${alignClass}`}>
            <div className={`flex items-center gap-2.5 ${justifyAlign}`}>
              <img
                src={storeContent.storeLogoUrl}
                alt={`${storeName} logo`}
                className={compact ? 'w-6 h-6 rounded-md shrink-0' : 'w-8 h-8 rounded-lg shrink-0'}
              />
              <span
                className="font-semibold tracking-tight truncate"
                style={{
                  color: colors.heading || '#FFFFFF',
                  fontSize: compact ? 11 : 15,
                }}
              >
                {storeName}
              </span>
            </div>

            {visibility.greeting !== false && (
              <h3
                className="leading-snug break-words"
                style={{
                  color: colors.heading || '#FFFFFF',
                  fontSize: `${headingFontSize}px`,
                  fontWeight: typography.headingWeight || 700,
                }}
              >
                {text.heading || theme.festivalName}
              </h3>
            )}

            {visibility.description !== false && (
              <p
                className="leading-relaxed opacity-90 max-w-sm"
                style={{ color: colors.body || '#D1D5DB' }}
              >
                {text.description || storeContent.storeTagline}
              </p>
            )}

            {!compact && (
              <div className={`flex flex-col gap-1 pt-1 opacity-85 text-[0.92em] ${alignClass}`}>
                <span className={`inline-flex items-center gap-1.5 ${justifyAlign}`}>
                  <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: colors.accent }} />
                  <span className="truncate">{storeContent.contactEmail}</span>
                </span>
                <span className={`inline-flex items-center gap-1.5 ${justifyAlign}`}>
                  <Phone className="w-3.5 h-3.5 shrink-0" style={{ color: colors.accent }} />
                  <span>{storeContent.contactPhone}</span>
                </span>
                <span className={`inline-flex items-center gap-1.5 ${justifyAlign}`}>
                  <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: colors.accent }} />
                  <span>{storeContent.storeAddress}</span>
                </span>
              </div>
            )}

            {visibility.socialIcons !== false && (
              <div className={`flex flex-wrap items-center gap-2.5 pt-2 ${justifyAlign}`}>
                {storeContent.socialLinks.map((social) => {
                  const Icon = SOCIAL_ICON_MAP[social.platform] || Share2;
                  return (
                    <a
                      key={social.platform}
                      href={social.href}
                      onClick={(e) => e.preventDefault()}
                      aria-label={social.label}
                      className="transition-transform hover:scale-110"
                      style={{ color: colors.socialIcon || colors.accent }}
                    >
                      <Icon
                        style={{
                          width: compact ? 12 : layout.socialIconSize || 18,
                          height: compact ? 12 : layout.socialIconSize || 18,
                        }}
                      />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Column 2: Quick Links */}
          <div className={`flex flex-col gap-2 min-w-0 ${alignClass}`}>
            <h4
              className="uppercase tracking-wider font-semibold"
              style={{
                color: colors.heading || '#FFFFFF',
                fontSize: compact ? 9 : 12,
                opacity: 0.95,
              }}
            >
              {storeContent.quickLinksTitle}
            </h4>
            <ul className={`flex flex-col gap-1.5 ${alignClass}`}>
              {storeContent.quickLinks.slice(0, compact ? 4 : 5).map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => e.preventDefault()}
                    className="ff-footer-link hover:underline"
                    style={linkStyle}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Customer Support */}
          <div className={`flex flex-col gap-2 min-w-0 ${alignClass}`}>
            <h4
              className="uppercase tracking-wider font-semibold"
              style={{
                color: colors.heading || '#FFFFFF',
                fontSize: compact ? 9 : 12,
                opacity: 0.95,
              }}
            >
              {storeContent.supportLinksTitle}
            </h4>
            <ul className={`flex flex-col gap-1.5 ${alignClass}`}>
              {storeContent.supportLinks.slice(0, compact ? 4 : 5).map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => e.preventDefault()}
                    className="ff-footer-link hover:underline"
                    style={linkStyle}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter (or merged neatly when 2/3 col layout is selected) */}
          {visibility.newsletter !== false && (
            <div
              className={`flex flex-col gap-2.5 min-w-0 ${alignClass}`}
              style={
                !compact && !isMobile && resolvedColumns === 3
                  ? { gridColumn: '1 / -1', borderTop: `1px ${dividerBorderStyle} ${colors.divider || 'rgba(255,255,255,0.2)'}`, paddingTop: 18 }
                  : undefined
              }
            >
              <h4
                className="uppercase tracking-wider font-semibold"
                style={{
                  color: colors.heading || '#FFFFFF',
                  fontSize: compact ? 9 : 12,
                  opacity: 0.95,
                }}
              >
                {storeContent.newsletterTitle}
              </h4>
              {!compact && (
                <p className="leading-relaxed opacity-85 max-w-sm" style={{ color: colors.body }}>
                  {storeContent.newsletterSubtitle}
                </p>
              )}
              {compact ? (
                <div className="w-full flex items-center gap-1 pt-0.5">
                  <div className="flex-1 h-5 rounded bg-white/15 border border-white/25" />
                  <div
                    className="h-5 px-2 rounded text-[8px] font-semibold flex items-center"
                    style={{
                      backgroundColor: colors.buttonBg || colors.accent,
                      color: colors.buttonText || '#111827',
                    }}
                  >
                    Join
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleDemoSubscribe}
                  className={`flex w-full max-w-sm gap-2 ${isMobile ? 'flex-col' : 'flex-row'}`}
                >
                  <input
                    type="email"
                    value={demoEmail}
                    onChange={(e) => setDemoEmail(e.target.value)}
                    placeholder={storeContent.newsletterPlaceholder}
                    aria-label="Newsletter email address"
                    className="flex-1 min-w-0 px-3 py-2 text-sm bg-white/95 text-slate-900 placeholder:text-slate-500 border border-black/10 focus:outline-none focus:ring-2 focus:ring-white/60"
                    style={{ borderRadius: `${layout.buttonRadius ?? 8}px` }}
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-semibold whitespace-nowrap transition-opacity hover:opacity-90 shrink-0"
                    style={{
                      backgroundColor: colors.buttonBg || colors.accent || '#4F46E5',
                      color: colors.buttonText || '#FFFFFF',
                      borderRadius: `${layout.buttonRadius ?? 8}px`,
                    }}
                  >
                    {demoSubscribed ? (
                      <span className="inline-flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" /> Demo OK
                      </span>
                    ) : (
                      storeContent.newsletterButtonText
                    )}
                  </button>
                </form>
              )}
              {demoSubscribed && !compact && (
                <span className="text-[11px] opacity-85" style={{ color: colors.accent }}>
                  Preview mode only — no email was actually submitted.
                </span>
              )}
            </div>
          )}
        </div>

        {/* Bottom Divider & Legal/Payments Bar */}
        <div
          className={`flex flex-wrap items-center justify-between gap-3 ${
            compact ? 'mt-4 pt-2.5' : 'mt-8 pt-5'
          } ${isMobile ? 'flex-col items-start' : 'flex-row'}`}
          style={{
            borderTop:
              dividerBorderStyle === 'none'
                ? 'none'
                : `1px ${dividerBorderStyle} ${colors.divider || 'rgba(255,255,255,0.22)'}`,
          }}
        >
          <div className={`flex flex-col gap-1.5 ${isMobile ? 'items-start' : ''}`}>
            <p className="opacity-85" style={{ fontSize: compact ? 8.5 : Math.max(11, bodyFontSize - 1) }}>
              {copyrightText}
            </p>
            {!compact && (
              <div className="flex flex-wrap items-center gap-3" style={{ fontSize: Math.max(11, bodyFontSize - 1) }}>
                {storeContent.policyLinks.map((policy) => (
                  <a
                    key={policy.label}
                    href={policy.href}
                    onClick={(e) => e.preventDefault()}
                    className="ff-footer-link opacity-80 hover:opacity-100 hover:underline"
                    style={linkStyle}
                  >
                    {policy.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {visibility.paymentIcons !== false && (
            <div className={compact ? 'scale-75 origin-left' : ''}>
              <PaymentIcons methods={storeContent.paymentMethods} />
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
