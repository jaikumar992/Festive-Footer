/**
 * Reference-Quality Animated Festive Footer Scenes (All 22 Themes).
 * Inspired by the attached Christmas reference artwork:
 * - Rich atmospheric background gradient + warm radial horizon glow
 * - Draped golden string lights / traditional torans in upper corners
 * - Unobstructed, high-contrast middle zone for links, text & newsletter
 * - Crisp multi-layered scenery, landmarks & expressive characters anchored
 *   cleanly along the lower strip and left/right edges
 * - Pure inline SVG + lightweight CSS animations, zero external image URLs
 * - Exact 1:1 parity between React preview and Shopify storefront extension
 */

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
export function buildFestiveSceneSvg(themeId, accent = "#FDE68A", secondary = "#FB923C") {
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
