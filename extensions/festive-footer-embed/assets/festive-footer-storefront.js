(function () {
  "use strict";

  var PARTICLE_SEEDS = [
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

  var DEFAULT_STORE_LOGO_SVG =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" fill="none" style="width:100%;height:100%;display:block">' +
    '<rect width="36" height="36" rx="8" fill="#1E293B"/>' +
    '<path d="M10 24L18 10L26 24H21.6L18 17.5L14.4 24H10Z" fill="#F8FAFC"/>' +
    '<circle cx="18" cy="24" r="2.2" fill="#A78BFA"/>' +
    "</svg>";

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function sanitizeHref(raw, fallback) {
    var fb = fallback || "#";
    var val = String(raw == null ? "" : raw).trim();
    if (!val) return fb;
    var low = val.toLowerCase();
    if (
      low.indexOf("javascript:") === 0 ||
      low.indexOf("vbscript:") === 0 ||
      low.indexOf("data:") === 0 ||
      low.indexOf("file:") === 0
    ) {
      return fb;
    }
    return val;
  }

  /**
   * Exact 1:1 port of MotifSvg from app/components/footer/FestivalDecoration.jsx
   */
  function motifSvg(type, color, secondary, size) {
    var s = size || 42;
    var open =
      '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none" aria-hidden="true">';
    var close = "</svg>";
    var c = color || "#FDE68A";
    var sec = secondary || "#FB923C";

    switch (type) {
      case "snowflakes":
        return (
          open +
          '<g stroke="' + c + '" stroke-width="2.5" stroke-linecap="round">' +
          '<line x1="32" y1="6" x2="32" y2="58"/><line x1="6" y1="32" x2="58" y2="32"/>' +
          '<line x1="13" y1="13" x2="51" y2="51"/><line x1="51" y1="13" x2="13" y2="51"/>' +
          '<polyline points="26,13 32,19 38,13"/><polyline points="26,51 32,45 38,51"/>' +
          '<polyline points="13,26 19,32 13,38"/><polyline points="51,26 45,32 51,38"/>' +
          '<circle cx="32" cy="32" r="5" fill="' + c + '" fill-opacity="0.25"/></g>' +
          close
        );

      case "trees":
        return (
          open +
          '<polygon points="32,8 16,28 48,28" fill="#16A34A" fill-opacity="0.9" stroke="' + sec + '" stroke-width="1.5"/>' +
          '<polygon points="32,19 12,42 52,42" fill="#15803D" fill-opacity="0.92" stroke="' + sec + '" stroke-width="1.5"/>' +
          '<polygon points="32,31 9,53 55,53" fill="#166534" stroke="' + sec + '" stroke-width="1.5"/>' +
          '<rect x="28" y="53" width="8" height="7" rx="1" fill="#78350F"/>' +
          '<circle cx="32" cy="7" r="3.5" fill="' + sec + '"/>' +
          '<circle cx="24" cy="36" r="2.2" fill="#EF4444"/>' +
          '<circle cx="39" cy="39" r="2.2" fill="' + sec + '"/>' +
          '<circle cx="22" cy="48" r="2.3" fill="' + sec + '"/>' +
          '<circle cx="42" cy="47" r="2.2" fill="#F8FAFC"/>' +
          close
        );

      case "gifts":
        return (
          open +
          '<rect x="12" y="26" width="40" height="30" rx="3" fill="' + c + '" fill-opacity="0.28" stroke="' + c + '" stroke-width="2.4"/>' +
          '<rect x="9" y="19" width="46" height="9" rx="2" fill="' + c + '" fill-opacity="0.4" stroke="' + c + '" stroke-width="2.2"/>' +
          '<rect x="29" y="19" width="6" height="37" fill="' + sec + '"/>' +
          '<rect x="12" y="37" width="40" height="5" fill="' + sec + '"/>' +
          '<path d="M32 19C26 9 16 11 20 19H32ZM32 19C38 9 48 11 44 19H32Z" fill="' + sec + '" fill-opacity="0.85"/>' +
          close
        );

      case "diyas":
        return (
          open +
          '<ellipse cx="32" cy="20" rx="8" ry="12" fill="#FDE047" fill-opacity="0.28"/>' +
          '<path d="M32 8C37 16 39 22 32 28C25 22 27 16 32 8Z" fill="#FB923C"/>' +
          '<path d="M32 14C34.5 19 35.5 22.5 32 26C28.5 22.5 29.5 19 32 14Z" fill="#FEF08A"/>' +
          '<path d="M10 34C10 47 20 55 32 55C44 55 54 47 54 34H10Z" fill="' + sec + '" stroke="' + c + '" stroke-width="2"/>' +
          '<ellipse cx="32" cy="34" rx="22" ry="6" fill="' + c + '" fill-opacity="0.35" stroke="' + c + '" stroke-width="2"/>' +
          '<path d="M18 44Q32 52 46 44" stroke="' + c + '" stroke-width="2" stroke-linecap="round" fill="none"/>' +
          '<circle cx="23" cy="40" r="1.8" fill="#FEF08A"/><circle cx="32" cy="43" r="1.8" fill="#FEF08A"/><circle cx="41" cy="40" r="1.8" fill="#FEF08A"/>' +
          close
        );

      case "rangoli":
        return (
          open +
          '<g transform="translate(32,32)">' +
          [0, 45, 90, 135, 180, 225, 270, 315]
            .map(function (d) {
              return (
                '<ellipse cx="0" cy="-16" rx="6" ry="11" fill="' +
                (d % 90 === 0 ? c : sec) +
                '" fill-opacity="0.65" stroke="' + c + '" stroke-width="1.2" transform="rotate(' + d + ')"/>'
              );
            })
            .join("") +
          '<circle cx="0" cy="0" r="9" fill="' + sec + '" stroke="' + c + '" stroke-width="2"/>' +
          '<circle cx="0" cy="0" r="4" fill="#FEF9C3"/></g>' +
          close
        );

      case "hearts":
        return (
          open +
          '<path d="M32 54C32 54 10 40 10 23.5C10 16.2 15.8 11 22.5 11C26.7 11 30.2 13.3 32 16.6C33.8 13.3 37.3 11 41.5 11C48.2 11 54 16.2 54 23.5C54 40 32 54 32 54Z" fill="' + c + '" fill-opacity="0.72" stroke="' + sec + '" stroke-width="2"/>' +
          '<path d="M20 20C21.5 17 24.5 16 26.5 16.8" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" fill="none" stroke-opacity="0.75"/>' +
          close
        );

      case "roses":
        return (
          open +
          '<path d="M32 36V58" stroke="#16A34A" stroke-width="3" stroke-linecap="round"/>' +
          '<path d="M32 48C25 46 21 42 21 38C26 39 30 42 32 48Z" fill="#22C55E"/>' +
          '<path d="M32 52C39 49 43 45 43 41C38 42 34 45 32 52Z" fill="#16A34A"/>' +
          '<circle cx="32" cy="24" r="14" fill="' + c + '" fill-opacity="0.82"/>' +
          '<path d="M24 23C24 18 29 14 34 15C39 16 41 21 39 26C37 31 30 33 26 29C23 26 25 21 29 20C33 19 36 22 35 25" stroke="' + sec + '" stroke-width="2" stroke-linecap="round" fill="none"/>' +
          close
        );

      case "stars":
        return (
          open +
          '<path d="M32 6L38.2 23.5L56 24.2L42 35.4L46.8 53L32 42.7L17.2 53L22 35.4L8 24.2L25.8 23.5L32 6Z" fill="' + c + '" fill-opacity="0.75" stroke="' + sec + '" stroke-width="1.6"/>' +
          '<circle cx="32" cy="30" r="3" fill="#FFFFFF" fill-opacity="0.8"/>' +
          close
        );

      case "pumpkins":
        return (
          open +
          '<path d="M32 10C32 10 35 13 34 19" stroke="#15803D" stroke-width="4" stroke-linecap="round"/>' +
          '<ellipse cx="22" cy="38" rx="12" ry="16" fill="#C2410C" stroke="' + c + '" stroke-width="1.6"/>' +
          '<ellipse cx="42" cy="38" rx="12" ry="16" fill="#C2410C" stroke="' + c + '" stroke-width="1.6"/>' +
          '<ellipse cx="32" cy="38" rx="13" ry="17" fill="' + c + '" stroke="#9A3412" stroke-width="1.4"/>' +
          '<polygon points="24,33 28,29 30,35" fill="#FEF08A"/>' +
          '<polygon points="40,33 36,29 34,35" fill="#FEF08A"/>' +
          '<path d="M22 44L26 47L29 44L32 47L35 44L38 47L42 44" stroke="#FEF08A" stroke-width="2.4" stroke-linecap="round" fill="none"/>' +
          close
        );

      case "bats":
        return (
          open +
          '<path d="M32 25C28 21 26 17 26 17L28 24C21 20 12 20 4 27C10 29 12 34 13 38C17 34 21 35 24 39C27 36 30 37 32 41C34 37 37 36 40 39C43 35 47 34 51 38C52 34 54 29 60 27C52 20 43 20 36 24L38 17C38 17 36 21 32 25Z" fill="' + sec + '" fill-opacity="0.88" stroke="' + c + '" stroke-width="1.2"/>' +
          '<circle cx="29.5" cy="29" r="1.4" fill="#FEF08A"/><circle cx="34.5" cy="29" r="1.4" fill="#FEF08A"/>' +
          close
        );

      case "lanterns":
        return (
          open +
          '<line x1="32" y1="4" x2="32" y2="14" stroke="' + c + '" stroke-width="2.2"/>' +
          '<rect x="24" y="13" width="16" height="5" rx="1.5" fill="' + c + '"/>' +
          '<ellipse cx="32" cy="33" rx="16" ry="17" fill="#DC2626" fill-opacity="0.85" stroke="' + c + '" stroke-width="2"/>' +
          '<ellipse cx="32" cy="33" rx="8" ry="17" stroke="' + c + '" stroke-width="1.5" fill="none" stroke-opacity="0.7"/>' +
          '<ellipse cx="32" cy="33" rx="5" ry="6" fill="#FEF08A" fill-opacity="0.55"/>' +
          '<rect x="25" y="48" width="14" height="4" rx="1" fill="' + c + '"/>' +
          '<line x1="32" y1="52" x2="32" y2="61" stroke="' + c + '" stroke-width="2.2"/>' +
          '<line x1="28" y1="52" x2="27" y2="59" stroke="' + sec + '" stroke-width="1.6"/>' +
          '<line x1="36" y1="52" x2="37" y2="59" stroke="' + sec + '" stroke-width="1.6"/>' +
          close
        );

      case "flowers":
        return (
          open +
          '<g transform="translate(32,32)">' +
          [0, 60, 120, 180, 240, 300]
            .map(function (d) {
              return (
                '<ellipse cx="0" cy="-14" rx="8" ry="12" fill="' + c +
                '" fill-opacity="0.75" stroke="' + sec + '" stroke-width="1.2" transform="rotate(' + d + ')"/>'
              );
            })
            .join("") +
          '<circle cx="0" cy="0" r="7" fill="#FDE047" stroke="' + sec + '" stroke-width="1.5"/></g>' +
          close
        );

      case "lotus":
        return (
          open +
          '<path d="M32 10C40 22 42 35 32 45C22 35 24 22 32 10Z" fill="' + sec + '" fill-opacity="0.85" stroke="' + c + '" stroke-width="1.6"/>' +
          '<path d="M18 19C28 24 33 34 32 45C21 43 14 32 18 19Z" fill="' + c + '" fill-opacity="0.75" stroke="' + c + '" stroke-width="1.4"/>' +
          '<path d="M46 19C36 24 31 34 32 45C43 43 50 32 46 19Z" fill="' + c + '" fill-opacity="0.75" stroke="' + c + '" stroke-width="1.4"/>' +
          '<path d="M8 31C18 30 28 36 32 46C20 48 11 42 8 31Z" fill="' + sec + '" fill-opacity="0.65"/>' +
          '<path d="M56 31C46 30 36 36 32 46C44 48 53 42 56 31Z" fill="' + sec + '" fill-opacity="0.65"/>' +
          '<path d="M14 50Q32 58 50 50" stroke="' + c + '" stroke-width="2.5" stroke-linecap="round" fill="none"/>' +
          close
        );

      case "confetti":
        return (
          open +
          '<rect x="10" y="14" width="10" height="5" rx="2" fill="' + c + '" transform="rotate(28 15 16)"/>' +
          '<rect x="38" y="12" width="12" height="5" rx="2" fill="' + sec + '" transform="rotate(-32 44 14)"/>' +
          '<circle cx="28" cy="28" r="3.5" fill="' + c + '"/>' +
          '<polygon points="48,34 55,40 46,45" fill="#F472B6"/>' +
          '<rect x="14" y="42" width="11" height="5" rx="2" fill="#34D399" transform="rotate(-20 19 44)"/>' +
          '<circle cx="35" cy="49" r="3" fill="' + sec + '"/>' +
          '<path d="M22 10Q28 16 22 22" stroke="' + sec + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
          close
        );

      case "fireworks":
        return (
          open +
          '<g transform="translate(32,32)">' +
          [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]
            .map(function (d, i) {
              return (
                '<line x1="0" y1="-7" x2="0" y2="' + (i % 2 === 0 ? "-25" : "-18") +
                '" stroke="' + (i % 2 === 0 ? c : sec) + '" stroke-width="' + (i % 2 === 0 ? "2.4" : "1.8") +
                '" stroke-linecap="round" transform="rotate(' + d + ')"/>'
              );
            })
            .join("") +
          [0, 60, 120, 180, 240, 300]
            .map(function (d) {
              return '<circle cx="0" cy="-27" r="2.2" fill="#FFFFFF" transform="rotate(' + d + ')"/>';
            })
            .join("") +
          '<circle cx="0" cy="0" r="3.5" fill="' + c + '"/></g>' +
          close
        );

      case "crescent":
        return (
          open +
          '<path d="M42 12A20 20 0 1 0 50 45A16 16 0 1 1 42 12Z" fill="' + c + '" fill-opacity="0.9"/>' +
          '<path d="M46 18L48 23L53 23.5L49 27L50.5 32L46 29L41.5 32L43 27L39 23.5L44 23L46 18Z" fill="' + sec + '"/>' +
          '<circle cx="38" cy="14" r="1.8" fill="' + c + '"/>' +
          close
        );

      case "geometric":
        return (
          open +
          '<g transform="translate(32,32)">' +
          '<rect x="-18" y="-18" width="36" height="36" fill="none" stroke="' + c + '" stroke-width="2"/>' +
          '<rect x="-18" y="-18" width="36" height="36" fill="none" stroke="' + c + '" stroke-width="2" transform="rotate(45)"/>' +
          '<circle cx="0" cy="0" r="10" fill="none" stroke="' + sec + '" stroke-width="2"/>' +
          '<circle cx="0" cy="0" r="3.5" fill="' + c + '"/></g>' +
          close
        );

      case "leaves":
        return (
          open +
          '<path d="M32 8L36 22L46 18L42 29L54 32L40 39L43 46L32 42L21 46L24 39L10 32L22 29L18 18L28 22L32 8Z" fill="' + c + '" fill-opacity="0.86" stroke="' + sec + '" stroke-width="1.6"/>' +
          '<line x1="32" y1="22" x2="32" y2="57" stroke="#78350F" stroke-width="2.5" stroke-linecap="round"/>' +
          close
        );

      case "eggs":
        return (
          open +
          '<ellipse cx="32" cy="34" rx="18" ry="23" fill="' + c + '" fill-opacity="0.3" stroke="' + c + '" stroke-width="2.4"/>' +
          '<path d="M16 28Q24 22 32 28T48 28" stroke="' + sec + '" stroke-width="3" fill="none"/>' +
          '<path d="M15 39Q24 34 32 39T49 39" stroke="' + c + '" stroke-width="3" fill="none"/>' +
          '<circle cx="24" cy="20" r="2.3" fill="' + sec + '"/><circle cx="39" cy="20" r="2.3" fill="' + sec + '"/><circle cx="32" cy="48" r="2.6" fill="' + sec + '"/>' +
          close
        );

      case "shamrocks":
        return (
          open +
          '<circle cx="32" cy="18" r="10" fill="' + c + '" fill-opacity="0.88"/>' +
          '<circle cx="20" cy="30" r="10" fill="' + c + '" fill-opacity="0.88"/>' +
          '<circle cx="44" cy="30" r="10" fill="' + c + '" fill-opacity="0.88"/>' +
          '<path d="M32 32C32 44 35 52 40 57" stroke="' + sec + '" stroke-width="3.5" stroke-linecap="round" fill="none"/>' +
          '<circle cx="32" cy="27" r="3" fill="' + sec + '" fill-opacity="0.8"/>' +
          close
        );

      case "rakhi":
        return (
          open +
          '<path d="M4 32H18M46 32H60" stroke="' + sec + '" stroke-width="3.5" stroke-dasharray="4 3" stroke-linecap="round"/>' +
          '<circle cx="32" cy="32" r="15" fill="' + c + '" fill-opacity="0.85" stroke="' + sec + '" stroke-width="2.4"/>' +
          '<circle cx="32" cy="32" r="9" fill="#FEF3C7" stroke="' + sec + '" stroke-width="1.8"/>' +
          '<circle cx="32" cy="32" r="4" fill="' + c + '"/>' +
          '<circle cx="14" cy="32" r="3" fill="' + sec + '"/><circle cx="50" cy="32" r="3" fill="' + sec + '"/>' +
          close
        );

      case "tricolor":
        return (
          open +
          '<path d="M8 22Q32 10 56 22" stroke="#FF9933" stroke-width="6" stroke-linecap="round" fill="none"/>' +
          '<path d="M8 32Q32 20 56 32" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" fill="none"/>' +
          '<path d="M8 42Q32 30 56 42" stroke="#138808" stroke-width="6" stroke-linecap="round" fill="none"/>' +
          '<circle cx="32" cy="27" r="6" fill="none" stroke="#1E3A8A" stroke-width="1.8"/>' +
          [0, 30, 60, 90, 120, 150]
            .map(function (d) {
              return '<line x1="32" y1="21" x2="32" y2="33" stroke="#1E3A8A" stroke-width="1" transform="rotate(' + d + ' 32 27)"/>';
            })
            .join("") +
          close
        );

      case "garba":
        return (
          open +
          '<path d="M4 16Q32 42 60 16" stroke="' + c + '" stroke-width="2.4" fill="none"/>' +
          [14, 32, 50]
            .map(function (x, i) {
              return (
                '<circle cx="' + x + '" cy="' + (i === 1 ? 30 : 23) + '" r="' + (i === 1 ? 8 : 6) +
                '" fill="' + (i === 1 ? sec : c) + '" fill-opacity="0.88" stroke="#FFFFFF" stroke-width="1.2"/>' +
                '<path d="M' + (x - 4) + " " + (i === 1 ? 42 : 33) + " L" + x + " " + (i === 1 ? 52 : 42) + " L" + (x + 4) + " " + (i === 1 ? 42 : 33) + ' Z" fill="' + c + '"/>'
              );
            })
            .join("") +
          close
        );

      case "clouds":
        return (
          open +
          '<path d="M14 42H48A10 10 0 0 0 46 22A14 14 0 0 0 20 26A9 9 0 0 0 14 42Z" fill="none" stroke="' + c + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<path d="M22 36C24 31 31 31 33 35" stroke="' + sec + '" stroke-width="2.2" stroke-linecap="round" fill="none"/>' +
          close
        );

      case "sale":
        return (
          open +
          '<polygon points="32,4 40,18 56,14 48,28 60,38 44,44 46,59 32,50 18,59 20,44 4,38 16,28 8,14 24,18" fill="' + c + '" fill-opacity="0.88"/>' +
          '<text x="32" y="37" text-anchor="middle" fill="#09090B" font-size="13" font-weight="800" font-family="Poppins,Arial,sans-serif">SALE</text>' +
          close
        );

      case "splashes":
        return (
          open +
          '<circle cx="24" cy="30" r="14" fill="#EC4899" fill-opacity="0.65"/>' +
          '<circle cx="40" cy="26" r="12" fill="#22D3EE" fill-opacity="0.62"/>' +
          '<circle cx="34" cy="40" r="11" fill="#FACC15" fill-opacity="0.7"/>' +
          '<circle cx="14" cy="14" r="4" fill="#A855F7" fill-opacity="0.8"/>' +
          '<circle cx="52" cy="16" r="3.5" fill="#4ADE80" fill-opacity="0.8"/>' +
          '<circle cx="50" cy="48" r="4" fill="#FB923C" fill-opacity="0.8"/>' +
          close
        );

      case "menorah":
        return (
          open +
          '<g stroke="' + c + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
          '<line x1="32" y1="16" x2="32" y2="54"/>' +
          '<path d="M12 24C12 36 21 40 32 40C43 40 52 36 52 24"/>' +
          '<path d="M18 24C18 33 24 36 32 36C40 36 46 33 46 24"/>' +
          '<path d="M24 24C24 30 27.5 32 32 32C36.5 32 40 30 40 24"/>' +
          '<line x1="22" y1="54" x2="42" y2="54" stroke-width="3"/>' +
          '<line x1="26" y1="50" x2="38" y2="50" stroke-width="2.4"/></g>' +
          [12, 18, 24, 32, 40, 46, 52]
            .map(function (x) {
              var y1 = x === 32 ? 11 : 17;
              var y2 = x === 32 ? 17 : 24;
              var ft = x === 32 ? 5 : 11;
              return (
                '<line x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + y2 + '" stroke="' + sec + '" stroke-width="2.2" stroke-linecap="round"/>' +
                '<path d="M' + x + " " + ft + "C" + (x + 2.2) + " " + (ft + 3) + " " + (x + 2) + " " + (ft + 6) + " " + x + " " + (ft + 7) + "C" + (x - 2) + " " + (ft + 6) + " " + (x - 2.2) + " " + (ft + 3) + " " + x + " " + ft + 'Z" fill="#FEF08A" stroke="#F59E0B" stroke-width="0.6"/>'
              );
            })
            .join("") +
          close
        );

      default:
        return "";
    }
  }

  /**
   * Exact 1:1 port of FestivalBackgroundPattern from FestivalDecoration.jsx
   */
  function buildPatternHtml(theme) {
    var dec = theme.decoration || {};
    var vis = theme.visibility || {};
    if (vis.decorations === false || dec.enabled === false) return "";
    var variant = dec.patternVariant || "none";
    if (variant === "none") return "";

    var accent = dec.color || (theme.colors && theme.colors.accent) || "#FDE68A";
    var secondary = dec.secondaryColor || "#FFFFFF";
    var patId = "ff-sf-pat-" + variant + "-" + accent.replace(/[^a-zA-Z0-9]/g, "");

    if (variant === "splashes") {
      return (
        '<svg class="ff-sf-pattern" style="opacity:0.3" aria-hidden="true">' +
        '<circle cx="8%" cy="22%" r="72" fill="#22D3EE"/>' +
        '<circle cx="92%" cy="18%" r="88" fill="#FACC15"/>' +
        '<circle cx="78%" cy="85%" r="64" fill="#EC4899"/>' +
        '<circle cx="24%" cy="90%" r="58" fill="#4ADE80"/>' +
        '<circle cx="52%" cy="12%" r="44" fill="#FB923C"/>' +
        "</svg>"
      );
    }

    if (variant === "mandala" || variant === "lotus") {
      var circles = [40, 75, 110, 145, 180]
        .map(function (r) {
          return '<circle cx="0" cy="0" r="' + r + '"' + (r % 2 === 0 ? ' stroke-dasharray="6 6"' : "") + "/>";
        })
        .join("");
      var petals = "";
      for (var i = 0; i < 16; i++) {
        petals += '<ellipse cx="0" cy="-95" rx="18" ry="45" transform="rotate(' + (i * 22.5) + ')"/>';
      }
      return (
        '<svg class="ff-sf-pattern" style="opacity:0.11" aria-hidden="true" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice">' +
        '<g transform="translate(720,160)" stroke="' + esc(accent) + '" fill="none" stroke-width="1.5">' + circles + petals + "</g>" +
        '<g transform="translate(60,260)" stroke="' + esc(accent) + '" fill="none" stroke-width="1.4"><circle cx="0" cy="0" r="35"/><circle cx="0" cy="0" r="68"/><circle cx="0" cy="0" r="100"/></g>' +
        "</svg>"
      );
    }

    if (variant === "chakra-subtle") {
      var spokes = "";
      for (var s = 0; s < 24; s++) {
        spokes += '<line x1="0" y1="-18" x2="0" y2="-105" stroke-width="1.8" transform="rotate(' + (s * 15) + ')"/>';
      }
      return (
        '<svg class="ff-sf-pattern" style="opacity:0.07" aria-hidden="true" viewBox="0 0 800 300" preserveAspectRatio="xMidYMid slice">' +
        '<g transform="translate(400,150)" stroke="#1E3A8A" fill="none"><circle cx="0" cy="0" r="105" stroke-width="4"/><circle cx="0" cy="0" r="18" stroke-width="3"/>' + spokes + "</g></svg>"
      );
    }

    if (variant === "sale-grid") {
      return (
        '<svg class="ff-sf-pattern" style="opacity:0.12" aria-hidden="true"><defs>' +
        '<pattern id="' + patId + '" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="' + esc(accent) + '" stroke-width="0.9"/></pattern>' +
        '</defs><rect width="100%" height="100%" fill="url(#' + patId + ')"/></svg>'
      );
    }

    if (variant === "islamic-geo") {
      return (
        '<svg class="ff-sf-pattern" style="opacity:0.09" aria-hidden="true"><defs>' +
        '<pattern id="' + patId + '" width="56" height="56" patternUnits="userSpaceOnUse">' +
        '<rect x="14" y="14" width="28" height="28" fill="none" stroke="' + esc(accent) + '" stroke-width="1.2"/>' +
        '<rect x="14" y="14" width="28" height="28" fill="none" stroke="' + esc(accent) + '" stroke-width="1.2" transform="rotate(45 28 28)"/>' +
        '</pattern></defs><rect width="100%" height="100%" fill="url(#' + patId + ')"/></svg>'
      );
    }

    if (variant === "pinstripe") {
      return (
        '<svg class="ff-sf-pattern" style="opacity:0.08" aria-hidden="true"><defs>' +
        '<pattern id="' + patId + '" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
        '<line x1="0" y1="0" x2="0" y2="24" stroke="' + esc(accent) + '" stroke-width="1.2"/>' +
        '</pattern></defs><rect width="100%" height="100%" fill="url(#' + patId + ')"/></svg>'
      );
    }

    if (variant === "dots" || variant === "clover") {
      return (
        '<svg class="ff-sf-pattern" style="opacity:0.12" aria-hidden="true"><defs>' +
        '<pattern id="' + patId + '" width="32" height="32" patternUnits="userSpaceOnUse">' +
        '<circle cx="8" cy="8" r="2.2" fill="' + esc(accent) + '"/>' +
        '<circle cx="24" cy="24" r="1.8" fill="' + esc(secondary) + '"/>' +
        '</pattern></defs><rect width="100%" height="100%" fill="url(#' + patId + ')"/></svg>'
      );
    }

    if (variant === "cobweb") {
      return (
        '<svg style="position:absolute;top:0;right:0;width:176px;height:176px;pointer-events:none;opacity:0.25;z-index:0" viewBox="0 0 160 160" aria-hidden="true">' +
        '<g stroke="' + esc(accent) + '" fill="none" stroke-width="1.2">' +
        '<line x1="160" y1="0" x2="0" y2="0"/><line x1="160" y1="0" x2="10" y2="65"/><line x1="160" y1="0" x2="50" y2="120"/><line x1="160" y1="0" x2="110" y2="155"/><line x1="160" y1="0" x2="160" y2="160"/>' +
        '<path d="M125 0Q120 20 160 35"/><path d="M90 0Q82 40 160 72"/><path d="M52 0Q48 64 160 112"/>' +
        "</g></svg>"
      );
    }

    if (variant === "arch") {
      return (
        '<svg class="ff-sf-pattern" style="opacity:0.09" aria-hidden="true" viewBox="0 0 900 320" preserveAspectRatio="xMidYMid slice">' +
        '<path d="M120 320V160Q120 60 220 60Q320 60 320 160V320" fill="none" stroke="' + esc(accent) + '" stroke-width="2"/>' +
        '<path d="M350 320V150Q350 35 450 35Q550 35 550 150V320" fill="none" stroke="' + esc(accent) + '" stroke-width="2.4"/>' +
        '<path d="M580 320V160Q580 60 680 60Q780 60 780 160V320" fill="none" stroke="' + esc(accent) + '" stroke-width="2"/>' +
        "</svg>"
      );
    }

    return (
      '<div class="ff-sf-pattern" style="background:radial-gradient(ellipse at 12% 10%,' +
      esc(accent) + "22 0%,transparent 45%),radial-gradient(ellipse at 88% 92%," +
      esc(accent) + '1c 0%,transparent 50%)" aria-hidden="true"></div>'
    );
  }

  function buildBorderHtml(style, color) {
    if (!style || style === "none") return "";
    var bc = esc(color || "#FDE68A");
    var inner = "";
    if (style === "solid") {
      inner = '<div class="ff-sf-border ff-sf-border--solid" style="background:' + bc + ';opacity:0.9" aria-hidden="true"></div>';
    } else if (style === "tricolor") {
      inner = '<div class="ff-sf-border ff-sf-border--tricolor" aria-hidden="true"><div style="flex:1;background:#FF9933"></div><div style="flex:1;background:#FFFFFF"></div><div style="flex:1;background:#138808"></div></div>';
    } else if (style === "garland") {
      var bulbs = "";
      for (var i = 0; i < 14; i++) {
        var c = i % 3 === 0 ? bc : i % 3 === 1 ? "#FB923C" : "#FEF9C3";
        bulbs += '<span class="ff-sf-garland-bulb" style="background:' + c + ";box-shadow:0 0 8px " + bc + '"></span>';
      }
      inner = '<div class="ff-sf-border ff-sf-border--garland" aria-hidden="true">' + bulbs + "</div>";
    } else if (style === "ornate") {
      inner = '<div class="ff-sf-border ff-sf-border--ornate" style="--ff-border-color:' + bc + '" aria-hidden="true"><div class="ff-sf-ornate-line"></div><div class="ff-sf-ornate-gems"><span></span><span></span><span></span></div><div class="ff-sf-ornate-line"></div></div>';
    } else if (style === "zigzag") {
      inner = '<div class="ff-sf-border" style="height:12px;overflow:hidden" aria-hidden="true"><svg style="width:100%;height:100%" preserveAspectRatio="none" viewBox="0 0 120 12"><polyline points="0,10 6,2 12,10 18,2 24,10 30,2 36,10 42,2 48,10 54,2 60,10 66,2 72,10 78,2 84,10 90,2 96,10 102,2 108,10 114,2 120,10" fill="none" stroke="' + bc + '" stroke-width="2.2"/></svg></div>';
    } else {
      inner = '<div class="ff-sf-border ff-sf-border--' + esc(style) + '" style="--ff-border-color:' + bc + '" aria-hidden="true"></div>';
    }
    return '<div class="ff-sf-border-wrap">' + inner + "</div>";
  }

  /**
   * Exact 1:1 port of FestivalDecoration from FestivalDecoration.jsx
   */
  function buildDecorationLayer(theme) {
    var dec = theme.decoration || {};
    var vis = theme.visibility || {};
    if (vis.decorations === false || dec.enabled === false || !dec.type || dec.type === "none") return "";

    var size = dec.size === "sm" ? 30 : dec.size === "lg" ? 56 : 42;
    var c = dec.color || (theme.colors && theme.colors.accent) || "#FDE68A";
    var sec = dec.secondaryColor || "#FB923C";
    var secType = dec.secondaryType && dec.secondaryType !== "none" ? dec.secondaryType : dec.type;
    var pos = dec.position || "corners";
    var density = dec.density || "medium";
    var opacity = dec.opacity != null ? dec.opacity : 0.8;

    var spots = [];
    if (pos === "corners" || pos === "full") {
      spots.push(
        { css: "top:14px;left:14px;", type: dec.type, s: size },
        { css: "top:14px;right:14px;", type: secType, s: size },
        { css: "bottom:14px;left:16px;", type: secType, s: Math.round(size * 0.88) },
        { css: "bottom:14px;right:16px;", type: dec.type, s: Math.round(size * 0.92) }
      );
    }
    if (pos === "top-bottom" || pos === "full") {
      spots.push(
        { css: "top:10px;left:50%;transform:translateX(-50%);", type: dec.type, s: Math.round(size * 0.86) },
        { css: "bottom:10px;left:50%;transform:translateX(-50%);", type: secType, s: Math.round(size * 0.72) }
      );
    }
    if (pos === "sides") {
      spots.push(
        { css: "top:50%;left:12px;transform:translateY(-50%);", type: dec.type, s: size },
        { css: "top:50%;right:12px;transform:translateY(-50%);", type: secType, s: size }
      );
    }
    if (density === "high" || pos === "full") {
      spots.push(
        { css: "top:18px;left:28%;", type: secType, s: Math.round(size * 0.56) },
        { css: "top:18px;right:28%;", type: dec.type, s: Math.round(size * 0.56) }
      );
    }

    var inner = spots
      .map(function (sp) {
        return '<div class="ff-sf-motif" style="' + sp.css + '">' + motifSvg(sp.type, c, sec, sp.s) + "</div>";
      })
      .join("");

    return '<div class="ff-sf-layer" style="opacity:' + opacity + '" aria-hidden="true">' + inner + "</div>";
  }

  /**
   * Exact 1:1 port of FestivalAnimationLayer from FestivalDecoration.jsx
   */
  function buildAnimationLayer(theme) {
    var anim = theme.animation || {};
    if (!anim.enabled || !anim.type || anim.type === "none") return "";

    var intensity = Math.max(0.2, Math.min(1, Number(anim.intensity) || 0.6));
    var speed = Math.max(0.4, Math.min(2.2, Number(anim.speed) || 1));
    var count = Math.max(4, Math.min(PARTICLE_SEEDS.length, Math.round(PARTICLE_SEEDS.length * intensity)));
    var baseDurations = { snow: 9, hearts: 8, diyas: 2.8, stars: 3.2, confetti: 6.5, lanterns: 6, leaves: 10, fireworks: 3.6 };
    var duration = (baseDurations[anim.type] || 8) / speed;
    var accent = (theme.decoration && theme.decoration.color) || (theme.colors && theme.colors.accent) || "#FDE68A";
    var secondary = (theme.decoration && theme.decoration.secondaryColor) || (theme.colors && theme.colors.linkHover) || "#FB923C";
    var confettiColors = [accent, secondary, "#F472B6", "#38BDF8", "#4ADE80", "#FEF08A"];

    var html = "";
    for (var i = 0; i < count; i++) {
      var p = PARTICLE_SEEDS[i];
      var stationary = anim.type === "stars" || anim.type === "diyas" || anim.type === "fireworks";
      var top = stationary ? (14 + ((i * 19) % 68)) + "%" : anim.type === "lanterns" ? (10 + ((i * 13) % 28)) + "%" : "0%";
      var content = "";

      if (anim.type === "snow") {
        content = '<span style="display:block;border-radius:9999px;background:#fff;width:' + (p.size * 0.65) + 'px;height:' + (p.size * 0.65) + 'px;box-shadow:0 0 6px rgba(255,255,255,0.75)"></span>';
      } else if (anim.type === "hearts") {
        content = '<svg width="' + (p.size + 4) + '" height="' + (p.size + 4) + '" viewBox="0 0 24 24" fill="' + (i % 2 === 0 ? esc(accent) : "#FDA4AF") + '"><path d="M12 21s-7-4.5-7-10.2C5 7.5 7.5 5 10.2 5c1.5 0 2.9.8 3.8 2 .9-1.2 2.3-2 3.8-2C20.5 5 23 7.5 23 10.8 23 16.5 12 21 12 21z" transform="translate(-2,-1) scale(0.92)"/></svg>';
      } else if (anim.type === "stars") {
        content = '<svg width="' + (p.size + 4) + '" height="' + (p.size + 4) + '" viewBox="0 0 24 24" fill="' + (i % 2 === 0 ? esc(accent) : "#FFFFFF") + '"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z"/></svg>';
      } else if (anim.type === "diyas") {
        content = '<svg width="' + (p.size + 8) + '" height="' + (p.size + 8) + '" viewBox="0 0 24 24"><path d="M12 2C15 7 16 11 12 15C8 11 9 7 12 2Z" fill="#FB923C"/><path d="M12 6C13.5 9 14 11 12 13.5C10 11 10.5 9 12 6Z" fill="#FEF08A"/></svg>';
      } else if (anim.type === "confetti") {
        content = '<span style="display:block;border-radius:2px;width:' + (p.size * 0.85) + 'px;height:' + (p.size * 0.45) + 'px;background:' + esc(confettiColors[i % confettiColors.length]) + '"></span>';
      } else if (anim.type === "lanterns") {
        content = '<svg width="' + (p.size + 10) + '" height="' + (p.size + 14) + '" viewBox="0 0 24 30"><line x1="12" y1="0" x2="12" y2="5" stroke="' + esc(accent) + '" stroke-width="1.5"/><ellipse cx="12" cy="14" rx="7" ry="8" fill="' + (i % 2 === 0 ? "#DC2626" : "#F59E0B") + '" stroke="' + esc(accent) + '" stroke-width="1.2"/><ellipse cx="12" cy="14" rx="3" ry="3.5" fill="#FEF08A" fill-opacity="0.85"/><line x1="12" y1="22" x2="12" y2="29" stroke="' + esc(accent) + '" stroke-width="1.4"/></svg>';
      } else if (anim.type === "leaves") {
        content = '<svg width="' + (p.size + 6) + '" height="' + (p.size + 6) + '" viewBox="0 0 24 24" fill="' + esc(i % 2 === 0 ? accent : secondary) + '"><path d="M12 2L14.5 9L20 7.5L16.5 13L21 15.5L14 17L12 22L10 17L3 15.5L7.5 13L4 7.5L9.5 9L12 2Z"/></svg>';
      } else if (anim.type === "fireworks") {
        var rays = "";
        for (var r = 0; r < 8; r++) {
          rays += '<line x1="16" y1="10" x2="16" y2="3" stroke="' + esc(i % 2 === 0 ? accent : secondary) + '" stroke-width="2" stroke-linecap="round" transform="rotate(' + (r * 45) + ' 16 16)"/>';
        }
        content = '<svg width="' + (p.size + 16) + '" height="' + (p.size + 16) + '" viewBox="0 0 32 32">' + rays + "</svg>";
      }

      html +=
        '<div class="ff-sf-particle ff-sf-anim-' + esc(anim.type) + '" style="left:' + p.left + "%;top:" + top +
        ";animation-delay:" + (p.delay / speed).toFixed(2) + "s;--ff-p-duration:" + (duration + (i % 3) * 0.7).toFixed(2) +
        "s;--ff-p-drift:" + p.drift + "px;--ff-p-opacity:" + Math.min(0.92, 0.38 + intensity * 0.52).toFixed(2) + '">' +
        content + "</div>";
    }
    return '<div class="ff-sf-layer" aria-hidden="true">' + html + "</div>";
  }

  /**
   * Exact 1:1 port of SocialPlatformSvg from app/components/footer/SocialIcons.jsx
   */
  function socialSvg(platform, size) {
    var s = size || 18;
    var a =
      ' width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
    switch (platform) {
      case "instagram":
        return "<svg" + a + '<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>';
      case "facebook":
        return "<svg" + a + '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>';
      case "twitter":
        return "<svg" + a + '<path d="M4 4l16 16M20 4L4 20"/></svg>';
      case "youtube":
        return "<svg" + a + '<path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z" fill="currentColor"/></svg>';
      case "pinterest":
        return "<svg" + a + '<circle cx="12" cy="12" r="9.5"/><path d="M10.5 16.5L12 10m0 0c1.4-.9 3.5-.3 3.5 1.8 0 2.1-1.5 3.1-3.2 2.4"/></svg>';
      case "linkedin":
        return "<svg" + a + '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>';
      case "tiktok":
        return "<svg" + a + '<path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>';
      case "whatsapp":
        return "<svg" + a + '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>';
      case "telegram":
        return "<svg" + a + '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>';
      default:
        return "<svg" + a + '<circle cx="12" cy="12" r="9.5"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>';
    }
  }

  /**
   * Exact 1:1 port of Contact icons (lucide-react paths)
   */
  function contactIconSvg(kind, size, color) {
    var a =
      ' width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="' + esc(color) +
      '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
    switch (kind) {
      case "email":
        return "<svg" + a + '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>';
      case "phone":
        return "<svg" + a + '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
      case "whatsapp":
        return "<svg" + a + '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>';
      case "address":
        return "<svg" + a + '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>';
      case "hours":
        return "<svg" + a + '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';
      default:
        return "";
    }
  }

  /**
   * Exact 1:1 port of PaymentIcons from app/components/footer/PaymentIcons.jsx
   */
  function paymentBadgeSvg(method, width, height) {
    var open = '<svg width="' + width + '" height="' + height + '" viewBox="0 0 38 24" role="img"';
    switch (method) {
      case "visa":
        return open + ' aria-label="Visa"><rect width="38" height="24" rx="4" fill="#FFFFFF" stroke="#E2E8F0"/><text x="19" y="15.8" text-anchor="middle" fill="#1A1F71" font-size="9.5" font-weight="800" font-family="Arial,sans-serif" letter-spacing="0.5">VISA</text></svg>';
      case "mastercard":
        return open + ' aria-label="Mastercard"><rect width="38" height="24" rx="4" fill="#FFFFFF" stroke="#E2E8F0"/><circle cx="15.5" cy="12" r="5.5" fill="#EB001B"/><circle cx="22.5" cy="12" r="5.5" fill="#F79E1B" fill-opacity="0.92"/></svg>';
      case "amex":
        return open + ' aria-label="American Express"><rect width="38" height="24" rx="4" fill="#2E77BC"/><text x="19" y="15.3" text-anchor="middle" fill="#FFFFFF" font-size="7.6" font-weight="800" font-family="Arial,sans-serif">AMEX</text></svg>';
      case "paypal":
        return open + ' aria-label="PayPal"><rect width="38" height="24" rx="4" fill="#FFFFFF" stroke="#E2E8F0"/><text x="19" y="15.3" text-anchor="middle" fill="#003087" font-size="7.5" font-weight="800" font-family="Arial,sans-serif">Pay<tspan fill="#0079C1">Pal</tspan></text></svg>';
      case "shoppay":
        return open + ' aria-label="Shop Pay"><rect width="38" height="24" rx="4" fill="#5A31F4"/><text x="19" y="15.3" text-anchor="middle" fill="#FFFFFF" font-size="7.6" font-weight="700" font-family="Arial,sans-serif">Shop</text></svg>';
      case "applepay":
        return open + ' aria-label="Apple Pay"><rect width="38" height="24" rx="4" fill="#111827"/><text x="19" y="15.2" text-anchor="middle" fill="#FFFFFF" font-size="7.4" font-weight="600" font-family="Arial,sans-serif">&#63743; Pay</text></svg>';
      case "googlepay":
        return open + ' aria-label="Google Pay"><rect width="38" height="24" rx="4" fill="#FFFFFF" stroke="#E2E8F0"/><text x="19" y="15.3" text-anchor="middle" fill="#3C4043" font-size="7.8" font-weight="700" font-family="Arial,sans-serif"><tspan fill="#4285F4">G</tspan> Pay</text></svg>';
      case "upi":
        return open + ' aria-label="UPI"><rect width="38" height="24" rx="4" fill="#FFFFFF" stroke="#E2E8F0"/><text x="17" y="15.4" text-anchor="middle" fill="#1E293B" font-size="8.2" font-weight="800" font-family="Arial,sans-serif">UPI</text><polygon points="27,7 32,12 27,17" fill="#138808"/><polygon points="24.5,7 29.5,12 24.5,17" fill="#FF9933" fill-opacity="0.9"/></svg>';
      case "rupay":
        return open + ' aria-label="RuPay"><rect width="38" height="24" rx="4" fill="#FFFFFF" stroke="#E2E8F0"/><text x="19" y="15.3" text-anchor="middle" fill="#1B3664" font-size="7.6" font-weight="800" font-family="Arial,sans-serif">Ru<tspan fill="#F26522">Pay</tspan></text></svg>';
      default:
        return "";
    }
  }

  function paymentIconsHtml(methods, size, spacing, align) {
    if (!methods || !methods.length) return "";
    var h = Math.max(18, Math.min(40, Number(size) || 24));
    var w = Math.round(h * 1.58);
    var gap = spacing != null ? Number(spacing) : 6;
    var jc = align === "left" ? "flex-start" : align === "center" ? "center" : "flex-end";
    return (
      '<div class="ff-sf-payments" style="gap:' + gap + "px;justify-content:" + jc + '">' +
      methods.map(function (m) { return paymentBadgeSvg(m, w, h); }).join("") +
      "</div>"
    );
  }

  function renderSocialRow(social, fallbackColor, justifyCss) {
    if (!social || social.enabled === false) return "";
    var items = (social.items || []).filter(function (i) { return i.enabled; });
    if (!items.length) return "";

    var size = Number(social.iconSize) || 18;
    var color = esc(social.iconColor || fallbackColor || "#FDE68A");
    var bg = social.iconBg && social.iconBg !== "transparent" ? social.iconBg : "transparent";
    var hasBg = bg !== "transparent";
    var radius = social.iconRadius != null ? Number(social.iconRadius) : 999;
    var gap = social.gap != null ? Number(social.gap) : 10;

    return (
      '<div class="ff-sf-social" style="' + justifyCss + "gap:" + gap + 'px">' +
      items
        .map(function (item) {
          var targetAttr = item.newTab ? ' target="_blank" rel="noopener noreferrer"' : "";
          var style =
            "color:" + color + ";background-color:" + esc(bg) + ";border-radius:" + radius +
            "px;padding:" + (hasBg ? "7px" : "2px") + ";";
          return (
            '<a href="' + esc(sanitizeHref(item.url)) + '"' + targetAttr +
            ' aria-label="' + esc(item.label || item.platform) + '" title="' + esc(item.label || item.platform) +
            '" style="' + style + '">' + socialSvg(item.platform, size) + "</a>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function renderContactBlock(contact, colors, alignCss, justifyCss) {
    if (!contact || contact.enabled === false) return "";
    var iconSize = Number(contact.iconSize) || 14;
    var iconColor = contact.iconColor || colors.accent || "#FDE68A";
    var linkColor = esc(colors.link || colors.body || "#E5E7EB");
    var rows = [];

    if (contact.email && contact.email.enabled && contact.email.value) {
      rows.push({ kind: "email", label: contact.email.value, href: "mailto:" + contact.email.value, newTab: false });
    }
    if (contact.phone && contact.phone.enabled && contact.phone.value) {
      rows.push({ kind: "phone", label: contact.phone.value, href: "tel:" + contact.phone.value.replace(/[^\d+]/g, ""), newTab: false });
    }
    if (contact.whatsapp && contact.whatsapp.enabled && contact.whatsapp.value) {
      rows.push({ kind: "whatsapp", label: "WhatsApp: " + contact.whatsapp.value, href: "https://wa.me/" + contact.whatsapp.value.replace(/[^\d]/g, ""), newTab: true });
    }
    if (contact.address && contact.address.enabled && contact.address.value) {
      var mapsHref = contact.mapsUrl && contact.mapsUrl.enabled && contact.mapsUrl.value ? sanitizeHref(contact.mapsUrl.value, "") : "";
      rows.push({ kind: "address", label: contact.address.value, href: mapsHref || null, newTab: Boolean(mapsHref) });
    }
    if (contact.hours && contact.hours.enabled && contact.hours.value) {
      rows.push({ kind: "hours", label: contact.hours.value, href: null, newTab: false });
    }

    if (!rows.length) return "";

    return (
      '<div class="ff-sf-contact" style="' + alignCss + '">' +
      rows
        .map(function (r) {
          var inner =
            '<span class="ff-sf-contact-row" style="' + justifyCss + '">' +
            contactIconSvg(r.kind, iconSize, iconColor) +
            "<span>" + esc(r.label) + "</span></span>";
          if (r.href) {
            return (
              '<a class="ff-sf-link" href="' + esc(r.href) + '"' +
              (r.newTab ? ' target="_blank" rel="noopener noreferrer"' : "") +
              ' style="color:' + linkColor + '">' + inner + "</a>"
            );
          }
          return "<div>" + inner + "</div>";
        })
        .join("") +
      "</div>"
    );
  }

  function renderLogoHtml(brand, ctx, storeName) {
    if (brand.showLogo === false) return "";
    var rawUrl = brand.logoUrl || "";
    var isDefaultAppLogo = rawUrl === "/assets/icons/store-logo.svg";
    var w = Number(brand.logoWidth) || 34;
    var h = Number(brand.logoHeight) || 34;
    var r = brand.logoRadius != null ? Number(brand.logoRadius) : 8;
    var linkHref = sanitizeHref(brand.logoLink || "/");

    var imgMarkup = "";
    if (rawUrl && !isDefaultAppLogo) {
      imgMarkup =
        '<img src="' + esc(rawUrl) + '" alt="' + esc(storeName) +
        '" style="width:' + w + "px;height:" + h + "px;border-radius:" + r + 'px;object-fit:cover;display:block"/>';
    } else if (isDefaultAppLogo) {
      imgMarkup =
        '<span class="ff-sf-brand-mark" style="width:' + w + "px;height:" + h + "px;border-radius:" + r + 'px">' +
        DEFAULT_STORE_LOGO_SVG + "</span>";
    } else if (ctx.logoUrl) {
      imgMarkup =
        '<img src="' + esc(ctx.logoUrl) + '" alt="' + esc(storeName) +
        '" style="width:' + w + "px;height:" + h + "px;border-radius:" + r + 'px;object-fit:cover;display:block"/>';
    } else {
      return "";
    }

    return '<a class="ff-sf-brand-link" href="' + esc(linkHref) + '">' + imgMarkup + "</a>";
  }

  /**
   * Builds the exact storefront footer mirroring `FooterRenderer.jsx` 1:1.
   */

  // --- BEGIN FESTIVE SCENES (auto-synced from app/components/footer/festiveScenes.js) ---
  function cuteFace(x, y, scale = 1, blush = "#FDA4AF", eyeColor = "#1E293B", smile = true) {
    return (
      `<g transform="translate(${x},${y}) scale(${scale})">` +
      `<circle cx="-6" cy="-1" r="2.2" fill="${eyeColor}"/>` +
      `<circle cx="6" cy="-1" r="2.2" fill="${eyeColor}"/>` +
      `<circle cx="-5.2" cy="-1.8" r="0.85" fill="#FFFFFF"/>` +
      `<circle cx="6.8" cy="-1.8" r="0.85" fill="#FFFFFF"/>` +
      `<ellipse cx="-10.2" cy="2.6" rx="2.9" ry="1.6" fill="${blush}" opacity="0.78"/>` +
      `<ellipse cx="10.2" cy="2.6" rx="2.9" ry="1.6" fill="${blush}" opacity="0.78"/>` +
      (smile
        ? `<path d="M-4.2 3.2Q0 7.2 4.2 3.2" stroke="${eyeColor}" stroke-width="1.8" stroke-linecap="round" fill="none"/>`
        : `<circle cx="0" cy="3.8" r="1.6" fill="${eyeColor}"/>`) +
      `</g>`
    );
  }
  
  function sparkle(x, y, r = 6, fill = "#FDE68A", delay = 0) {
    return `<path class="ff-scene-twinkle" style="animation-delay:${delay}s" d="M${x} ${y - r}L${x + r * 0.28} ${y - r * 0.28}L${x + r} ${y}L${x + r * 0.28} ${y + r * 0.28}L${x} ${y + r}L${x - r * 0.28} ${y + r * 0.28}L${x - r} ${y}L${x - r * 0.28} ${y - r * 0.28}Z" fill="${fill}"/>`;
  }
  
  function fireworkBurst(x, y, r = 34, c1 = "#FDE047", c2 = "#FB7185", delay = 0) {
    let rays = "";
    for (let i = 0; i < 12; i++) {
      const deg = i * 30;
      const len = i % 2 === 0 ? r : r * 0.65;
      const col = i % 2 === 0 ? c1 : c2;
      rays += `<line x1="0" y1="${-r * 0.22}" x2="0" y2="${-len}" stroke="${col}" stroke-width="${i % 2 === 0 ? 2.4 : 1.6}" stroke-linecap="round" transform="rotate(${deg})"/>`;
      if (i % 2 === 0) {
        rays += `<circle cx="0" cy="${-len - 3}" r="2.2" fill="#FFFFFF" transform="rotate(${deg})"/>`;
      }
    }
    return `<g transform="translate(${x},${y})"><g class="ff-scene-firework" style="animation-delay:${delay}s">${rays}</g></g>`;
  }
  
  function snowDots(color = "#FFFFFF", count = 14) {
    const xs = [55, 130, 210, 295, 385, 470, 560, 645, 735, 825, 910, 990, 1070, 1145];
    let out = "";
    for (let i = 0; i < Math.min(count, xs.length); i++) {
      const r = i % 3 === 0 ? 3.4 : i % 2 === 0 ? 2.6 : 2.1;
      const d = (i * 0.55).toFixed(2);
      out += `<circle class="ff-scene-snow" style="animation-delay:${d}s;animation-duration:${(7 + (i % 4) * 1.4).toFixed(1)}s" cx="${xs[i]}" cy="${-6 - (i % 3) * 8}" r="${r}" fill="${color}" opacity="0.88"/>`;
    }
    return out;
  }
  
  function confettiDots(colors = ["#FACC15", "#F472B6", "#38BDF8", "#4ADE80", "#FFFFFF"]) {
    const xs = [85, 175, 265, 360, 460, 550, 650, 745, 845, 945, 1035, 1125];
    let out = "";
    for (let i = 0; i < xs.length; i++) {
      const c = colors[i % colors.length];
      const d = (i * 0.48).toFixed(2);
      out += `<rect class="ff-scene-snow" style="animation-delay:${d}s;animation-duration:${(6 + (i % 3) * 1.5).toFixed(1)}s" x="${xs[i]}" y="-10" width="7" height="4" rx="1.5" fill="${c}" opacity="0.85"/>`;
    }
    return out;
  }
  
  function buntingRow(colors = ["#FACC15", "#FB7185", "#34D399", "#38BDF8"], y = 0, step = 60, h = 24) {
    let out = `<path d="M0 ${y} Q60 ${y + 16} 120 ${y} T240 ${y} T360 ${y} T480 ${y} T600 ${y} T720 ${y} T840 ${y} T960 ${y} T1080 ${y} T1200 ${y}" stroke="rgba(255,255,255,0.45)" stroke-width="1.6" fill="none"/>`;
    for (let i = 0; i < 20; i++) {
      const cx = i * step + step * 0.5;
      const c = colors[i % colors.length];
      out += `<polygon points="${cx - 12},${y + 4} ${cx + 12},${y + 4} ${cx},${y + h}" fill="${c}" opacity="0.9"/>`;
    }
    return `<g class="ff-scene-sway">${out}</g>`;
  }
  
  function stringLights(colors = ["#FDE047", "#FB7185", "#38BDF8", "#4ADE80"], y = 8) {
    let out = `<path d="M0 ${y} Q100 ${y + 18} 200 ${y} T400 ${y} T600 ${y} T800 ${y} T1000 ${y} T1200 ${y}" stroke="rgba(255,255,255,0.35)" stroke-width="1.4" fill="none"/>`;
    for (let i = 0; i < 24; i++) {
      const cx = i * 50 + 25;
      const cy = y + 9 + Math.sin(i * 0.8) * 3;
      const c = colors[i % colors.length];
      out += `<circle class="ff-scene-glow" style="animation-delay:${(i * 0.18).toFixed(2)}s" cx="${cx}" cy="${cy}" r="4.5" fill="${c}"/>`;
    }
    return out;
  }
  
  function rollingHills(back, front, hBack = 160, hFront = 184) {
    return (
      `<path d="M0 ${hBack} Q180 ${hBack - 44} 360 ${hBack - 8} T720 ${hBack - 16} T1040 ${hBack - 28} T1200 ${hBack} V240 H0 Z" fill="${back}" opacity="0.88"/>` +
      `<path d="M0 ${hFront} Q220 ${hFront - 32} 440 ${hFront - 6} T880 ${hFront - 20} T1200 ${hFront - 4} V240 H0 Z" fill="${front}" opacity="0.96"/>`
    );
  }
  
  /**
   * Generates a unique, richly animated SVG scene string for each of the 22 themes.
   * Returns "" for the original clean footer so it stays minimal.
   */
  function buildFestiveSceneSvg(themeId, accent = "#FDE68A", secondary = "#FB923C") {
    if (!themeId || themeId === "original-store-footer") return "";
  
    const wrap = (inner) =>
      `<svg class="ff-scene-svg" viewBox="0 0 1200 240" preserveAspectRatio="xMidYMax slice" fill="none" aria-hidden="true">${inner}</svg>`;
  
    switch (themeId) {
      /* 1. Christmas — Flying Santa sleigh + reindeer, falling snow, glowing cabin, snowman, pines */
      case "christmas-wonder":
        return wrap(
          stringLights(["#EF4444", "#FDE047", "#22C55E", "#38BDF8"], 6) +
          `<circle class="ff-scene-glow" cx="1020" cy="54" r="46" fill="#FEF08A" opacity="0.16"/><circle cx="1020" cy="54" r="26" fill="#FEF9C3" opacity="0.88"/>` +
          // Flying Santa with Sleigh & 2 Reindeer gliding across the sky!
          `<g class="ff-scene-fly-across" transform="translate(0,46)">` +
            // Reins
            `<path d="M22 8 Q58 14 96 6" stroke="#FDE047" stroke-width="1.5" fill="none" opacity="0.85"/>` +
            // Sleigh + Santa
            `<g transform="translate(0,0)">` +
              `<path d="M-24 14 Q-16 26 12 24 L26 24" stroke="#FDE047" stroke-width="3" stroke-linecap="round" fill="none"/>` +
              `<path d="M-20 4 H16 L24 18 H-16 Z" fill="#DC2626" stroke="#FDE047" stroke-width="1.6"/>` +
              `<circle cx="-4" cy="-4" r="8" fill="#FDE68A"/><path d="M-12 -10 Q-2 -26 8 -10 Z" fill="#DC2626"/><circle cx="9" cy="-9" r="3" fill="#FFFFFF"/>` +
              `<path d="M-10 -2 Q-4 8 2 -2 Z" fill="#FFFFFF"/>` +
            `</g>` +
            // Reindeer 1
            `<g transform="translate(66,4)"><ellipse cx="0" cy="6" rx="14" ry="7" fill="#92400E"/><circle cx="13" cy="-2" r="6" fill="#B45309"/><circle cx="19" cy="-2" r="2.2" fill="#EF4444"/><path d="M10 -8 L6 -16 M13 -8 L15 -16" stroke="#FDE68A" stroke-width="1.8" stroke-linecap="round"/><line x1="-8" y1="12" x2="-12" y2="20" stroke="#78350F" stroke-width="2.5"/><line x1="8" y1="12" x2="14" y2="19" stroke="#78350F" stroke-width="2.5"/></g>` +
            // Reindeer 2 (Rudolph)
            `<g transform="translate(106,-2)"><ellipse cx="0" cy="6" rx="14" ry="7" fill="#B45309"/><circle cx="13" cy="-2" r="6" fill="#D97706"/><circle class="ff-scene-glow" cx="19" cy="-2" r="2.8" fill="#EF4444"/><path d="M10 -8 L6 -16 M13 -8 L15 -16" stroke="#FDE68A" stroke-width="1.8" stroke-linecap="round"/><line x1="-8" y1="12" x2="-12" y2="20" stroke="#78350F" stroke-width="2.5"/><line x1="8" y1="12" x2="14" y2="19" stroke="#78350F" stroke-width="2.5"/></g>` +
            sparkle(-34, 6, 4, "#FDE047", 0.2) + sparkle(-50, 14, 3, "#FFFFFF", 0.6) +
          `</g>` +
          rollingHills("#CFE8FA", "#FFFFFF", 160, 184) +
          // Cozy glowing cabin (mid-right)
          `<g transform="translate(880,148)"><rect x="-26" y="8" width="52" height="32" rx="3" fill="#7C2D12"/><polygon points="-32,10 0,-18 32,10" fill="#991B1B"/><path d="M-32 10 Q0 -16 32 10" stroke="#FFFFFF" stroke-width="4.5" fill="none" stroke-linecap="round"/><rect class="ff-scene-glow" x="-16" y="18" width="12" height="12" rx="2" fill="#FDE047"/><rect class="ff-scene-glow" x="6" y="18" width="12" height="12" rx="2" fill="#FDE047"/></g>` +
          // Pines
          `<g transform="translate(76,126)"><polygon points="0,0 -26,42 26,42" fill="#15803D"/><polygon points="0,18 -32,64 32,64" fill="#166534"/><rect x="-6" y="64" width="12" height="14" fill="#78350F"/><circle cx="0" cy="-2" r="5" fill="#FACC15"/><circle cx="-10" cy="36" r="3" fill="#EF4444"/><circle cx="12" cy="52" r="3" fill="#FDE047"/></g>` +
          `<g transform="translate(1126,122)"><polygon points="0,0 -28,46 28,46" fill="#15803D"/><polygon points="0,20 -34,68 34,68" fill="#166534"/><rect x="-6" y="68" width="12" height="14" fill="#78350F"/><circle cx="0" cy="-2" r="5" fill="#FACC15"/><circle cx="10" cy="38" r="3" fill="#EF4444"/><circle cx="-12" cy="54" r="3" fill="#38BDF8"/></g>` +
          // Smiling Snowman
          `<g class="ff-scene-bob" transform="translate(185,168)"><circle cx="0" cy="24" r="24" fill="#F8FAFC" stroke="#BAE6FD" stroke-width="2"/><circle cx="0" cy="-8" r="17" fill="#FFFFFF" stroke="#BAE6FD" stroke-width="2"/><rect x="-12" y="-34" width="24" height="14" rx="2" fill="#1E293B"/><rect x="-17" y="-22" width="34" height="5" rx="2" fill="#DC2626"/>${cuteFace(0, -10, 0.85, "#FCA5A5", "#0F172A", true)}<polygon points="0,-6 10,-3 0,-1" fill="#F97316"/><path d="M-15 6 Q0 14 15 6" stroke="#EF4444" stroke-width="6" stroke-linecap="round"/><rect x="6" y="8" width="7" height="16" rx="3" fill="#EF4444"/></g>` +
          // Gift box
          `<g transform="translate(262,180)"><rect x="0" y="10" width="34" height="28" rx="4" fill="#EF4444"/><rect x="-3" y="4" width="40" height="8" rx="3" fill="#DC2626"/><rect x="14" y="4" width="6" height="34" fill="#FDE047"/><path d="M17 4 C10 -8 2 -6 8 4 Z M17 4 C24 -8 32 -6 26 4 Z" fill="#FDE047"/></g>` +
          snowDots("#FFFFFF", 14) +
          sparkle(360, 72, 6, "#FEF08A", 0.3) + sparkle(600, 44, 7, "#FFFFFF", 0.9)
        );
  
      /* 2. Diwali — Bursting fireworks, glowing flickering diyas, floating lanterns, palace arch */
      case "diwali-royal":
        return wrap(
          buntingRow(["#F59E0B", "#F97316", "#FDE047", "#EC4899"], 2, 50, 22) +
          fireworkBurst(310, 68, 36, "#FDE047", "#FB923C", 0) +
          fireworkBurst(890, 62, 38, "#F472B6", "#FDE047", 1.2) +
          fireworkBurst(600, 54, 28, "#F97316", "#FEF08A", 2.1) +
          rollingHills("#581C87", "#3B0764", 160, 186) +
          `<path d="M470 240 V162 Q520 112 600 104 Q680 112 730 162 V240 Z" fill="#4C1D95" opacity="0.7"/>` +
          `<path d="M505 240 V174 Q545 134 600 126 Q655 134 695 174 V240 Z" fill="#F59E0B" opacity="0.22"/>` +
          // Glowing Diya Mascot
          `<g class="ff-scene-bob" transform="translate(150,174)"><ellipse class="ff-scene-glow" cx="0" cy="-26" rx="22" ry="28" fill="#FDE047" opacity="0.28"/><path d="M0 -48 C14 -30 15 -14 0 -4 C-15 -14 -14 -30 0 -48 Z" fill="#FB923C"/><path d="M0 -34 C6 -24 7 -15 0 -8 C-7 -15 -6 -24 0 -34 Z" fill="#FEF08A"/><path d="M-38 2 C-38 30 -20 42 0 42 C20 42 38 30 38 2 Z" fill="#F59E0B" stroke="#FDE68A" stroke-width="2.5"/><ellipse cx="0" cy="2" rx="38" ry="10" fill="#B45309" stroke="#FDE68A" stroke-width="2"/>${cuteFace(0, 18, 1, "#FB7185", "#451A03", true)}</g>` +
          // Floating Lantern Mascot
          `<g class="ff-scene-float" transform="translate(1050,152)"><ellipse class="ff-scene-glow" cx="0" cy="4" rx="40" ry="38" fill="#FDE047" opacity="0.18"/><rect x="-14" y="-28" width="28" height="8" rx="2" fill="#F59E0B"/><ellipse cx="0" cy="4" rx="28" ry="28" fill="#EC4899" stroke="#FDE68A" stroke-width="2.5"/>${cuteFace(0, 5, 0.95, "#FDE68A", "#4A044E", true)}<rect x="-12" y="31" width="24" height="7" rx="2" fill="#F59E0B"/><line x1="0" y1="38" x2="0" y2="54" stroke="#FDE68A" stroke-width="2.5"/></g>` +
          // Row of glowing ground diyas
          [285, 360, 840, 915].map((dx, i) => `<g transform="translate(${dx},198)"><ellipse class="ff-scene-glow" style="animation-delay:${i * 0.4}s" cx="0" cy="-10" rx="12" ry="14" fill="#FDE047" opacity="0.3"/><path d="M0 -18 C6 -10 6 -3 0 2 C-6 -3 -6 -10 0 -18Z" fill="#FEF08A"/><path d="M-16 2 C-16 14 16 14 16 2 Z" fill="#EA580C"/></g>`).join("")
        );
  
      /* 3. Valentine's — Flying winged heart mascot, rising balloons, rose meadow */
      case "valentines-velvet":
        return wrap(
          buntingRow(["#FB7185", "#FDA4AF", "#F43F5E", "#FDE68A"], 4, 60, 20) +
          rollingHills("#881337", "#4C0519", 164, 188) +
          // Flying Cupid Heart gliding gently
          `<g class="ff-scene-fly-across" transform="translate(0,52)">` +
            `<path d="M-24 -2 C-42 -16 -46 4 -30 12 Z" fill="#FCE7F3" opacity="0.9"/>` +
            `<path d="M24 -2 C42 -16 46 4 30 12 Z" fill="#FCE7F3" opacity="0.9"/>` +
            `<path d="M0 24 C0 24 -24 10 -24 -6 C-24 -16 -12 -20 -6 -12 L0 -6 L6 -12 C12 -20 24 -16 24 -6 C24 10 0 24 0 24 Z" fill="#FB7185" stroke="#FFE4E6" stroke-width="2"/>` +
            cuteFace(0, -1, 0.72, "#FDE68A", "#4C0519", true) +
          `</g>` +
          // Floating heart balloon bouquet (right)
          `<g class="ff-scene-float" transform="translate(1050,144)"><line x1="-18" y1="20" x2="-8" y2="78" stroke="#FECDD3" stroke-width="1.5"/><line x1="22" y1="12" x2="8" y2="78" stroke="#FECDD3" stroke-width="1.5"/><path d="M-18 20 C-18 20 -38 8 -38 -6 C-38 -16 -28 -20 -22 -14 L-18 -9 L-14 -14 C-8 -20 2 -16 2 -6 C2 8 -18 20 -18 20 Z" fill="#F43F5E"/>${cuteFace(-18, -3, 0.55, "#FDE68A", "#FFFFFF", true)}<path d="M22 12 C22 12 4 0 4 -12 C4 -21 13 -24 18 -19 L22 -15 L26 -19 C31 -24 40 -21 40 -12 C40 0 22 12 22 12 Z" fill="#FDA4AF"/></g>` +
          `<g class="ff-scene-bob" transform="translate(160,174)"><circle r="24" fill="#E11D48"/><circle r="15" fill="#FB7185"/>${cuteFace(0, 0, 0.8, "#FDE68A", "#4C0519", true)}</g>` +
          sparkle(310, 74, 8, "#FECDD3", 0.2) + sparkle(910, 70, 9, "#FDE68A", 0.8)
        );
  
      /* 4. Halloween — Gliding witch/bats across glowing moon, waving ghost, smiling pumpkin */
      case "halloween-midnight":
        return wrap(
          `<circle class="ff-scene-glow" cx="960" cy="60" r="48" fill="#FEF08A" opacity="0.22"/><circle cx="960" cy="60" r="28" fill="#FEF9C3" opacity="0.92"/>` +
          // Flying bats gliding across the night sky
          `<g class="ff-scene-fly-across" transform="translate(0,58)">` +
            `<path d="M0 0 Q10 -14 22 -4 Q34 -14 44 0 Q32 0 22 10 Q12 0 0 0 Z" fill="#C084FC"/>` +
            `<path d="M68 -14 Q76 -26 86 -18 Q96 -26 104 -14 Q94 -14 86 -6 Q78 -14 68 -14 Z" fill="#A855F7"/>` +
          `</g>` +
          rollingHills("#3B0764", "#1E1B4B", 162, 186) +
          // Friendly floating ghost
          `<g class="ff-scene-float" transform="translate(155,154)"><path d="M-28 16 C-28 -26 28 -26 28 16 V42 Q18 32 10 42 Q0 32 -10 42 Q-18 32 -28 42 Z" fill="#F8FAFC" opacity="0.95"/>${cuteFace(0, 0, 0.95, "#FDA4AF", "#1E1B4B", true)}<path d="M-28 12 Q-42 2 -36 -8" stroke="#F8FAFC" stroke-width="8" stroke-linecap="round"/><path d="M28 12 Q42 2 36 -8" stroke="#F8FAFC" stroke-width="8" stroke-linecap="round"/></g>` +
          // Glowing Jack-o-lantern
          `<g class="ff-scene-bob" transform="translate(1045,176)"><ellipse class="ff-scene-glow" cx="0" cy="0" rx="44" ry="34" fill="#F97316" opacity="0.22"/><path d="M0 -30 C2 -38 8 -40 10 -34" stroke="#22C55E" stroke-width="6" stroke-linecap="round" fill="none"/><ellipse cx="-16" cy="0" rx="18" ry="26" fill="#EA580C"/><ellipse cx="16" cy="0" rx="18" ry="26" fill="#EA580C"/><ellipse cx="0" cy="0" rx="20" ry="28" fill="#F97316"/>${cuteFace(0, -2, 1, "#FEF08A", "#431407", true)}</g>` +
          sparkle(360, 56, 6, "#FDE047", 0.3) + sparkle(720, 62, 6, "#FDE047", 1.1)
        );
  
      /* 5. New Year — Bursting fireworks, falling golden confetti, party star mascot, skyline */
      case "new-year-gala":
        return wrap(
          buntingRow(["#FDE68A", "#F59E0B", "#FFFFFF", "#818CF8"], 4, 56, 20) +
          fireworkBurst(290, 64, 34, "#FDE047", "#818CF8", 0) +
          fireworkBurst(910, 60, 38, "#FFFFFF", "#F59E0B", 1.1) +
          fireworkBurst(600, 52, 30, "#FDE68A", "#C084FC", 2.0) +
          confettiDots(["#FDE68A", "#F59E0B", "#818CF8", "#FFFFFF"]) +
          rollingHills("#1E1B4B", "#0F172A", 162, 186) +
          `<g fill="#312E81" opacity="0.6"><rect x="340" y="138" width="28" height="72"/><rect x="374" y="116" width="32" height="94"/><rect x="414" y="146" width="24" height="64"/><rect x="760" y="136" width="26" height="74"/><rect x="794" y="112" width="34" height="98"/><rect x="836" y="142" width="28" height="68"/></g>` +
          `<g class="ff-scene-bob" transform="translate(155,158)"><path d="M0 -42 L10 -22 L32 -19 L16 -4 L20 18 L0 7 L-20 18 L-16 -4 L-32 -19 L-10 -22 Z" fill="#FDE047" stroke="#F59E0B" stroke-width="2"/><polygon points="-10,-28 6,-56 16,-24" fill="#6366F1"/><circle cx="6" cy="-58" r="4.5" fill="#FDE68A"/>${cuteFace(0, -10, 0.85, "#FB7185", "#1E1B4B", true)}</g>` +
          `<g class="ff-scene-sway" transform="translate(1045,164)"><g transform="rotate(-14)"><path d="M-24 -28 H-6 L-9 2 Q-15 10 -21 2 Z" fill="#FEF08A" opacity="0.9"/><line x1="-15" y1="6" x2="-15" y2="30" stroke="#FDE68A" stroke-width="3"/><line x1="-24" y1="30" x2="-6" y2="30" stroke="#FDE68A" stroke-width="3"/></g><g transform="rotate(14)"><path d="M6 -28 H24 L21 2 Q15 10 9 2 Z" fill="#FEF08A" opacity="0.9"/><line x1="15" y1="6" x2="15" y2="30" stroke="#FDE68A" stroke-width="3"/><line x1="6" y1="30" x2="24" y2="30" stroke="#FDE68A" stroke-width="3"/></g></g>`
        );
  
      /* 6. Holi — Falling rainbow gulal confetti, hopping color-blob mascots, vibrant bursts */
      case "holi-splash":
        return wrap(
          buntingRow(["#EC4899", "#FACC15", "#22C55E", "#38BDF8", "#A855F7"], 3, 52, 22) +
          confettiDots(["#EC4899", "#FACC15", "#22C55E", "#38BDF8", "#C084FC"]) +
          `<circle cx="110" cy="195" r="78" fill="#EC4899" opacity="0.58"/><circle cx="235" cy="205" r="64" fill="#FACC15" opacity="0.58"/><circle cx="965" cy="202" r="68" fill="#38BDF8" opacity="0.58"/><circle cx="1095" cy="194" r="82" fill="#22C55E" opacity="0.58"/>` +
          rollingHills("#4C1D95", "#2E1065", 174, 194) +
          `<g class="ff-scene-hop" transform="translate(155,164)"><path d="M-32 10 C-38 -20 -10 -34 10 -28 C34 -22 38 6 24 24 C8 40 -26 36 -32 10 Z" fill="#F472B6" stroke="#FCE7F3" stroke-width="2.5"/>${cuteFace(0, 0, 1, "#FDE047", "#4A044E", true)}</g>` +
          `<g class="ff-scene-hop" style="animation-delay:0.45s" transform="translate(1045,166)"><path d="M-28 8 C-34 -22 -4 -36 16 -24 C38 -12 36 18 18 30 C-4 42 -24 30 -28 8 Z" fill="#38BDF8" stroke="#E0F2FE" stroke-width="2.5"/>${cuteFace(0, 2, 1, "#F9A8D4", "#082F49", true)}</g>` +
          sparkle(600, 52, 9, "#FDE047", 0.3)
        );
  
      /* 7. Eid al-Fitr — Glowing crescent moon, swaying fanoos lanterns, emerald mosque domes */
      case "eid-al-fitr-emerald":
        return wrap(
          stringLights(["#FDE68A", "#34D399", "#F59E0B", "#FFFFFF"], 6) +
          rollingHills("#065F46", "#064E3B", 160, 186) +
          `<g fill="#047857" opacity="0.72"><path d="M490 200 V156 Q530 116 570 156 V200 Z"/><rect x="466" y="130" width="12" height="70"/><path d="M620 200 V148 Q665 106 710 148 V200 Z"/><rect x="722" y="126" width="12" height="74"/></g>` +
          `<g class="ff-scene-float" transform="translate(155,148)"><circle class="ff-scene-glow" cx="0" cy="-2" r="42" fill="#FDE68A" opacity="0.16"/><path d="M12 -32 A30 30 0 1 0 32 18 A24 24 0 1 1 12 -32 Z" fill="#FDE68A" stroke="#FEF3C7" stroke-width="2"/>${cuteFace(-8, -2, 0.78, "#FDA4AF", "#064E3B", true)}</g>` +
          `<g class="ff-scene-sway" transform="translate(1045,148)"><ellipse class="ff-scene-glow" cx="0" cy="-2" rx="34" ry="34" fill="#FDE047" opacity="0.22"/><line x1="0" y1="-54" x2="0" y2="-28" stroke="#FDE68A" stroke-width="2"/><polygon points="-14,-28 14,-28 24,-2 14,26 -14,26 -24,-2" fill="#F59E0B" stroke="#FEF08A" stroke-width="2"/>${cuteFace(0, -1, 0.75, "#FB7185", "#451A03", true)}</g>` +
          sparkle(290, 74, 9, "#FDE68A", 0.2) + sparkle(600, 48, 8, "#A7F3D0", 0.8) + sparkle(910, 68, 9, "#FDE68A", 1.4)
        );
  
      /* 8. Eid al-Adha — Hopping cute fluffy sheep, golden dunes, glowing crescent arch */
      case "eid-al-adha-ivory":
        return wrap(
          buntingRow(["#D97706", "#FDE68A", "#0D9488", "#F59E0B"], 3, 60, 18) +
          rollingHills("#D6C3A5", "#BFA37E", 162, 186) +
          `<g class="ff-scene-hop" transform="translate(160,172)"><rect x="-18" y="18" width="6" height="18" rx="3" fill="#451A03"/><rect x="12" y="18" width="6" height="18" rx="3" fill="#451A03"/><circle cx="-18" cy="2" r="16" fill="#FFFFFF"/><circle cx="0" cy="-6" r="20" fill="#FFFBEB"/><circle cx="18" cy="2" r="16" fill="#FFFFFF"/><circle cx="-4" cy="10" r="16" fill="#FFFFFF"/><circle cx="10" cy="10" r="15" fill="#FFFBEB"/><ellipse cx="26" cy="-4" rx="14" ry="12" fill="#78350F"/><ellipse cx="32" cy="-12" rx="7" ry="4" fill="#92400E" transform="rotate(-30 32 -12)"/>${cuteFace(26, -3, 0.58, "#FDA4AF", "#FFFFFF", true)}</g>` +
          `<g class="ff-scene-float" transform="translate(1045,146)"><path d="M-24 44 V-6 Q0 -40 24 -6 V44 Z" fill="#0F766E" opacity="0.28" stroke="#D97706" stroke-width="2"/><path d="M6 -20 A16 16 0 1 0 18 6 A13 13 0 1 1 6 -20 Z" fill="#D97706"/></g>` +
          sparkle(340, 74, 8, "#D97706", 0.3) + sparkle(860, 70, 8, "#0F766E", 1.1)
        );
  
      /* 9. Navratri — Dancing dandiya sticks, swaying garba canopy, colorful confetti */
      case "navratri-utsav":
        return wrap(
          buntingRow(["#F97316", "#EC4899", "#FACC15", "#14B8A6", "#A855F7"], 2, 48, 22) +
          confettiDots(["#F97316", "#EC4899", "#FACC15", "#2DD4BF"]) +
          rollingHills("#701A75", "#4A044E", 164, 188) +
          `<g class="ff-scene-sway" transform="translate(155,152)"><path d="M-42 6 Q0 -42 42 6 Z" fill="#EC4899" stroke="#FDE047" stroke-width="2.5"/><path d="M-18 6 Q0 -42 18 6 Z" fill="#F97316"/><line x1="0" y1="6" x2="0" y2="48" stroke="#FDE047" stroke-width="4" stroke-linecap="round"/>${cuteFace(0, -10, 0.85, "#FDE047", "#4A044E", true)}</g>` +
          `<g class="ff-scene-hop" transform="translate(1045,162)"><rect x="-26" y="-26" width="12" height="58" rx="6" fill="#FACC15" transform="rotate(-28)"/><rect x="14" y="-26" width="12" height="58" rx="6" fill="#2DD4BF" transform="rotate(28)"/><circle cx="0" cy="-2" r="18" fill="#F97316" stroke="#FEF08A" stroke-width="2"/>${cuteFace(0, -1, 0.85, "#FBCFE8", "#451A03", true)}</g>` +
          sparkle(310, 74, 9, "#FDE047", 0.4) + sparkle(890, 68, 9, "#2DD4BF", 1.1)
        );
  
      /* 10. Dussehra — Golden sun crest, soaring victory arrow, bursting fireworks */
      case "dussehra-amber":
        return wrap(
          buntingRow(["#F59E0B", "#DC2626", "#FDE047", "#EA580C"], 2, 52, 22) +
          fireworkBurst(310, 72, 30, "#FDE047", "#EA580C", 0.3) +
          fireworkBurst(890, 68, 32, "#FEF08A", "#DC2626", 1.5) +
          rollingHills("#9A3412", "#7C2D12", 162, 186) +
          `<g class="ff-scene-bob" transform="translate(155,158)"><circle class="ff-scene-glow" r="38" fill="#FDE047" opacity="0.22"/><circle r="30" fill="#FACC15" stroke="#FEF08A" stroke-width="3"/>${cuteFace(0, 2, 1, "#FB7185", "#7C2D12", true)}</g>` +
          `<g class="ff-scene-sway" transform="translate(1045,156)"><path d="M-20 -36 Q26 0 -20 36" stroke="#FDE047" stroke-width="5" stroke-linecap="round" fill="none"/><line x1="-20" y1="-34" x2="-20" y2="34" stroke="#FEF3C7" stroke-width="1.8"/><line x1="-38" y1="0" x2="36" y2="0" stroke="#FDE047" stroke-width="4" stroke-linecap="round"/><polygon points="44,0 28,-9 28,9" fill="#FEF08A"/></g>`
        );
  
      /* 11. Raksha Bandhan — Smiling rakhi medallion, glowing mithai gift box, silky ribbons */
      case "raksha-bandhan-blush":
        return wrap(
          buntingRow(["#F472B6", "#FDE68A", "#FB7185", "#F9A8D4"], 4, 56, 20) +
          rollingHills("#9D174D", "#831843", 166, 188) +
          `<g class="ff-scene-bob" transform="translate(155,164)"><path d="M-76 0 Q-48 -14 -24 0 T24 0 T76 0" stroke="#FDE047" stroke-width="6" stroke-linecap="round" fill="none"/><circle class="ff-scene-glow" r="34" fill="#FDE047" opacity="0.16"/><circle r="28" fill="#EC4899" stroke="#FDE047" stroke-width="4"/><circle r="20" fill="#FBCFE8"/>${cuteFace(0, 1, 0.9, "#FB7185", "#831843", true)}</g>` +
          `<g class="ff-scene-hop" transform="translate(1045,174)"><rect x="-26" y="-12" width="52" height="38" rx="8" fill="#FDE68A" stroke="#F59E0B" stroke-width="2"/><rect x="-30" y="-20" width="60" height="12" rx="5" fill="#F43F5E"/><rect x="-5" y="-20" width="10" height="46" fill="#F59E0B"/>${cuteFace(0, 10, 0.72, "#FDA4AF", "#78350F", true)}</g>` +
          sparkle(320, 74, 8, "#FDE68A", 0.2) + sparkle(880, 70, 8, "#FBCFE8", 0.9)
        );
  
      /* 12. Ganesh Chaturthi — Smiling modak mascot, blooming lotus, warm glowing aura */
      case "ganesh-chaturthi-lotus":
        return wrap(
          buntingRow(["#F97316", "#FDE047", "#EC4899", "#FB923C"], 2, 52, 22) +
          rollingHills("#9A3412", "#7C2D12", 164, 186) +
          `<g class="ff-scene-hop" transform="translate(155,168)"><ellipse class="ff-scene-glow" cx="0" cy="4" rx="40" ry="38" fill="#FDE047" opacity="0.18"/><path d="M0 -34 C18 -14 32 4 30 22 C28 36 -28 36 -30 22 C-32 4 -18 -14 0 -34 Z" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2.5"/>${cuteFace(0, 10, 0.9, "#FDA4AF", "#78350F", true)}</g>` +
          `<g class="ff-scene-sway" transform="translate(1045,172)"><path d="M0 -34 C16 -12 16 12 0 26 C-16 12 -16 -12 0 -34 Z" fill="#F472B6"/><path d="M-24 -22 C-6 -12 2 6 0 26 C-20 22 -30 2 -24 -22 Z" fill="#EC4899"/><path d="M24 -22 C6 -12 -2 6 0 26 C20 22 30 2 24 -22 Z" fill="#EC4899"/><path d="M-40 -2 C-20 -4 -6 10 0 26 C-22 28 -36 16 -40 -2 Z" fill="#F9A8D4"/><path d="M40 -2 C20 -4 6 10 0 26 C22 28 36 16 40 -2 Z" fill="#F9A8D4"/></g>` +
          sparkle(310, 74, 8, "#FDE047", 0.3) + sparkle(890, 72, 8, "#FEF08A", 1.1)
        );
  
      /* 13. Indian Independence Day — Soaring tricolor kites, spinning chakra glow */
      case "indian-independence-day":
        return wrap(
          buntingRow(["#FF9933", "#FFFFFF", "#138808"], 3, 56, 20) +
          rollingHills("#138808", "#0F5132", 166, 188) +
          // Flying kite gliding across sky
          `<g class="ff-scene-fly-across" transform="translate(0,52)">` +
            `<polygon points="0,-24 20,0 0,24 -20,0" fill="#FF9933" stroke="#FFFFFF" stroke-width="2"/>` +
            `<path d="M0 24 Q-10 38 4 52" stroke="#FFFFFF" stroke-width="1.8" fill="none"/>` +
          `</g>` +
          `<g class="ff-scene-float" transform="translate(155,134) rotate(-12)"><polygon points="0,-32 26,0 0,32 -26,0" fill="#FF9933" stroke="#FFFFFF" stroke-width="2"/><path d="M0 32 Q-8 50 4 68 T-4 94" stroke="#FFFFFF" stroke-width="2" fill="none"/>${cuteFace(0, -2, 0.72, "#FEF08A", "#431407", true)}</g>` +
          `<g class="ff-scene-float" style="animation-delay:0.6s" transform="translate(1045,138) rotate(12)"><polygon points="0,-30 24,0 0,30 -24,0" fill="#22C55E" stroke="#FFFFFF" stroke-width="2"/><path d="M0 30 Q8 48 -4 66 T4 92" stroke="#FFFFFF" stroke-width="2" fill="none"/>${cuteFace(0, -2, 0.72, "#FEF08A", "#052E16", true)}</g>` +
          `<g transform="translate(600,66)"><g class="ff-scene-spin" opacity="0.34"><circle r="26" stroke="#FFFFFF" stroke-width="2.5" fill="none"/><circle r="5" fill="#FFFFFF"/>${[0,30,60,90,120,150].map((d)=>`<line x1="-26" y1="0" x2="26" y2="0" stroke="#FFFFFF" stroke-width="1.5" transform="rotate(${d})"/>`).join("")}</g></g>`
        );
  
      /* 14. Thanksgiving — Hopping cute turkey, plump pumpkin, drifting golden leaves */
      case "thanksgiving-harvest":
        return wrap(
          buntingRow(["#F59E0B", "#EA580C", "#B45309", "#FDE047"], 3, 56, 20) +
          confettiDots(["#F59E0B", "#EA580C", "#FACC15", "#B45309"]) +
          rollingHills("#78350F", "#451A03", 164, 188) +
          `<g class="ff-scene-hop" transform="translate(160,174)"><ellipse cx="-24" cy="-8" rx="11" ry="24" fill="#DC2626" transform="rotate(-38 -24 -8)"/><ellipse cx="-10" cy="-18" rx="11" ry="26" fill="#F59E0B" transform="rotate(-14 -10 -18)"/><ellipse cx="10" cy="-18" rx="11" ry="26" fill="#EA580C" transform="rotate(14 10 -18)"/><ellipse cx="24" cy="-8" rx="11" ry="24" fill="#FACC15" transform="rotate(38 24 -8)"/><circle cx="0" cy="10" r="24" fill="#92400E"/><circle cx="0" cy="-6" r="15" fill="#B45309"/>${cuteFace(0, -8, 0.72, "#FCA5A5", "#FFFFFF", true)}<polygon points="0,-4 8,0 0,4" fill="#FACC15"/></g>` +
          `<g class="ff-scene-bob" transform="translate(1045,178)"><path d="M0 -28 C2 -36 8 -38 10 -32" stroke="#15803D" stroke-width="6" stroke-linecap="round" fill="none"/><ellipse cx="-14" cy="0" rx="16" ry="22" fill="#EA580C"/><ellipse cx="14" cy="0" rx="16" ry="22" fill="#EA580C"/><ellipse cx="0" cy="0" rx="17" ry="24" fill="#F97316"/>${cuteFace(0, 0, 0.85, "#FDE047", "#431407", true)}</g>`
        );
  
      /* 15. Easter — Hopping floppy-eared bunny, painted eggs, fluttering butterfly, pastel meadow */
      case "easter-pastel-meadow":
        return wrap(
          buntingRow(["#F9A8D4", "#93C5FD", "#FDE047", "#86EFAC"], 4, 56, 20) +
          // Fluttering butterfly gliding across sky
          `<g class="ff-scene-fly-across" transform="translate(0,56)"><ellipse cx="-12" cy="-5" rx="12" ry="9" fill="#F472B6" transform="rotate(-18 -12 -5)"/><ellipse cx="12" cy="-5" rx="12" ry="9" fill="#F472B6" transform="rotate(18 12 -5)"/><ellipse cx="-8" cy="8" rx="8" ry="6" fill="#FDE047"/><ellipse cx="8" cy="8" rx="8" ry="6" fill="#FDE047"/><rect x="-3" y="-12" width="6" height="24" rx="3" fill="#4C1D95"/></g>` +
          rollingHills("#86EFAC", "#4ADE80", 162, 186) +
          // Hopping Easter Bunny!
          `<g class="ff-scene-hop" transform="translate(160,174)"><ellipse cx="-14" cy="-36" rx="9" ry="24" fill="#FFFFFF" stroke="#F9A8D4" stroke-width="2" transform="rotate(-12 -14 -36)"/><ellipse cx="14" cy="-36" rx="9" ry="24" fill="#FFFFFF" stroke="#F9A8D4" stroke-width="2" transform="rotate(12 14 -36)"/><ellipse cx="-14" cy="-36" rx="4.5" ry="15" fill="#FBCFE8" transform="rotate(-12 -14 -36)"/><ellipse cx="14" cy="-36" rx="4.5" ry="15" fill="#FBCFE8" transform="rotate(12 14 -36)"/><circle cx="0" cy="0" r="28" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>${cuteFace(0, -2, 1, "#FDA4AF", "#334155", true)}</g>` +
          // Smiling Painted Easter Eggs
          `<g class="ff-scene-hop" style="animation-delay:0.45s" transform="translate(1030,178)"><ellipse cx="-24" cy="4" rx="18" ry="24" fill="#F9A8D4" stroke="#FFFFFF" stroke-width="2"/><path d="M-40 4 Q-24 -4 -8 4" stroke="#FDE047" stroke-width="4" fill="none"/><ellipse cx="18" cy="0" rx="20" ry="26" fill="#93C5FD" stroke="#FFFFFF" stroke-width="2"/>${cuteFace(18, -2, 0.78, "#FDA4AF", "#1E3A8A", true)}</g>` +
          `<circle cx="310" cy="186" r="8" fill="#FDE047"/><circle cx="310" cy="186" r="3" fill="#F97316"/><circle cx="890" cy="188" r="8" fill="#FFFFFF"/><circle cx="890" cy="188" r="3" fill="#FDE047"/>`
        );
  
      /* 16. Mother's Day — Smiling flower mascot, flying butterflies, blooming garden */
      case "mothers-day-garden":
        return wrap(
          buntingRow(["#FBCFE8", "#F9A8D4", "#FDE68A", "#C4B5FD"], 4, 58, 18) +
          confettiDots(["#FBCFE8", "#F9A8D4", "#FDE68A"]) +
          rollingHills("#86EFAC", "#22C55E", 172, 194) +
          `<g class="ff-scene-bob" transform="translate(155,168)"><path d="M0 10 V46" stroke="#15803D" stroke-width="5" stroke-linecap="round"/><ellipse cx="-14" cy="30" rx="12" ry="6" fill="#16A34A" transform="rotate(-24 -14 30)"/><circle cx="0" cy="-8" r="24" fill="#F472B6" stroke="#FCE7F3" stroke-width="3"/><circle cx="0" cy="-8" r="14" fill="#FDE047"/>${cuteFace(0, -8, 0.72, "#FB7185", "#4A044E", true)}</g>` +
          `<g class="ff-scene-float" transform="translate(1045,148)"><ellipse cx="-18" cy="-8" rx="18" ry="14" fill="#F472B6" transform="rotate(-18 -18 -8)"/><ellipse cx="18" cy="-8" rx="18" ry="14" fill="#F472B6" transform="rotate(18 18 -8)"/><ellipse cx="-12" cy="12" rx="12" ry="10" fill="#FDE047"/><ellipse cx="12" cy="12" rx="12" ry="10" fill="#FDE047"/><rect x="-4" y="-16" width="8" height="34" rx="4" fill="#4C1D95"/></g>` +
          sparkle(290, 74, 8, "#FBCFE8", 0.3) + sparkle(910, 72, 8, "#FDE68A", 0.9)
        );
  
      /* 17. Father's Day — Dapper bow-tie & mustache mascot, warm coffee mug, twinkling stars */
      case "fathers-day-tailored":
        return wrap(
          rollingHills("#1E3A8A", "#0F172A", 162, 186) +
          `<g class="ff-scene-bob" transform="translate(155,162)"><circle r="28" fill="#38BDF8" opacity="0.22"/><polygon points="-32,-16 0,0 -32,16" fill="#F59E0B"/><polygon points="32,-16 0,0 32,16" fill="#F59E0B"/><circle r="9" fill="#FDE047"/><path d="M-24 24 Q-12 12 0 22 Q12 12 24 24 Q12 30 0 24 Q-12 30 -24 24 Z" fill="#F8FAFC"/>${cuteFace(0, -18, 0.72, "#93C5FD", "#FFFFFF", false)}</g>` +
          `<g class="ff-scene-bob" style="animation-delay:0.4s" transform="translate(1045,172)"><path d="M22 -10 C38 -10 38 14 22 14" stroke="#E2E8F0" stroke-width="6" fill="none"/><rect x="-24" y="-18" width="46" height="44" rx="8" fill="#E2E8F0"/><rect x="-18" y="-12" width="34" height="6" rx="3" fill="#78350F"/>${cuteFace(-1, 6, 0.8, "#FCA5A5", "#1E293B", true)}</g>` +
          sparkle(310, 74, 8, "#93C5FD", 0.2) + sparkle(890, 68, 8, "#FDE68A", 1.1)
        );
  
      /* 18. St. Patrick's Day — Lucky hopping shamrock, rainbow arc, glowing pot of gold */
      case "st-patricks-clover":
        return wrap(
          `<path d="M260 220 Q600 18 940 220" stroke="#EF4444" stroke-width="10" opacity="0.24" fill="none"/>` +
          `<path d="M276 220 Q600 34 924 220" stroke="#FACC15" stroke-width="10" opacity="0.24" fill="none"/>` +
          `<path d="M292 220 Q600 50 908 220" stroke="#22C55E" stroke-width="10" opacity="0.24" fill="none"/>` +
          rollingHills("#15803D", "#14532D", 162, 186) +
          `<g class="ff-scene-hop" transform="translate(155,164)"><path d="M0 10 Q2 30 10 40" stroke="#166534" stroke-width="5" stroke-linecap="round"/><circle cx="0" cy="-18" r="18" fill="#4ADE80"/><circle cx="-18" cy="2" r="18" fill="#22C55E"/><circle cx="18" cy="2" r="18" fill="#22C55E"/>${cuteFace(0, -2, 0.9, "#FDE047", "#052E16", true)}</g>` +
          `<g class="ff-scene-bob" transform="translate(1045,176)"><circle class="ff-scene-glow" cx="0" cy="-14" r="24" fill="#FDE047" opacity="0.22"/><circle cx="-12" cy="-14" r="9" fill="#FDE047"/><circle cx="4" cy="-18" r="10" fill="#FACC15"/><circle cx="16" cy="-12" r="9" fill="#FDE047"/><path d="M-28 -6 H28 C32 22 18 32 0 32 C-18 32 -32 22 -28 -6 Z" fill="#1E293B" stroke="#FACC15" stroke-width="2"/>${cuteFace(0, 12, 0.78, "#FDE047", "#FFFFFF", true)}</g>` +
          sparkle(340, 74, 8, "#FDE047", 0.3) + sparkle(860, 70, 8, "#FACC15", 0.9)
        );
  
      /* 19. Chinese New Year — Glowing swaying imperial red lanterns, fireworks, lucky coin */
      case "chinese-new-year-imperial":
        return wrap(
          buntingRow(["#DC2626", "#FDE047", "#F59E0B", "#EF4444"], 3, 56, 22) +
          fireworkBurst(300, 68, 34, "#FDE047", "#EF4444", 0.2) +
          fireworkBurst(900, 62, 34, "#FACC15", "#FB923C", 1.3) +
          rollingHills("#991B1B", "#7F1D1D", 162, 188) +
          `<g class="ff-scene-sway" transform="translate(155,156)"><ellipse class="ff-scene-glow" cx="0" cy="4" rx="42" ry="38" fill="#FDE047" opacity="0.2"/><line x1="0" y1="-48" x2="0" y2="-28" stroke="#FDE047" stroke-width="3"/><rect x="-16" y="-30" width="32" height="8" rx="2" fill="#FACC15"/><ellipse cx="0" cy="4" rx="32" ry="28" fill="#EF4444" stroke="#FDE047" stroke-width="2.5"/>${cuteFace(0, 4, 0.95, "#FDE047", "#450A0A", true)}<rect x="-14" y="30" width="28" height="8" rx="2" fill="#FACC15"/><line x1="0" y1="38" x2="0" y2="56" stroke="#FDE047" stroke-width="3"/></g>` +
          `<g class="ff-scene-bob" transform="translate(1045,168)"><circle class="ff-scene-glow" r="34" fill="#FDE047" opacity="0.18"/><circle r="28" fill="#FACC15" stroke="#FEF08A" stroke-width="3"/><rect x="-9" y="-9" width="18" height="18" rx="3" fill="#991B1B"/>${cuteFace(0, 18, 0.65, "#FB7185", "#7C2D12", true)}</g>`
        );
  
      /* 20. Black Friday — Hopping shopping bag mascot, electric lightning bolts, bold % badge */
      case "black-friday-voltage":
        return wrap(
          buntingRow(["#FACC15", "#A855F7", "#FFFFFF", "#22D3EE"], 3, 56, 20) +
          confettiDots(["#FACC15", "#A855F7", "#22D3EE", "#FFFFFF"]) +
          rollingHills("#18181B", "#09090B", 164, 186) +
          `<g class="ff-scene-hop" transform="translate(155,168)"><path d="M-12 -18 C-12 -36 12 -36 12 -18" stroke="#FACC15" stroke-width="5" stroke-linecap="round" fill="none"/><rect x="-28" y="-18" width="56" height="48" rx="8" fill="#A855F7" stroke="#FDE047" stroke-width="2.5"/>${cuteFace(0, 8, 0.95, "#FDE047", "#FFFFFF", true)}</g>` +
          `<g class="ff-scene-sway" transform="translate(1045,164)"><circle class="ff-scene-glow" r="36" fill="#FACC15" opacity="0.22"/><circle r="28" fill="#FACC15"/><text x="0" y="9" text-anchor="middle" fill="#09090B" font-size="26" font-weight="900" font-family="Arial,sans-serif">%</text></g>` +
          `<polygon class="ff-scene-twinkle" points="290,54 274,84 292,84 282,114 312,76 292,76" fill="#FACC15"/>` +
          `<polygon class="ff-scene-twinkle" style="animation-delay:0.8s" points="910,56 894,86 912,86 902,116 932,78 912,78" fill="#22D3EE"/>`
        );
  
      /* 21. Hanukkah — Swaying smiling dreidel, glowing menorah flames, sapphire hills */
      case "hanukkah-menorah":
        return wrap(
          stringLights(["#60A5FA", "#FFFFFF", "#FDE047", "#93C5FD"], 6) +
          rollingHills("#1D4ED8", "#1E3A8A", 164, 186) +
          `<g class="ff-scene-sway" transform="translate(155,164)"><rect x="-6" y="-42" width="12" height="16" rx="3" fill="#93C5FD"/><rect x="-24" y="-26" width="48" height="36" rx="6" fill="#60A5FA" stroke="#FFFFFF" stroke-width="2"/><polygon points="-24,10 24,10 0,38" fill="#3B82F6"/>${cuteFace(0, -8, 0.85, "#FBCFE8", "#FFFFFF", true)}</g>` +
          `<g class="ff-scene-bob" transform="translate(1045,172)"><line x1="0" y1="-34" x2="0" y2="28" stroke="#FDE047" stroke-width="4.5"/><path d="M-32 -16 Q-32 14 0 14 Q32 14 32 -16" stroke="#FDE047" stroke-width="3.5" fill="none"/><path d="M-20 -16 Q-20 4 0 4 Q20 4 20 -16" stroke="#FDE047" stroke-width="3.5" fill="none"/><rect x="-18" y="26" width="36" height="6" rx="3" fill="#FDE047"/>${[-32,-20,0,20,32].map((cx,i)=>`<circle class="ff-scene-glow" style="animation-delay:${i*0.25}s" cx="${cx}" cy="${cx===0?-40:-22}" r="5.5" fill="#FEF08A"/>`).join("")}</g>` +
          sparkle(310, 70, 9, "#FFFFFF", 0.3) + sparkle(890, 68, 9, "#FDE047", 0.9)
        );
  
      /* 22. American Independence Day — Soaring fireworks, floating patriotic balloons, cool star */
      case "american-independence-day":
        return wrap(
          buntingRow(["#EF4444", "#FFFFFF", "#3B82F6"], 3, 56, 20) +
          fireworkBurst(310, 66, 36, "#EF4444", "#FFFFFF", 0) +
          fireworkBurst(900, 64, 38, "#60A5FA", "#FDE047", 1.1) +
          fireworkBurst(600, 50, 28, "#FFFFFF", "#EF4444", 2.0) +
          rollingHills("#1D4ED8", "#1E3A8A", 164, 186) +
          `<g class="ff-scene-hop" transform="translate(155,160)"><path d="M0 -36 L9 -14 L32 -12 L15 3 L20 26 L0 14 L-20 26 L-15 3 L-32 -12 L-9 -14 Z" fill="#FFFFFF" stroke="#EF4444" stroke-width="2.5"/>${cuteFace(0, -4, 0.85, "#FCA5A5", "#1E3A8A", true)}</g>` +
          `<g class="ff-scene-float" transform="translate(1045,146)"><line x1="-18" y1="22" x2="-8" y2="74" stroke="#FFFFFF" stroke-width="1.5"/><line x1="20" y1="16" x2="8" y2="74" stroke="#FFFFFF" stroke-width="1.5"/><circle cx="-18" cy="0" r="20" fill="#EF4444"/>${cuteFace(-18, 0, 0.6, "#FDE047", "#FFFFFF", true)}<circle cx="20" cy="-6" r="20" fill="#3B82F6"/>${cuteFace(20, -6, 0.6, "#FDA4AF", "#FFFFFF", true)}</g>`
        );
  
      default:
        return wrap(
          buntingRow([accent, secondary, "#FFFFFF"], 4, 60, 18) +
          rollingHills(accent, secondary, 174, 192) +
          sparkle(160, 74, 8, accent, 0.2) + sparkle(1040, 74, 8, secondary, 0.8)
        );
    }
  }

  function buildSceneLayer(theme) {
    var dec = (theme && theme.decoration) || {};
    var vis = (theme && theme.visibility) || {};
    var colors = (theme && theme.colors) || {};
    if (vis.decorations === false || dec.enabled === false) return '';
    var svg = buildFestiveSceneSvg(theme && theme.id, dec.color || colors.accent, dec.secondaryColor || colors.linkHover);
    if (!svg) return '';
    return '<div class="ff-sf-scene-layer" aria-hidden="true">' + svg + '</div>';
  }
  // --- END FESTIVE SCENES ---

  function renderCompleteFooter(theme, storeCtx) {
    var bg = theme.background || {};
    var colors = theme.colors || {};
    var text = theme.text || {};
    var type = theme.typography || {};
    var dec = theme.decoration || {};
    var layout = theme.layout || {};
    var vis = theme.visibility || {};
    var ctx = storeCtx || {};
    var cc = theme.customContent || {};

    var brand = Object.assign(
      {
        showLogo: true,
        logoUrl: "/assets/icons/store-logo.svg",
        logoWidth: 34,
        logoHeight: 34,
        logoRadius: 8,
        logoAlign: "left",
        logoLink: "/",
        showName: true,
        name: ctx.shopName || "Store",
        fontFamily: "",
        fontSize: 16,
        fontWeight: 600,
        color: "",
        description: "",
      },
      cc.brand || {}
    );

    var contact = Object.assign(
      {
        enabled: true,
        iconColor: "",
        iconSize: 14,
        email: { enabled: Boolean(ctx.shopEmail), value: ctx.shopEmail || "" },
        phone: { enabled: false, value: "" },
        whatsapp: { enabled: false, value: "" },
        address: { enabled: false, value: "" },
        mapsUrl: { enabled: false, value: "" },
        hours: { enabled: false, value: "" },
      },
      cc.contact || {}
    );

    var social = Object.assign(
      {
        enabled: vis.socialIcons !== false,
        iconSize: Number(layout.socialIconSize) || 18,
        iconColor: "",
        iconBg: "transparent",
        iconRadius: 999,
        gap: 10,
        items: [
          { platform: "instagram", label: "Instagram", url: (ctx.social && ctx.social.instagram) || "#instagram", enabled: true, newTab: true },
          { platform: "facebook", label: "Facebook", url: (ctx.social && ctx.social.facebook) || "#facebook", enabled: true, newTab: true },
          { platform: "twitter", label: "X / Twitter", url: (ctx.social && ctx.social.twitter) || "#twitter", enabled: true, newTab: true },
          { platform: "youtube", label: "YouTube", url: (ctx.social && ctx.social.youtube) || "#youtube", enabled: true, newTab: true },
          { platform: "pinterest", label: "Pinterest", url: (ctx.social && ctx.social.pinterest) || "#pinterest", enabled: true, newTab: true },
        ],
      },
      cc.social || {}
    );

    var newsletter = Object.assign(
      {
        enabled: vis.newsletter !== false,
        heading: "Join Our Newsletter",
        description: "Get early access to seasonal collections, festive drops, and member-only offers.",
        placeholder: "Enter your email address",
        buttonText: "Subscribe",
        buttonBg: "",
        buttonTextColor: "",
        inputBg: "#FFFFFF",
        inputBorderColor: "rgba(0,0,0,0.12)",
        inputRadius: layout.buttonRadius != null ? layout.buttonRadius : 8,
        buttonRadius: layout.buttonRadius != null ? layout.buttonRadius : 8,
        align: "inherit",
      },
      cc.newsletter || {}
    );

    var legal = Object.assign(
      {
        autoYear: true,
        copyrightYear: String(new Date().getFullYear()),
        brandName: brand.name || ctx.shopName || "Store",
        copyrightText: "© {year} {brandName}. All rights reserved.",
        links: [
          { label: "Privacy Policy", url: ctx.privacyUrl || "#", enabled: true, newTab: false },
          { label: "Terms of Service", url: ctx.termsUrl || "#", enabled: true, newTab: false },
          { label: "Refund Policy", url: ctx.refundUrl || "#", enabled: true, newTab: false },
        ],
      },
      cc.legal || {}
    );

    var payments = Object.assign(
      {
        enabled: vis.paymentIcons !== false,
        size: 24,
        spacing: 6,
        align: "right",
        items: [
          { method: "visa", enabled: true },
          { method: "mastercard", enabled: true },
          { method: "amex", enabled: true },
          { method: "paypal", enabled: true },
          { method: "shoppay", enabled: true },
          { method: "applepay", enabled: true },
        ],
      },
      cc.payments || {}
    );

    var defaultShopLinks =
      ctx.menuLinks && ctx.menuLinks.length > 0
        ? ctx.menuLinks.map(function (l) { return { label: l.label, url: l.href, enabled: true, newTab: false }; })
        : [
            { label: "New Arrivals", url: ctx.catalogUrl || "/collections/all", enabled: true, newTab: false },
            { label: "Best Sellers", url: ctx.catalogUrl || "/collections/all", enabled: true, newTab: false },
            { label: "Catalog", url: ctx.catalogUrl || "/collections/all", enabled: true, newTab: false },
            { label: "Home", url: ctx.rootUrl || "/", enabled: true, newTab: false },
            { label: "Contact", url: ctx.contactUrl || "/pages/contact", enabled: true, newTab: false },
          ];

    var defaultSupportLinks = [
      { label: "Contact Us", url: ctx.contactUrl || "/pages/contact", enabled: true, newTab: false },
      { label: "Shipping & Delivery", url: ctx.shippingUrl && ctx.shippingUrl !== "#" ? ctx.shippingUrl : "/pages/contact", enabled: true, newTab: false },
      { label: "Returns & Exchanges", url: ctx.refundUrl && ctx.refundUrl !== "#" ? ctx.refundUrl : "/pages/contact", enabled: true, newTab: false },
      { label: "Privacy Policy", url: ctx.privacyUrl || "#", enabled: true, newTab: false },
      { label: "Terms of Service", url: ctx.termsUrl || "#", enabled: true, newTab: false },
    ];

    var sections =
      Array.isArray(cc.sections) && cc.sections.length
        ? cc.sections
        : [
            { id: "sec-brand", type: "brand", title: "Brand", enabled: true, align: "inherit", showContact: true, showSocial: true },
            { id: "sec-shop", type: "links", title: "Shop", enabled: true, align: "inherit", links: defaultShopLinks },
            { id: "sec-care", type: "support", title: "Customer Care", enabled: true, align: "inherit", links: defaultSupportLinks },
            { id: "sec-newsletter", type: "newsletter", title: "Join Our Newsletter", enabled: true, align: "inherit" },
          ];

    var enabledSections = sections.filter(function (s) { return s.enabled !== false; });
    var desiredCols = Math.max(1, Math.min(5, Number(layout.columns) || enabledSections.length || 4));
    var customWidths = String(layout.columnWidths || "").trim();
    var gridTemplateColumns = customWidths
      ? customWidths
      : desiredCols === 1
        ? "minmax(0, 1fr)"
        : desiredCols === 2
          ? "repeat(2, minmax(0, 1fr))"
          : desiredCols === 3
            ? "minmax(0, 1.3fr) minmax(0, 0.9fr) minmax(0, 0.9fr)"
            : desiredCols === 5
              ? "repeat(5, minmax(0, 1fr))"
              : "minmax(0, 1.35fr) minmax(0, 0.8fr) minmax(0, 0.85fr) minmax(0, 1.15fr)";

    var globalAlign = type.align || layout.contentAlign || "left";
    function alignInfo(secAlign) {
      var a = secAlign && secAlign !== "inherit" ? secAlign : globalAlign;
      return {
        raw: a,
        text:
          a === "center"
            ? "text-align:center;align-items:center;"
            : a === "right"
              ? "text-align:right;align-items:flex-end;"
              : "text-align:left;align-items:flex-start;",
        justify:
          a === "center"
            ? "justify-content:center;"
            : a === "right"
              ? "justify-content:flex-end;"
              : "justify-content:flex-start;",
      };
    }

    var headingColor = esc(colors.heading || "#FFFFFF");
    var bodyColor = esc(colors.body || "#E5E7EB");
    var linkColor = esc(colors.link || colors.body || "#E5E7EB");
    var dividerStyle = layout.dividerStyle || "solid";
    var dividerCss =
      dividerStyle === "none"
        ? "border-top:none;"
        : "border-top:1px " + esc(dividerStyle) + " " + esc(colors.divider || "rgba(255,255,255,0.22)") + ";";
    var collapsibleClass = layout.collapsibleMobile ? " ff-sf-collapsible" : "";
    var chevronSvg =
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>';

    function headingHtml(title, justifyCss, allowCollapse) {
      return (
        '<div class="ff-sf-col-head" style="' + justifyCss + '">' +
        '<h4 class="ff-sf-col-title" style="color:' + headingColor + '">' + esc(title) + "</h4>" +
        (allowCollapse
          ? '<button type="button" class="ff-sf-collapse-btn" aria-label="Toggle ' + esc(title) + '">' + chevronSvg + "</button>"
          : "") +
        "</div>"
      );
    }

    var storeName = brand.name || ctx.shopName || "Store";
    var headingSize = Number(type.headingSize) || 24;
    var headingWeight = Number(type.headingWeight) || 700;
    var bodySize = Number(type.bodySize) || 13;

    var sectionsHtml = enabledSections
      .map(function (sec, idx) {
        var a = alignInfo(sec.align);

        if (sec.type === "brand") {
          var logoJustify =
            brand.logoAlign === "center"
              ? "justify-content:center;"
              : brand.logoAlign === "right"
                ? "justify-content:flex-end;"
                : a.justify;
          var brandNameColor = esc(brand.color || colors.heading || "#FFFFFF");
          var brandFont = brand.fontFamily ? "font-family:" + brand.fontFamily + ";" : "";
          var brandSize = Number(brand.fontSize) || 16;
          var brandWeight = Number(brand.fontWeight) || 600;

          var brandRow =
            brand.showLogo !== false || brand.showName !== false
              ? '<div class="ff-sf-brand" style="' + logoJustify + '">' +
                renderLogoHtml(brand, ctx, storeName) +
                (brand.showName !== false && brand.name
                  ? '<span class="ff-sf-brand-name" style="color:' + brandNameColor + ";" + brandFont + "font-size:" + brandSize + "px;font-weight:" + brandWeight + '">' + esc(brand.name) + "</span>"
                  : "") +
                "</div>"
              : "";

          return (
            '<div class="ff-sf-col ff-sf-col--brand" style="' + a.text + '">' +
            brandRow +
            (vis.greeting !== false && (text.heading || theme.festivalName)
              ? '<h3 class="ff-sf-heading" style="color:' + headingColor + ";font-size:" + headingSize + "px;font-weight:" + headingWeight + '">' + esc(text.heading || theme.festivalName) + "</h3>"
              : "") +
            (vis.description !== false && (text.description || brand.description)
              ? '<p class="ff-sf-desc" style="color:' + bodyColor + '">' + esc(text.description || brand.description) + "</p>"
              : "") +
            (sec.showContact !== false ? renderContactBlock(contact, colors, a.text, a.justify) : "") +
            (sec.showSocial !== false && vis.socialIcons !== false
              ? renderSocialRow(social, colors.socialIcon || colors.accent, a.justify)
              : "") +
            "</div>"
          );
        }

        if (sec.type === "links" || sec.type === "support") {
          var list = (sec.links || []).filter(function (l) { return l.enabled !== false; });
          return (
            '<div class="ff-sf-col ff-sf-col--std' + collapsibleClass + '" style="' + a.text + '">' +
            headingHtml(sec.title || (sec.type === "support" ? "Customer Care" : "Links"), a.justify, Boolean(layout.collapsibleMobile)) +
            '<div class="ff-sf-col-body" style="' + a.text + '">' +
            (sec.supportText ? '<p class="ff-sf-support-note" style="color:' + bodyColor + '">' + esc(sec.supportText) + "</p>" : "") +
            '<ul class="ff-sf-links" style="' + a.text + '">' +
            list
              .map(function (item) {
                var targetAttr = item.newTab ? ' target="_blank" rel="noopener noreferrer"' : "";
                return '<li><a class="ff-sf-link" style="color:' + linkColor + '" href="' + esc(sanitizeHref(item.url || item.href)) + '"' + targetAttr + ">" + esc(item.label) + "</a></li>";
              })
              .join("") +
            "</ul></div></div>"
          );
        }

        if (sec.type === "contact") {
          return (
            '<div class="ff-sf-col ff-sf-col--std' + collapsibleClass + '" style="' + a.text + '">' +
            headingHtml(sec.title || "Contact Us", a.justify, Boolean(layout.collapsibleMobile)) +
            '<div class="ff-sf-col-body" style="' + a.text + '">' +
            renderContactBlock(contact, colors, a.text, a.justify) +
            "</div></div>"
          );
        }

        if (sec.type === "social") {
          return (
            '<div class="ff-sf-col ff-sf-col--std' + collapsibleClass + '" style="' + a.text + '">' +
            headingHtml(sec.title || "Follow Us", a.justify, Boolean(layout.collapsibleMobile)) +
            '<div class="ff-sf-col-body" style="' + a.text + '">' +
            renderSocialRow(social, colors.socialIcon || colors.accent, a.justify) +
            "</div></div>"
          );
        }

        if (sec.type === "newsletter") {
          if (vis.newsletter === false || newsletter.enabled === false) return "";
          var na = alignInfo(newsletter.align && newsletter.align !== "inherit" ? newsletter.align : sec.align);
          var btnBg = esc(newsletter.buttonBg || colors.buttonBg || colors.accent || "#4F46E5");
          var btnText = esc(newsletter.buttonTextColor || colors.buttonText || "#FFFFFF");
          var btnRadius = newsletter.buttonRadius != null ? Number(newsletter.buttonRadius) : (layout.buttonRadius != null ? Number(layout.buttonRadius) : 8);
          var inputRadius = newsletter.inputRadius != null ? Number(newsletter.inputRadius) : (layout.buttonRadius != null ? Number(layout.buttonRadius) : 8);
          var inputBg = esc(newsletter.inputBg || "#FFFFFF");
          var inputBorder = esc(newsletter.inputBorderColor || "rgba(0,0,0,0.12)");
          var span3Style =
            desiredCols === 3 && idx === 3
              ? "grid-column:1 / -1;" + dividerCss + "padding-top:18px;"
              : "";

          return (
            '<div class="ff-sf-col ff-sf-col--nl' + collapsibleClass + '" style="' + na.text + span3Style + '">' +
            headingHtml(newsletter.heading || sec.title || "Join Our Newsletter", na.justify, Boolean(layout.collapsibleMobile)) +
            '<div class="ff-sf-col-body" style="' + na.text + '">' +
            (newsletter.description
              ? '<p class="ff-sf-desc" style="color:' + bodyColor + '">' + esc(newsletter.description) + "</p>"
              : "") +
            '<form class="ff-sf-newsletter-form" method="post" action="/contact#contact_form" accept-charset="UTF-8">' +
            '<input type="hidden" name="form_type" value="customer"/>' +
            '<input type="hidden" name="utf8" value="✓"/>' +
            '<input type="hidden" name="contact[tags]" value="newsletter"/>' +
            '<input type="email" name="contact[email]" required placeholder="' + esc(newsletter.placeholder || "Enter your email address") + '" aria-label="Newsletter email address" class="ff-sf-newsletter-input" style="background:' + inputBg + ";border:1px solid " + inputBorder + ";border-radius:" + inputRadius + 'px"/>' +
            '<button type="submit" class="ff-sf-newsletter-btn" style="background:' + btnBg + ";color:" + btnText + ";border-radius:" + btnRadius + 'px">' + esc(newsletter.buttonText || "Subscribe") + "</button>" +
            "</form></div></div>"
          );
        }

        if (sec.type === "custom_text") {
          return (
            '<div class="ff-sf-col ff-sf-col--std' + collapsibleClass + '" style="' + a.text + '">' +
            headingHtml(sec.title || "Note", a.justify, Boolean(layout.collapsibleMobile)) +
            '<div class="ff-sf-col-body" style="' + a.text + '">' +
            '<p class="ff-sf-custom-text" style="color:' + bodyColor + '">' + esc(sec.body || "") + "</p>" +
            "</div></div>"
          );
        }

        if (sec.type === "custom_image") {
          var imgBlock = sec.imageUrl
            ? '<a href="' + esc(sanitizeHref(sec.linkUrl || "#")) + '" style="display:inline-flex;' + a.justify + '"><img src="' + esc(sec.imageUrl) + '" alt="' + esc(sec.alt || sec.title || "Footer graphic") + '" style="max-width:' + (Number(sec.width) || 160) + "px;border-radius:" + (sec.borderRadius != null ? Number(sec.borderRadius) : 8) + 'px;height:auto"/></a>'
            : "";
          return (
            '<div class="ff-sf-col ff-sf-col--std' + collapsibleClass + '" style="' + a.text + '">' +
            (sec.title ? headingHtml(sec.title, a.justify, Boolean(layout.collapsibleMobile)) : "") +
            '<div class="ff-sf-col-body" style="' + a.text + '">' + imgBlock + "</div></div>"
          );
        }

        if (sec.type === "payments") {
          var pm = (payments.items || []).filter(function (p) { return p.enabled; }).map(function (p) { return p.method; });
          return (
            '<div class="ff-sf-col ff-sf-col--std' + collapsibleClass + '" style="' + a.text + '">' +
            headingHtml(sec.title || "We Accept", a.justify, Boolean(layout.collapsibleMobile)) +
            '<div class="ff-sf-col-body" style="' + a.text + '">' +
            paymentIconsHtml(pm, payments.size, payments.spacing, a.raw) +
            "</div></div>"
          );
        }

        return "";
      })
      .join("");

    // Legal / copyright
    var currentYear = new Date().getFullYear();
    var resolvedYear = legal.autoYear !== false ? String(currentYear) : (legal.copyrightYear || String(currentYear));
    var copyrightText = (legal.copyrightText || "© {year} {brandName}. All rights reserved.")
      .replace("{year}", resolvedYear)
      .replace("{brandName}", legal.brandName || storeName);
    var enabledLegalLinks = (legal.links || []).filter(function (l) { return l.enabled !== false; });
    var enabledPayMethods = (payments.items || []).filter(function (p) { return p.enabled; }).map(function (p) { return p.method; });
    var showPaymentsInBar =
      vis.paymentIcons !== false &&
      payments.enabled !== false &&
      enabledPayMethods.length > 0 &&
      !enabledSections.some(function (s) { return s.type === "payments"; });

    var bgCss =
      bg.type === "gradient"
        ? "background-color:" + esc(bg.gradientStart || "#111827") + ";background-image:linear-gradient(" +
          esc(bg.gradientDirection || "135deg") + "," + esc(bg.gradientStart || "#111827") + "," + esc(bg.gradientEnd || "#1F2937") + ");"
        : "background-color:" + esc(bg.color || "#111827") + ";background-image:none;";

    var bgImgHtml = bg.image
      ? '<div class="ff-sf-bg-image" style="background-image:url(\'' + esc(bg.image) + '\');background-position:' + esc(bg.imagePosition || "center") + ";background-size:" + esc(bg.imageSize || "cover") + ";opacity:" + (bg.imageOpacity != null ? bg.imageOpacity : 0.25) + '"></div>'
      : "";

    var maxWidthCss = layout.fullWidth !== false ? "100%" : (Number(layout.maxWidth) || 1280) + "px";
    var padTop = Number(layout.paddingTop) || 56;
    var padBottom = Number(layout.paddingBottom) || 34;
    var padX = Number(layout.paddingX) || 38;
    var colGap = Number(layout.columnGap) || 32;
    var rowGap = Number(layout.rowGap) || 24;
    var legalFontSize = Math.max(11, bodySize - 1);

    var footer = document.createElement("footer");
    footer.className = "ff-sf-full-footer";
    footer.setAttribute("data-ff-full-footer", "true");
    footer.setAttribute("data-theme-id", theme.id || "");
    footer.style.cssText =
      bgCss +
      "color:" + bodyColor + ";" +
      "font-family:" + (type.fontFamily || "'Inter',ui-sans-serif,system-ui,sans-serif") + ";" +
      "min-height:" + (Number(layout.minHeight) || 290) + "px;" +
      (layout.borderRadius ? "border-radius:" + Number(layout.borderRadius) + "px;" : "") +
      "--ff-link-hover-color:" + esc(colors.linkHover || colors.accent || "#FDE68A") + ";";

    footer.innerHTML =
      bgImgHtml +
      buildPatternHtml(theme) +
      buildSceneLayer(theme) +
      buildDecorationLayer(theme) +
      buildAnimationLayer(theme) +
      (vis.decorations !== false && dec.enabled !== false ? buildBorderHtml(dec.borderStyle, colors.borderAccent || colors.accent) : "") +
      '<div class="ff-sf-inner" style="max-width:' + maxWidthCss + ";padding:" + padTop + "px " + padX + "px " + padBottom + "px;font-size:" + bodySize + "px;letter-spacing:" + (Number(type.letterSpacing) || 0) + 'px">' +
        '<div class="ff-sf-grid" style="grid-template-columns:' + gridTemplateColumns + ";column-gap:" + colGap + "px;row-gap:" + rowGap + 'px">' +
          sectionsHtml +
        "</div>" +
        '<div class="ff-sf-bottom" style="' + dividerCss + '">' +
          '<div class="ff-sf-legal">' +
            '<p class="ff-sf-copyright" style="font-size:' + legalFontSize + "px;color:" + bodyColor + '">' + esc(copyrightText) + "</p>" +
            (enabledLegalLinks.length > 0
              ? '<div class="ff-sf-policies" style="font-size:' + legalFontSize + 'px">' +
                enabledLegalLinks
                  .map(function (p) {
                    var targetAttr = p.newTab ? ' target="_blank" rel="noopener noreferrer"' : "";
                    return '<a href="' + esc(sanitizeHref(p.url || p.href)) + '"' + targetAttr + ' style="color:' + linkColor + '">' + esc(p.label) + "</a>";
                  })
                  .join("") +
                "</div>"
              : "") +
          "</div>" +
          (showPaymentsInBar ? paymentIconsHtml(enabledPayMethods, payments.size, payments.spacing, payments.align) : "") +
        "</div>" +
      "</div>";

    // Wire optional mobile collapsible toggles
    if (layout.collapsibleMobile) {
      footer.querySelectorAll(".ff-sf-collapsible .ff-sf-col-head").forEach(function (head) {
        head.addEventListener("click", function () {
          var col = head.closest(".ff-sf-collapsible");
          if (col) col.classList.toggle("is-collapsed");
        });
      });
    }

    return footer;
  }

  function hideNativeFooterSections(ourElement) {
    var footerGroup = document.querySelector(".shopify-section-group-footer-group, [id*='footer-group']");
    if (footerGroup) {
      Array.prototype.forEach.call(footerGroup.children, function (child) {
        if (child === ourElement || child.contains(ourElement)) return;
        if (child.querySelector && child.querySelector("[data-ff-full-footer], [data-ff-section-root]")) return;
        child.classList.add("ff-sf-hide-native");
      });
    }

    document.querySelectorAll("footer").forEach(function (el) {
      if (el.getAttribute("data-ff-full-footer") === "true") return;
      if (el.contains(ourElement)) return;
      el.classList.add("ff-sf-hide-native");
    });

    document.querySelectorAll("[id^='shopify-section-sections--'][id*='footer'], [id^='shopify-section-footer']").forEach(function (sec) {
      if (sec === ourElement || sec.contains(ourElement)) return;
      if (sec.querySelector && sec.querySelector("[data-ff-full-footer], [data-ff-section-root]")) return;
      sec.classList.add("ff-sf-hide-native");
    });
  }

  function readJsonById(id) {
    var el = document.getElementById(id);
    if (!el) return null;
    try {
      return JSON.parse(el.textContent);
    } catch (e) {
      return null;
    }
  }

  function init() {
    if (window.__FF_FULL_FOOTER_RENDERED__) return;

    var sectionHost = document.querySelector("[data-ff-section-root]");
    if (sectionHost) {
      var dataScript = sectionHost.querySelector("[data-ff-section-data]");
      if (dataScript) {
        try {
          var sectionTheme = JSON.parse(dataScript.textContent);
          if (sectionTheme && sectionTheme.enabled !== false) {
            var storeCtx = readJsonById("ff-store-context-section") || {};
            var footerEl = renderCompleteFooter(sectionTheme, storeCtx);
            sectionHost.innerHTML = "";
            sectionHost.appendChild(footerEl);
            hideNativeFooterSections(sectionHost);
            window.__FF_FULL_FOOTER_RENDERED__ = true;
            return;
          }
        } catch (e) {
          // Continue to embed fallback
        }
      }
    }

    var embedTheme = readJsonById("ff-active-theme-data");
    if (embedTheme && embedTheme.enabled !== false) {
      var cfg = window.__FF_CONFIG__ || {};
      var embedCtx = readJsonById("ff-store-context-embed") || { shopName: cfg.storeName || "Store" };
      var fullFooter = renderCompleteFooter(embedTheme, embedCtx);

      var mount = document.createElement("div");
      mount.className = "ff-sf-embed-mount";
      mount.setAttribute("data-ff-embed-mount", "true");
      mount.appendChild(fullFooter);

      var footerGroup = document.querySelector(".shopify-section-group-footer-group, [id*='footer-group']");
      var nativeFooter = document.querySelector("footer");
      if (footerGroup && footerGroup.parentNode) {
        footerGroup.parentNode.insertBefore(mount, footerGroup);
      } else if (nativeFooter && nativeFooter.parentNode) {
        nativeFooter.parentNode.insertBefore(mount, nativeFooter);
      } else {
        document.body.appendChild(mount);
      }

      if (cfg.replaceDefaultFooter !== false) {
        hideNativeFooterSections(mount);
      }
      window.__FF_FULL_FOOTER_RENDERED__ = true;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  document.addEventListener("shopify:section:load", function () {
    window.__FF_FULL_FOOTER_RENDERED__ = false;
    document.querySelectorAll(".ff-sf-hide-native").forEach(function (el) {
      el.classList.remove("ff-sf-hide-native");
    });
    document.querySelectorAll("[data-ff-embed-mount]").forEach(function (el) {
      el.remove();
    });
    init();
  });
})();
