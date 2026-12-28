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
  function escAttr(v) {
    return String(v || "").replace(/[^a-zA-Z0-9#(),.% -]/g, "");
  }
  
  function sparkle(x, y, r = 7, fill = "#FDE68A", delay = 0) {
    return (
      `<path class="ff-scene-twinkle" style="animation-delay:${delay}s" ` +
      `d="M${x} ${y - r}L${x + r * 0.25} ${y - r * 0.25}L${x + r} ${y}L${x + r * 0.25} ${y + r * 0.25}` +
      `L${x} ${y + r}L${x - r * 0.25} ${y + r * 0.25}L${x - r} ${y}L${x - r * 0.25} ${y - r * 0.25}Z" fill="${fill}"/>`
    );
  }
  
  function crispSnowflake(x, y, r = 10, stroke = "#FFF7ED", opacity = 0.85) {
    const s = r * 0.42;
    return (
      `<g transform="translate(${x},${y})" opacity="${opacity}" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round">` +
      `<line x1="0" y1="${-r}" x2="0" y2="${r}"/><line x1="${-r}" y1="0" x2="${r}" y2="0"/>` +
      `<line x1="${-r * 0.7}" y1="${-r * 0.7}" x2="${r * 0.7}" y2="${r * 0.7}"/>` +
      `<line x1="${r * 0.7}" y1="${-r * 0.7}" x2="${-r * 0.7}" y2="${r * 0.7}"/>` +
      `<path d="M${-s} ${-r * 0.65} L0 ${-r * 0.42} L${s} ${-r * 0.65}" fill="none"/>` +
      `<path d="M${-s} ${r * 0.65} L0 ${r * 0.42} L${s} ${r * 0.65}" fill="none"/>` +
      `<path d="M${-r * 0.65} ${-s} L${-r * 0.42} 0 L${-r * 0.65} ${s}" fill="none"/>` +
      `<path d="M${r * 0.65} ${-s} L${r * 0.42} 0 L${r * 0.65} ${s}" fill="none"/>` +
      `</g>`
    );
  }
  
  function cuteFace(x, y, scale = 1, blush = "#FB7185", eye = "#1F2937", mouth = "smile") {
    return (
      `<g transform="translate(${x},${y}) scale(${scale})">` +
      `<circle cx="-5.5" cy="-1.2" r="2.1" fill="${eye}"/>` +
      `<circle cx="5.5" cy="-1.2" r="2.1" fill="${eye}"/>` +
      `<circle cx="-4.8" cy="-1.9" r="0.8" fill="#FFFFFF"/>` +
      `<circle cx="6.2" cy="-1.9" r="0.8" fill="#FFFFFF"/>` +
      `<ellipse cx="-9.8" cy="2.6" rx="2.9" ry="1.6" fill="${blush}" opacity="0.72"/>` +
      `<ellipse cx="9.8" cy="2.6" rx="2.9" ry="1.6" fill="${blush}" opacity="0.72"/>` +
      (mouth === "open"
        ? `<path d="M-4.5 2.8 Q0 8 4.5 2.8 Z" fill="${eye}"/>`
        : `<path d="M-4.2 2.8 Q0 6.8 4.2 2.8" stroke="${eye}" stroke-width="1.8" stroke-linecap="round" fill="none"/>`) +
      `</g>`
    );
  }
  
  function cornerFairyLights(side = "right", bulbColors = ["#FDE68A", "#FBBF24", "#FB923C"], wire = "#B45309") {
    const isRight = side === "right";
    const path = isRight
      ? "M1140 -4 Q1270 62 1444 18"
      : "M-4 18 Q170 62 300 -4";
    const pts = isRight
      ? [[1185, 16], [1230, 31], [1278, 39], [1326, 40], [1374, 34], [1418, 25]]
      : [[22, 25], [66, 34], [114, 40], [162, 39], [210, 31], [255, 16]];
    const path2 = isRight
      ? "M1230 -4 Q1335 42 1444 54"
      : "M-4 54 Q105 42 210 -4";
    const pts2 = isRight
      ? [[1275, 16], [1320, 31], [1368, 42], [1414, 49]]
      : [[26, 49], [72, 42], [120, 31], [165, 16]];
  
    let bulbs = "";
    pts.concat(pts2).forEach(([cx, cy], i) => {
      const c = bulbColors[i % bulbColors.length];
      const d = (i * 0.28).toFixed(2);
      bulbs +=
        `<circle class="ff-scene-glow" style="animation-delay:${d}s" cx="${cx}" cy="${cy + 5}" r="13" fill="${c}" opacity="0.22"/>` +
        `<circle class="ff-scene-glow" style="animation-delay:${d}s" cx="${cx}" cy="${cy + 5}" r="7" fill="${c}" opacity="0.45"/>` +
        `<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy + 3}" stroke="${wire}" stroke-width="1.6"/>` +
        `<ellipse cx="${cx}" cy="${cy + 6}" rx="3.6" ry="4.8" fill="#FFFBEB"/>` +
        `<ellipse cx="${cx}" cy="${cy + 6}" rx="2.4" ry="3.2" fill="${c}"/>`;
    });
    return `<g><path d="${path}" stroke="${wire}" stroke-width="1.6" fill="none" opacity="0.9"/><path d="${path2}" stroke="${wire}" stroke-width="1.3" fill="none" opacity="0.8"/>${bulbs}</g>`;
  }
  
  function marigoldToran(colors = ["#F97316", "#FACC15", "#F59E0B", "#EC4899"], y = 0, count = 16) {
    let out = `<path d="M0 ${y} Q90 ${y + 20} 180 ${y} T360 ${y} T540 ${y} T720 ${y} T900 ${y} T1080 ${y} T1260 ${y} T1440 ${y}" stroke="#15803D" stroke-width="2.4" fill="none" opacity="0.85"/>`;
    for (let i = 0; i < count; i++) {
      const cx = i * (1440 / count) + 1440 / (count * 2);
      const col = colors[i % colors.length];
      out +=
        `<path d="M${cx - 20} ${y + 2} Q${cx} ${y + 22} ${cx + 20} ${y + 2}" stroke="#16A34A" stroke-width="2" fill="none"/>` +
        `<circle cx="${cx - 10}" cy="${y + 10}" r="5.5" fill="${col}"/>` +
        `<circle cx="${cx + 10}" cy="${y + 10}" r="5.5" fill="${colors[(i + 1) % colors.length]}"/>` +
        `<circle cx="${cx}" cy="${y + 16}" r="6.8" fill="${colors[(i + 2) % colors.length]}"/>` +
        `<circle cx="${cx}" cy="${y + 25}" r="3.2" fill="#FDE047"/>`;
    }
    return `<g class="ff-scene-sway">${out}</g>`;
  }
  
  function festiveBunting(colors = ["#FACC15", "#FB7185", "#38BDF8", "#4ADE80"], y = 2, step = 72, h = 22) {
    let out = `<path d="M0 ${y} Q72 ${y + 14} 144 ${y} T288 ${y} T432 ${y} T576 ${y} T720 ${y} T864 ${y} T1008 ${y} T1152 ${y} T1296 ${y} T1440 ${y}" stroke="rgba(255,255,255,0.45)" stroke-width="1.4" fill="none"/>`;
    for (let i = 0; i < 20; i++) {
      const cx = i * step + step * 0.5;
      out += `<polygon points="${cx - 14},${y + 4} ${cx + 14},${y + 4} ${cx},${y + h}" fill="${colors[i % colors.length]}" opacity="0.92"/>`;
    }
    return `<g class="ff-scene-sway">${out}</g>`;
  }
  
  function pineTree(x, y, s = 1, treeDark = "#0E3F24", treeMid = "#166534", lit = true, snow = true) {
    const lights = lit
      ? `<circle class="ff-scene-glow" cx="-10" cy="40" r="2.6" fill="#FDE047"/>` +
        `<circle class="ff-scene-glow" style="animation-delay:.4s" cx="12" cy="52" r="2.6" fill="#FDE68A"/>` +
        `<circle class="ff-scene-glow" style="animation-delay:.8s" cx="-16" cy="70" r="2.8" fill="#FB923C"/>` +
        `<circle class="ff-scene-glow" style="animation-delay:1.1s" cx="18" cy="76" r="2.8" fill="#FDE047"/>` +
        `<circle class="ff-scene-glow" style="animation-delay:1.5s" cx="-6" cy="88" r="2.6" fill="#FDE047"/>` +
        `<circle class="ff-scene-glow" style="animation-delay:1.9s" cx="2" cy="18" r="2.5" fill="#FBBF24"/>`
      : "";
    const snowCaps = snow
      ? `<path d="M0 -2 L-16 26 Q-8 31 0 27 Q8 31 16 26 Z" fill="#FFF7ED" opacity="0.88"/>` +
        `<path d="M-12 30 Q-22 44 -26 50 Q-12 56 0 51 Q12 56 26 50 Q22 44 12 30 Q0 38 -12 30 Z" fill="#FFF7ED" opacity="0.45"/>`
      : "";
    return (
      `<g transform="translate(${x},${y}) scale(${s})">` +
      `<rect x="-6" y="92" width="12" height="18" rx="2" fill="#451A03"/>` +
      `<polygon points="0,34 -42,96 42,96" fill="${treeDark}"/>` +
      `<polygon points="0,16 -34,68 34,68" fill="${treeMid}"/>` +
      `<polygon points="0,-2 -24,42 24,42" fill="#15803D"/>` +
      snowCaps +
      lights +
      `<path d="M0 -14 L2.6 -6 L11 -6 L4.2 -1.2 L6.8 6.5 L0 2 L-6.8 6.5 L-4.2 -1.2 L-11 -6 L-2.6 -6 Z" fill="#FDE047"/>` +
      `</g>`
    );
  }
  
  function giftBox(x, y, w = 38, h = 30, body = "#DC2626", lid = "#EF4444", ribbon = "#FBBF24") {
    return (
      `<g transform="translate(${x},${y})">` +
      `<ellipse cx="${w / 2}" cy="${h + 3}" rx="${w * 0.56}" ry="4" fill="rgba(0,0,0,0.22)"/>` +
      `<rect x="0" y="6" width="${w}" height="${h}" rx="3" fill="${body}"/>` +
      `<rect x="-2" y="0" width="${w + 4}" height="8" rx="2" fill="${lid}"/>` +
      `<rect x="${w / 2 - 3.5}" y="0" width="7" height="${h + 6}" fill="${ribbon}"/>` +
      `<rect x="0" y="${h * 0.45}" width="${w}" height="5" fill="${ribbon}" opacity="0.9"/>` +
      `<path d="M${w / 2} 0 C${w / 2 - 12} -13 ${w / 2 - 20} -3 ${w / 2 - 2} 0 Z" fill="${ribbon}"/>` +
      `<path d="M${w / 2} 0 C${w / 2 + 12} -13 ${w / 2 + 20} -3 ${w / 2 + 2} 0 Z" fill="${ribbon}"/>` +
      `</g>`
    );
  }
  
  function fireworkBurst(x, y, r = 34, c1 = "#FDE047", c2 = "#FB7185", delay = 0) {
    let rays = "";
    for (let i = 0; i < 14; i++) {
      const deg = i * (360 / 14);
      const len = i % 2 === 0 ? r : r * 0.62;
      const col = i % 2 === 0 ? c1 : c2;
      rays += `<line x1="0" y1="${-r * 0.22}" x2="0" y2="${-len}" stroke="${col}" stroke-width="${i % 2 === 0 ? 2.2 : 1.5}" stroke-linecap="round" transform="rotate(${deg})"/>`;
      if (i % 2 === 0) rays += `<circle cx="0" cy="${-len - 2.5}" r="2" fill="#FFFFFF" transform="rotate(${deg})"/>`;
    }
    return `<g transform="translate(${x},${y})"><g class="ff-scene-firework" style="animation-delay:${delay}s">${rays}</g></g>`;
  }
  
  function fallingParticles(type = "snow", colors = ["#FFFFFF"], count = 16) {
    const xs = [45, 120, 200, 285, 370, 455, 540, 625, 710, 795, 880, 965, 1050, 1135, 1220, 1310, 1390];
    let out = "";
    for (let i = 0; i < Math.min(count, xs.length); i++) {
      const delay = (i * 0.52).toFixed(2);
      const dur = (7.2 + (i % 4) * 1.4).toFixed(1);
      const c = colors[i % colors.length];
      if (type === "snow") {
        const r = i % 3 === 0 ? 3.2 : i % 2 === 0 ? 2.4 : 1.8;
        out += `<circle class="ff-scene-snow" style="animation-delay:${delay}s;animation-duration:${dur}s" cx="${xs[i]}" cy="-10" r="${r}" fill="${c}" opacity="0.88"/>`;
      } else if (type === "petal") {
        out += `<ellipse class="ff-scene-snow" style="animation-delay:${delay}s;animation-duration:${dur}s" cx="${xs[i]}" cy="-10" rx="4.5" ry="2.6" fill="${c}" opacity="0.85"/>`;
      } else if (type === "leaf") {
        out += `<path class="ff-scene-snow" style="animation-delay:${delay}s;animation-duration:${dur}s" d="M${xs[i]} -12 Q${xs[i] + 6} -6 ${xs[i]} 0 Q${xs[i] - 6} -6 ${xs[i]} -12 Z" fill="${c}" opacity="0.86"/>`;
      } else {
        out += `<rect class="ff-scene-snow" style="animation-delay:${delay}s;animation-duration:${dur}s" x="${xs[i]}" y="-10" width="7" height="3.8" rx="1.4" fill="${c}" opacity="0.86"/>`;
      }
    }
    return out;
  }
  
  function horizonSilhouettePines(color = "#3A0407") {
    let out = "";
    for (let x = 220; x <= 1220; x += 28) {
      const h = 24 + ((x * 13) % 28);
      const baseY = 266;
      out += `<polygon points="${x},${baseY - h} ${x - 14},${baseY} ${x + 14},${baseY}" fill="${color}"/>`;
    }
    return `<g opacity="0.72">${out}</g>`;
  }
  
  /**
   * Main scene builder for all 22 festival templates.
   * ViewBox 1440×320 guarantees crisp proportions across desktop, tablet & mobile.
   */
  function buildFestiveSceneSvg(themeId, accent = "#FDE68A", secondary = "#FB923C") {
    if (!themeId || themeId === "original-store-footer") return "";
  
    const wrap = (defs, inner) =>
      `<svg class="ff-scene-svg" viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice" fill="none" aria-hidden="true">` +
      (defs ? `<defs>${defs}</defs>` : "") +
      inner +
      `</svg>`;
  
    switch (themeId) {
      /* 1. CHRISTMAS — Matches user reference image: deep crimson + golden fairy lights + snowy village + glowing cabin + snowman + pine trees + gifts + flying Santa & reindeer + falling snow */
      case "christmas-wonder":
        return wrap(
          `<radialGradient id="ff-xmas-glow" cx="50%" cy="76%" r="55%"><stop offset="0%" stop-color="#F59E0B" stop-opacity="0.48"/><stop offset="45%" stop-color="#B91C1C" stop-opacity="0.32"/><stop offset="100%" stop-color="#430306" stop-opacity="0"/></radialGradient>` +
          `<linearGradient id="ff-xmas-snow1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFF5EA"/><stop offset="100%" stop-color="#E7C9BE"/></linearGradient>` +
          `<linearGradient id="ff-xmas-snow2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="65%" stop-color="#FDEEE4"/><stop offset="100%" stop-color="#F3D6C8"/></linearGradient>` +
          `<radialGradient id="ff-xmas-win" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FEF9C3"/><stop offset="65%" stop-color="#F59E0B"/><stop offset="100%" stop-color="#EA580C" stop-opacity="0.2"/></radialGradient>`,
          // Warm crimson/gold horizon aura
          `<rect x="0" y="0" width="1440" height="320" fill="url(#ff-xmas-glow)"/>` +
          // Top-right golden fairy lights (matches reference!)
          cornerFairyLights("right", ["#FDE68A", "#FBBF24", "#FB923C"], "#92400E") +
          // Delicate static snowflakes
          crispSnowflake(48, 42, 13, "#FFF7ED", 0.78) +
          crispSnowflake(1402, 118, 12, "#FFF7ED", 0.78) +
          crispSnowflake(702, 206, 11, "#FDE68A", 0.65) +
          // Flying Santa sleigh + 2 reindeer across the upper sky
          `<g class="ff-scene-fly-across" transform="translate(0,48)" opacity="0.92">` +
            `<path d="M20 8 Q56 14 96 5" stroke="#FDE68A" stroke-width="1.4" fill="none" opacity="0.85"/>` +
            `<path d="M-24 14 Q-16 25 14 23 L26 23" stroke="#FDE047" stroke-width="2.6" stroke-linecap="round" fill="none"/>` +
            `<path d="M-20 4 H16 L24 17 H-16 Z" fill="#B91C1C" stroke="#FDE047" stroke-width="1.4"/>` +
            `<circle cx="-4" cy="-4" r="7" fill="#FDE68A"/><path d="M-12 -9 Q-2 -24 8 -9 Z" fill="#DC2626"/><circle cx="9" cy="-8" r="2.6" fill="#FFFFFF"/>` +
            `<path d="M-9 -2 Q-4 7 2 -2 Z" fill="#FFFFFF"/>` +
            `<g transform="translate(64,4)"><ellipse cx="0" cy="6" rx="13" ry="6.5" fill="#78350F"/><circle cx="12" cy="-2" r="5.5" fill="#92400E"/><path d="M9 -8 L5 -15 M12 -8 L14 -15" stroke="#FDE68A" stroke-width="1.5" stroke-linecap="round"/><line x1="-8" y1="11" x2="-12" y2="19" stroke="#78350F" stroke-width="2.2"/><line x1="8" y1="11" x2="13" y2="18" stroke="#78350F" stroke-width="2.2"/></g>` +
            `<g transform="translate(104,-2)"><ellipse cx="0" cy="6" rx="13" ry="6.5" fill="#92400E"/><circle cx="12" cy="-2" r="5.5" fill="#B45309"/><circle class="ff-scene-glow" cx="18" cy="-2" r="2.8" fill="#EF4444"/><path d="M9 -8 L5 -15 M12 -8 L14 -15" stroke="#FDE68A" stroke-width="1.5" stroke-linecap="round"/><line x1="-8" y1="11" x2="-12" y2="19" stroke="#78350F" stroke-width="2.2"/><line x1="8" y1="11" x2="13" y2="18" stroke="#78350F" stroke-width="2.2"/></g>` +
            sparkle(-34, 8, 4, "#FDE047", 0.2) + sparkle(-50, 14, 3, "#FFFFFF", 0.7) +
          `</g>` +
          // Distant crimson pine forest silhouette
          horizonSilhouettePines("#450408") +
          // Warm golden horizon glow bar
          `<ellipse cx="705" cy="264" rx="340" ry="18" fill="#F59E0B" opacity="0.32"/>` +
          // Rolling snowy hills
          `<path d="M0 262 Q220 242 460 258 T920 254 T1220 246 T1440 258 V320 H0 Z" fill="url(#ff-xmas-snow1)"/>` +
          `<path d="M0 278 Q260 262 540 276 T1040 270 T1440 276 V320 H0 Z" fill="url(#ff-xmas-snow2)"/>` +
          // Left: Illuminated Christmas Tree + Adorable Snowman + Gifts
          pineTree(28, 178, 1.05, "#0B3A1E", "#14532D", true, true) +
          `<g class="ff-scene-bob" transform="translate(86,258)">` +
            // Twig arms
            `<path d="M-18 -8 L-42 -26 M-34 -20 L-44 -15 M-34 -20 L-36 -30" stroke="#78350F" stroke-width="3" stroke-linecap="round"/>` +
            `<path d="M18 -8 L40 -26 M32 -20 L42 -15 M32 -20 L34 -30" stroke="#78350F" stroke-width="3" stroke-linecap="round"/>` +
            // Body & Head
            `<ellipse cx="0" cy="18" rx="28" ry="26" fill="#FFFFFF" stroke="#EADAD3" stroke-width="1.5"/>` +
            `<circle cx="0" cy="-14" r="20" fill="#FFFFFF" stroke="#EADAD3" stroke-width="1.5"/>` +
            // Red knit beanie + pom-pom
            `<path d="M-19 -22 Q0 -50 19 -22 Z" fill="#DC2626"/>` +
            `<rect x="-21" y="-25" width="42" height="9" rx="4.5" fill="#B91C1C"/>` +
            `<circle cx="2" cy="-42" r="5.5" fill="#DC2626"/>` +
            // Face & carrot nose
            cuteFace(0, -14, 0.85, "#FCA5A5", "#1F2937", "smile") +
            `<polygon points="0,-11 12,-7 0,-5" fill="#F97316"/>` +
            // Cozy scarf
            `<path d="M-17 2 Q0 10 17 2" stroke="#DC2626" stroke-width="7.5" stroke-linecap="round"/>` +
            `<rect x="6" y="4" width="9" height="22" rx="4" fill="#DC2626"/>` +
            `<circle cx="0" cy="16" r="2.6" fill="#1F2937"/><circle cx="0" cy="27" r="2.6" fill="#1F2937"/>` +
          `</g>` +
          giftBox(134, 250, 44, 34, "#DC2626", "#EF4444", "#FBBF24") +
          giftBox(182, 266, 26, 22, "#B91C1C", "#EF4444", "#FDE047") +
          // Right: Two smaller snowy pines + cozy glowing cabin + street lantern + gifts
          pineTree(1152, 200, 0.68, "#0B3A1E", "#14532D", true, true) +
          pineTree(1204, 218, 0.48, "#0B3A1E", "#14532D", true, true) +
          // Cozy glowing wooden cottage
          `<g transform="translate(1284,228)">` +
            `<ellipse cx="10" cy="34" rx="76" ry="44" fill="url(#ff-xmas-win)" opacity="0.55"/>` +
            `<rect x="-32" y="18" width="84" height="44" rx="3" fill="#7C2D12"/>` +
            `<rect x="26" y="-8" width="12" height="22" rx="2" fill="#991B1B"/>` +
            `<polygon points="-42,20 10,-22 62,20" fill="#5C1D0B"/>` +
            `<path d="M-42 20 Q10 -20 62 20" stroke="#FFF7ED" stroke-width="6.5" stroke-linecap="round" fill="none"/>` +
            // Warm glowing windows & doorway
            `<rect class="ff-scene-glow" x="-18" y="28" width="18" height="16" rx="2" fill="#FDE047"/><line x1="-9" y1="28" x2="-9" y2="44" stroke="#92400E" stroke-width="1.6"/><line x1="-18" y1="36" x2="0" y2="36" stroke="#92400E" stroke-width="1.6"/>` +
            `<rect class="ff-scene-glow" x="4" y="34" width="14" height="28" rx="2" fill="#FBBF24"/>` +
            `<rect class="ff-scene-glow" x="26" y="28" width="18" height="16" rx="2" fill="#FDE047"/><line x1="35" y1="28" x2="35" y2="44" stroke="#92400E" stroke-width="1.6"/><line x1="26" y1="36" x2="44" y2="36" stroke="#92400E" stroke-width="1.6"/>` +
          `</g>` +
          // Glowing street lantern
          `<g transform="translate(1322,256)"><rect x="-4" y="0" width="8" height="28" fill="#451A03"/><rect class="ff-scene-glow" x="-7" y="-12" width="14" height="16" rx="3" fill="#FEF08A" stroke="#78350F" stroke-width="1.8"/><polygon points="-10,-12 0,-20 10,-12" fill="#78350F"/></g>` +
          pineTree(1408, 174, 0.96, "#0B3A1E", "#14532D", true, true) +
          giftBox(1346, 250, 42, 34, "#DC2626", "#EF4444", "#FBBF24") +
          giftBox(1388, 266, 28, 22, "#991B1B", "#DC2626", "#FDE047") +
          // Bottom golden bar border matching reference
          `<rect x="0" y="294" width="1440" height="26" fill="#4D0407"/>` +
          `<rect x="0" y="292" width="1440" height="3" fill="#F59E0B" opacity="0.88"/>` +
          fallingParticles("snow", ["#FFFFFF", "#FFF7ED"], 16)
        );
  
      /* 2. DIWALI — Royal purple & maroon night, glowing marigold toran, bursting fireworks, palace skyline, ornate glowing diyas & lotus rangoli */
      case "diwali-royal":
        return wrap(
          `<radialGradient id="ff-diw-glow" cx="50%" cy="76%" r="55%"><stop offset="0%" stop-color="#F59E0B" stop-opacity="0.48"/><stop offset="50%" stop-color="#9333EA" stop-opacity="0.22"/><stop offset="100%" stop-color="#1E0738" stop-opacity="0"/></radialGradient>`,
          `<rect width="1440" height="320" fill="url(#ff-diw-glow)"/>` +
          marigoldToran(["#F97316", "#FACC15", "#FB923C", "#EC4899"], 0, 16) +
          fireworkBurst(240, 74, 34, "#FDE047", "#FB923C", 0.1) +
          fireworkBurst(1190, 70, 38, "#F472B6", "#FDE047", 1.2) +
          fireworkBurst(720, 62, 26, "#FEF08A", "#F59E0B", 2.0) +
          // Palace silhouette along horizon
          `<g fill="#2E0B4F" opacity="0.88">` +
            `<path d="M0 292 V252 H120 V222 Q155 186 190 222 V252 H440 V236 Q480 202 520 236 V252 H660 V218 Q720 176 780 218 V252 H920 V236 Q960 202 1000 236 V252 H1250 V222 Q1285 186 1320 222 V252 H1440 V292 Z"/>` +
            `<rect x="650" y="196" width="12" height="56"/><rect x="778" y="196" width="12" height="56"/>` +
          `</g>` +
          // Ground golden carpet
          `<path d="M0 270 Q360 256 720 268 T1440 264 V320 H0 Z" fill="#4C1D95" opacity="0.85"/>` +
          // Left: Large glowing smiling Diya mascot + hanging Akash Kandil
          `<g class="ff-scene-float" transform="translate(88,162)"><line x1="0" y1="-58" x2="0" y2="-28" stroke="#FDE047" stroke-width="2"/><polygon points="-14,-28 14,-28 24,0 14,28 -14,28 -24,0" fill="#EC4899" stroke="#FDE047" stroke-width="2"/><ellipse class="ff-scene-glow" cx="0" cy="0" rx="18" ry="20" fill="#FEF08A" opacity="0.45"/><line x1="0" y1="28" x2="0" y2="54" stroke="#FDE047" stroke-width="2"/></g>` +
          `<g class="ff-scene-bob" transform="translate(115,256)"><ellipse class="ff-scene-glow" cx="0" cy="-28" rx="28" ry="30" fill="#FDE047" opacity="0.34"/><path d="M0 -48 C14 -30 14 -14 0 -4 C-14 -14 -14 -30 0 -48 Z" fill="#FB923C"/><path d="M0 -34 C6 -24 6 -15 0 -8 C-6 -15 -6 -24 0 -34 Z" fill="#FEF08A"/><path d="M-40 2 C-40 30 -20 42 0 42 C20 42 40 30 40 2 Z" fill="#D97706" stroke="#FDE047" stroke-width="2.5"/><ellipse cx="0" cy="2" rx="40" ry="10" fill="#92400E" stroke="#FDE047" stroke-width="2"/>${cuteFace(0, 18, 0.9, "#FB7185", "#451A03", "smile")}</g>` +
          // Right: Ornate lantern + glowing diya cluster
          `<g class="ff-scene-float" style="animation-delay:.6s" transform="translate(1352,166)"><line x1="0" y1="-58" x2="0" y2="-28" stroke="#FDE047" stroke-width="2"/><polygon points="-14,-28 14,-28 24,0 14,28 -14,28 -24,0" fill="#F59E0B" stroke="#FEF08A" stroke-width="2"/><ellipse class="ff-scene-glow" cx="0" cy="0" rx="18" ry="20" fill="#FEF08A" opacity="0.45"/><line x1="0" y1="28" x2="0" y2="54" stroke="#FDE047" stroke-width="2"/></g>` +
          [240, 320, 1120, 1200, 1300].map((dx, i) => `<g transform="translate(${dx},268)"><ellipse class="ff-scene-glow" style="animation-delay:${i * 0.35}s" cx="0" cy="-12" rx="14" ry="16" fill="#FDE047" opacity="0.34"/><path d="M0 -22 C7 -12 7 -4 0 2 C-7 -4 -7 -12 0 -22 Z" fill="#FEF08A"/><path d="M-18 2 C-18 16 18 16 18 2 Z" fill="#EA580C" stroke="#FDE047" stroke-width="1.2"/></g>`).join("") +
          `<rect x="0" y="294" width="1440" height="26" fill="#2A0845"/><rect x="0" y="292" width="1440" height="3" fill="#F59E0B"/>`
        );
  
      /* 3. NEW YEAR — Midnight sapphire & champagne gold, bursting fireworks, skyline, cheering star mascot, clinking glasses */
      case "new-year-gala":
        return wrap(
          `<radialGradient id="ff-ny-glow" cx="50%" cy="74%" r="55%"><stop offset="0%" stop-color="#FDE68A" stop-opacity="0.34"/><stop offset="55%" stop-color="#4338CA" stop-opacity="0.22"/><stop offset="100%" stop-color="#0B1120" stop-opacity="0"/></radialGradient>`,
          `<rect width="1440" height="320" fill="url(#ff-ny-glow)"/>` +
          cornerFairyLights("left", ["#FDE68A", "#FFFFFF", "#FBBF24"], "#B45309") +
          cornerFairyLights("right", ["#FDE68A", "#FFFFFF", "#FBBF24"], "#B45309") +
          fireworkBurst(280, 68, 36, "#FDE68A", "#818CF8", 0) +
          fireworkBurst(1160, 64, 40, "#FFFFFF", "#F59E0B", 1.1) +
          fireworkBurst(720, 56, 28, "#FDE047", "#C084FC", 2.1) +
          // Glowing city skyline
          `<g fill="#1E1B4B" opacity="0.92">` +
            `<rect x="210" y="218" width="44" height="76"/><rect x="260" y="192" width="48" height="102"/><rect x="314" y="228" width="36" height="66"/>` +
            `<rect x="1080" y="222" width="40" height="72"/><rect x="1126" y="186" width="52" height="108"/><rect x="1184" y="214" width="42" height="80"/>` +
            `<rect x="520" y="238" width="34" height="56"/><rect x="880" y="232" width="38" height="62"/>` +
          `</g>` +
          // Left: Star mascot with party hat
          `<g class="ff-scene-bob" transform="translate(115,242)"><path d="M0 -42 L10 -22 L32 -19 L16 -4 L20 18 L0 7 L-20 18 L-16 -4 L-32 -19 L-10 -22 Z" fill="#FDE047" stroke="#F59E0B" stroke-width="2"/><polygon points="-10,-28 6,-56 16,-24" fill="#6366F1"/><circle cx="6" cy="-58" r="4.5" fill="#FFFFFF"/>${cuteFace(0, -10, 0.85, "#FB7185", "#1E1B4B", "open")}</g>` +
          // Right: Clinking champagne glasses
          `<g class="ff-scene-sway" transform="translate(1320,248)"><g transform="rotate(-14)"><path d="M-24 -32 H-6 L-9 4 Q-15 12 -21 4 Z" fill="#FEF08A" opacity="0.92"/><line x1="-15" y1="8" x2="-15" y2="38" stroke="#FDE68A" stroke-width="3"/><line x1="-24" y1="38" x2="-6" y2="38" stroke="#FDE68A" stroke-width="3"/></g><g transform="rotate(14)"><path d="M6 -32 H24 L21 4 Q15 12 9 4 Z" fill="#FEF08A" opacity="0.92"/><line x1="15" y1="8" x2="15" y2="38" stroke="#FDE68A" stroke-width="3"/><line x1="6" y1="38" x2="24" y2="38" stroke="#FDE68A" stroke-width="3"/></g>${sparkle(0, -38, 8, "#FFFFFF", 0.3)}</g>` +
          fallingParticles("confetti", ["#FDE68A", "#F59E0B", "#FFFFFF", "#818CF8"], 14) +
          `<rect x="0" y="294" width="1440" height="26" fill="#0B1120"/><rect x="0" y="292" width="1440" height="3" fill="#FDE68A"/>`
        );
  
      /* 4. VALENTINE'S DAY — Deep velvet rose, winged heart mascot, balloon bouquet, rose garden */
      case "valentines-velvet":
        return wrap(
          `<radialGradient id="ff-val-glow" cx="50%" cy="76%" r="55%"><stop offset="0%" stop-color="#FB7185" stop-opacity="0.42"/><stop offset="100%" stop-color="#4C0519" stop-opacity="0"/></radialGradient>`,
          `<rect width="1440" height="320" fill="url(#ff-val-glow)"/>` +
          cornerFairyLights("right", ["#FDA4AF", "#FDE68A", "#FB7185"], "#9F1239") +
          `<g class="ff-scene-fly-across" transform="translate(0,52)"><path d="M-24 -2 C-42 -16 -46 4 -30 12 Z" fill="#FCE7F3"/><path d="M24 -2 C42 -16 46 4 30 12 Z" fill="#FCE7F3"/><path d="M0 24 C0 24 -24 10 -24 -6 C-24 -16 -12 -20 -6 -12 L0 -6 L6 -12 C12 -20 24 -16 24 -6 C24 10 0 24 0 24 Z" fill="#FB7185" stroke="#FFE4E6" stroke-width="2"/>${cuteFace(0, -1, 0.7, "#FDE68A", "#4C0519", "smile")}</g>` +
          `<path d="M0 264 Q360 246 720 262 T1440 256 V320 H0 Z" fill="#881337" opacity="0.9"/>` +
          // Left: Adorable rose & heart character
          `<g class="ff-scene-bob" transform="translate(116,252)"><path d="M-32 -6 C-58 -24 -64 4 -42 14 C-56 18 -46 34 -26 22 Z" fill="#FCE7F3"/><path d="M32 -6 C58 -24 64 4 42 14 C56 18 46 34 26 22 Z" fill="#FCE7F3"/><path d="M0 34 C0 34 -34 14 -34 -8 C-34 -24 -18 -30 -8 -20 L0 -12 L8 -20 C18 -30 34 -24 34 -8 C34 14 0 34 0 34 Z" fill="#F43F5E" stroke="#FFE4E6" stroke-width="2.5"/>${cuteFace(0, -1, 0.95, "#FDA4AF", "#4C0519", "smile")}</g>` +
          // Right: Heart balloons
          `<g class="ff-scene-float" transform="translate(1320,218)"><line x1="-22" y1="22" x2="-8" y2="80" stroke="#FECDD3" stroke-width="1.5"/><line x1="22" y1="12" x2="8" y2="80" stroke="#FECDD3" stroke-width="1.5"/><path d="M-22 22 C-22 22 -44 8 -44 -6 C-44 -18 -32 -22 -26 -15 L-22 -10 L-18 -15 C-12 -22 0 -18 0 -6 C0 8 -22 22 -22 22 Z" fill="#E11D48"/>${cuteFace(-22, -3, 0.6, "#FDE68A", "#FFFFFF", "smile")}<path d="M22 12 C22 12 2 -2 2 -14 C2 -24 12 -28 18 -21 L22 -16 L26 -21 C32 -28 42 -24 42 -14 C42 -2 22 12 22 12 Z" fill="#FDA4AF"/></g>` +
          fallingParticles("petal", ["#FDA4AF", "#FB7185", "#FFE4E6"], 14) +
          `<rect x="0" y="294" width="1440" height="26" fill="#4C0519"/><rect x="0" y="292" width="1440" height="3" fill="#FDA4AF"/>`
        );
  
      /* 5. HALLOWEEN — Midnight indigo & pumpkin orange, glowing moon, flying bats, friendly ghost, jack-o'-lanterns & haunted cabin */
      case "halloween-midnight":
        return wrap(
          `<radialGradient id="ff-hw-moon" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FEF9C3"/><stop offset="65%" stop-color="#FDE047" stop-opacity="0.4"/><stop offset="100%" stop-color="#1E1B4B" stop-opacity="0"/></radialGradient>`,
          `<circle class="ff-scene-glow" cx="1220" cy="64" r="64" fill="url(#ff-hw-moon)"/><circle cx="1220" cy="64" r="28" fill="#FEF9C3"/>` +
          `<g class="ff-scene-fly-across" transform="translate(0,58)"><path d="M0 0 Q10 -14 22 -4 Q34 -14 44 0 Q32 0 22 10 Q12 0 0 0 Z" fill="#C084FC"/><path d="M68 -14 Q76 -26 86 -18 Q96 -26 104 -14 Q94 -14 86 -6 Q78 -14 68 -14 Z" fill="#A855F7"/></g>` +
          `<path d="M0 264 Q360 246 720 262 T1440 256 V320 H0 Z" fill="#2E1065"/>` +
          // Left: Friendly waving ghost
          `<g class="ff-scene-float" transform="translate(115,244)"><path d="M-28 16 C-28 -26 28 -26 28 16 V42 Q18 32 10 42 Q0 32 -10 42 Q-18 32 -28 42 Z" fill="#F8FAFC"/>${cuteFace(0, 0, 0.92, "#FDA4AF", "#1E1B4B", "open")}<path d="M-28 12 Q-42 2 -36 -8" stroke="#F8FAFC" stroke-width="8" stroke-linecap="round"/><path d="M28 12 Q42 2 36 -8" stroke="#F8FAFC" stroke-width="8" stroke-linecap="round"/></g>` +
          // Right: Haunted cottage + glowing Jack-o'-lantern
          `<g transform="translate(1220,236)"><rect x="-24" y="10" width="48" height="44" fill="#1E1B4B"/><polygon points="-32,12 0,-18 32,12" fill="#0F172A"/><rect class="ff-scene-glow" x="-12" y="22" width="10" height="12" fill="#F59E0B"/><rect class="ff-scene-glow" x="6" y="22" width="10" height="12" fill="#F59E0B"/></g>` +
          `<g class="ff-scene-bob" transform="translate(1334,264)"><ellipse class="ff-scene-glow" cx="0" cy="0" rx="42" ry="30" fill="#F97316" opacity="0.28"/><path d="M0 -30 C2 -38 8 -40 10 -34" stroke="#22C55E" stroke-width="6" stroke-linecap="round" fill="none"/><ellipse cx="-16" cy="0" rx="18" ry="26" fill="#EA580C"/><ellipse cx="16" cy="0" rx="18" ry="26" fill="#EA580C"/><ellipse cx="0" cy="0" rx="20" ry="28" fill="#F97316"/>${cuteFace(0, -2, 0.95, "#FEF08A", "#431407", "smile")}</g>` +
          sparkle(360, 56, 6, "#FDE047", 0.3) + sparkle(720, 62, 6, "#FDE047", 1.1) +
          `<rect x="0" y="294" width="1440" height="26" fill="#0F0720"/><rect x="0" y="292" width="1440" height="3" fill="#F97316"/>`
        );
  
      /* 6. HOLI — Vibrant gulal festival splashes, rainbow bunting, joyful color mascots & flying powder confetti */
      case "holi-splash":
        return wrap(
          festiveBunting(["#EC4899", "#FACC15", "#22C55E", "#38BDF8", "#A855F7"], 2, 72, 22) +
          `<circle cx="110" cy="272" r="96" fill="#EC4899" opacity="0.62"/><circle cx="240" cy="284" r="74" fill="#FACC15" opacity="0.58"/><circle cx="1210" cy="280" r="78" fill="#38BDF8" opacity="0.58"/><circle cx="1340" cy="270" r="98" fill="#22C55E" opacity="0.62"/>` +
          `<path d="M0 274 Q360 258 720 272 T1440 266 V320 H0 Z" fill="#2E1065" opacity="0.88"/>` +
          `<g class="ff-scene-hop" transform="translate(116,254)"><path d="M-32 10 C-38 -20 -10 -34 10 -28 C34 -22 38 6 24 24 C8 40 -26 36 -32 10 Z" fill="#F472B6" stroke="#FCE7F3" stroke-width="2.5"/>${cuteFace(0, 0, 1, "#FDE047", "#4A044E", "open")}</g>` +
          `<g class="ff-scene-hop" style="animation-delay:.45s" transform="translate(1324,256)"><path d="M-28 8 C-34 -22 -4 -36 16 -24 C38 -12 36 18 18 30 C-4 42 -24 30 -28 8 Z" fill="#38BDF8" stroke="#E0F2FE" stroke-width="2.5"/>${cuteFace(0, 2, 1, "#F9A8D4", "#082F49", "open")}</g>` +
          fallingParticles("confetti", ["#EC4899", "#FACC15", "#22C55E", "#38BDF8", "#C084FC"], 16) +
          `<rect x="0" y="294" width="1440" height="26" fill="#2E1065"/><rect x="0" y="292" width="1440" height="3" fill="#FACC15"/>`
        );
  
      /* 7. EID AL-FITR — Emerald night, golden crescent moon, glowing fanoos lanterns, grand mosque dome skyline */
      case "eid-al-fitr-emerald":
        return wrap(
          `<radialGradient id="ff-eid-glow" cx="50%" cy="76%" r="55%"><stop offset="0%" stop-color="#FDE68A" stop-opacity="0.34"/><stop offset="100%" stop-color="#064E3B" stop-opacity="0"/></radialGradient>`,
          `<rect width="1440" height="320" fill="url(#ff-eid-glow)"/>` +
          cornerFairyLights("right", ["#FDE68A", "#34D399", "#FBBF24"], "#B45309") +
          `<g fill="#022C22" opacity="0.88"><path d="M0 292 V254 H220 V222 Q270 176 320 222 V254 H580 V228 Q640 176 720 170 Q800 176 860 228 V254 H1120 V222 Q1170 176 1220 222 V254 H1440 V292 Z"/><rect x="556" y="190" width="14" height="64"/><rect x="870" y="190" width="14" height="64"/></g>` +
          `<g class="ff-scene-float" transform="translate(115,232)"><circle class="ff-scene-glow" r="46" fill="#FDE68A" opacity="0.18"/><path d="M12 -32 A30 30 0 1 0 32 18 A24 24 0 1 1 12 -32 Z" fill="#FDE68A" stroke="#FEF3C7" stroke-width="2"/>${cuteFace(-8, -2, 0.78, "#FDA4AF", "#064E3B", "smile")}</g>` +
          `<g class="ff-scene-sway" transform="translate(1324,228)"><ellipse class="ff-scene-glow" cx="0" cy="-2" rx="38" ry="38" fill="#FDE047" opacity="0.28"/><line x1="0" y1="-64" x2="0" y2="-28" stroke="#FDE68A" stroke-width="2"/><polygon points="-16,-28 16,-28 26,-2 16,28 -16,28 -26,-2" fill="#F59E0B" stroke="#FEF08A" stroke-width="2"/>${cuteFace(0, -1, 0.78, "#FB7185", "#451A03", "smile")}</g>` +
          sparkle(310, 74, 9, "#FDE68A", 0.2) + sparkle(720, 48, 8, "#A7F3D0", 0.8) + sparkle(1140, 72, 9, "#FDE68A", 1.3) +
          `<rect x="0" y="294" width="1440" height="26" fill="#022C22"/><rect x="0" y="292" width="1440" height="3" fill="#FDE68A"/>`
        );
  
      /* 8. EID AL-ADHA — Warm ivory & gold desert dunes, hopping cute fluffy sheep, crescent arch */
      case "eid-al-adha-ivory":
        return wrap(
          marigoldToran(["#D97706", "#FDE68A", "#0D9488", "#F59E0B"], 0, 14) +
          `<path d="M0 258 Q360 236 720 258 T1440 248 V320 H0 Z" fill="#D6B88C" opacity="0.9"/>` +
          `<path d="M0 274 Q420 258 840 274 T1440 268 V320 H0 Z" fill="#BFA074"/>` +
          `<g class="ff-scene-hop" transform="translate(120,256)"><rect x="-18" y="18" width="6" height="18" rx="3" fill="#451A03"/><rect x="12" y="18" width="6" height="18" rx="3" fill="#451A03"/><circle cx="-18" cy="2" r="16" fill="#FFFFFF"/><circle cx="0" cy="-6" r="20" fill="#FFFBEB"/><circle cx="18" cy="2" r="16" fill="#FFFFFF"/><circle cx="-4" cy="10" r="16" fill="#FFFFFF"/><circle cx="10" cy="10" r="15" fill="#FFFBEB"/><ellipse cx="26" cy="-4" rx="14" ry="12" fill="#78350F"/>${cuteFace(26, -3, 0.58, "#FDA4AF", "#FFFFFF", "smile")}</g>` +
          `<g class="ff-scene-float" transform="translate(1320,236)"><path d="M-28 52 V-6 Q0 -44 28 -6 V52 Z" fill="#0F766E" opacity="0.32" stroke="#D97706" stroke-width="2.5"/><path d="M6 -20 A16 16 0 1 0 18 6 A13 13 0 1 1 6 -20 Z" fill="#D97706"/></g>` +
          sparkle(340, 72, 8, "#D97706", 0.3) + sparkle(1100, 70, 8, "#0F766E", 1.1) +
          `<rect x="0" y="294" width="1440" height="26" fill="#78350F"/><rect x="0" y="292" width="1440" height="3" fill="#FDE68A"/>`
        );
  
      /* 9. NAVRATRI — Royal magenta & saffron, marigold toran, garba umbrella, dancing dandiya mascot */
      case "navratri-utsav":
        return wrap(
          marigoldToran(["#F97316", "#EC4899", "#FACC15", "#14B8A6"], 0, 16) +
          `<path d="M0 264 Q360 248 720 262 T1440 256 V320 H0 Z" fill="#4A044E"/>` +
          `<g class="ff-scene-sway" transform="translate(116,242)"><path d="M-44 6 Q0 -44 44 6 Z" fill="#EC4899" stroke="#FDE047" stroke-width="2.5"/><path d="M-18 6 Q0 -44 18 6 Z" fill="#F97316"/><line x1="0" y1="6" x2="0" y2="52" stroke="#FDE047" stroke-width="4" stroke-linecap="round"/>${cuteFace(0, -10, 0.85, "#FDE047", "#4A044E", "smile")}</g>` +
          `<g class="ff-scene-hop" transform="translate(1320,248)"><rect x="-26" y="-26" width="12" height="58" rx="6" fill="#FACC15" transform="rotate(-28)"/><rect x="14" y="-26" width="12" height="58" rx="6" fill="#2DD4BF" transform="rotate(28)"/><circle cx="0" cy="-2" r="20" fill="#F97316" stroke="#FEF08A" stroke-width="2"/>${cuteFace(0, -1, 0.85, "#FBCFE8", "#451A03", "open")}</g>` +
          fallingParticles("confetti", ["#F97316", "#EC4899", "#FACC15", "#2DD4BF"], 14) +
          `<rect x="0" y="294" width="1440" height="26" fill="#3B0764"/><rect x="0" y="292" width="1440" height="3" fill="#FACC15"/>`
        );
  
      /* 10. DUSSEHRA — Saffron amber & victory gold, fireworks, sun crest, golden bow & arrow */
      case "dussehra-amber":
        return wrap(
          marigoldToran(["#F59E0B", "#DC2626", "#FDE047", "#EA580C"], 0, 16) +
          fireworkBurst(280, 74, 32, "#FDE047", "#EA580C", 0.2) +
          fireworkBurst(1160, 68, 34, "#FEF08A", "#DC2626", 1.4) +
          `<path d="M0 264 Q360 248 720 262 T1440 256 V320 H0 Z" fill="#7C2D12"/>` +
          `<g class="ff-scene-bob" transform="translate(116,246)"><circle class="ff-scene-glow" r="42" fill="#FDE047" opacity="0.28"/><circle r="30" fill="#FACC15" stroke="#FEF08A" stroke-width="3"/>${cuteFace(0, 2, 0.95, "#FB7185", "#7C2D12", "smile")}</g>` +
          `<g class="ff-scene-sway" transform="translate(1320,248)"><path d="M-20 -36 Q26 0 -20 36" stroke="#FDE047" stroke-width="5" stroke-linecap="round" fill="none"/><line x1="-20" y1="-34" x2="-20" y2="34" stroke="#FEF3C7" stroke-width="1.8"/><line x1="-38" y1="0" x2="36" y2="0" stroke="#FDE047" stroke-width="4" stroke-linecap="round"/><polygon points="44,0 28,-9 28,9" fill="#FEF08A"/></g>` +
          `<rect x="0" y="294" width="1440" height="26" fill="#431407"/><rect x="0" y="292" width="1440" height="3" fill="#FDE047"/>`
        );
  
      /* 11. RAKSHA BANDHAN — Blush silk & gold, smiling rakhi medallion, mithai gift box */
      case "raksha-bandhan-blush":
        return wrap(
          festiveBunting(["#F472B6", "#FDE68A", "#FB7185", "#F9A8D4"], 2, 72, 20) +
          `<path d="M0 266 Q360 252 720 264 T1440 258 V320 H0 Z" fill="#831843"/>` +
          `<g class="ff-scene-bob" transform="translate(116,252)"><path d="M-76 0 Q-48 -14 -24 0 T24 0 T76 0" stroke="#FDE047" stroke-width="6" stroke-linecap="round" fill="none"/><circle class="ff-scene-glow" r="36" fill="#FDE047" opacity="0.22"/><circle r="28" fill="#EC4899" stroke="#FDE047" stroke-width="4"/><circle r="20" fill="#FBCFE8"/>${cuteFace(0, 1, 0.9, "#FB7185", "#831843", "smile")}</g>` +
          `<g class="ff-scene-hop" transform="translate(1320,256)"><rect x="-26" y="-12" width="52" height="38" rx="8" fill="#FDE68A" stroke="#F59E0B" stroke-width="2"/><rect x="-30" y="-20" width="60" height="12" rx="5" fill="#F43F5E"/><rect x="-5" y="-20" width="10" height="46" fill="#F59E0B"/>${cuteFace(0, 10, 0.72, "#FDA4AF", "#78350F", "smile")}</g>` +
          fallingParticles("petal", ["#FBCFE8", "#FDE68A", "#FDA4AF"], 12) +
          `<rect x="0" y="294" width="1440" height="26" fill="#500724"/><rect x="0" y="292" width="1440" height="3" fill="#FDE68A"/>`
        );
  
      /* 12. GANESH CHATURTHI — Marigold toran, glowing modak mascot, blooming pink lotus */
      case "ganesh-chaturthi-lotus":
        return wrap(
          marigoldToran(["#F97316", "#FDE047", "#EC4899", "#FB923C"], 0, 16) +
          `<path d="M0 266 Q360 250 720 264 T1440 258 V320 H0 Z" fill="#7C2D12"/>` +
          `<g class="ff-scene-hop" transform="translate(116,256)"><ellipse class="ff-scene-glow" cx="0" cy="4" rx="42" ry="38" fill="#FDE047" opacity="0.24"/><path d="M0 -34 C18 -14 32 4 30 22 C28 36 -28 36 -30 22 C-32 4 -18 -14 0 -34 Z" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2.5"/>${cuteFace(0, 10, 0.9, "#FDA4AF", "#78350F", "smile")}</g>` +
          `<g class="ff-scene-sway" transform="translate(1324,258)"><path d="M0 -36 C16 -12 16 12 0 26 C-16 12 -16 -12 0 -36 Z" fill="#F472B6"/><path d="M-26 -22 C-6 -12 2 6 0 26 C-22 22 -32 2 -26 -22 Z" fill="#EC4899"/><path d="M26 -22 C6 -12 -2 6 0 26 C22 22 32 2 26 -22 Z" fill="#EC4899"/><path d="M-42 -2 C-20 -4 -6 10 0 26 C-22 28 -38 16 -42 -2 Z" fill="#F9A8D4"/><path d="M42 -2 C20 -4 6 10 0 26 C22 28 38 16 42 -2 Z" fill="#F9A8D4"/></g>` +
          fallingParticles("petal", ["#FDE047", "#F97316", "#F472B6"], 12) +
          `<rect x="0" y="294" width="1440" height="26" fill="#431407"/><rect x="0" y="292" width="1440" height="3" fill="#FDE047"/>`
        );
  
      /* 13. INDIAN INDEPENDENCE DAY — Tricolor heritage bunting, soaring kites, spinning Ashoka Chakra */
      case "indian-independence-day":
        return wrap(
          festiveBunting(["#FF9933", "#FFFFFF", "#138808"], 2, 72, 20) +
          `<g class="ff-scene-fly-across" transform="translate(0,56)"><polygon points="0,-24 20,0 0,24 -20,0" fill="#FF9933" stroke="#FFFFFF" stroke-width="2"/><path d="M0 24 Q-10 38 4 52" stroke="#FFFFFF" stroke-width="1.8" fill="none"/></g>` +
          `<path d="M0 264 Q360 250 720 264 T1440 256 V320 H0 Z" fill="#0F5132"/>` +
          `<g class="ff-scene-float" transform="translate(116,228) rotate(-12)"><polygon points="0,-32 26,0 0,32 -26,0" fill="#FF9933" stroke="#FFFFFF" stroke-width="2"/><path d="M0 32 Q-8 50 4 68" stroke="#FFFFFF" stroke-width="2" fill="none"/>${cuteFace(0, -2, 0.72, "#FEF08A", "#431407", "smile")}</g>` +
          `<g class="ff-scene-float" style="animation-delay:.6s" transform="translate(1324,232) rotate(12)"><polygon points="0,-30 24,0 0,30 -24,0" fill="#22C55E" stroke="#FFFFFF" stroke-width="2"/><path d="M0 30 Q8 48 -4 66" stroke="#FFFFFF" stroke-width="2" fill="none"/>${cuteFace(0, -2, 0.72, "#FEF08A", "#052E16", "smile")}</g>` +
          `<g transform="translate(720,246)"><g class="ff-scene-spin" opacity="0.38"><circle r="26" stroke="#FFFFFF" stroke-width="2.5" fill="none"/><circle r="5" fill="#FFFFFF"/>${[0,30,60,90,120,150].map((d)=>`<line x1="-26" y1="0" x2="26" y2="0" stroke="#FFFFFF" stroke-width="1.5" transform="rotate(${d})"/>`).join("")}</g></g>` +
          `<rect x="0" y="294" width="1440" height="26" fill="#052E16"/><rect x="0" y="292" width="1440" height="3" fill="#FF9933"/>`
        );
  
      /* 14. THANKSGIVING — Warm harvest autumn hills, hopping cute turkey, plump pumpkins, drifting maple leaves */
      case "thanksgiving-harvest":
        return wrap(
          festiveBunting(["#F59E0B", "#EA580C", "#B45309", "#FDE047"], 2, 72, 20) +
          `<path d="M0 264 Q360 246 720 262 T1440 254 V320 H0 Z" fill="#451A03"/>` +
          `<g class="ff-scene-hop" transform="translate(120,258)"><ellipse cx="-24" cy="-8" rx="11" ry="24" fill="#DC2626" transform="rotate(-38 -24 -8)"/><ellipse cx="-10" cy="-18" rx="11" ry="26" fill="#F59E0B" transform="rotate(-14 -10 -18)"/><ellipse cx="10" cy="-18" rx="11" ry="26" fill="#EA580C" transform="rotate(14 10 -18)"/><ellipse cx="24" cy="-8" rx="11" ry="24" fill="#FACC15" transform="rotate(38 24 -8)"/><circle cx="0" cy="10" r="24" fill="#92400E"/><circle cx="0" cy="-6" r="15" fill="#B45309"/>${cuteFace(0, -8, 0.72, "#FCA5A5", "#FFFFFF", "smile")}<polygon points="0,-4 8,0 0,4" fill="#FACC15"/></g>` +
          `<g class="ff-scene-bob" transform="translate(1324,264)"><path d="M0 -28 C2 -36 8 -38 10 -32" stroke="#15803D" stroke-width="6" stroke-linecap="round" fill="none"/><ellipse cx="-14" cy="0" rx="16" ry="22" fill="#EA580C"/><ellipse cx="14" cy="0" rx="16" ry="22" fill="#EA580C"/><ellipse cx="0" cy="0" rx="17" ry="24" fill="#F97316"/>${cuteFace(0, 0, 0.85, "#FDE047", "#431407", "smile")}</g>` +
          fallingParticles("leaf", ["#F59E0B", "#EA580C", "#FACC15", "#DC2626"], 14) +
          `<rect x="0" y="294" width="1440" height="26" fill="#270E02"/><rect x="0" y="292" width="1440" height="3" fill="#F59E0B"/>`
        );
  
      /* 15. EASTER — Pastel spring meadow, hopping floppy-eared bunny, painted eggs, fluttering butterfly */
      case "easter-pastel-meadow":
        return wrap(
          festiveBunting(["#F9A8D4", "#93C5FD", "#FDE047", "#86EFAC"], 2, 72, 20) +
          `<g class="ff-scene-fly-across" transform="translate(0,56)"><ellipse cx="-12" cy="-5" rx="12" ry="9" fill="#F472B6" transform="rotate(-18 -12 -5)"/><ellipse cx="12" cy="-5" rx="12" ry="9" fill="#F472B6" transform="rotate(18 12 -5)"/><ellipse cx="-8" cy="8" rx="8" ry="6" fill="#FDE047"/><ellipse cx="8" cy="8" rx="8" ry="6" fill="#FDE047"/><rect x="-3" y="-12" width="6" height="24" rx="3" fill="#4C1D95"/></g>` +
          `<path d="M0 264 Q360 246 720 262 T1440 256 V320 H0 Z" fill="#4ADE80"/>` +
          `<g class="ff-scene-hop" transform="translate(116,256)"><ellipse cx="-14" cy="-36" rx="9" ry="24" fill="#FFFFFF" stroke="#F9A8D4" stroke-width="2" transform="rotate(-12 -14 -36)"/><ellipse cx="14" cy="-36" rx="9" ry="24" fill="#FFFFFF" stroke="#F9A8D4" stroke-width="2" transform="rotate(12 14 -36)"/><ellipse cx="-14" cy="-36" rx="4.5" ry="15" fill="#FBCFE8" transform="rotate(-12 -14 -36)"/><ellipse cx="14" cy="-36" rx="4.5" ry="15" fill="#FBCFE8" transform="rotate(12 14 -36)"/><circle cx="0" cy="0" r="28" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>${cuteFace(0, -2, 1, "#FDA4AF", "#334155", "smile")}</g>` +
          `<g class="ff-scene-hop" style="animation-delay:.45s" transform="translate(1310,262)"><ellipse cx="-24" cy="4" rx="18" ry="24" fill="#F9A8D4" stroke="#FFFFFF" stroke-width="2"/><path d="M-40 4 Q-24 -4 -8 4" stroke="#FDE047" stroke-width="4" fill="none"/><ellipse cx="18" cy="0" rx="20" ry="26" fill="#93C5FD" stroke="#FFFFFF" stroke-width="2"/>${cuteFace(18, -2, 0.78, "#FDA4AF", "#1E3A8A", "smile")}</g>` +
          `<rect x="0" y="294" width="1440" height="26" fill="#15803D"/><rect x="0" y="292" width="1440" height="3" fill="#FDE047"/>`
        );
  
      /* 16. MOTHER'S DAY — Soft blooming garden, smiling flower mascot, floating butterfly, rose petals */
      case "mothers-day-garden":
        return wrap(
          festiveBunting(["#FBCFE8", "#F9A8D4", "#FDE68A", "#C4B5FD"], 2, 72, 18) +
          `<path d="M0 266 Q360 252 720 264 T1440 258 V320 H0 Z" fill="#16A34A"/>` +
          `<g class="ff-scene-bob" transform="translate(116,252)"><path d="M0 10 V46" stroke="#15803D" stroke-width="5" stroke-linecap="round"/><ellipse cx="-14" cy="30" rx="12" ry="6" fill="#16A34A" transform="rotate(-24 -14 30)"/><circle cx="0" cy="-8" r="24" fill="#F472B6" stroke="#FCE7F3" stroke-width="3"/><circle cx="0" cy="-8" r="14" fill="#FDE047"/>${cuteFace(0, -8, 0.72, "#FB7185", "#4A044E", "smile")}</g>` +
          `<g class="ff-scene-float" transform="translate(1324,234)"><ellipse cx="-18" cy="-8" rx="18" ry="14" fill="#F472B6" transform="rotate(-18 -18 -8)"/><ellipse cx="18" cy="-8" rx="18" ry="14" fill="#F472B6" transform="rotate(18 18 -8)"/><ellipse cx="-12" cy="12" rx="12" ry="10" fill="#FDE047"/><ellipse cx="12" cy="12" rx="12" ry="10" fill="#FDE047"/><rect x="-4" y="-16" width="8" height="34" rx="4" fill="#4C1D95"/></g>` +
          fallingParticles("petal", ["#FBCFE8", "#F472B6", "#FDE68A"], 14) +
          `<rect x="0" y="294" width="1440" height="26" fill="#14532D"/><rect x="0" y="292" width="1440" height="3" fill="#FBCFE8"/>`
        );
  
      /* 17. FATHER'S DAY — Tailored navy & amber gold, bow-tie mustache mascot, warm coffee mug */
      case "fathers-day-tailored":
        return wrap(
          cornerFairyLights("right", ["#FDE68A", "#93C5FD", "#FBBF24"], "#1E3A8A") +
          `<path d="M0 264 Q360 248 720 262 T1440 256 V320 H0 Z" fill="#0F172A"/>` +
          `<g class="ff-scene-bob" transform="translate(116,248)"><polygon points="-32,-16 0,0 -32,16" fill="#F59E0B"/><polygon points="32,-16 0,0 32,16" fill="#F59E0B"/><circle r="9" fill="#FDE047"/><path d="M-24 24 Q-12 12 0 22 Q12 12 24 24 Q12 30 0 24 Q-12 30 -24 24 Z" fill="#F8FAFC"/>${cuteFace(0, -18, 0.72, "#93C5FD", "#FFFFFF", "smile")}</g>` +
          `<g class="ff-scene-bob" style="animation-delay:.4s" transform="translate(1324,258)"><path d="M22 -10 C38 -10 38 14 22 14" stroke="#E2E8F0" stroke-width="6" fill="none"/><rect x="-24" y="-18" width="46" height="44" rx="8" fill="#E2E8F0"/><rect x="-18" y="-12" width="34" height="6" rx="3" fill="#78350F"/>${cuteFace(-1, 6, 0.8, "#FCA5A5", "#1E293B", "smile")}</g>` +
          sparkle(340, 74, 8, "#93C5FD", 0.3) + sparkle(1100, 68, 8, "#FDE68A", 1.1) +
          `<rect x="0" y="294" width="1440" height="26" fill="#020617"/><rect x="0" y="292" width="1440" height="3" fill="#F59E0B"/>`
        );
  
      /* 18. ST. PATRICK'S DAY — Emerald clover hills, rainbow arc, hopping shamrock & pot of gold */
      case "st-patricks-clover":
        return wrap(
          `<path d="M380 288 Q720 40 1060 288" stroke="#EF4444" stroke-width="10" opacity="0.22" fill="none"/>` +
          `<path d="M396 288 Q720 56 1044 288" stroke="#FACC15" stroke-width="10" opacity="0.22" fill="none"/>` +
          `<path d="M412 288 Q720 72 1028 288" stroke="#22C55E" stroke-width="10" opacity="0.22" fill="none"/>` +
          `<path d="M0 264 Q360 248 720 262 T1440 256 V320 H0 Z" fill="#14532D"/>` +
          `<g class="ff-scene-hop" transform="translate(116,252)"><path d="M0 10 Q2 30 10 40" stroke="#166534" stroke-width="5" stroke-linecap="round"/><circle cx="0" cy="-18" r="18" fill="#4ADE80"/><circle cx="-18" cy="2" r="18" fill="#22C55E"/><circle cx="18" cy="2" r="18" fill="#22C55E"/>${cuteFace(0, -2, 0.9, "#FDE047", "#052E16", "smile")}</g>` +
          `<g class="ff-scene-bob" transform="translate(1324,260)"><circle class="ff-scene-glow" cx="0" cy="-14" r="28" fill="#FDE047" opacity="0.26"/><circle cx="-12" cy="-14" r="9" fill="#FDE047"/><circle cx="4" cy="-18" r="10" fill="#FACC15"/><circle cx="16" cy="-12" r="9" fill="#FDE047"/><path d="M-28 -6 H28 C32 22 18 32 0 32 C-18 32 -32 22 -28 -6 Z" fill="#1E293B" stroke="#FACC15" stroke-width="2"/>${cuteFace(0, 12, 0.78, "#FDE047", "#FFFFFF", "smile")}</g>` +
          `<rect x="0" y="294" width="1440" height="26" fill="#052E16"/><rect x="0" y="292" width="1440" height="3" fill="#FACC15"/>`
        );
  
      /* 19. CHINESE NEW YEAR — Imperial crimson & gold, glowing lanterns, fireworks, lucky coin */
      case "chinese-new-year-imperial":
        return wrap(
          cornerFairyLights("left", ["#FDE047", "#EF4444", "#F59E0B"], "#991B1B") +
          cornerFairyLights("right", ["#FDE047", "#EF4444", "#F59E0B"], "#991B1B") +
          fireworkBurst(280, 74, 34, "#FDE047", "#EF4444", 0.2) +
          fireworkBurst(1160, 68, 36, "#FACC15", "#FB923C", 1.3) +
          `<path d="M0 264 Q360 248 720 262 T1440 256 V320 H0 Z" fill="#7F1D1D"/>` +
          `<g class="ff-scene-sway" transform="translate(116,238)"><ellipse class="ff-scene-glow" cx="0" cy="4" rx="44" ry="40" fill="#FDE047" opacity="0.22"/><line x1="0" y1="-52" x2="0" y2="-28" stroke="#FDE047" stroke-width="3"/><rect x="-16" y="-30" width="32" height="8" rx="2" fill="#FACC15"/><ellipse cx="0" cy="4" rx="32" ry="28" fill="#EF4444" stroke="#FDE047" stroke-width="2.5"/>${cuteFace(0, 4, 0.95, "#FDE047", "#450A0A", "smile")}<rect x="-14" y="30" width="28" height="8" rx="2" fill="#FACC15"/><line x1="0" y1="38" x2="0" y2="56" stroke="#FDE047" stroke-width="3"/></g>` +
          `<g class="ff-scene-bob" transform="translate(1324,254)"><circle class="ff-scene-glow" r="36" fill="#FDE047" opacity="0.22"/><circle r="28" fill="#FACC15" stroke="#FEF08A" stroke-width="3"/><rect x="-9" y="-9" width="18" height="18" rx="3" fill="#991B1B"/>${cuteFace(0, 18, 0.65, "#FB7185", "#7C2D12", "smile")}</g>` +
          `<rect x="0" y="294" width="1440" height="26" fill="#450A0A"/><rect x="0" y="292" width="1440" height="3" fill="#FACC15"/>`
        );
  
      /* 20. BLACK FRIDAY — High-contrast obsidian, neon gold & violet lightning, hopping shopping bag, % badge */
      case "black-friday-voltage":
        return wrap(
          festiveBunting(["#FACC15", "#A855F7", "#FFFFFF", "#22D3EE"], 2, 72, 20) +
          `<path d="M0 266 Q360 252 720 264 T1440 258 V320 H0 Z" fill="#09090B"/>` +
          `<g class="ff-scene-hop" transform="translate(116,256)"><path d="M-12 -18 C-12 -36 12 -36 12 -18" stroke="#FACC15" stroke-width="5" stroke-linecap="round" fill="none"/><rect x="-28" y="-18" width="56" height="48" rx="8" fill="#A855F7" stroke="#FDE047" stroke-width="2.5"/>${cuteFace(0, 8, 0.95, "#FDE047", "#FFFFFF", "open")}</g>` +
          `<g class="ff-scene-sway" transform="translate(1324,252)"><circle class="ff-scene-glow" r="38" fill="#FACC15" opacity="0.24"/><circle r="28" fill="#FACC15"/><text x="0" y="9" text-anchor="middle" fill="#09090B" font-size="26" font-weight="900" font-family="Arial,sans-serif">%</text></g>` +
          `<polygon class="ff-scene-twinkle" points="290,56 274,86 292,86 282,116 312,78 292,78" fill="#FACC15"/>` +
          `<polygon class="ff-scene-twinkle" style="animation-delay:.8s" points="1160,56 1144,86 1162,86 1152,116 1182,78 1162,78" fill="#22D3EE"/>` +
          fallingParticles("confetti", ["#FACC15", "#A855F7", "#22D3EE", "#FFFFFF"], 14) +
          `<rect x="0" y="294" width="1440" height="26" fill="#000000"/><rect x="0" y="292" width="1440" height="3" fill="#FACC15"/>`
        );
  
      /* 21. HANUKKAH — Sapphire & silver lights, swaying smiling dreidel, glowing menorah */
      case "hanukkah-menorah":
        return wrap(
          cornerFairyLights("left", ["#60A5FA", "#FFFFFF", "#FDE047"], "#1D4ED8") +
          cornerFairyLights("right", ["#60A5FA", "#FFFFFF", "#FDE047"], "#1D4ED8") +
          `<path d="M0 264 Q360 248 720 262 T1440 256 V320 H0 Z" fill="#1E3A8A"/>` +
          `<g class="ff-scene-sway" transform="translate(116,248)"><rect x="-6" y="-42" width="12" height="16" rx="3" fill="#93C5FD"/><rect x="-24" y="-26" width="48" height="36" rx="6" fill="#60A5FA" stroke="#FFFFFF" stroke-width="2"/><polygon points="-24,10 24,10 0,38" fill="#3B82F6"/>${cuteFace(0, -8, 0.85, "#FBCFE8", "#FFFFFF", "smile")}</g>` +
          `<g class="ff-scene-bob" transform="translate(1324,256)"><line x1="0" y1="-34" x2="0" y2="28" stroke="#FDE047" stroke-width="4.5"/><path d="M-32 -16 Q-32 14 0 14 Q32 14 32 -16" stroke="#FDE047" stroke-width="3.5" fill="none"/><path d="M-20 -16 Q-20 4 0 4 Q20 4 20 -16" stroke="#FDE047" stroke-width="3.5" fill="none"/><rect x="-18" y="26" width="36" height="6" rx="3" fill="#FDE047"/>${[-32,-20,0,20,32].map((cx,i)=>`<circle class="ff-scene-glow" style="animation-delay:${i*0.25}s" cx="${cx}" cy="${cx===0?-40:-22}" r="5.5" fill="#FEF08A"/>`).join("")}</g>` +
          sparkle(340, 70, 9, "#FFFFFF", 0.3) + sparkle(1100, 68, 9, "#FDE047", 0.9) +
          `<rect x="0" y="294" width="1440" height="26" fill="#0F172A"/><rect x="0" y="292" width="1440" height="3" fill="#93C5FD"/>`
        );
  
      /* 22. AMERICAN INDEPENDENCE DAY — Patriotic navy, red/white/blue fireworks, hopping star, balloons */
      case "american-independence-day":
        return wrap(
          festiveBunting(["#EF4444", "#FFFFFF", "#3B82F6"], 2, 72, 20) +
          fireworkBurst(280, 68, 36, "#EF4444", "#FFFFFF", 0) +
          fireworkBurst(1160, 66, 38, "#60A5FA", "#FDE047", 1.1) +
          fireworkBurst(720, 54, 28, "#FFFFFF", "#EF4444", 2.0) +
          `<path d="M0 264 Q360 248 720 262 T1440 256 V320 H0 Z" fill="#1E3A8A"/>` +
          `<g class="ff-scene-hop" transform="translate(116,248)"><path d="M0 -36 L9 -14 L32 -12 L15 3 L20 26 L0 14 L-20 26 L-15 3 L-32 -12 L-9 -14 Z" fill="#FFFFFF" stroke="#EF4444" stroke-width="2.5"/>${cuteFace(0, -4, 0.85, "#FCA5A5", "#1E3A8A", "smile")}</g>` +
          `<g class="ff-scene-float" transform="translate(1324,232)"><line x1="-18" y1="22" x2="-8" y2="74" stroke="#FFFFFF" stroke-width="1.5"/><line x1="20" y1="16" x2="8" y2="74" stroke="#FFFFFF" stroke-width="1.5"/><circle cx="-18" cy="0" r="20" fill="#EF4444"/>${cuteFace(-18, 0, 0.6, "#FDE047", "#FFFFFF", "smile")}<circle cx="20" cy="-6" r="20" fill="#3B82F6"/>${cuteFace(20, -6, 0.6, "#FDA4AF", "#FFFFFF", "smile")}</g>` +
          `<rect x="0" y="294" width="1440" height="26" fill="#0B1120"/><rect x="0" y="292" width="1440" height="3" fill="#EF4444"/>`
        );
  
      default:
        return wrap(
          festiveBunting([escAttr(accent), escAttr(secondary), "#FFFFFF"], 2, 72, 18) +
          sparkle(160, 74, 8, escAttr(accent), 0.2) + sparkle(1280, 74, 8, escAttr(secondary), 0.8)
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

    var bgOpacity =
      bg.imageOpacity != null && isFinite(Number(bg.imageOpacity))
        ? Math.max(0, Math.min(1, Number(bg.imageOpacity)))
        : 0.25;
    var bgPos = esc(bg.imagePosition || "center");
    var bgSize = esc(bg.imageSize || "cover");
    var bgImgHtml = bg.image
      ? '<div class="ff-sf-bg-image" aria-hidden="true" style="display:block;background-image:url(&quot;' +
        esc(bg.image) +
        '&quot;);background-position:' +
        bgPos +
        ";background-size:" +
        bgSize +
        ";background-repeat:no-repeat;opacity:" +
        bgOpacity +
        '">&#8203;</div>'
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
