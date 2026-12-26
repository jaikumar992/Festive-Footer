/**
 * Premium Blinkit-inspired animated festive footer background scenes.
 * Pure inline SVG string generator — 100% local, zero external image URLs,
 * designed for exact 1:1 parity between React preview and Shopify storefront embed.
 *
 * Includes layered scenery, moving characters (flying Santa & reindeer, hopping
 * Easter bunnies, soaring kites, drifting lanterns, bursting fireworks, falling snow),
 * glowing halos, decorative bunting, and lightweight GPU-accelerated CSS animations.
 */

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
export function buildFestiveSceneSvg(themeId, accent = "#FDE68A", secondary = "#FB923C") {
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
