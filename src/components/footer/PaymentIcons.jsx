import React from 'react';

/**
 * Local inline SVG payment badges for realistic Shopify storefront footers.
 */
export function PaymentIcons({ methods = ['visa', 'mastercard', 'amex', 'paypal', 'shoppay', 'applepay'] }) {
  const renderBadge = (method) => {
    switch (method) {
      case 'visa':
        return (
          <svg key={method} width="38" height="24" viewBox="0 0 38 24" role="img" aria-label="Visa">
            <rect width="38" height="24" rx="4" fill="#FFFFFF" stroke="#E2E8F0" />
            <text x="19" y="16" textAnchor="middle" fill="#1A1F71" fontSize="10" fontWeight="800" fontFamily="Arial, sans-serif" letterSpacing="0.5">
              VISA
            </text>
          </svg>
        );
      case 'mastercard':
        return (
          <svg key={method} width="38" height="24" viewBox="0 0 38 24" role="img" aria-label="Mastercard">
            <rect width="38" height="24" rx="4" fill="#FFFFFF" stroke="#E2E8F0" />
            <circle cx="15.5" cy="12" r="5.5" fill="#EB001B" />
            <circle cx="22.5" cy="12" r="5.5" fill="#F79E1B" fillOpacity="0.9" />
          </svg>
        );
      case 'amex':
        return (
          <svg key={method} width="38" height="24" viewBox="0 0 38 24" role="img" aria-label="American Express">
            <rect width="38" height="24" rx="4" fill="#2E77BC" />
            <text x="19" y="15.5" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily="Arial, sans-serif">
              AMEX
            </text>
          </svg>
        );
      case 'paypal':
        return (
          <svg key={method} width="38" height="24" viewBox="0 0 38 24" role="img" aria-label="PayPal">
            <rect width="38" height="24" rx="4" fill="#FFFFFF" stroke="#E2E8F0" />
            <text x="19" y="15.5" textAnchor="middle" fill="#003087" fontSize="7.5" fontWeight="800" fontFamily="Arial, sans-serif">
              Pay<tspan fill="#0079C1">Pal</tspan>
            </text>
          </svg>
        );
      case 'shoppay':
        return (
          <svg key={method} width="38" height="24" viewBox="0 0 38 24" role="img" aria-label="Shop Pay">
            <rect width="38" height="24" rx="4" fill="#5A31F4" />
            <text x="19" y="15.5" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="700" fontFamily="Arial, sans-serif">
              Shop
            </text>
          </svg>
        );
      case 'applepay':
        return (
          <svg key={method} width="38" height="24" viewBox="0 0 38 24" role="img" aria-label="Apple Pay">
            <rect width="38" height="24" rx="4" fill="#111827" />
            <text x="19" y="15.5" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="600" fontFamily="Arial, sans-serif">
               Pay
            </text>
          </svg>
        );
      default:
        return null;
    }
  };

  return <div className="flex flex-wrap items-center gap-1.5">{methods.map(renderBadge)}</div>;
}
