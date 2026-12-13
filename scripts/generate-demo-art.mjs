// Generates original DEMO artwork + tool icons. Replace with real work (see README).
import fs from "node:fs";
import path from "node:path";
import * as si from "simple-icons";

const root = path.resolve("public");
const w = (p, s) => { fs.mkdirSync(path.dirname(path.join(root, p)), { recursive: true }); fs.writeFileSync(path.join(root, p), s); };
const K = "#101010", P = "#F2F1EB", R = "#F0443E", G = "#D8D7D1", C = "#191919";

/* ---------- TOOL ICONS ---------- */
const sq = (bg, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img">${bg}${inner}</svg>`;
const t = (txt, fill, x = 12, y = 16.2, size = 10) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="${size}" fill="${fill}">${txt}</text>`;
const fromSI = (i) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img"><path fill="#${i.hex}" d="${i.path}"/></svg>`;
const icons = {
  photoshop: sq(`<rect width="24" height="24" rx="4.5" fill="#001E36"/><rect x=".75" y=".75" width="22.5" height="22.5" rx="3.8" fill="none" stroke="#31A8FF" stroke-width="1.5"/>`, t("Ps", "#31A8FF", 12, 16, 11)),
  firefly: sq(`<defs><linearGradient id="g" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#EB1000"/><stop offset=".55" stop-color="#FF6A00"/><stop offset="1" stop-color="#FFC400"/></linearGradient></defs><rect width="24" height="24" rx="4.5" fill="#1A0A0A"/>`, `<path d="M12 3c1 4 3.5 6.5 7 8-3.5 1.5-6 4-7 9-1-5-3.5-7.5-7-9 3.500-1.500 6-4 7-8z" fill="url(#g)"/>`),
  canva: sq(`<defs><linearGradient id="c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00C4CC"/><stop offset="1" stop-color="#7D2AE8"/></linearGradient></defs><circle cx="12" cy="12" r="12" fill="url(#c)"/>`, t("Canva", "#fff", 12, 14.5, 5.6)),
  figma: fromSI(si.siFigma),
  midjourney: sq(`<rect width="24" height="24" rx="5" fill="#fff" stroke="#101010" stroke-width=".8"/>`, `<path d="M4 17.500c3.500 1.800 8 1.800 16 0-1.500 2-4 3-8 3s-6.500-1-8-3z" fill="#101010"/><path d="M11.500 4.500v11M12.500 6c3 2.500 5 5.500 6 9h-6zM10.500 7c-2 2.500-3.500 5.500-4 8h4z" stroke="#101010" stroke-width="1.300" fill="none" stroke-linejoin="round"/>`),
  leonardo: sq(`<rect width="24" height="24" rx="5" fill="#16121F"/>`, `<path d="M8 4h3v11h6v3.500H8z" fill="#9B6BFF"/><circle cx="17.500" cy="7" r="1.800" fill="#FF4D8D"/>`),
  ideogram: sq(`<rect width="24" height="24" rx="5" fill="#111"/>`, `<rect x="10.200" y="5" width="3.600" height="14" rx="1.800" fill="#fff"/><circle cx="12" cy="3.800" r="0" fill="#fff"/>`),
  freepik: fromSI(si.siFreepik),
  krea: sq(`<rect width="24" height="24" rx="5" fill="#0B0B0B"/>`, `<path d="M7.500 5v14M8 12l8-7M9.500 10.500 17 19" stroke="#fff" stroke-width="2.600" stroke-linecap="round" fill="none"/>`),
  chatgpt: sq(`<rect width="24" height="24" rx="5" fill="#10A37F"/>`, `<g fill="none" stroke="#fff" stroke-width="1.400" stroke-linejoin="round"><path id="p" d="M12 4.500l5.500 3.200v6.300"/><use href="#p" transform="rotate(60 12 12)"/><use href="#p" transform="rotate(120 12 12)"/><use href="#p" transform="rotate(180 12 12)"/><use href="#p" transform="rotate(240 12 12)"/><use href="#p" transform="rotate(300 12 12)"/></g>`),
  gemini: fromSI(si.siGooglegemini),
};
for (const [k, v] of Object.entries(icons)) w(`icons/tools/${k}.svg`, v);

/* ---------- DEMO ART ---------- */
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const pal = [[R, K, P], [K, R, P], [P, K, R], [C, P, R], [R, P, K], [G, K, R]];
const svg = (W, H, bg, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="${bg}"/>${body}</svg>`;
const font = `font-family="Impact,Arial Black,sans-serif"`;
const tag = (W, H, c) => `<text x="${W - 16}" y="${H - 16}" text-anchor="end" font-family="monospace" font-size="${Math.max(12, W / 50)}" fill="${c}" opacity=".7">DEMO ARTWORK</text>`;
function shapes(W, H, [a, b, c], n = 9) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const col = [a, b, c, R][Math.floor(rnd() * 4)], x = rnd() * W, y = rnd() * H, r = (0.08 + rnd() * 0.22) * Math.min(W, H);
    const k = Math.floor(rnd() * 3);
    s += k === 0 ? `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity=".9"/>` : k === 1 ? `<rect x="${x - r}" y="${y - r / 2}" width="${r * 2}" height="${r}" fill="${col}" transform="rotate(${rnd() * 90 - 45} ${x} ${y})"/>` : `<polygon points="${x},${y - r} ${x + r},${y + r} ${x - r},${y + r}" fill="${col}" stroke="${K}" stroke-width="3"/>`;
  }
  return s;
}
const big = (txt, W, H, fill, size, x = 0.06, y = 0.9, rot = 0) => `<text x="${W * x}" y="${H * y}" ${font} font-size="${size}" fill="${fill}" transform="rotate(${rot} ${W * x} ${H * y})" letter-spacing="2">${txt}</text>`;

const out = [];
const add = (dir, name, W, H, fn, i) => { const p = pal[i % pal.length]; w(`images/${dir}/${name}.svg`, svg(W, H, p[2], fn(W, H, p) + tag(W, H, p[1]))); };

// logos (square-ish)
["ORBIT", "KAPPA", "NOVA", "STUDIO 9", "HALO", "ZENITH"].forEach((n, i) => add("branding", `logo-${i + 1}`, 800, i % 3 === 1 ? 1000 : 800, (W, H, p) =>
  `<rect x="${W * .12}" y="${H * .12}" width="${W * .76}" height="${H * .76}" fill="${p[0]}"/><circle cx="${W / 2}" cy="${H * .42}" r="${W * .17}" fill="${p[1]}"/><rect x="${W * .42}" y="${H * .3}" width="${W * .16}" height="${W * .16}" fill="${p[0]}" transform="rotate(${15 * i} ${W / 2} ${H * .42})"/>${big(n, W, H, p[1] === K ? P : p[1], W * .11, 0.17, 0.78)}`, i));
// case study pieces
["sketchbook", "typography", "palette", "mockup-card", "mockup-bag", "mockup-sign"].forEach((n, i) => add("mockups", n, 1000, 750, (W, H, p) =>
  n === "palette" ? [R, K, P, G, C].map((c, j) => `<rect x="${60 + j * 180}" y="120" width="160" height="440" fill="${c}" stroke="${K}" stroke-width="4"/><text x="${70 + j * 180}" y="600" font-family="monospace" font-size="22" fill="${K}">${c}</text>`).join("")
  : n === "typography" ? big("Aa", W, H, K, 520, .1, .68) + big("Gg Rr", W, H, R, 160, .55, .5) + `<rect x="60" y="640" width="880" height="6" fill="${K}"/>`
  : n === "sketchbook" ? `<g stroke="${K}" stroke-width="4" fill="none">${Array.from({ length: 6 }, (_, j) => `<path d="M${80 + j * 20} ${160 + j * 90} C 300 ${60 + j * 100}, 600 ${380 + j * 30}, 920 ${180 + j * 90}"/>`).join("")}<circle cx="320" cy="360" r="130" stroke="${R}"/></g>`
  : `<rect x="140" y="120" width="720" height="480" rx="12" fill="${p[0]}" stroke="${K}" stroke-width="5"/>${big("BRAND", W, H, p[1] === K ? P : K, 150, .2, .52)}<circle cx="780" cy="500" r="50" fill="${R}"/>`, i));
// posters
[[900, 1200], [900, 1350], [900, 1100], [900, 1260], [900, 1200], [900, 1500]].forEach(([W, H], i) => add("posters", `poster-${i + 1}`, W, H, (W2, H2, p) =>
  shapes(W2, H2, p, 7) + big(["LOUD", "NIGHT", "SOUND", "FORM", "RAW", "FUTURE"][i], W2, H2, p[1], W2 * .26, .05, .94, -90).replace("rotate(-90", "rotate(0") + `<rect x="30" y="30" width="${W2 - 60}" height="${H2 - 60}" fill="none" stroke="${K}" stroke-width="6"/>`, i));
// social
[[1080, 1080], [1080, 1350], [1080, 1080], [1080, 1350], [1080, 1080], [1080, 1920]].forEach(([W, H], i) => add("social-media", `social-${i + 1}`, W, H, (W2, H2, p) =>
  `<circle cx="${W2 * .7}" cy="${H2 * .35}" r="${W2 * .28}" fill="${p[0]}"/>` + big(["SALE", "NEW DROP", "OPEN NOW", "LAUNCH", "JOIN US", "STORY"][i], W2, H2, p[1], W2 * .17, .06, .86) + `<rect x="60" y="60" width="240" height="64" rx="32" fill="${R}"/><text x="90" y="104" font-family="Arial" font-weight="700" font-size="30" fill="#fff">@yourbrand</text>`, i));
// thumbnails 16:9
const thumbs = [["gaming", "EPIC WIN"], ["food", "BEST BITE"], ["entertainment", "SHOCKING"], ["education", "LEARN FAST"], ["documentary", "THE TRUTH"], ["gaming", "NO WAY"], ["food", "5 MIN MEAL"], ["education", "EXPLAINED"]];
thumbs.forEach(([cat, txt], i) => add("thumbnails", `thumb-${i + 1}`, 1280, 720, (W, H, p) =>
  shapes(W, H, p, 8) + `<rect x="0" y="${H * .62}" width="${W}" height="${H * .38}" fill="${K}" opacity=".88"/>` + big(txt, W, H, P, 150, .04, .92) + `<text x="40" y="70" font-family="Arial Black" font-size="34" fill="${K}">${cat.toUpperCase()}</text>`, i));
// experiments
["typography", "photo-manip", "abstract-1", "abstract-2", "glitch", "collage"].forEach((n, i) => add("experiments", n, 900, i % 2 ? 1100 : 900, (W, H, p) =>
  shapes(W, H, p, 14) + big(n.split("-")[0].toUpperCase(), W, H, i % 2 ? R : K, W * .2, .05, .52, i * 8 - 20), i + 2));
// portrait: abstract silhouette w/ red outline (replace with real cutout PNG)
const portrait = (stroke) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800"><g fill="${K}" stroke="${stroke}" stroke-width="14" stroke-linejoin="round"><path d="M300 90c-70 0-115 55-115 130 0 70 40 130 115 130s115-60 115-130c0-75-45-130-115-130z"/><path d="M60 800c0-170 90-290 240-290s240 120 240 290z"/></g><text x="300" y="770" text-anchor="middle" font-family="monospace" font-size="22" fill="${P}">REPLACE: portrait.png</text></svg>`;
w("images/portraits/portrait.svg", portrait(R));
w("images/portraits/portrait-2.svg", portrait(K));
// InsideHost
w("images/insidehost/logo.svg", svg(600, 240, K, `<text x="40" y="150" font-family="Arial Black" font-size="84" fill="${P}">Inside<tspan fill="${R}">Host</tspan></text>`));
w("images/insidehost/preview.svg", svg(1200, 750, P, `<rect width="1200" height="60" fill="${K}"/><circle cx="30" cy="30" r="8" fill="${R}"/><text x="80" y="38" font-family="monospace" font-size="20" fill="${P}">insidehost.in</text><text x="60" y="300" ${font} font-size="190" fill="${K}">INSIDE</text><text x="60" y="470" ${font} font-size="190" fill="${R}">HOST</text><rect x="60" y="540" width="320" height="70" fill="${K}"/><text x="90" y="586" font-family="Arial" font-weight="700" font-size="28" fill="${P}">Visual preview placeholder</text>`));
["agency-1", "agency-2", "agency-3"].forEach((n, i) => add("insidehost", n, 900, 700, (W, H, p) => shapes(W, H, p, 8) + big(["PITCH", "CAMPAIGN", "BRAND KIT"][i], W, H, K, 120, .06, .9), i + 1));
