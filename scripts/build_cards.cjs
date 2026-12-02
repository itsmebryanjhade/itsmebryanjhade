// Builds the README cards in assets/cards/. Edit the content below, then run:
//   npm i --no-save sharp && node scripts/build_cards.cjs
// Screenshots are embedded as base64 JPEGs because GitHub blocks external images inside SVGs.
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "assets", "cards");
const SERIF = "'Iowan Old Style','Palatino Linotype',Palatino,Georgia,serif";
const SANS = "-apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans',Helvetica,Arial,sans-serif";
const MONO = "ui-monospace,SFMono-Regular,'SF Mono',Menlo,Consolas,monospace";

const PROJECTS = [
  {
    title: "Omnave",
    kicker: "SHIPPED · STUDY APP / PWA",
    desc: "Turns your own notes into flashcards, quizzes and summaries. Free and offline, or with AI when you ask.",
    meta: "Next.js · Supabase · IndexedDB · Gemini · Groq",
    link: "omnave.sanx.dev",
    image: "omnave.png",
  },
  {
    title: "OSC Halalan",
    kicker: "CASE STUDY · SCHOOL ELECTION",
    desc: "The web voting system for my school council's election. 800+ students voted with no errors or crashes.",
    meta: "Voter verification · Digital ballots · Live monitoring",
    link: "Read the case study",
    image: "halalan.png",
  },
  {
    title: "PondoPath",
    kicker: "HACKATHON · BUILT SOLO",
    desc: "Turns unpaid invoices, payment promises and upcoming expenses into one 30-day cash plan for small Philippine B2B teams.",
    meta: "Cash plan · Invoice follow-ups · What-if scenarios",
    link: "pondopath.sanx.dev",
    image: "pondopath.png",
  },
  {
    title: "Tapik",
    kicker: "HACKATHON · DAILY CHECK-IN",
    desc: "One tap a day. If you go quiet, Tapik reminds you, then alerts a nearby contact, then family.",
    meta: "Next.js · Supabase · Resend · Tailwind CSS",
    link: "tapik.sanx.dev",
    image: "tapik.png",
  },
];

