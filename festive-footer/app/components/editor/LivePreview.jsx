import React, { useEffect, useRef, useState } from "react";
import { ShoppingBag, Search, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import { FooterRenderer } from "../footer/FooterRenderer";

const VIEWPORT_WIDTHS = {
  desktop: 1440,
  tablet: 768,
  mobile: 375,
  storefront: 1280,
};

function MockStorefrontHeader({ storeName, isMobile }) {
  return (
    <div className="bg-white border-b border-slate-200">
      <div className="bg-slate-900 text-white text-[11px] py-1.5 px-4 text-center font-medium tracking-wide">
        Complimentary festive gift wrapping on orders over $75 · Storefront Preview
      </div>
      <div className="px-6 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <img src="/assets/icons/store-logo.svg" alt={storeName} className="w-8 h-8 rounded-lg" />
          <span className="font-semibold text-slate-900 tracking-tight">{storeName}</span>
        </div>
        {!isMobile && (
          <nav
            className="flex items-center gap-6 text-xs font-medium text-slate-600"
            aria-label="Mock storefront navigation"
          >
            <span>New Arrivals</span>
            <span>Best Sellers</span>
            <span>Seasonal Gifts</span>
            <span>About</span>
          </nav>
        )}
        <div className="flex items-center gap-3 text-slate-600">
          <Search className="w-4 h-4" />
          <ShoppingBag className="w-4 h-4" />
        </div>
      </div>
      <div className={`px-6 py-8 bg-gradient-to-br from-slate-50 to-indigo-50/40 ${isMobile ? "text-center" : ""}`}>
        <div
          className={`max-w-5xl mx-auto flex ${
            isMobile ? "flex-col" : "flex-row items-center justify-between"
          } gap-6`}
        >
          <div className="space-y-2 max-w-md">
            <span className="inline-block px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full bg-indigo-100 text-indigo-700">
              Seasonal Collection
            </span>
            <h4 className={`${isMobile ? "text-xl" : "text-2xl"} font-semibold text-slate-900 tracking-tight`}>
              Curated gifts for every celebration
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Preview how your customized Festive Footer pairs with your store layout, products, and typography.
            </p>
            <button
              type="button"
              onClick={(e) => e.preventDefault()}
              className="mt-2 inline-flex items-center px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-white"
            >
              Shop Collection
            </button>
          </div>
          <div className={`grid ${isMobile ? "grid-cols-2" : "grid-cols-3"} gap-3 flex-1 max-w-md`}>
            {[
              { name: "Ceramic Candle Set", price: "$48.00", bg: "from-amber-100 to-orange-50" },
              { name: "Linen Throw Blanket", price: "$84.00", bg: "from-indigo-100 to-slate-100" },
              { name: "Artisan Tea Caddy", price: "$36.00", bg: "from-emerald-100 to-teal-50" },
            ].map((item, idx) => (
              <div
                key={item.name}
                className={`rounded-xl bg-white border border-slate-200 p-2.5 shadow-sm ${
                  isMobile && idx === 2 ? "hidden" : ""
                }`}
              >
                <div className={`h-16 rounded-lg bg-gradient-to-br ${item.bg} mb-2`} />
                <div className="text-[11px] font-medium text-slate-800 truncate">{item.name}</div>
                <div className="text-[11px] text-slate-500">{item.price}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function LivePreview({
  theme,
  content,
  device = "desktop",
  storeContent,
  animationsEnabledGlobal = true,
  showBranding = true,
  autoFit = true,
  showZoomBar = true,
  editable = false,
  activeRegion = null,
  onSelectRegion,
}) {
  const containerRef = useRef(null);
  const contentRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(800);
  const [contentHeight, setContentHeight] = useState(340);
  const [zoomOverride, setZoomOverride] = useState(null);

  const targetWidth = VIEWPORT_WIDTHS[device] || 1440;
  const effectiveViewport =
    device === "mobile" ? "mobile" : device === "tablet" ? "tablet" : "desktop";

  useEffect(() => {
    setZoomOverride(null);
  }, [device]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) setContainerWidth(entry.contentRect.width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = contentRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) setContentHeight(entry.contentRect.height);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [theme, content, device]);

  const availableWidth = Math.max(260, containerWidth - 8);
  const fitScale = autoFit ? Math.min(1, availableWidth / targetWidth) : 1;
  const scale = zoomOverride !== null ? zoomOverride : fitScale;

  const scaledWidth = targetWidth * scale;
  const scaledHeight = contentHeight * scale;

  const brandName = content?.brand?.name || storeContent?.storeName || "Your Store";

  return (
    <div ref={containerRef} className="w-full flex flex-col items-center gap-3">
      {showZoomBar && (
        <div className="w-full flex flex-wrap items-center justify-between gap-2 text-xs text-[#616569] px-1">
          <div className="flex items-center gap-2">
            <span className="font-medium">
              {device === "storefront"
                ? "Full Storefront Preview"
                : `${device.charAt(0).toUpperCase() + device.slice(1)} Viewport`}{" "}
              <span className="text-[#8C9196] font-mono">({targetWidth}px)</span>
            </span>
            {editable && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-semibold">
                Click any element to edit
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 bg-white border border-[#E1E3E5] rounded-lg px-1.5 py-0.5 shadow-sm">
            <button
              type="button"
              onClick={() => setZoomOverride(Math.max(0.25, +(scale - 0.1).toFixed(2)))}
              aria-label="Zoom out preview"
              className="p-1 hover:bg-[#F1F2F4] rounded"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono text-[11px] min-w-[42px] text-center text-[#1A1C1E]">
              {Math.round(scale * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoomOverride(Math.min(1.25, +(scale + 0.1).toFixed(2)))}
              aria-label="Zoom in preview"
              className="p-1 hover:bg-[#F1F2F4] rounded"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            {zoomOverride !== null && (
              <button
                type="button"
                onClick={() => setZoomOverride(null)}
                title="Reset to auto-fit"
                aria-label="Reset zoom"
                className="p-1 hover:bg-[#F1F2F4] rounded text-indigo-600"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      )}

      <div className="w-full overflow-x-auto flex justify-center pb-2">
        <div
          className="relative shrink-0 transition-[width,height] duration-150"
          style={{
            width: `${scaledWidth}px`,
            height: `${Math.max(120, scaledHeight)}px`,
          }}
        >
          <div
            ref={contentRef}
            className={`absolute top-0 left-0 origin-top-left bg-white overflow-hidden shadow-card-hover border border-[#D2D5D8] ${
              device === "mobile" ? "rounded-[24px] border-[6px] border-slate-800" : "rounded-xl"
            }`}
            style={{
              width: `${targetWidth}px`,
              transform: `scale(${scale})`,
            }}
          >
            {device !== "mobile" && (
              <div className="flex items-center justify-between px-4 py-2 bg-[#F6F6F7] border-b border-[#E1E3E5]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="px-4 py-0.5 rounded bg-white border border-[#E1E3E5] text-[11px] text-[#616569] font-mono">
                  {brandName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.myshopify.com
                </div>
                <div className="w-12" />
              </div>
            )}

            {device === "storefront" ? (
              <MockStorefrontHeader storeName={brandName} isMobile={false} />
            ) : (
              <div className="px-6 py-4 bg-white border-b border-dashed border-slate-200 flex items-center justify-between text-[11px] text-slate-400">
                <span className="font-medium uppercase tracking-wider">Storefront Content Above Footer</span>
                <span className="font-mono">{effectiveViewport}</span>
              </div>
            )}

            <FooterRenderer
              theme={theme}
              content={content}
              storeContent={storeContent}
              animationsEnabledGlobal={animationsEnabledGlobal}
              showBranding={showBranding}
              viewportMode={effectiveViewport}
              editable={editable}
              activeRegion={activeRegion}
              onSelectRegion={onSelectRegion}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
