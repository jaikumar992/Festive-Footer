import React from "react";
import { sanitizeHref } from "../../utils/helpers";

export function SocialPlatformSvg({ platform, size = 18 }) {
  const props = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
  };

  switch (platform) {
    case "instagram":
      return (
        <svg {...props}>
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case "facebook":
      return (
        <svg {...props}>
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "twitter":
      return (
        <svg {...props}>
          <path d="M4 4l16 16M20 4L4 20" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...props}>
          <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
          <path d="m10 15 5-3-5-3z" fill="currentColor" />
        </svg>
      );
    case "pinterest":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9.5" />
          <path d="M10.5 16.5L12 10m0 0c1.4-.9 3.5-.3 3.5 1.8 0 2.1-1.5 3.1-3.2 2.4" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...props}>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case "tiktok":
      return (
        <svg {...props}>
          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg {...props}>
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      );
    case "telegram":
      return (
        <svg {...props}>
          <path d="m22 2-7 20-4-9-9-4Z" />
          <path d="M22 2 11 13" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9.5" />
          <path d="M2 12h20" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      );
  }
}

export function SocialIconsRow({
  social,
  fallbackColor = "#FDE68A",
  compact = false,
  alignClass = "justify-start",
  onClickItem,
  editable = false,
}) {
  if (!social || social.enabled === false) return null;
  const enabledItems = (social.items || []).filter((i) => i.enabled);
  if (!enabledItems.length) return null;

  const size = compact ? 12 : Number(social.iconSize) || 18;
  const color = social.iconColor || fallbackColor;
  const bg = social.iconBg && social.iconBg !== "transparent" ? social.iconBg : "transparent";
  const radius = social.iconRadius ?? 999;
  const hasBg = bg !== "transparent";

  return (
    <div
      className={`flex flex-wrap items-center ${alignClass}`}
      style={{ gap: compact ? 6 : `${social.gap ?? 10}px` }}
    >
      {enabledItems.map((item) => (
        <a
          key={item.id || item.platform}
          href={sanitizeHref(item.url)}
          target={item.newTab ? "_blank" : undefined}
          rel={item.newTab ? "noopener noreferrer" : undefined}
          aria-label={item.label || item.platform}
          title={item.label || item.platform}
          onClick={(e) => {
            if (editable) {
              e.preventDefault();
              e.stopPropagation();
              onClickItem?.("social");
            }
          }}
          className="inline-flex items-center justify-center transition-transform hover:scale-110"
          style={{
            color,
            backgroundColor: bg,
            borderRadius: `${radius}px`,
            padding: hasBg && !compact ? "7px" : "2px",
          }}
        >
          <SocialPlatformSvg platform={item.platform} size={size} />
        </a>
      ))}
    </div>
  );
}
