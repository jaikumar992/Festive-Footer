import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock, MessageCircle, Check, Pencil, ChevronDown } from "lucide-react";
import { DEFAULT_FOOTER_CONTENT } from "../../data/defaultFooter";
import { buildBackgroundStyle, sanitizeHref } from "../../utils/helpers";
import {
  FestivalBackgroundPattern,
  FestivalBorder,
  FestivalDecoration,
  FestivalSceneLayer,
  FestivalAnimationLayer,
} from "./FestivalDecoration";
import { PaymentIcons } from "./PaymentIcons";
import { SocialIconsRow } from "./SocialIcons";

/**
 * Editable highlight wrapper for direct click-to-edit inside the live preview.
 */
function EditableRegion({
  regionId,
  label,
  editable,
  activeRegion,
  onSelectRegion,
  children,
  className = "",
}) {
  if (!editable) return children;
  const isActive = activeRegion === regionId;

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={(e) => {
        e.stopPropagation();
        onSelectRegion?.(regionId);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          e.stopPropagation();
          onSelectRegion?.(regionId);
        }
      }}
      className={`group/edit relative rounded-md transition-all cursor-pointer ${
        isActive
          ? "ring-2 ring-indigo-400 ring-offset-2 ring-offset-transparent"
          : "hover:ring-1 hover:ring-dashed hover:ring-indigo-300/90 hover:ring-offset-1 hover:ring-offset-transparent"
      } ${className}`}
      title={`Click to edit ${label}`}
    >
      <span
        className={`pointer-events-none absolute -top-5 left-0 z-30 inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-indigo-600 text-white text-[10px] font-semibold whitespace-nowrap shadow-sm transition-opacity ${
          isActive ? "opacity-100" : "opacity-0 group-hover/edit:opacity-100"
        }`}
      >
        <Pencil className="w-2.5 h-2.5" />
        {label}
      </span>
      {children}
    </div>
  );
}

/**
 * Unified Visual Festive Footer Renderer.
 *
 * Strictly separates visual `theme` configuration from merchant `footerContent`
 * so switching any of the 20 festival themes preserves logo, brand name,
 * contact details, navigation links, sections, social links, newsletter copy,
 * copyright, policies, and payment icons.
 */
