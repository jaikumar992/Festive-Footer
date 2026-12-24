import React from "react";

/**
 * Local inline SVG payment method badges.
 * Visual preview only — displaying a badge does not enable payment processing.
 */
export function PaymentIcons({
  methods = ["visa", "mastercard", "amex", "paypal", "shoppay", "applepay"],
  size = 24,
  spacing = 6,
  align = "right",
}) {
  const height = Math.max(18, Math.min(40, Number(size) || 24));
  const width = Math.round(height * 1.58);

  const justifyClass =
    align === "left" ? "justify-start" : align === "center" ? "justify-center" : "justify-end";

  const renderBadge = (method) => {
    const common = {
      key: method,
      width,
      height,
      viewBox: "0 0 38 24",
      role: "img",
      className: "shrink-0 rounded-[4px] shadow-sm",
    };

    switch (method) {
      case "visa":
        return (
          <svg {...common} aria-label="Visa">
            <rect width="38" height="24" rx="4" fill="#FFFFFF" stroke="#E2E8F0" />
            <text
              x="19"
              y="15.8"
              textAnchor="middle"
              fill="#1A1F71"
              fontSize="9.5"
              fontWeight="800"
              fontFamily="Arial, sans-serif"
              letterSpacing="0.5"
            >
              VISA
            </text>
          </svg>
        );
      case "mastercard":
        return (
          <svg {...common} aria-label="Mastercard">
            <rect width="38" height="24" rx="4" fill="#FFFFFF" stroke="#E2E8F0" />
            <circle cx="15.5" cy="12" r="5.5" fill="#EB001B" />
            <circle cx="22.5" cy="12" r="5.5" fill="#F79E1B" fillOpacity="0.92" />
          </svg>
        );
      case "amex":
        return (
          <svg {...common} aria-label="American Express">
            <rect width="38" height="24" rx="4" fill="#2E77BC" />
            <text
              x="19"
              y="15.3"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="7.6"
              fontWeight="800"
              fontFamily="Arial, sans-serif"
            >
              AMEX
            </text>
          </svg>
        );
      case "paypal":
        return (
          <svg {...common} aria-label="PayPal">
            <rect width="38" height="24" rx="4" fill="#FFFFFF" stroke="#E2E8F0" />
            <text
              x="19"
              y="15.3"
              textAnchor="middle"
              fill="#003087"
              fontSize="7.5"
              fontWeight="800"
              fontFamily="Arial, sans-serif"
            >
              Pay<tspan fill="#0079C1">Pal</tspan>
            </text>
          </svg>
        );
      case "shoppay":
        return (
          <svg {...common} aria-label="Shop Pay">
            <rect width="38" height="24" rx="4" fill="#5A31F4" />
            <text
              x="19"
              y="15.3"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="7.6"
              fontWeight="700"
              fontFamily="Arial, sans-serif"
            >
              Shop
            </text>
          </svg>
        );
      case "applepay":
        return (
          <svg {...common} aria-label="Apple Pay">
            <rect width="38" height="24" rx="4" fill="#111827" />
            <text
              x="19"
              y="15.2"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="7.4"
              fontWeight="600"
              fontFamily="Arial, sans-serif"
            >
              &#63743; Pay
            </text>
          </svg>
        );
      case "googlepay":
        return (
          <svg {...common} aria-label="Google Pay">
            <rect width="38" height="24" rx="4" fill="#FFFFFF" stroke="#E2E8F0" />
            <text
              x="19"
              y="15.3"
              textAnchor="middle"
              fill="#3C4043"
              fontSize="7.8"
              fontWeight="700"
              fontFamily="Arial, sans-serif"
            >
              <tspan fill="#4285F4">G</tspan> Pay
            </text>
          </svg>
        );
      case "upi":
        return (
          <svg {...common} aria-label="UPI">
            <rect width="38" height="24" rx="4" fill="#FFFFFF" stroke="#E2E8F0" />
            <text
              x="17"
              y="15.4"
              textAnchor="middle"
              fill="#1E293B"
              fontSize="8.2"
              fontWeight="800"
              fontFamily="Arial, sans-serif"
            >
              UPI
            </text>
            <polygon points="27,7 32,12 27,17" fill="#138808" />
            <polygon points="24.5,7 29.5,12 24.5,17" fill="#FF9933" fillOpacity="0.9" />
          </svg>
        );
      case "rupay":
        return (
          <svg {...common} aria-label="RuPay">
            <rect width="38" height="24" rx="4" fill="#FFFFFF" stroke="#E2E8F0" />
            <text
              x="19"
              y="15.3"
              textAnchor="middle"
              fill="#1B3664"
              fontSize="7.6"
              fontWeight="800"
              fontFamily="Arial, sans-serif"
            >
              Ru<tspan fill="#F26522">Pay</tspan>
            </text>
          </svg>
        );
      default:
        return null;
    }
  };

  if (!methods.length) return null;

  return (
    <div
      className={`flex flex-wrap items-center ${justifyClass}`}
      style={{ gap: `${spacing}px` }}
    >
      {methods.map(renderBadge)}
    </div>
  );
}