const STACK = [
  ["LANGUAGES", "TypeScript · JavaScript · Python · SQL · C"],
  ["FRONTEND", "Next.js · React · Tailwind CSS"],
  ["BACKEND & DATA", "Node.js · FastAPI · Supabase · Firebase · SQLite"],
  ["AI", "Anthropic · OpenAI · Gemini · Groq"],
  ["TOOLS", "Git · Vercel · Claude Code · Cursor · VS Code · Linux"],
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// shortcut: wraps by character count, not measured width; fine for these short lines.
function wrap(text, max) {
  const lines = [""];
  for (const word of text.split(" ")) {
    const cur = lines[lines.length - 1];
    if (cur && (cur + " " + word).length > max) lines.push(word);
    else lines[lines.length - 1] = cur ? cur + " " + word : word;
  }
  return lines;
}

const frame = (w, h, body, { title, desc, extraStyle = "" }) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="t d">
<title id="t">${esc(title)}</title><desc id="d">${esc(desc)}</desc>
<style>
.up{opacity:0;animation:up .7s cubic-bezier(.2,.7,.2,1) forwards}
.d1{animation-delay:.1s}.d2{animation-delay:.25s}.d3{animation-delay:.4s}.d4{animation-delay:.55s}.d5{animation-delay:.7s}
.pulse{animation:pulse 2.4s ease-in-out infinite}
@keyframes up{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes pulse{50%{opacity:.3}}
${extraStyle}
@media (prefers-reduced-motion:reduce){*{animation:none!important}.up{opacity:1}}
</style>
<defs>
<linearGradient id="rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset=".4" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#fff" stop-opacity=".03"/></linearGradient>
<radialGradient id="lamp" cx="0.12" cy="0" r="0.9"><stop offset="0" stop-color="#fff" stop-opacity=".07"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
</defs>
<rect x=".75" y=".75" width="${w - 1.5}" height="${h - 1.5}" rx="20" fill="#0c0c0d"/>
<rect x=".75" y=".75" width="${w - 1.5}" height="${h - 1.5}" rx="20" fill="url(#lamp)"/>
<rect x=".75" y=".75" width="${w - 1.5}" height="${h - 1.5}" rx="20" fill="none" stroke="url(#rim)" stroke-width="1.5"/>
${body}
</svg>`;

const label = (x, y, text, anchor = "start", fill = "#85858f") =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${fill}" font-family="${MONO}" font-size="11" letter-spacing="2.2">${esc(text)}</text>`;

function hero() {
  const portrait = fs
    .readFileSync(path.join(ROOT, "assets", "portrait.svg"), "utf8")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<svg [^>]*>/, '<svg x="54" y="64" width="240" height="240" viewBox="0 0 128 128" shape-rendering="crispEdges">');
  // Left: portrait panel. Right: name, one-line intro, then a three-column fact grid.
  // Both sides share the same top (24) and bottom (416) edge.
  const cols = [
    [364, "ROLE", "Frontend Developer", "UI Designer · SanX"],
    [548, "STUDYING", "BS IT · MMDC", "AI-Powered Product Dev"],
    [732, "NOW BUILDING", "SanX Academy LMS", "In progress"],
  ];
  const body = `
<rect x="24.5" y="24.5" width="299" height="391" rx="14" fill="#101012" stroke="#222226"/>
<g class="up d1">${portrait}</g>
<path d="M44 354H304" stroke="#222226"/>
${label(44, 388, "FIG. 01 — SELF")}${label(304, 388, "32 × 32", "end")}
${label(364, 52, "AI-NATIVE FULL-STACK DEVELOPER")}${label(880, 52, "PH · 2026", "end")}
<path d="M364 70H880" stroke="#222226"/>
<text class="up d1" x="361" y="160" fill="#f4f4f5" font-family="${SERIF}" font-size="76" letter-spacing="-1.5">Bryan Jhade</text>
<text class="up d2" x="363" y="236" fill="#8f8f98" font-family="${SERIF}" font-size="76" font-style="italic" letter-spacing="-1.5">B. Ebuan</text>
<text class="up d3" x="364" y="284" fill="#a1a1aa" font-family="${SANS}" font-size="16">Shipping web apps, mobile apps and AI tools.</text>
<path d="M364 330H880" stroke="#222226"/>
<path d="M532 350V412M716 350V412" stroke="#1d1d21"/>
${cols
  .map(([x, k, main, sub], i) => {
    const dot = i === 2 ? `<circle class="pulse" cx="${x + 4}" cy="383" r="4" fill="#4ade80"/>` : "";
    const vx = i === 2 ? x + 15 : x;
    return `<g class="up d${i + 3}">${label(x, 362, k)}${dot}<text x="${vx}" y="388" fill="#f4f4f5" font-family="${SANS}" font-size="15">${esc(main)}</text><text x="${x}" y="410" fill="#85858f" font-family="${SANS}" font-size="13">${esc(sub)}</text></g>`;
  })
  .join("\n")}`;
  return frame(920, 440, body, {
    title: "Bryan Jhade B. Ebuan",
    desc: "AI-native full-stack developer from the Philippines. Frontend Developer and UI Designer at SanX, studying BS IT at MMDC, now building SanX Academy LMS.",
  });
}

function now() {
  const rows = [0, 1, 2]
    .map(
      (i) => `<g class="up d${i + 2}" transform="translate(600 ${104 + i * 30})">
<rect width="16" height="16" rx="5" fill="${i === 0 ? "#f4f4f5" : "#1f1f23"}" stroke="#2a2a2f"/>
<rect x="28" y="5" width="${[180, 140, 200][i]}" height="6" rx="3" fill="#1f1f23"/>
${i === 0 ? `<rect class="fill" x="28" y="5" width="180" height="6" rx="3" fill="#f4f4f5"/>` : ""}
</g>`
    )
    .join("\n");
  const body = `
<circle class="pulse" cx="45" cy="46" r="4" fill="#4ade80"/>${label(58, 50, "CURRENTLY BUILDING")}${label(880, 50, "IN PROGRESS · 2026", "end")}
<path d="M40 70H880" stroke="#222226"/>
<text class="up d1" x="38" y="132" fill="#f4f4f5" font-family="${SERIF}" font-size="46" letter-spacing="-.5">SanX Academy <tspan font-style="italic" fill="#8f8f98">LMS</tspan></text>
<text class="up d2" x="40" y="172" fill="#a1a1aa" font-family="${SANS}" font-size="16">A learning management system for SanX Academy,</text>
<text class="up d2" x="40" y="196" fill="#a1a1aa" font-family="${SANS}" font-size="16">built with the SanX team.</text>
<rect x="580.5" y="88.5" width="299" height="112" rx="14" fill="#0f0f11" stroke="#222226"/>
${rows}`;
  return frame(920, 232, body, {
    title: "Currently building: SanX Academy LMS",
    desc: "A learning management system for SanX Academy, built with the SanX team. In progress.",
    extraStyle: ".fill{transform-box:fill-box;transform-origin:left;animation:fill 4s cubic-bezier(.6,0,.2,1) infinite}@keyframes fill{0%{transform:scaleX(0)}70%,100%{transform:scaleX(1)}}",
  });
}

async function project(p, i) {
  const jpg = await sharp(path.join(ROOT, "assets", p.image)).resize({ width: 880 }).jpeg({ quality: 78, mozjpeg: true }).toBuffer();
  const imgLeft = i % 2 === 1;
  const ix = imgLeft ? 40 : 460;
  const tx = imgLeft ? 508 : 44;
  const lines = wrap(p.desc, 42);
  const body = `
<defs><clipPath id="shot"><rect x="${ix}" y="40" width="420" height="262" rx="12"/></clipPath></defs>
<g class="up d2">
<image href="data:image/jpeg;base64,${jpg.toString("base64")}" x="${ix}" y="40" width="420" height="262" preserveAspectRatio="xMidYMin slice" clip-path="url(#shot)"/>
<rect x="${ix + 0.5}" y="40.5" width="419" height="261" rx="12" fill="none" stroke="#2a2a2f"/>
</g>
<g class="up d1">
<text x="${tx}" y="76" fill="#f4f4f5" font-family="${SERIF}" font-size="15" font-style="italic">${String(i + 1).padStart(2, "0")}</text>
${label(tx + 30, 75, "— " + p.kicker)}
</g>
<text class="up d2" x="${tx - 2}" y="136" fill="#f4f4f5" font-family="${SERIF}" font-size="46" letter-spacing="-.5">${esc(p.title)}</text>
${lines.map((l, n) => `<text class="up d3" x="${tx}" y="${180 + n * 25}" fill="#a1a1aa" font-family="${SANS}" font-size="15.5">${esc(l)}</text>`).join("\n")}
<text class="up d4" x="${tx}" y="276" fill="#85858f" font-family="${MONO}" font-size="11.5">${esc(p.meta)}</text>
<text class="up d5" x="${tx}" y="304" fill="#f4f4f5" font-family="${MONO}" font-size="13">${esc(p.link)} <tspan fill="#85858f">↗</tspan></text>`;
  return frame(920, 342, body, { title: `${p.title}: ${p.kicker.toLowerCase()}`, desc: p.desc });
}

function colophon() {
  const rows = STACK.map(
    ([k, v], i) => `<g class="up d${Math.min(i + 1, 5)}">${label(40, 112 + i * 44, k)}<text x="240" y="113" transform="translate(0 ${i * 44})" fill="#d4d4d8" font-family="${SANS}" font-size="15.5">${esc(v)}</text></g>
${i < STACK.length - 1 ? `<path d="M40 ${130 + i * 44}H880" stroke="#1a1a1d"/>` : ""}`
  ).join("\n");
  const body = `
<text x="38" y="54" fill="#f4f4f5" font-family="${SERIF}" font-size="26">Colophon</text>${label(880, 52, "TOOLS OF THE TRADE", "end")}
<path d="M40 74H880" stroke="#222226"/>
${rows}`;
  return frame(920, 318, body, { title: "Stack", desc: STACK.map(([k, v]) => `${k}: ${v}`).join(". ") });
}

function contact() {
  const body = `
<text class="up d1" x="38" y="96" fill="#f4f4f5" font-family="${SERIF}" font-size="44" letter-spacing="-.5">Let’s build something <tspan font-style="italic" fill="#8f8f98">useful.</tspan></text>
<text class="up d2" x="40" y="138" fill="#a1a1aa" font-family="${SANS}" font-size="16.5">Available for internships and taking on new projects.</text>
<path d="M40 176H880" stroke="#222226"/>
<g class="up d3">${label(40, 210, "BRYANJHADE.E@GMAIL.COM", "start", "#f4f4f5")}${label(880, 210, "BRYANJHADEEBUAN.SANX.DEV", "end")}</g>`;
  return frame(920, 244, body, { title: "Contact", desc: "Available for internships and taking on new projects. Email bryanjhade.e@gmail.com." });
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const out = { "hero.svg": hero(), "now.svg": now(), "stack.svg": colophon(), "contact.svg": contact() };
  for (const [i, p] of PROJECTS.entries()) out[`project-${i + 1}.svg`] = await project(p, i);
  for (const [name, svg] of Object.entries(out)) fs.writeFileSync(path.join(OUT, name), svg);
  console.log("wrote", Object.keys(out).join(", "));
}
if (require.main === module) main();
module.exports = { frame, label, esc, SERIF, SANS, MONO, ROOT };