export function FooterRenderer({
  theme,
  content,
  storeContent,
  animationsEnabledGlobal = true,
  viewportMode = "desktop",
  compact = false,
  editable = false,
  activeRegion = null,
  onSelectRegion,
  showBranding = true,
}) {
  const [demoEmail, setDemoEmail] = useState("");
  const [demoSubscribed, setDemoSubscribed] = useState(false);
  const [collapsedMobileSecs, setCollapsedMobileSecs] = useState({});

  if (!theme) return null;

  // Resolve full merchant content (fallback safely to defaultFooter)
  const fc = content || storeContent?.footerContent || DEFAULT_FOOTER_CONTENT;
  const brand = { ...DEFAULT_FOOTER_CONTENT.brand, ...(fc.brand || {}) };
  const contact = { ...DEFAULT_FOOTER_CONTENT.contact, ...(fc.contact || {}) };
  const social = { ...DEFAULT_FOOTER_CONTENT.social, ...(fc.social || {}) };
  const newsletter = { ...DEFAULT_FOOTER_CONTENT.newsletter, ...(fc.newsletter || {}) };
  const legal = { ...DEFAULT_FOOTER_CONTENT.legal, ...(fc.legal || {}) };
  const payments = { ...DEFAULT_FOOTER_CONTENT.payments, ...(fc.payments || {}) };
  const sections = Array.isArray(fc.sections) && fc.sections.length
    ? fc.sections
    : DEFAULT_FOOTER_CONTENT.sections;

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

  const bgStyle = buildBackgroundStyle(background);
  const isMobile = viewportMode === "mobile";
  const isTablet = viewportMode === "tablet";

  const enabledSections = sections.filter((s) => s.enabled !== false);
  const desiredCols = Math.max(1, Math.min(5, Number(layout.columns) || enabledSections.length || 4));
  const resolvedCols = compact
    ? Math.min(4, Math.max(2, enabledSections.length))
    : isMobile
      ? 1
      : isTablet
        ? Math.min(2, desiredCols)
        : desiredCols;

  const customWidths = String(layout.columnWidths || "").trim();
  const gridTemplateColumns =
    !compact && !isMobile && !isTablet && customWidths
      ? customWidths
      : resolvedCols === 1
        ? "minmax(0, 1fr)"
        : resolvedCols === 2
          ? "repeat(2, minmax(0, 1fr))"
          : resolvedCols === 3
            ? "minmax(0, 1.3fr) minmax(0, 0.9fr) minmax(0, 0.9fr)"
            : resolvedCols === 5
              ? "repeat(5, minmax(0, 1fr))"
              : "minmax(0, 1.35fr) minmax(0, 0.8fr) minmax(0, 0.85fr) minmax(0, 1.15fr)";

  const globalAlign = typography.align || layout.contentAlign || "left";
  const getAlignClasses = (secAlign) => {
    const a = secAlign && secAlign !== "inherit" ? secAlign : globalAlign;
    return {
      text: a === "center" ? "text-center items-center" : a === "right" ? "text-right items-end" : "text-left items-start",
      justify: a === "center" ? "justify-center" : a === "right" ? "justify-end" : "justify-start",
      raw: a,
    };
  };

  const dividerBorderStyle = layout.dividerStyle || "solid";
  const showDecorations = visibility.decorations !== false && decoration.enabled !== false;
  const shouldAnimate = animationsEnabledGlobal && animation.enabled && animation.type !== "none" && !compact;

  const headingFontSize = compact
    ? 16
    : isMobile
      ? Math.max(18, Math.round((typography.headingSize || 24) * 0.84))
      : typography.headingSize || 24;
  const bodyFontSize = compact ? 10 : typography.bodySize || 13;

  const linkStyle = {
    color: colors.link || colors.body || "#E5E7EB",
    "--ff-link-hover": colors.linkHover || colors.accent || "#FDE68A",
  };

  const currentYear = new Date().getFullYear();
  const resolvedYear = legal.autoYear !== false ? String(currentYear) : legal.copyrightYear || String(currentYear);
  const copyrightText = (legal.copyrightText || "© {year} {brandName}. All rights reserved.")
    .replace("{year}", resolvedYear)
    .replace("{brandName}", legal.brandName || brand.name || "Store");

  const handleLinkClick = (e, regionId) => {
    if (editable) {
      e.preventDefault();
      e.stopPropagation();
      onSelectRegion?.(regionId);
    }
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (editable) {
      onSelectRegion?.("newsletter");
      return;
    }
    if (!demoEmail.trim()) return;
    setDemoSubscribed(true);
    setDemoEmail("");
    setTimeout(() => setDemoSubscribed(false), 3200);
  };

  const renderContactBlock = (alignClasses) => {
    if (compact || contact.enabled === false) return null;
    const iconSize = Number(contact.iconSize) || 14;
    const iconColor = contact.iconColor || colors.accent || "#FDE68A";
    const rows = [];

    if (contact.email?.enabled && contact.email.value) {
      rows.push({
        key: "email",
        icon: Mail,
        label: contact.email.value,
        href: `mailto:${contact.email.value}`,
      });
    }
    if (contact.phone?.enabled && contact.phone.value) {
      rows.push({
        key: "phone",
        icon: Phone,
        label: contact.phone.value,
        href: `tel:${contact.phone.value.replace(/[^\d+]/g, "")}`,
      });
    }
    if (contact.whatsapp?.enabled && contact.whatsapp.value) {
      const digits = contact.whatsapp.value.replace(/[^\d]/g, "");
      rows.push({
        key: "whatsapp",
        icon: MessageCircle,
        label: `WhatsApp: ${contact.whatsapp.value}`,
        href: `https://wa.me/${digits}`,
        newTab: true,
      });
    }
    if (contact.address?.enabled && contact.address.value) {
      const mapsHref = contact.mapsUrl?.enabled && contact.mapsUrl.value ? sanitizeHref(contact.mapsUrl.value) : null;
      rows.push({
        key: "address",
        icon: MapPin,
        label: contact.address.value,
        href: mapsHref,
        newTab: Boolean(mapsHref),
      });
    }
    if (contact.hours?.enabled && contact.hours.value) {
      rows.push({
        key: "hours",
        icon: Clock,
        label: contact.hours.value,
        href: null,
      });
    }

    if (!rows.length) return null;

    return (
      <EditableRegion
        regionId="contact"
        label="Contact Info"
        editable={editable}
        activeRegion={activeRegion}
        onSelectRegion={onSelectRegion}
        className="w-full"
      >
        <div className={`flex flex-col gap-1.5 pt-1 opacity-90 text-[0.92em] ${alignClasses.text}`}>
          {rows.map((row) => {
            const Icon = row.icon;
            const inner = (
              <span className={`inline-flex items-center gap-1.5 ${alignClasses.justify}`}>
                <Icon className="shrink-0" style={{ width: iconSize, height: iconSize, color: iconColor }} />
                <span className="break-words">{row.label}</span>
              </span>
            );
            return row.href ? (
              <a
                key={row.key}
                href={row.href}
                target={row.newTab ? "_blank" : undefined}
                rel={row.newTab ? "noopener noreferrer" : undefined}
                onClick={(e) => handleLinkClick(e, "contact")}
                className="ff-footer-link hover:underline"
                style={linkStyle}
              >
                {inner}
              </a>
            ) : (
              <div key={row.key}>{inner}</div>
            );
          })}
        </div>
      </EditableRegion>
    );
  };

  const renderSection = (sec, index) => {
    const a = getAlignClasses(sec.align);
    const collapsible = Boolean(layout.collapsibleMobile && isMobile && !compact && sec.type !== "brand");
    const isCollapsed = collapsible && collapsedMobileSecs[sec.id];

    const toggleMobileCollapse = (e) => {
      if (!collapsible) return;
      e.stopPropagation();
      setCollapsedMobileSecs((prev) => ({ ...prev, [sec.id]: !prev[sec.id] }));
    };

    const headingEl = (title, regionId) => (
      <div className={`flex items-center gap-2 w-full ${collapsible ? "justify-between" : a.justify}`}>
        <h4
          className="uppercase tracking-wider font-semibold"
          style={{
            color: colors.heading || "#FFFFFF",
            fontSize: compact ? 9 : 12,
            opacity: 0.96,
          }}
        >
          {title}
        </h4>
        {collapsible && (
          <button
            type="button"
            onClick={toggleMobileCollapse}
            aria-label={`Toggle ${title}`}
            className="p-0.5 opacity-80"
          >
            <ChevronDown className={`w-4 h-4 transition-transform ${isCollapsed ? "" : "rotate-180"}`} />
          </button>
        )}
      </div>
    );

    switch (sec.type) {
      case "brand": {
        const logoJustify =
          brand.logoAlign === "center"
            ? "justify-center"
            : brand.logoAlign === "right"
              ? "justify-end"
              : a.justify;
        return (
          <div key={sec.id} className={`flex flex-col gap-2.5 min-w-0 ${a.text}`}>
            {(brand.showLogo !== false || brand.showName !== false) && (
              <EditableRegion
                regionId="brand"
                label="Brand & Logo"
                editable={editable}
                activeRegion={activeRegion}
                onSelectRegion={onSelectRegion}
              >
                <div className={`flex items-center gap-2.5 flex-wrap ${logoJustify}`}>
                  {brand.showLogo !== false && brand.logoUrl && (
                    <a
                      href={sanitizeHref(brand.logoLink || "/")}
                      onClick={(e) => handleLinkClick(e, "brand")}
                      className="inline-flex shrink-0"
                    >
                      <img
                        src={brand.logoUrl}
                        alt={brand.name || "Store logo"}
                        style={{
                          width: compact ? 24 : `${brand.logoWidth || 34}px`,
                          height: compact ? 24 : `${brand.logoHeight || 34}px`,
                          borderRadius: `${brand.logoRadius ?? 8}px`,
                          objectFit: "cover",
                        }}
                      />
                    </a>
                  )}
                  {brand.showName !== false && brand.name && (
                    <span
                      className="tracking-tight leading-tight break-words"
                      style={{
                        color: brand.color || colors.heading || "#FFFFFF",
                        fontFamily: brand.fontFamily || undefined,
                        fontSize: compact ? 11 : `${brand.fontSize || 16}px`,
                        fontWeight: brand.fontWeight || 600,
                      }}
                    >
                      {brand.name}
                    </span>
                  )}
                </div>
              </EditableRegion>
            )}

            {visibility.greeting !== false && (
              <EditableRegion
                regionId="text"
                label="Festive Text"
                editable={editable}
                activeRegion={activeRegion}
                onSelectRegion={onSelectRegion}
              >
                <h3
                  className="leading-snug break-words"
                  style={{
                    color: colors.heading || "#FFFFFF",
                    fontSize: `${headingFontSize}px`,
                    fontWeight: typography.headingWeight || 700,
                  }}
                >
                  {text.heading || theme.festivalName}
                </h3>
              </EditableRegion>
            )}

            {visibility.description !== false && (
              <EditableRegion
                regionId="text"
                label="Description"
                editable={editable}
                activeRegion={activeRegion}
                onSelectRegion={onSelectRegion}
              >
                <p
                  className="leading-relaxed opacity-92 max-w-sm"
                  style={{ color: colors.body || "#D1D5DB" }}
                >
                  {text.description || brand.description}
                </p>
              </EditableRegion>
            )}

            {sec.showContact !== false && renderContactBlock(a)}

            {sec.showSocial !== false && visibility.socialIcons !== false && (
              <EditableRegion
                regionId="social"
                label="Social Icons"
                editable={editable}
                activeRegion={activeRegion}
                onSelectRegion={onSelectRegion}
                className="pt-1"
              >
                <SocialIconsRow
                  social={social}
                  fallbackColor={colors.socialIcon || colors.accent}
                  compact={compact}
                  alignClass={a.justify}
                  editable={editable}
                  onClickItem={onSelectRegion}
                />
              </EditableRegion>
            )}
          </div>
        );
      }

      case "links":
      case "support": {
        const visibleLinks = (sec.links || []).filter((l) => l.enabled !== false);
        return (
          <div key={sec.id} className={`flex flex-col gap-2 min-w-0 ${a.text}`}>
            <EditableRegion
              regionId="navigation"
              label={`Edit ${sec.title}`}
              editable={editable}
              activeRegion={activeRegion}
              onSelectRegion={() => onSelectRegion?.("navigation", { sectionId: sec.id })}
              className="w-full"
            >
              {headingEl(sec.title || (sec.type === "support" ? "Customer Care" : "Links"), "navigation")}
            </EditableRegion>

            {!isCollapsed && (
              <>
                {sec.supportText && !compact && (
                  <p className="text-[0.92em] opacity-85 leading-relaxed">{sec.supportText}</p>
                )}
                <ul className={`flex flex-col gap-1.5 w-full ${a.text}`}>
                  {visibleLinks.slice(0, compact ? 5 : 50).map((item) => (
                    <li key={item.id || item.label}>
                      <a
                        href={sanitizeHref(item.url || item.href)}
                        target={item.newTab ? "_blank" : undefined}
                        rel={item.newTab ? "noopener noreferrer" : undefined}
                        onClick={(e) => handleLinkClick(e, "navigation")}
                        className="ff-footer-link hover:underline"
                        style={linkStyle}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        );
      }

      case "contact":
        return (
          <div key={sec.id} className={`flex flex-col gap-2 min-w-0 ${a.text}`}>
            {headingEl(sec.title || "Contact Us", "contact")}
            {!isCollapsed && renderContactBlock(a)}
          </div>
        );

      case "social":
        return (
          <div key={sec.id} className={`flex flex-col gap-2.5 min-w-0 ${a.text}`}>
            {headingEl(sec.title || "Follow Us", "social")}
            {!isCollapsed && (
              <EditableRegion
                regionId="social"
                label="Social Media"
                editable={editable}
                activeRegion={activeRegion}
                onSelectRegion={onSelectRegion}
              >
                <SocialIconsRow
                  social={social}
                  fallbackColor={colors.socialIcon || colors.accent}
                  compact={compact}
                  alignClass={a.justify}
                  editable={editable}
                  onClickItem={onSelectRegion}
                />
              </EditableRegion>
            )}
          </div>
        );

      case "newsletter": {
        if (visibility.newsletter === false || newsletter.enabled === false) return null;
        const nAlign = getAlignClasses(
          newsletter.align && newsletter.align !== "inherit" ? newsletter.align : sec.align,
        );
        const btnBg = newsletter.buttonBg || colors.buttonBg || colors.accent || "#4F46E5";
        const btnText = newsletter.buttonTextColor || colors.buttonText || "#FFFFFF";
        const btnRadius = newsletter.buttonRadius ?? layout.buttonRadius ?? 8;
        const inputRadius = newsletter.inputRadius ?? layout.buttonRadius ?? 8;

        return (
          <div
            key={sec.id}
            className={`flex flex-col gap-2.5 min-w-0 ${nAlign.text}`}
            style={
              !compact && !isMobile && resolvedCols === 3 && index === 3
                ? {
                    gridColumn: "1 / -1",
                    borderTop: `1px ${dividerBorderStyle} ${colors.divider || "rgba(255,255,255,0.22)"}`,
                    paddingTop: 18,
                  }
                : undefined
            }
          >
            <EditableRegion
              regionId="newsletter"
              label="Newsletter"
              editable={editable}
              activeRegion={activeRegion}
              onSelectRegion={onSelectRegion}
              className="w-full flex flex-col gap-2"
            >
              {headingEl(newsletter.heading || sec.title || "Join Our Newsletter", "newsletter")}
              {!isCollapsed && (
                <>
                  {!compact && newsletter.description && (
                    <p className="leading-relaxed opacity-88 max-w-sm" style={{ color: colors.body }}>
                      {newsletter.description}
                    </p>
                  )}
                  {compact ? (
                    <div className="w-full flex items-center gap-1 pt-0.5">
                      <div className="flex-1 h-5 rounded bg-white/15 border border-white/25" />
                      <div
                        className="h-5 px-2 rounded text-[8px] font-semibold flex items-center"
                        style={{ backgroundColor: btnBg, color: btnText }}
                      >
                        {newsletter.buttonText || "Join"}
                      </div>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleNewsletterSubmit}
                      className={`flex w-full max-w-sm gap-2 ${isMobile ? "flex-col" : "flex-row"}`}
                    >
                      <input
                        type="email"
                        value={demoEmail}
                        onChange={(e) => setDemoEmail(e.target.value)}
                        placeholder={newsletter.placeholder || "Enter your email address"}
                        aria-label="Newsletter email address"
                        className="flex-1 min-w-0 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-white/60"
                        style={{
                          backgroundColor: newsletter.inputBg || "#FFFFFF",
                          border: `1px solid ${newsletter.inputBorderColor || "rgba(0,0,0,0.12)"}`,
                          borderRadius: `${inputRadius}px`,
                        }}
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 text-sm font-semibold whitespace-nowrap transition-opacity hover:opacity-90 shrink-0"
                        style={{
                          backgroundColor: btnBg,
                          color: btnText,
                          borderRadius: `${btnRadius}px`,
                        }}
                      >
                        {demoSubscribed ? (
                          <span className="inline-flex items-center gap-1">
                            <Check className="w-3.5 h-3.5" /> Demo OK
                          </span>
                        ) : (
                          newsletter.buttonText || "Subscribe"
                        )}
                      </button>
                    </form>
                  )}
                  {demoSubscribed && !compact && (
                    <span className="text-[11px] opacity-85" style={{ color: colors.accent }}>
                      Frontend preview only — no email was transmitted.
                    </span>
                  )}
                </>
              )}
            </EditableRegion>
          </div>
        );
      }

      case "custom_text":
        return (
          <div key={sec.id} className={`flex flex-col gap-2 min-w-0 ${a.text}`}>
            <EditableRegion
              regionId="sections"
              label="Custom Text"
              editable={editable}
              activeRegion={activeRegion}
              onSelectRegion={onSelectRegion}
              className="w-full"
            >
              {headingEl(sec.title || "Note", "sections")}
              {!isCollapsed && (
                <p className="mt-1.5 leading-relaxed opacity-90 whitespace-pre-line">
                  {sec.body || "Add custom announcement text, store hours, or holiday shipping notes."}
                </p>
              )}
            </EditableRegion>
          </div>
        );

      case "custom_image":
        return (
          <div key={sec.id} className={`flex flex-col gap-2 min-w-0 ${a.text}`}>
            <EditableRegion
              regionId="sections"
              label="Custom Image"
              editable={editable}
              activeRegion={activeRegion}
              onSelectRegion={onSelectRegion}
              className="w-full"
            >
              {sec.title && headingEl(sec.title, "sections")}
              {!isCollapsed && sec.imageUrl ? (
                <a
                  href={sanitizeHref(sec.linkUrl || "#")}
                  onClick={(e) => handleLinkClick(e, "sections")}
                  className={`mt-1.5 inline-flex ${a.justify}`}
                >
                  <img
                    src={sec.imageUrl}
                    alt={sec.alt || sec.title || "Footer graphic"}
                    style={{
                      maxWidth: `${sec.width || 160}px`,
                      borderRadius: `${sec.borderRadius ?? 8}px`,
                      height: "auto",
                    }}
                  />
                </a>
              ) : (
                !isCollapsed && (
                  <div className="mt-1.5 h-20 w-full max-w-[160px] rounded-lg border border-dashed border-white/30 flex items-center justify-center text-[11px] opacity-75">
                    Add image URL
                  </div>
                )
              )}
            </EditableRegion>
          </div>
        );

      case "payments":
        return (
          <div key={sec.id} className={`flex flex-col gap-2 min-w-0 ${a.text}`}>
            {headingEl(sec.title || "We Accept", "payments")}
            {!isCollapsed && (
              <EditableRegion
                regionId="payments"
                label="Payment Icons"
                editable={editable}
                activeRegion={activeRegion}
                onSelectRegion={onSelectRegion}
              >
                <PaymentIcons
                  methods={(payments.items || []).filter((p) => p.enabled).map((p) => p.method)}
                  size={compact ? 18 : payments.size || 24}
                  spacing={payments.spacing ?? 6}
                  align={a.raw}
                />
              </EditableRegion>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  const enabledLegalLinks = (legal.links || []).filter((l) => l.enabled !== false);
  const enabledPaymentMethods = (payments.items || []).filter((p) => p.enabled).map((p) => p.method);
  const showPaymentsInBar =
    visibility.paymentIcons !== false &&
    payments.enabled !== false &&
    enabledPaymentMethods.length > 0 &&
    !enabledSections.some((s) => s.type === "payments");

  return (
    <footer
      className="relative w-full overflow-hidden flex flex-col justify-between transition-all duration-300"
      style={{
        ...bgStyle,
        color: colors.body || "#E5E7EB",
        fontFamily: typography.fontFamily || "'Inter', ui-sans-serif, system-ui, sans-serif",
        minHeight: compact ? 190 : layout.minHeight || 290,
        borderRadius: compact ? 0 : `${layout.borderRadius || 0}px`,
      }}
      data-theme-id={theme.id}
      onClick={() => {
        if (editable) onSelectRegion?.("background");
      }}
    >
      {/* Optional custom uploaded/linked background image */}
      {background.image && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `url("${background.image}")`,
            backgroundPosition: background.imagePosition || "center",
            backgroundSize: background.imageSize || "cover",
            backgroundRepeat: "no-repeat",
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

      {/* Blinkit-inspired illustrated festive scene & cartoon mascots */}
      {showDecorations && (
        <FestivalSceneLayer
          themeId={theme.id}
          accentColor={decoration.color || colors.accent}
          secondaryColor={decoration.secondaryColor || colors.linkHover}
          compact={compact}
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
      {showDecorations && decoration.borderStyle && decoration.borderStyle !== "none" && (
        <div className="relative z-10">
          <FestivalBorder style={decoration.borderStyle} color={colors.borderAccent || colors.accent} />
        </div>
      )}

      {/* Main Content Container */}
      <div
        className="relative z-10 w-full mx-auto flex-1 flex flex-col justify-between"
        style={{
          maxWidth: compact || layout.fullWidth !== false ? "100%" : `${layout.maxWidth || 1280}px`,
          paddingTop: compact
            ? 22
            : isMobile
              ? Math.max(32, Math.round((layout.paddingTop || 56) * 0.72))
              : layout.paddingTop || 56,
          paddingBottom: compact
            ? 16
            : isMobile
              ? Math.max(22, Math.round((layout.paddingBottom || 34) * 0.78))
              : layout.paddingBottom || 34,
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
            columnGap: compact ? 14 : isMobile ? 20 : layout.columnGap || 32,
            rowGap: compact ? 12 : layout.rowGap || 24,
          }}
        >
          {enabledSections.map((sec, idx) => renderSection(sec, idx))}
        </div>

        {/* Bottom Divider & Legal/Payments Bar */}
        <div
          className={`flex flex-wrap items-center justify-between gap-3 ${
            compact ? "mt-4 pt-2.5" : "mt-8 pt-5"
          } ${isMobile ? "flex-col items-start" : "flex-row"}`}
          style={{
            borderTop:
              dividerBorderStyle === "none"
                ? "none"
                : `1px ${dividerBorderStyle} ${colors.divider || "rgba(255,255,255,0.22)"}`,
          }}
        >
          <EditableRegion
            regionId="legal"
            label="Copyright & Policies"
            editable={editable}
            activeRegion={activeRegion}
            onSelectRegion={onSelectRegion}
          >
            <div className={`flex flex-col gap-1.5 ${isMobile ? "items-start" : ""}`}>
              <p className="opacity-88" style={{ fontSize: compact ? 8.5 : Math.max(11, bodyFontSize - 1) }}>
                {copyrightText}
              </p>
              {!compact && enabledLegalLinks.length > 0 && (
                <div
                  className="flex flex-wrap items-center gap-3.5"
                  style={{ fontSize: Math.max(11, bodyFontSize - 1) }}
                >
                  {enabledLegalLinks.map((policy) => (
                    <a
                      key={policy.id || policy.label}
                      href={sanitizeHref(policy.url || policy.href)}
                      target={policy.newTab ? "_blank" : undefined}
                      rel={policy.newTab ? "noopener noreferrer" : undefined}
                      onClick={(e) => handleLinkClick(e, "legal")}
                      className="ff-footer-link opacity-82 hover:opacity-100 hover:underline"
                      style={linkStyle}
                    >
                      {policy.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </EditableRegion>

          {showPaymentsInBar && (
            <EditableRegion
              regionId="payments"
              label="Payment Icons"
              editable={editable}
              activeRegion={activeRegion}
              onSelectRegion={onSelectRegion}
            >
              <div className={compact ? "scale-75 origin-left" : ""}>
                <PaymentIcons
                  methods={enabledPaymentMethods}
                  size={compact ? 18 : payments.size || 24}
                  spacing={payments.spacing ?? 6}
                  align={payments.align || "right"}
                />
              </div>
            </EditableRegion>
          )}
        </div>

        {/* FestiveFooter Branding (enabled on Free plan, removable on Basic/Pro) */}
        {showBranding && !compact && (
          <div className="mt-3 pt-2.5 border-t border-white/10 text-center">
            <span className="inline-flex items-center gap-1 text-[10px] tracking-wide opacity-65">
              Powered by <strong className="font-semibold opacity-90">FestiveFooter</strong>
            </span>
          </div>
        )}
      </div>
    </footer>
  );
}
