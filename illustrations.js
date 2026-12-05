// Self-hosted SVG illustrations for each wudu and salah step.
// Drawn in code so the site never depends on an outside image service.
// Figures are simple and faceless; poses follow the step being taught.

(function () {
  const INK = "#17324d";
  const SKIN = "#e8b48a";
  const HAIR = "#3b2a20";
  const THOBE = "#dff5ef";
  const WATER = "#38bdf8";

  function pts(list) {
    return list.map((p) => p.join(",")).join(" ");
  }

  // Draw a limb twice: a dark outline underneath and the colour on top.
  function limb(list, width, color) {
    const p = pts(list);
    return (
      `<polyline points="${p}" fill="none" stroke="${INK}" stroke-width="${width + 5}" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<polyline points="${p}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`
    );
  }

  // Faceless head. Hair covers the top and back so the facing direction is clear.
  function head(x, y, angle) {
    const r = 15;
    const a = (deg) => [x + r * Math.cos((deg * Math.PI) / 180), y + r * Math.sin((deg * Math.PI) / 180)];
    const [ax, ay] = a(-40);
    const [bx, by] = a(140);
    return (
      `<g transform="rotate(${angle || 0} ${x} ${y})">` +
      `<circle cx="${x}" cy="${y}" r="${r}" fill="${SKIN}" stroke="${INK}" stroke-width="2.5"/>` +
      `<path d="M ${ax} ${ay} A ${r} ${r} 0 0 0 ${bx} ${by} L ${x - 1} ${y + 1} Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>` +
      `</g>`
    );
  }

  function hand(x, y) {
    return `<circle cx="${x}" cy="${y}" r="5.5" fill="${SKIN}" stroke="${INK}" stroke-width="2.5"/>`;
  }

  function glow(x, y, r) {
    return (
      `<circle cx="${x}" cy="${y}" r="${r}" fill="rgba(255,209,102,0.45)" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="5 4"/>`
    );
  }

  function drops(x, y, n) {
    let out = "";
    for (let i = 0; i < n; i += 1) {
      const dy = y + i * 9;
      const dx = x + (i % 2 ? 3 : -3);
      out += `<path d="M ${dx} ${dy} q 3 5 0 7 q -3 -2 0 -7 z" fill="${WATER}"/>`;
    }
    return out;
  }

  // ---------- Backgrounds ----------
  function prayerRoom(inner) {
    return (
      `<rect width="240" height="170" fill="#fffaf0"/>` +
      `<path d="M 178 24 q 18 -16 36 0 v 46 h -36 z" fill="#e0f2fe" stroke="#bfdbfe" stroke-width="3"/>` +
      `<rect x="30" y="148" width="180" height="12" rx="6" fill="#f4c96b" stroke="#d9a63d" stroke-width="2"/>` +
      `<path d="M 40 154 h 160" stroke="#fff3cf" stroke-width="2" stroke-dasharray="6 6"/>` +
      inner
    );
  }

  function washRoom(inner, withSink) {
    const sink = withSink === false ? "" : (
      `<rect x="160" y="92" width="62" height="10" rx="5" fill="#ffffff" stroke="${INK}" stroke-width="2.5"/>` +
      `<rect x="183" y="102" width="16" height="48" fill="#ffffff" stroke="${INK}" stroke-width="2.5"/>` +
      `<path d="M 198 92 v -22 h -26 v 8" fill="none" stroke="#94a3b8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` +
      drops(172, 80, 1)
    );
    return (
      `<rect width="240" height="170" fill="#f0f9ff"/>` +
      `<path d="M 0 40 h 240 M 0 80 h 240 M 60 0 v 150 M 120 0 v 150 M 180 0 v 150" stroke="#dbeafe" stroke-width="2"/>` +
      `<rect x="0" y="150" width="240" height="20" fill="#e2e8f0"/>` +
      sink +
      inner
    );
  }

  // ---------- Figures ----------
  // Standing figure facing right. `arms` is the front-arm path from the shoulder.
  function standing(arms, opts) {
    const o = opts || {};
    const backArm = o.backArm || arms;
    return (
      limb([[108, 104], [106, 147]], 13, THOBE) +
      limb([[104, 148], [117, 148]], 8, SKIN) +
      limb(backArm.map(([x, y]) => [x - 3, y]), 10, THOBE) +
      limb([[110, 104], [113, 147]], 13, THOBE) +
      limb([[111, 148], [124, 148]], 8, SKIN) +
      limb([[110, 106], [112, 70]], 26, THOBE) +
      head(113, 46, o.headAngle) +
      limb(arms, 10, THOBE) +
      hand(arms[arms.length - 1][0], arms[arms.length - 1][1])
    );
  }

  const ARM_SIDES = [[112, 74], [116, 110]];
  const ARM_FOLDED = [[112, 74], [107, 94], [124, 95]];
  const ARM_TAKBIR = [[112, 74], [126, 70], [130, 48]];

  function ruku() {
    return (
      limb([[90, 106], [90, 147]], 13, THOBE) +
      limb([[88, 148], [101, 148]], 8, SKIN) +
      limb([[92, 106], [94, 147]], 13, THOBE) +
      limb([[92, 148], [105, 148]], 8, SKIN) +
      limb([[90, 104], [138, 100]], 26, THOBE) +
      head(156, 100, 70) +
      limb([[134, 104], [100, 124]], 10, THOBE) +
      hand(98, 125)
    );
  }

  function sujood() {
    return (
      limb([[86, 114], [98, 146]], 14, THOBE) +
      limb([[98, 146], [64, 147]], 12, THOBE) +
      limb([[64, 147], [58, 139]], 7, SKIN) +
      limb([[86, 114], [132, 132]], 25, THOBE) +
      head(148, 136, 110) +
      limb([[128, 134], [124, 148], [140, 149]], 10, THOBE) +
      hand(141, 149)
    );
  }

  function sitting(headAngle) {
    return (
      limb([[140, 146], [96, 148]], 12, THOBE) +
      limb([[104, 130], [140, 144]], 14, THOBE) +
      limb([[104, 132], [106, 90]], 26, THOBE) +
      head(108, 68, headAngle) +
      limb([[106, 96], [134, 138]], 10, THOBE) +
      hand(135, 139)
    );
  }

  function soundArcs(x, y) {
    return (
      `<path d="M ${x} ${y - 6} q 6 6 0 12" fill="none" stroke="#0f766e" stroke-width="3" stroke-linecap="round"/>` +
      `<path d="M ${x + 8} ${y - 10} q 9 10 0 20" fill="none" stroke="#0f766e" stroke-width="3" stroke-linecap="round"/>`
    );
  }

  function heart(x, y) {
    return `<path d="M ${x} ${y + 10} C ${x - 16} ${y - 2}, ${x - 8} ${y - 14}, ${x} ${y - 5} C ${x + 8} ${y - 14}, ${x + 16} ${y - 2}, ${x} ${y + 10} Z" fill="#f87171" stroke="${INK}" stroke-width="2.5"/>`;
  }

  function kaaba(x, y) {
    return (
      `<rect x="${x}" y="${y}" width="34" height="32" fill="#1f2937" stroke="${INK}" stroke-width="2"/>` +
      `<rect x="${x}" y="${y + 7}" width="34" height="5" fill="#fbbf24"/>` +
      `<path d="M ${x - 24} ${y + 18} h 16 m -6 -6 l 6 6 l -6 6" fill="none" stroke="#0f766e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`
    );
  }

  function turnArrows() {
    return (
      `<path d="M 132 52 q 14 -2 18 10 m -6 -3 l 6 3 l 2 -6" fill="none" stroke="#0f766e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="M 84 52 q -14 -2 -18 10 m 6 -3 l -6 3 l -2 -6" fill="none" stroke="#0f766e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`
    );
  }

  // ---------- Scenes ----------
  const SCENES = {
    // Wudu
    intention: () => washRoom(standing(ARM_SIDES) + heart(140, 22)),
    hands: () => washRoom(standing([[112, 74], [138, 86], [166, 90]]) + glow(166, 90, 13)),
    mouth: () => washRoom(standing([[112, 74], [134, 78], [130, 58]]) + drops(136, 64, 2) + glow(126, 54, 10)),
    nose: () => washRoom(standing([[112, 74], [134, 72], [132, 48]]) + glow(128, 46, 9)),
    face: () => washRoom(standing([[112, 74], [136, 66], [130, 42]]) + drops(138, 52, 3) + glow(118, 46, 21)),
    arms: () => washRoom(standing([[112, 74], [140, 86], [168, 90]]) + glow(146, 85, 14)),
    head: () => washRoom(standing([[112, 74], [132, 54], [116, 28]]) + glow(113, 32, 13)),
    ears: () => washRoom(standing([[112, 74], [124, 66], [106, 48]]) + glow(104, 48, 10)),
    feet: () =>
      washRoom(
        `<path d="M 132 132 h 52 l -6 18 h -40 z" fill="#bae6fd" stroke="${INK}" stroke-width="2.5"/>` +
          limb([[108, 104], [106, 147]], 13, THOBE) +
          limb([[104, 148], [117, 148]], 8, SKIN) +
          limb([[110, 104], [132, 116], [150, 136]], 13, THOBE) +
          limb([[148, 138], [162, 138]], 8, SKIN) +
          limb([[110, 106], [112, 70]], 26, THOBE) +
          head(113, 46, 10) +
          limb([[112, 74], [134, 104], [150, 126]], 10, THOBE) +
          hand(151, 128) +
          drops(158, 116, 2) +
          glow(155, 138, 14),
        false
      ),
    // Salah
    qiblah: () => prayerRoom(standing(ARM_SIDES) + kaaba(184, 80)),
    takbir: () => prayerRoom(standing(ARM_TAKBIR)),
    recite: () => prayerRoom(standing(ARM_FOLDED) + soundArcs(134, 50)),
    ruku: () => prayerRoom(ruku()),
    stand: () => prayerRoom(standing(ARM_SIDES)),
    sujood: () => prayerRoom(sujood()),
    sit: () => prayerRoom(sitting(0)),
    salam: () => prayerRoom(sitting(0) + turnArrows()),
  };

  window.stepIllustration = function (scene, label) {
    const draw = SCENES[scene];
    if (!draw) return "";
    const safe = String(label).replace(/[<>&"]/g, "");
    return (
      `<svg class="demo-svg" viewBox="0 0 240 170" role="img" aria-label="${safe}" xmlns="http://www.w3.org/2000/svg">` +
      draw() +
      `</svg>`
    );
  };
})();
