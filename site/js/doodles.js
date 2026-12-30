/* 똑심키즈 손그림. 로고의 노란 얼굴에 새싹을 달아 주인공으로 씁니다.
   DOODLE('이름')이 SVG 글자를 돌려줍니다. 선은 일부러 조금씩 흔들리게 그립니다. */
const DOODLE = (() => {
  const INK = '#1E2A44', SUN = '#FFD35C', SKY = '#9CCBEA', CORAL = '#F6A08B', MINT = '#93CFA6', LILAC = '#C3B4E6', PAPER = '#FFFFFF';
  let seed = 1;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647 - .5;
  const f = n => +n.toFixed(1);
  // 점들을 지나는 부드러운 선
  const curve = (p, close) => {
    const n = p.length, g = i => close ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))];
    let d = `M${f(p[0][0])} ${f(p[0][1])}`;
    for (let i = 0; i < (close ? n : n - 1); i++) {
      const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
      d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
    }
    return d + (close ? 'Z' : '');
  };
  const path = (d, fill = 'none', w = 2.4, st = INK) => `<path d="${d}" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  // 색은 선보다 살짝 비켜 칠해 색연필 느낌을 냅니다
  const paint = (d, fill, w) => `<path d="${d}" fill="${fill}" transform="translate(1.6 1.4)"/>` + path(d, 'none', w);
  const blob = (x, y, rx, ry, fill, w) => {
    const p = []; for (let i = 0; i < 9; i++) { const t = i / 9 * 2 * Math.PI, k = 1 + rnd() * .07; p.push([x + rx * k * Math.cos(t), y + ry * k * Math.sin(t)]); }
    return paint(curve(p, true), fill, w);
  };
  const line = (...p) => path(curve(p, false));
  const thin = (st, ...p) => path(curve(p, false), 'none', 2, st);
  // 손으로 그은 네모
  const box = (x, y, w, h, fill, r = 0) => {
    const j = () => rnd() * 2.4, q = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(([a, b]) => [a + j(), b + j()]);
    const s = `<g${r ? ` transform="rotate(${r} ${x + w / 2} ${y + h / 2})"` : ''}>`;
    return s + paint(`M${q.map(a => a.map(f).join(' ')).join('L')}Z`, fill) + '</g>';
  };
  const poly = (fill, ...p) => paint(`M${p.map(a => a.join(' ')).join('L')}Z`, fill);
  const dot = (x, y, r, c = INK) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${c}"/>`;
  const text = (s, x, y, size = 13) => `<text x="${x}" y="${y}" font-family="Jua, sans-serif" font-size="${size}" fill="${INK}" text-anchor="middle">${s}</text>`;
  const leaf = (x, y, a, s = 1, c = MINT) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">` + paint('M0 0C3 -8 12 -10 18 -5C13 3 5 4 0 0Z', c, 2) + '</g>';
  const sprout = (x, y, s = 1) => line([x, y], [x + 1, y - 8 * s]) + leaf(x + 1, y - 8 * s, -12, .62 * s) + `<g transform="translate(${2 * x + 2} 0) scale(-1 1)">${leaf(x + 1, y - 8 * s, -12, .62 * s)}</g>`;

  const face = (x, y, r, mood) => {
    const e = r * .34, ey = y - r * .1, my = y + r * .32, m = r * .28;
    const eyes = { sleepy: thin(INK, [x - e - 3, ey], [x - e, ey + 2], [x - e + 3, ey]) + thin(INK, [x + e - 3, ey], [x + e, ey + 2], [x + e + 3, ey]),
      glad: thin(INK, [x - e - 3, ey + 1], [x - e, ey - 2.5], [x - e + 3, ey + 1]) + thin(INK, [x + e - 3, ey + 1], [x + e, ey - 2.5], [x + e + 3, ey + 1]) }[mood] || dot(x - e, ey, Math.max(1.8, r * .1)) + dot(x + e, ey, Math.max(1.8, r * .1));
    const brow = mood === 'cross' ? thin(INK, [x - e - 4, ey - 7], [x - e + 3, ey - 4]) + thin(INK, [x + e + 4, ey - 7], [x + e - 3, ey - 4]) : '';
    const mouth = { sad: [[x - m, my + 3], [x, my - 1], [x + m, my + 3]], cross: [[x - m, my + 2], [x, my], [x + m, my + 2]], sleepy: [[x - m * .5, my], [x + m * .5, my + .5]], hmm: [[x - m, my], [x - m * .3, my - 2], [x + m * .3, my + 2], [x + m, my]] }[mood] || [[x - m, my - 1], [x, my + r * .15], [x + m, my - 1]];
    return dot(x - r * .6, y + r * .22, r * .15, CORAL) + dot(x + r * .6, y + r * .22, r * .15, CORAL) + eyes + brow + thin(INK, ...mouth);
  };
  // 새싹 아이. legs를 0으로 하면 책상 뒤나 말풍선에 쓸 수 있습니다
  const kid = (x, y, r, mood, { legs = 1, color = SUN, top = sprout } = {}) =>
    (legs ? line([x - r * .35, y + r * .85], [x - r * .38, y + r * 1.3], [x - r * .6, y + r * 1.32]) + line([x + r * .35, y + r * .85], [x + r * .38, y + r * 1.3], [x + r * .6, y + r * 1.32]) : '')
    + (top ? top(x, y - r * .95, r / 22) : '') + blob(x, y, r, r * .94, color) + face(x, y, r, mood);
  const bun = (x, y) => blob(x, y - 2, 8, 7, INK);
  const pencil = (x, y, len, a) => `<g transform="translate(${x} ${y}) rotate(${a})">` + poly(CORAL, [0, -5], [len, -5], [len, 5], [0, 5]) + poly(PAPER, [len, -5], [len + 11, 0], [len, 5]) + dot(len + 9, 0, 2) + '</g>';
  const book = (x, y, w, h, c, r = 0) => box(x, y, w, h, c, r) + `<g transform="rotate(${r} ${x + w / 2} ${y + h / 2})">${line([x + 7, y + 1], [x + 7, y + h])}</g>`;
  const star = (x, y, r, c) => { const p = []; for (let i = 0; i < 10; i++) { const t = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .5 : r; p.push([f(x + q * Math.cos(t)), f(y + q * Math.sin(t))]); } return poly(c, ...p); };
  const ground = (a = 14, b = 186, y = 108) => thin('#B9BFCC', [a, y], [(a + b) / 2, y + 1.5], [b, y]);
  const lens = (x, y, r) => line([x + r * .7, y + r * .7], [x + r * 1.7, y + r * 1.7]) + `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".6"/>` + path(curve([0, 1, 2, 3, 4, 5, 6].map(i => [x + r * Math.cos(i * .9), y + r * Math.sin(i * .9)]), true));
  const sheet = (x, y, w, h, r = 0) => box(x, y, w, h, PAPER, r) + `<g transform="rotate(${r} ${x + w / 2} ${y + h / 2})">` + [.22, .4, .58].map((k, i) => thin(i === 1 ? CORAL : '#9AA3B8', [x + 7, y + h * k], [x + w - (i === 2 ? 16 : 8), y + h * k + .6])).join('') + '</g>';
  const pot = (x, y) => poly(CORAL, [x - 16, y], [x + 16, y], [x + 12, y + 20], [x - 12, y + 20]);
  const phone = (x, y, w, h) => box(x, y, w, h, PAPER) + line([x + w * .38, y + h - 5], [x + w * .62, y + h - 5]);
  const faces3 = () => kid(42, 68, 23, 'glad', { top: null }) + kid(100, 60, 23, 'sad', { color: SKY, top: null }) + kid(158, 68, 23, 'cross', { color: CORAL, top: null }) + thin(INK, [88, 22], [84, 29]) + thin(INK, [100, 20], [97, 28]) + thin(INK, [112, 22], [109, 29]) + ground(14, 186, 102);

  const D = {
    // 첫 화면
    hero: () => ground(10, 290, 152) + book(120, 128, 96, 22, SKY) + book(130, 106, 80, 21, PAPER) + book(124, 86, 84, 19, CORAL)
      + line([152, 80], [140, 94], [142, 104]) + line([176, 80], [186, 94], [184, 104]) + kid(164, 54, 33, 'smile', { legs: 0 }) + line([195, 58], [214, 52], [226, 58]) + pencil(214, 84, 62, -58)
      + line([133, 58], [118, 64], [112, 54]) + pot(50, 131) + line([50, 130], [51, 104]) + leaf(51, 114, -20, 1) + leaf(51, 108, 190, 1) + leaf(51, 104, -75, .9) + star(88, 40, 9, PAPER) + star(262, 106, 7, PAPER),
    // 고민 여섯 가지
    desk: () => blob(158, 26, 13, 13, PAPER) + line([158, 18], [158, 27], [164, 30]) + kid(96, 58, 25, 'sleepy', { legs: 0 }) + text('z', 130, 36, 13) + text('z', 139, 26, 10) + book(28, 72, 38, 11, SKY) + book(32, 60, 34, 11, CORAL) + book(27, 48, 38, 11, MINT) + poly(PAPER, [80, 80], [98, 84], [116, 80], [120, 86], [76, 86]) + box(16, 85, 168, 8, '#E9C79B') + line([30, 95], [29, 112]) + line([170, 95], [171, 112]),
    cant: () => ground() + kid(92, 74, 25, 'sad') + path(curve([[116, 24], [128, 14], [142, 18], [140, 30], [126, 34], [118, 26], [130, 18], [146, 24], [136, 36], [122, 32]], false)) + dot(118, 44, 2) + dot(114, 50, 1.4) + blob(44, 99, 10, 8, PAPER) + thin(INK, [38, 98], [43, 101], [47, 95]) + blob(24, 101, 7, 6, PAPER) + pencil(140, 101, 32, 4),
    clash: () => ground() + kid(46, 66, 31, 'hmm', { color: SKY, top: bun }) + kid(156, 78, 23, 'cross') + sheet(86, 72, 30, 32, -6) + path('M92 34L100 44L94 48L106 60', 'none', 2.6, '#E2705A') + line([76, 72], [86, 80]) + line([134, 82], [120, 84]),
    moods: faces3,
    ask: () => ground() + sheet(24, 20, 60, 80, -5) + kid(138, 72, 27, 'hmm') + line([112, 76], [100, 74]) + lens(78, 54, 16) + text('?', 172, 38, 26),
    class: () => box(16, 12, 84, 48, '#7FB594') + thin('#fff', [28, 28], [50, 27]) + thin('#fff', [28, 42], [66, 41]) + kid(150, 50, 26, 'smile', { color: LILAC, top: bun, legs: 0 }) + `<circle cx="141" cy="47" r="7" fill="none" stroke="${INK}" stroke-width="1.8"/><circle cx="159" cy="47" r="7" fill="none" stroke="${INK}" stroke-width="1.8"/>` + line([125, 52], [110, 46], [90, 34]) + kid(32, 92, 15, 'glad', { legs: 0 }) + kid(70, 94, 15, 'smile', { legs: 0, color: SKY }) + kid(108, 94, 15, 'hmm', { legs: 0, color: CORAL }) + ground(14, 186, 112),
    // 검사 열두 가지
    sts: () => line([100, 70], [101, 112]) + leaf(101, 100, -20, 1) + [SKY, CORAL, MINT, LILAC, '#F9C6D3', '#FFE9A8'].map((c, i) => { const t = i * Math.PI / 3 - .5; return blob(100 + 25 * Math.cos(t), 48 + 25 * Math.sin(t), 14, 14, c); }).join('') + blob(100, 48, 18, 18, SUN) + face(100, 48, 18, 'smile'),
    jtci: () => ground(30, 170, 72) + line([100, 72], [101, 30]) + leaf(101, 58, -18, 1.3) + leaf(101, 50, 195, 1.3) + leaf(101, 40, -30, 1.1) + leaf(101, 32, -100, 1.1) + ['M100 73C98 86 88 92 78 98', 'M100 73C101 90 101 98 100 110', 'M100 73C103 86 114 90 124 97', 'M90 90C84 90 78 88 72 90', 'M111 88C118 88 124 86 130 88'].map(d => path(d, 'none', 2.4, '#A9805A')).join(''),
    esra: () => line([88, 24], [92, 12], [108, 12], [112, 24]) + blob(100, 64, 34, 42, CORAL) + box(78, 70, 44, 26, SUN) + line([79, 78], [121, 78]) + dot(90, 48, 2.6) + dot(110, 48, 2.6) + thin(INK, [94, 55], [100, 59], [106, 55]) + line([66, 50], [58, 66], [64, 84]) + line([134, 50], [142, 66], [136, 84]) + ground(40, 160, 109),
    pat: () => ground() + kid(72, 66, 31, 'glad', { color: SKY, top: bun }) + kid(134, 78, 22, 'glad') + line([103, 70], [109, 80], [113, 80]) + path('M116 34C110 26 122 20 124 29C128 20 138 27 131 35L124 42Z', CORAL, 2),
    amt: () => box(28, 92, 44, 18, '#FFE9A8') + box(72, 76, 44, 34, '#FFE9A8') + box(116, 58, 48, 52, '#FFE9A8') + line([150, 58], [150, 18]) + poly(CORAL, [150, 18], [174, 26], [150, 34]) + kid(93, 48, 19, 'glad') + line([111, 44], [122, 34]) + line([76, 46], [66, 36]),
    mlst: () => ground(20, 180, 104) + paint('M100 42C84 30 54 30 34 38L36 94C56 86 84 86 100 98C116 86 144 86 164 94L166 38C146 30 116 30 100 42Z', PAPER) + line([100, 42], [100, 97]) + thin('#9AA3B8', [48, 52], [66, 49], [86, 54]) + thin(CORAL, [48, 64], [66, 61], [86, 66]) + thin('#9AA3B8', [48, 76], [62, 73], [76, 75]) + star(132, 66, 13, SUN) + pencil(182, 16, 30, 142),
    rs: () => ground(14, 186, 106) + `<path d="M22 100C32 40 58 40 68 100C82 30 120 24 136 62" fill="none" stroke="#9AA3B8" stroke-width="2.2" stroke-dasharray="1 7" stroke-linecap="round"/>` + kid(146, 46, 23, 'glad') + line([124, 40], [114, 28]) + line([168, 40], [178, 28]) + thin(INK, [58, 110], [68, 113], [78, 110]),
    kbasc: faces3,
    blct: () => ground() + box(38, 66, 40, 40, SKY) + box(82, 66, 40, 40, MINT) + box(126, 66, 40, 40, LILAC) + box(60, 24, 40, 40, CORAL, -4) + text('가', 58, 93, 22) + text('A', 102, 94, 22) + text('+', 146, 95, 26) + text('1', 80, 52, 22) + kid(130, 46, 18, 'smile', { legs: 0 }),
    kicsl: () => poly(SKY, [82, 10], [98, 10], [104, 44], [92, 46]) + poly(CORAL, [118, 10], [102, 10], [96, 44], [108, 46]) + blob(100, 74, 32, 32, SUN) + star(100, 74, 20, PAPER) + star(42, 40, 9, MINT) + star(160, 56, 8, LILAC) + star(50, 92, 6, CORAL),
    holland: () => ground() + box(120, 18, 7, 90, '#E9C79B') + poly(SKY, [96, 24], [156, 24], [168, 34], [156, 44], [96, 44]) + poly(CORAL, [152, 52], [96, 52], [84, 62], [96, 72], [152, 72]) + kid(48, 74, 24, 'hmm'),
    sct: () => ground() + kid(46, 76, 24, 'smile') + paint('M84 20C110 14 158 14 176 22C184 38 182 56 174 66C146 72 112 72 96 68L80 78L84 62C78 48 78 32 84 20Z', PAPER) + text('나는', 104, 48, 16) + thin(CORAL, [124, 48], [144, 49], [166, 47]),
    // 진행 과정
    s1: () => sheet(66, 14, 68, 92, -3) + [36, 56, 76].map((y, i) => box(76, y - 7, 11, 11, i < 2 ? SUN : PAPER)).join('') + line([78, 34], [81, 38], [88, 28]) + line([78, 54], [81, 58], [88, 48]) + pencil(166, 40, 28, 126),
    s2: () => ground(30, 170) + kid(84, 72, 27, 'smile') + line([110, 76], [122, 72]) + lens(134, 56, 18),
    s3: () => phone(76, 12, 48, 92) + kid(100, 54, 16, 'glad', { legs: 0 }) + thin(CORAL, [86, 82], [114, 81]),
    s4: () => sheet(70, 10, 60, 62, 4) + poly(SUN, [44, 48], [100, 80], [156, 48], [156, 108], [44, 108]) + line([46, 107], [84, 72]) + line([154, 107], [116, 72]) + path('M94 92C90 86 98 82 100 88C102 82 110 86 106 92L100 98Z', CORAL, 2),
    // 패키지: 새싹, 줄기, 꽃
    p0: () => pot(100, 82) + line([100, 82], [101, 62]) + leaf(101, 62, -15, 1.2) + leaf(101, 62, 195, 1.2),
    p1: () => pot(100, 82) + line([100, 82], [99, 34]) + leaf(100, 68, -15, 1.2) + leaf(100, 60, 195, 1.2) + leaf(100, 48, -20, 1.1) + leaf(100, 42, 200, 1.1) + leaf(100, 34, -70, 1),
    p2: () => pot(100, 82) + line([100, 82], [100, 40]) + leaf(100, 72, -15, 1.2) + leaf(100, 66, 195, 1.2) + [0, 1, 2, 3, 4].map(i => blob(100 + 17 * Math.cos(i * 1.257 - 1.57), 30 + 17 * Math.sin(i * 1.257 - 1.57), 10, 10, CORAL)).join('') + blob(100, 30, 13, 13, SUN) + face(100, 30, 13, 'glad')
  };
  return k => {
    if (!D[k]) return '';
    seed = [...k].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) % 2147483646 + 1;
    return `<svg class="doodle" viewBox="${k === 'hero' ? '0 0 300 160' : '0 0 200 120'}" aria-hidden="true" focusable="false">${D[k]()}</svg>`;
  };
})();
