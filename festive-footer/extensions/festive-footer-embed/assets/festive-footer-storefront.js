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
