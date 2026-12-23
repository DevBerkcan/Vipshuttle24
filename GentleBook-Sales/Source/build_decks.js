/*
 * GentleBook – Sales-Pitchdecks (PptxGenJS)
 *
 *   node build_decks.js            -> alle Decks
 *   node build_decks.js master43   -> nur eine Variante (Schlüssel siehe JOBS)
 *
 * Inhalte basieren ausschließlich auf im Quellcode (Gentle.Book.API / Gentle.Book.UI)
 * und auf der Marketing-Website (gentlebook-website) belegten Funktionen und Preisen.
 * Siehe ../GentleBook-Quellen-und-Faktencheck.md
 */
const pptxgen = require("pptxgenjs");
const fs = require("fs");
const path = require("path");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const Lu = require("react-icons/lu");

const ROOT = path.join(__dirname, "..");
const MOCK = path.join(ROOT, "Assets", "Mockups");
const LOGO = path.join(ROOT, "Assets", "Logos");
const QR = path.join(ROOT, "Assets", "QR-Codes");
const SKILL_THEME = process.env.APPLY_THEME_JS;

// ───────────────────────── Marke ─────────────────────────
const C = {
  ink: "14162B", night: "0B0C1A", white: "FFFFFF", lav: "ECEBF2", soft: "F4F3FB",
  violet: "6355E4", violetLight: "B9B2F7", teal: "17A398", tealLight: "8FE0D6",
  mist: "5B6478", line: "DCDAE8", green: "17A398", red: "E5484D", amber: "D99A00",
};
const THEME = {
  name: "GentleBook",
  headFontFace: "Georgia",
  bodyFontFace: "Arial",
  colors: {
    dk1: C.ink, lt1: C.white, dk2: C.night, lt2: C.lav,
    accent1: C.violet, accent2: C.teal, accent3: "8B80F0", accent4: "5ECFC3", accent5: C.mist, accent6: "C8A24A",
    hlink: C.violet, folHlink: "4A3FC0",
  },
};
const HEAD = "Georgia";
const BODY = "Arial";
const TRIAL_URL = "https://www.gentlebook.de/register";

// ───────────────────────── Helfer ─────────────────────────
function pngSize(file) {
  const b = fs.readFileSync(file);
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
}
const iconCache = {};
async function icon(name, color, size = 256) {
  const key = name + color;
  if (iconCache[key]) return iconCache[key];
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Lu[name], { color: "#" + color, size: String(size) }));
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return (iconCache[key] = "image/png;base64," + buf.toString("base64"));
}
const eur = (n, d = 0) => n.toLocaleString("de-DE", { minimumFractionDigits: d, maximumFractionDigits: d }) + " €";
const num = (n, d = 0) => n.toLocaleString("de-DE", { minimumFractionDigits: d, maximumFractionDigits: d });

// ───────────────────────── Varianten ─────────────────────────
const NOTIF_BASE = {
  wa: { app: "WhatsApp", icon: "LuMessageCircle", color: "1FA855" },
  call: { app: "Telefon", icon: "LuPhoneMissed", color: C.red },
  ig: { app: "Instagram", icon: "LuInstagram", color: "D62976" },
  cal: { app: "Kalender", icon: "LuCalendarX", color: C.violet },
};

const VARIANTS = {
  master: {
    file: "GentleBook-Pitchdeck",
    audience: "Salons & Studios",
    coverKicker: "Online-Terminbuchung für Salons & Studios",
    coverPhone: "phone-linkpage-mila.png",
    notifs: [
      { ...NOTIF_BASE.wa, time: "jetzt", msg: "Hast du morgen um 10 noch was frei?" },
      { ...NOTIF_BASE.call, time: "vor 4 Min.", msg: "2 verpasste Anrufe" },
      { ...NOTIF_BASE.ig, time: "23:04", msg: "Kann ich Samstag noch kommen?" },
      { ...NOTIF_BASE.cal, time: "14:00", msg: "Doppelt vergeben: Lena und Sarah" },
    ],
    pains: [
      ["LuHourglass", "Unterbrechungen mitten in der Behandlung"],
      ["LuMoon", "Anfragen nach Feierabend bleiben liegen"],
      ["LuCalendarX", "Doppelbuchungen und vergessene Termine"],
    ],
    calc: { req: 10, min: 3, days: 22, reqLabel: "Terminanfragen pro Tag" },
    comm: { n: 100, avg: 50, rate: 10 },
    brandPhones: [
      ["phone-linkpage-barber.png", "Barbershop"],
      ["phone-linkpage-beauty.png", "Kosmetikstudio"],
      ["phone-linkpage-mila.png", "Friseursalon"],
    ],
    industry: null,
  },
  friseur: {
    file: "GentleBook-Friseursalon",
    audience: "Friseursalons",
    coverKicker: "Terminbuchung für Friseursalons",
    coverPhone: "phone-linkpage-mila.png",
    notifs: [
      { ...NOTIF_BASE.wa, time: "jetzt", msg: "Hast du Samstag Zeit für Ansatz färben?" },
      { ...NOTIF_BASE.call, time: "vor 3 Min.", msg: "2 verpasste Anrufe – während Balayage" },
      { ...NOTIF_BASE.ig, time: "22:58", msg: "Was kostet Schneiden bei langen Haaren?" },
      { ...NOTIF_BASE.cal, time: "Di 10:00", msg: "Termin vergessen – Strähnen-Slot leer" },
    ],
    pains: [
      ["LuHourglass", "Telefon klingelt, während die Farbe einwirkt"],
      ["LuMessageSquare", "Preisfragen per Chat: „Und bei langen Haaren?“"],
      ["LuPalette", "Farbrezepturen auf Karteikarten und Zetteln"],
    ],
    calc: { req: 12, min: 3, days: 22, reqLabel: "Anfragen pro Tag (Telefon, WhatsApp, DM)" },
    comm: { n: 120, avg: 60, rate: 10 },
    brandPhones: [
      ["phone-linkpage-mila.png", "Friseursalon"],
      ["phone-linkpage-beauty.png", "Hell & elegant"],
      ["phone-linkpage-barber.png", "Gold-Akzent"],
    ],
    industry: "friseur",
    finderQuote: "„Ich weiß nicht, welche Farbe oder welcher Schnitt zu mir passt.“",
  },
  barber: {
    file: "GentleBook-Barber-Friseur",
    audience: "Barbershops & Friseure",
    coverKicker: "Terminbuchung für Barber & Friseure",
    coverPhone: "phone-linkpage-barber.png",
    notifs: [
      { ...NOTIF_BASE.wa, time: "jetzt", msg: "Bro, hast du heute noch nen Slot für nen Fade?" },
      { ...NOTIF_BASE.call, time: "vor 2 Min.", msg: "3 verpasste Anrufe" },
      { ...NOTIF_BASE.ig, time: "22:47", msg: "Morgen 18 Uhr Cut + Bart möglich?" },
      { ...NOTIF_BASE.cal, time: "Sa 11:00", msg: "Doppelt vergeben: Emre hat zwei Kunden" },
    ],
    pains: [
      ["LuScissors", "Telefon klingelt, während du an der Maschine stehst"],
      ["LuUsers", "Volle Bude, keiner weiß, wer als Nächstes dran ist"],
      ["LuMoon", "Abends kommen Anfragen, morgens ist der Slot weg"],
    ],
    calc: { req: 15, min: 2, days: 22, reqLabel: "Anfragen pro Tag (Telefon, DM, WhatsApp)" },
    comm: { n: 200, avg: 30, rate: 10 },
    brandPhones: [
      ["phone-linkpage-barber.png", "Barbershop"],
      ["phone-linkpage-mila.png", "Friseursalon"],
      ["phone-linkpage-tattoo.png", "Dunkles Design"],
    ],
    industry: "barber",
    finderQuote: "„Ich weiß nicht genau, welche Leistung ich buchen soll.“",
  },
  beauty: {
    file: "GentleBook-Beauty-Kosmetik",
    audience: "Kosmetik- & Beautystudios",
    coverKicker: "Terminbuchung für Kosmetik & Beauty",
    coverPhone: "phone-linkpage-beauty.png",
    notifs: [
      { ...NOTIF_BASE.wa, time: "jetzt", msg: "Welche Behandlung ist gut gegen fahle Haut?" },
      { ...NOTIF_BASE.call, time: "vor 6 Min.", msg: "Verpasster Anruf – während Microneedling" },
      { ...NOTIF_BASE.ig, time: "23:12", msg: "Hast du nächste Woche Zeit für Lash Lifting?" },
      { ...NOTIF_BASE.cal, time: "Do 15:00", msg: "Erinnerung vergessen – Termin nicht erschienen" },
    ],
    pains: [
      ["LuHourglass", "Unterbrechungen mitten in der Behandlung"],
      ["LuMessageSquare", "Lange Beratung per Chat, bevor gebucht wird"],
      ["LuClipboardList", "Anamnese & Dokumentation auf Papier"],
    ],
    calc: { req: 8, min: 4, days: 22, reqLabel: "Anfragen pro Tag inkl. Rückfragen" },
    comm: { n: 80, avg: 75, rate: 10 },
    brandPhones: [
      ["phone-linkpage-beauty.png", "Kosmetikstudio"],
      ["phone-linkpage-mila.png", "Markenfarben"],
      ["phone-linkpage-barber.png", "Gold-Akzent"],
    ],
    industry: "beauty",
  },
  tattoo: {
    file: "GentleBook-Tattoo-Piercing",
    audience: "Tattoo- & Piercingstudios",
    coverKicker: "Terminbuchung für Tattoo & Piercing",
    coverPhone: "phone-linkpage-tattoo.png",
    notifs: [
      { ...NOTIF_BASE.ig, time: "jetzt", msg: "Was kostet ein Fineline-Motiv am Unterarm?" },
      { ...NOTIF_BASE.wa, time: "vor 3 Min.", msg: "Ich schick dir mal 6 Referenzbilder …" },
      { ...NOTIF_BASE.call, time: "während Session", msg: "2 verpasste Anrufe" },
      { ...NOTIF_BASE.cal, time: "Fr 12:00", msg: "Termin vergessen – 4 Std. Session leer" },
    ],
    pains: [
      ["LuImage", "Referenzbilder verstreut in DMs und Chats"],
      ["LuHourglass", "Lange Sessions, keine Zeit fürs Telefon"],
      ["LuCalendarX", "Ausfälle bei langen Terminen tun doppelt weh"],
    ],
    calc: { req: 6, min: 8, days: 22, reqLabel: "Anfragen pro Tag (DM, WhatsApp, Mail)" },
    comm: { n: 40, avg: 150, rate: 10 },
    brandPhones: [
      ["phone-linkpage-tattoo.png", "Tattoostudio"],
      ["phone-linkpage-barber.png", "Gold-Akzent"],
      ["phone-linkpage-beauty.png", "Hell & elegant"],
    ],
    industry: "tattoo",
    finderQuote: "„Ich weiß nicht genau, welche Leistung ich buchen soll.“",
  },
};

// ───────────────────────── Deck-Builder ─────────────────────────
async function buildDeck(variantKey, ratio) {
  const v = VARIANTS[variantKey];
  const wide = ratio === "169";
  const pres = new pptxgen();
  pres.layout = wide ? "LAYOUT_WIDE" : "LAYOUT_4x3";
  pres.theme = { headFontFace: HEAD, bodyFontFace: BODY };
  pres.author = "Gentle Group Studios";
  pres.company = "Gentle Group Studios";
  pres.title = `GentleBook – ${v.audience}`;
  pres.subject = "Sales-Präsentation";

  const W = wide ? 13.333 : 10, H = 7.5, M = wide ? 0.7 : 0.55;
  const CW = W - 2 * M;
  const bg = (n) => path.join(MOCK, `bg-${n}-${wide ? "169" : "43"}.png`);
  const mock = (n) => path.join(MOCK, n);

  // ── Layouts
  const footer = (dark) => ({
    text: {
      text: "GentleBook  ·  Dein Studio. Deine Kunden. Deine Marke.",
      options: { x: M, y: H - 0.42, w: 6, h: 0.3, fontSize: 9, color: dark ? "8C8AA8" : "8A90A2", fontFace: BODY, margin: 0 },
    },
  });
  const titlePh = (dark) => ({
    placeholder: {
      options: { name: "title", type: "title", x: M, y: 0.62, w: CW, h: 0.95, fontFace: HEAD, fontSize: wide ? 34 : 32, bold: true, color: dark ? C.white : C.ink, valign: "top", align: "left", margin: 0 },
      text: "",
    },
  });
  const kickerPh = (dark) => ({
    placeholder: {
      options: { name: "kicker", type: "body", x: M, y: 0.32, w: CW, h: 0.3, fontFace: BODY, fontSize: 12, bold: true, color: dark ? C.tealLight : C.violet, charSpacing: 1.5, margin: 0 },
      text: "",
    },
  });
  const sn = (dark) => ({ x: W - M - 0.5, y: H - 0.42, w: 0.5, h: 0.3, fontSize: 9, color: dark ? "8C8AA8" : "8A90A2", fontFace: BODY, align: "right" });
  pres.defineSlideMaster({ title: "GB Inhalt hell", background: { path: bg("light") }, objects: [kickerPh(false), titlePh(false), footer(false)], slideNumber: sn(false) });
  pres.defineSlideMaster({ title: "GB Inhalt soft", background: { path: bg("soft") }, objects: [kickerPh(false), titlePh(false), footer(false)], slideNumber: sn(false) });
  pres.defineSlideMaster({ title: "GB Inhalt dunkel", background: { path: bg("dark") }, objects: [kickerPh(true), titlePh(true), footer(true)], slideNumber: sn(true) });
  pres.defineSlideMaster({ title: "GB Titel", background: { path: bg("dark") }, objects: [] });

  const seen = new Set();
  const sec = (t) => { if (!seen.has(t)) { seen.add(t); pres.addSection({ title: t }); } };
  const add = (master, section, kicker, title) => {
    sec(section);
    const s = pres.addSlide({ masterName: master, sectionTitle: section });
    if (kicker) s.addText(kicker.toUpperCase(), { placeholder: "kicker" });
    if (title) s.addText(title, { placeholder: "title" });
    return s;
  };
  const T = (s, text, o) => s.addText(text, { isTextBox: true, fontFace: BODY, margin: 0, valign: "top", color: C.ink, ...o });
  const shadow = (op = 0.14) => ({ type: "outer", color: C.ink, opacity: op, blur: 14, offset: 5, angle: 90 });
  const card = (s, x, y, w, h, o = {}) =>
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.14, fill: { color: o.fill || C.white }, line: o.line ? { color: o.line, width: o.lineW || 1 } : { type: "none" }, shadow: o.noShadow ? undefined : shadow(o.op), objectName: o.name });
  const fit = (s, file, x, y, w, h, align = "center", extra = {}) => {
    const { w: iw, h: ih } = pngSize(file);
    const r = Math.min(w / iw, h / ih);
    const fw = iw * r, fh = ih * r;
    const fx = align === "left" ? x : align === "right" ? x + w - fw : x + (w - fw) / 2;
    s.addImage({ path: file, x: fx, y: y + (h - fh) / 2, w: fw, h: fh, ...extra });
    return { x: fx, y: y + (h - fh) / 2, w: fw, h: fh };
  };
  const iconDot = async (s, name, x, y, d, bgc, fg, o = {}) => {
    s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: bgc, transparency: o.tr || 0 }, line: { type: "none" } });
    const p = d * 0.26;
    s.addImage({ data: await icon(name, fg), x: x + p, y: y + p, w: d - 2 * p, h: d - 2 * p });
  };
  const pill = (s, text, x, y, o = {}) => {
    const w = o.w || Math.max(0.9, text.length * (o.fs || 12) * 0.0078 + 0.42);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h: o.h || 0.36, rectRadius: 0.18, fill: { color: o.fill || C.soft, transparency: o.tr || 0 }, line: o.line ? { color: o.line, width: 1 } : { type: "none" } });
    T(s, text, { x, y, w, h: o.h || 0.36, fontSize: o.fs || 12, bold: !!o.bold, color: o.color || C.ink, align: "center", valign: "middle" });
    return w;
  };
  const planTag = (s, text, x, y) => pill(s, text, x, y, { fs: 9, h: 0.24, fill: text === "Agency" ? "FDF3D8" : "E4F5F3", color: text === "Agency" ? "8A6400" : "0E6E66", bold: true });

  const SEC = { intro: "Einstieg", prod: "Produkt", value: "Mehrwert", offer: "Angebot", app: "Anhang" };

  // ════════════ 1 · Titel ════════════
  {
    const s = add("GB Titel", SEC.intro);
    s.addImage({ path: path.join(LOGO, "gentlebook-mark-512.png"), x: M, y: 0.5, w: 0.48, h: 0.48 });
    T(s, "GentleBook", { x: M + 0.6, y: 0.53, w: 3, h: 0.42, fontSize: 20, bold: true, color: C.white, valign: "middle" });
    const lw = wide ? 6.0 : 5.2;
    T(s, v.coverKicker.toUpperCase(), { x: M, y: wide ? 2.0 : 1.75, w: lw, h: 0.5, fontSize: 12, bold: true, color: C.tealLight, charSpacing: 1.5 });
    T(s, [
      { text: "Dein Studio.", options: { breakLine: true } },
      { text: "Deine Kunden.", options: { breakLine: true } },
      { text: "Deine Marke.", options: { color: C.violetLight } },
    ], { x: M, y: wide ? 2.45 : 2.2, w: lw, h: 2.4, fontFace: HEAD, fontSize: wide ? 50 : 42, bold: true, color: C.white, lineSpacingMultiple: 0.98 });
    T(s, "Online-Terminbuchung, die dir Zeit zurückgibt.", { x: M, y: wide ? 4.95 : 4.6, w: lw, h: 0.8, fontSize: 20, color: "D6D3F2" });
    let px = M;
    for (const t of ["14 Tage kostenlos", "Keine Provision", "Persönlicher Support"]) px += pill(s, t, px, wide ? 5.9 : 5.6, { fs: 11, fill: C.white, tr: 88, color: C.white, line: "5A5680" }) + 0.14;
    // Geräte
    if (wide) {
      const bw = 5.0, bs = pngSize(mock("browser-dashboard.png"));
      s.addImage({ path: mock("browser-dashboard.png"), x: 7.0, y: 2.2, w: bw, h: bw * bs.h / bs.w });
      fit(s, mock(v.coverPhone), 10.05, 1.0, 2.75, 5.9);
    } else {
      fit(s, mock(v.coverPhone), 6.35, 0.9, 3.2, 6.1);
    }
    T(s, "Demo-Studio mit fiktiven Daten", { x: W - 3.2 - M, y: H - 0.42, w: 3.2, h: 0.3, fontSize: 9, color: "8C8AA8", align: "right" });
    s.addNotes(
`Begrüßung, kurz persönlich vorstellen.

Einstieg: „Ich zeig dir in etwa zehn Minuten, wie ${v.audience} ihre Termine mit GentleBook organisieren – und du sagst mir ehrlich, ob das für dich passt.“

Zum Bild: Links das, was deine Kund:innen sehen – deine eigene Buchungsseite. Rechts dahinter das, was du siehst – dein Dashboard.

Frage zum Start: „Wie vergebt ihr eure Termine aktuell – Telefon, WhatsApp, Instagram oder schon ein System?“

Überleitung: „Lass mich raten, wie dein Alltag manchmal aussieht …“`);
  }

  // ════════════ 2 · Kennst du das? ════════════
  {
    const s = add("GB Inhalt hell", SEC.intro, "Alltag im Studio", "Kennst du das?");
    const nw = wide ? 6.2 : 5.0, nx = M, ny = 1.75, nh = 1.02, gap = 0.2;
    for (let i = 0; i < v.notifs.length; i++) {
      const n = v.notifs[i];
      const y = ny + i * (nh + gap);
      const indent = i % 2 ? 0.3 : 0;
      card(s, nx + indent, y, nw - 0.3, nh, { fill: "FFFFFF", op: 0.12 });
      await iconDot(s, n.icon, nx + indent + 0.2, y + 0.22, 0.58, n.color, "FFFFFF");
      T(s, n.app, { x: nx + indent + 0.95, y: y + 0.17, w: 2.4, h: 0.3, fontSize: 12, bold: true, color: C.mist });
      T(s, n.time, { x: nx + indent + nw - 0.3 - 1.75, y: y + 0.17, w: 1.55, h: 0.3, fontSize: 11, color: C.mist, align: "right" });
      T(s, n.msg, { x: nx + indent + 0.95, y: y + 0.45, w: nw - 1.5, h: 0.48, fontSize: 15, color: C.ink, fit: "shrink" });
    }
    const rx = nx + nw + (wide ? 0.6 : 0.3), rw = W - M - rx;
    for (let i = 0; i < v.pains.length; i++) {
      const [ic, t] = v.pains[i];
      const y = 1.95 + i * 1.45;
      await iconDot(s, ic, rx, y, 0.6, C.soft, C.violet);
      T(s, t, { x: rx, y: y + 0.72, w: rw, h: 0.65, fontSize: 16, bold: true, color: C.ink });
    }
    s.addNotes(
`Nicht vorlesen – die Benachrichtigungen sprechen für sich. Kurz Pause lassen.

Fragen (eine reicht):
• „Wie viele Terminanfragen bekommst du täglich über WhatsApp oder Instagram?“
• „Wie oft wirst du während einer Behandlung unterbrochen?“
• „Was passiert bei dir, wenn jemand abends um 23 Uhr buchen möchte?“

Zuhören, die Antwort merken – die Zahlen nutzt du auf der nächsten Folie.

Überleitung: „Lass uns mal grob rechnen, was dich das eigentlich an Zeit kostet.“`);
  }

  // ════════════ 3 · Was kostet die manuelle Verwaltung ════════════
  {
    const { req, min, days, reqLabel } = v.calc;
    const totalMin = req * min * days, hM = totalMin / 60, hY = hM * 12;
    const fmtH = (h) => num(h, Number.isInteger(Math.round(h * 10) / 10) ? 0 : 1);
    const s = add("GB Inhalt hell", SEC.intro, "Beispielrechnung", "Was dich Termine kosten");
    const items = [[String(req), reqLabel], [String(min), "Minuten pro Anfrage"], [String(days), "Arbeitstage im Monat"]];
    const bw = wide ? 3.2 : 2.55, gx = wide ? 0.62 : 0.45, by = 1.85;
    for (let i = 0; i < 3; i++) {
      const x = M + i * (bw + gx);
      card(s, x, by, bw, 1.45, { fill: C.soft, noShadow: true });
      T(s, items[i][0], { x: x + 0.25, y: by + 0.15, w: bw - 0.5, h: 0.75, fontFace: HEAD, fontSize: 40, bold: true, color: C.ink });
      T(s, items[i][1], { x: x + 0.25, y: by + 0.88, w: bw - 0.4, h: 0.5, fontSize: 13, color: C.mist, fit: "shrink" });
      if (i < 2) T(s, "×", { x: x + bw, y: by + 0.4, w: gx, h: 0.6, fontSize: 26, color: C.violet, align: "center", bold: true });
    }
    const ry = 3.75;
    T(s, "=", { x: M, y: ry + 0.2, w: 0.4, h: 0.8, fontSize: 34, color: C.violet, bold: true });
    T(s, [{ text: fmtH(hM), options: { fontSize: 64 } }, { text: " Std.", options: { fontSize: 30 } }], { x: M + 0.5, y: ry, w: wide ? 4.3 : 3.6, h: 1.25, fontFace: HEAD, bold: true, color: C.violet });
    T(s, "pro Monat", { x: M + 0.55, y: ry + 1.25, w: 3, h: 0.4, fontSize: 18, color: C.ink });
    const x2 = M + (wide ? 5.4 : 4.4);
    T(s, [{ text: num(Math.round(hY)), options: { fontSize: 64 } }, { text: " Std.", options: { fontSize: 30 } }], { x: x2, y: ry, w: wide ? 4.8 : 4.2, h: 1.25, fontFace: HEAD, bold: true, color: C.teal });
    T(s, `pro Jahr – rund ${num(Math.round(hY / 40))} volle Arbeitswochen*`, { x: x2 + 0.05, y: ry + 1.25, w: wide ? 6 : 4.6, h: 0.4, fontSize: 18, color: C.ink });
    T(s, `${req} × ${min} Min. × ${days} Tage = ${num(totalMin)} Min. = ${fmtH(hM)} Std. pro Monat, × 12 ≈ ${num(Math.round(hY))} Std. pro Jahr.  *bei 40 Std. pro Woche.  Beispielrechnung mit angenommenen Werten – setz gern deine eigenen Zahlen ein. GentleBook nimmt dir einen Teil dieser Arbeit ab; wie viel, hängt von deinem Betrieb ab.`,
      { x: M, y: 5.95, w: CW, h: 0.75, fontSize: 11, color: C.mist });
    s.addNotes(
`Rechnung gemeinsam durchgehen – am besten mit den Zahlen, die der Kunde gerade genannt hat (Werte im Kopf neu rechnen: Anfragen × Minuten × Arbeitstage ÷ 60).

Formel hier: ${req} Anfragen × ${min} Minuten × ${days} Tage = ${num(totalMin)} Minuten ≈ ${fmtH(hM)} Stunden im Monat, rund ${num(Math.round(hY))} Stunden im Jahr.

Wichtig: Keine Ersparnis versprechen. Formulierung: „Nicht alles davon fällt weg – Telefonate wird es weiter geben. Aber jede Buchung, die online reinkommt, musst du nicht mehr selbst eintragen.“

Frage: „Wie viel Zeit verbringst du momentan pro Woche mit Terminverwaltung?“

Überleitung: „Und genau da setzt GentleBook an.“`);
  }

  // ════════════ 4 · Die Lösung ════════════
  {
    const s = add("GB Inhalt dunkel", SEC.prod, "Die Lösung", "Du arbeitest. GentleBook bucht.");
    const steps = [
      ["LuSmartphone", "Kund:in öffnet", "deinen Link"],
      ["LuSparkles", "Leistung", "wählen"],
      ["LuUser", "Mitarbeiter:in", "wählen"],
      ["LuCalendarCheck", "Freien Termin", "wählen"],
      ["LuMailCheck", "Bestätigung", "per E-Mail"],
    ];
    const n = steps.length, d = wide ? 1.15 : 0.98;
    const span = CW - d, step = span / (n - 1), cy = 2.75;
    s.addShape(pres.shapes.LINE, { x: M + d / 2, y: cy + d / 2, w: span, h: 0, line: { color: "4D4A78", width: 2, dashType: "dash" } });
    for (let i = 0; i < n; i++) {
      const x = M + i * step;
      await iconDot(s, steps[i][0], x, cy, d, i === n - 1 ? C.teal : C.violet, "FFFFFF");
      T(s, [{ text: steps[i][1], options: { breakLine: true, bold: true } }, { text: steps[i][2] }], { x: x - 0.45, y: cy + d + 0.18, w: d + 0.9, h: 0.8, fontSize: 15, color: C.white, align: "center" });
    }
    const chips = ["Rund um die Uhr buchbar", "Freie Zeiten werden live geprüft", "Keine App nötig – läuft im Browser"];
    const cw = (CW - 0.5) / 3;
    for (let i = 0; i < 3; i++) {
      const x = M + i * (cw + 0.25);
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 5.15, w: cw, h: 0.95, rectRadius: 0.14, fill: { color: C.white, transparency: 92 }, line: { color: "3E3B66", width: 1 } });
      await iconDot(s, "LuCircleCheck", x + 0.18, 5.38, 0.5, C.teal, C.white, { tr: 0 });
      T(s, chips[i], { x: x + 0.8, y: 5.15, w: cw - 0.95, h: 0.95, fontSize: 14, color: C.white, valign: "middle", bold: true });
    }
    s.addNotes(
`Kernbotschaft: „Du arbeitest – GentleBook nimmt die Termine an.“

Ablauf kurz zeigen: Kund:in klickt deinen Link (Instagram-Bio, Website, Google-Profil oder QR-Code an der Theke), wählt Leistung, Mitarbeiter:in und eine freie Zeit – und bekommt sofort eine Bestätigung per E-Mail.

Wichtig für den Kunden: Es werden nur Zeiten angeboten, die wirklich frei sind – Arbeitszeiten, Pausen, Abwesenheiten und bestehende Termine sind berücksichtigt. Deine Kund:innen brauchen keine App.

Telefonische Buchungen bleiben möglich – du trägst sie einfach selbst ein.

Überleitung: „Ich zeig dir, wie das auf dem Handy deiner Kund:innen aussieht.“`);
  }

  // ════════════ 5 · So einfach buchen ════════════
  {
    const s = add("GB Inhalt soft", SEC.prod, "Echte Screens aus GentleBook", "So einfach buchen deine Kunden");
    let px = M;
    T(s, "Dein Link in:", { x: px, y: 1.6, w: 1.2, h: 0.36, fontSize: 12, color: C.mist, valign: "middle" });
    px += 1.2;
    for (const t of ["Instagram-Bio", "Website", "Google-Profil", "QR-Code"]) px += pill(s, t, px, 1.6, { fs: 12, fill: C.white, line: C.line }) + 0.12;
    const phones = [["phone-step1-service.png", "1  Leistung"], ["phone-step2-staff.png", "2  Fachkraft"], ["phone-step3-time.png", "3  Datum & Uhrzeit"], ["phone-step4-confirmed.png", "4  Bestätigt"]];
    const pw = CW / 4, ph = H - 2.15 - 0.95;
    for (let i = 0; i < 4; i++) {
      const b = fit(s, mock(phones[i][0]), M + i * pw, 2.05, pw, ph);
      T(s, phones[i][1], { x: M + i * pw, y: 2.05 + ph + 0.05, w: pw, h: 0.35, fontSize: 14, bold: true, color: C.ink, align: "center" });
    }
    s.addNotes(
`Live-Demo-Moment: Wenn Internet da ist, Buchungsseite eines Demo-Studios auf dem iPad öffnen und einmal selbst durchklicken lassen. Ansonsten diese Screens zeigen.

1 Leistung wählen – mit Dauer und Preis.
2 Wunsch-Mitarbeiter:in wählen (oder egal wer).
3 Datum und Uhrzeit – nur freie Zeiten werden angezeigt. Ist ein Tag voll, kann man sich auf die Warteliste setzen.
4 Fertig: Bestätigung mit Buchungsnummer, Kalender-Export (Google/iCal) und Storno-Link.

Gezahlt wird wie gewohnt vor Ort – GentleBook wickelt keine Zahlungen ab.

Frage: „Würden deine Stammkunden das nutzen – oder lieber weiter anrufen?“ (Beides geht.)

Überleitung: „Und so sieht es auf deiner Seite aus.“`);
  }

  // ════════════ 6 · Dashboard ════════════
  {
    const s = add("GB Inhalt hell", SEC.prod, "Dein Dashboard", "Dein ganzes Studio auf einen Blick");
    const iw = wide ? 8.3 : 6.25;
    const b = fit(s, mock("browser-dashboard.png"), M - 0.25, 1.55, iw, H - 1.55 - 0.55, "left");
    const rx = M - 0.25 + iw + 0.15, rw = W - M - rx;
    const pts = [
      ["LuTrendingUp", "Buchungen & Umsatz", "des Monats – mit Vergleich zum Vormonat"],
      ["LuListChecks", "Heute im Studio", "alle Termine mit Status, Preis und Besuchszahl"],
      ["LuLink", "Dein Buchungslink", "mit einem Klick kopieren und teilen"],
      ["LuUsers", "Team & Kalender", "Arbeitszeiten, Abwesenheiten, Sperrzeiten"],
    ];
    for (let i = 0; i < pts.length; i++) {
      const y = 1.75 + i * 1.22;
      await iconDot(s, pts[i][0], rx, y, 0.46, C.soft, C.violet);
      T(s, [{ text: pts[i][1], options: { bold: true, breakLine: true } }, { text: pts[i][2], options: { color: C.mist, fontSize: 12 } }], { x: rx + 0.58, y: y - 0.02, w: rw - 0.58, h: 1.1, fontSize: 14, color: C.ink });
    }
    s.addNotes(
`Das ist das echte Admin-Dashboard (Demo-Studio mit fiktiven Daten).

Oben: Buchungen und Umsatz des Monats, Kundenzahl. Darunter: was heute ansteht – mit Status (erledigt, ausstehend, storniert) und wie oft die Kundin schon da war.

Daneben: Kalender (Monat, Woche, Tag, Liste), Mitarbeiter:innen mit eigenen Arbeitszeiten, Abwesenheiten und Sperrzeiten. Mitarbeiter:innen können einen eigenen Login bekommen und sehen ihre Termine.

Läuft im Browser – auf Laptop, Tablet oder Handy, ohne Installation.

Live-Demo: Wenn möglich hier kurz ins Demo-Dashboard wechseln und den Kalender zeigen.

Frage: „Wer kümmert sich bei euch heute um den Terminkalender?“`);
  }

  // ════════════ 7 · Automatisierung ════════════
  {
    const s = add("GB Inhalt hell", SEC.prod, "Automatisch erledigt", "Weniger Verwaltung pro Termin");
    const steps = [
      ["LuSmartphone", "Buchung", "Kund:in bucht online – auch nachts", null],
      ["LuMailCheck", "Bestätigung", "Sofort per E-Mail, mit Kalender-Export", null],
      ["LuBell", "Erinnerung", "Per E-Mail am Tag vor dem Termin", null],
      ["LuNotebookPen", "Termin", "Historie & Notizen der Kund:in griffbereit", null],
      ["LuStar", "Danach", "Pflegehinweise & Bitte um Bewertung", "Bewertung: Agency"],
    ];
    const n = steps.length, colW = CW / n, cy = 1.85, d = 0.78;
    s.addShape(pres.shapes.LINE, { x: M + colW / 2, y: cy + d / 2, w: CW - colW, h: 0, line: { color: C.line, width: 2 } });
    for (let i = 0; i < n; i++) {
      const cx = M + i * colW;
      await iconDot(s, steps[i][0], cx + (colW - d) / 2, cy, d, i === 0 ? C.violet : C.white, i === 0 ? C.white : C.violet);
      if (i) s.addShape(pres.shapes.OVAL, { x: cx + (colW - d) / 2, y: cy, w: d, h: d, fill: { type: "none" }, line: { color: C.violet, width: 1.5 } });
      T(s, steps[i][1], { x: cx, y: cy + d + 0.15, w: colW, h: 0.35, fontSize: 16, bold: true, align: "center" });
      T(s, steps[i][2], { x: cx + 0.08, y: cy + d + 0.52, w: colW - 0.16, h: 0.8, fontSize: 12.5, color: C.mist, align: "center" });
      if (steps[i][3]) planTag(s, steps[i][3], cx + (colW - 1.35) / 2, cy + d + 1.35);
    }
    const by = 4.75, bw2 = (CW - 0.3) / 2;
    const extras = [
      ["LuRepeat", "Absage? Die Warteliste rückt nach.", "Wird ein Termin frei, bekommt die nächste Person auf der Warteliste automatisch Bescheid."],
      ["LuCalendarX", "Kund:innen stornieren selbst.", "Über den persönlichen Link aus der Bestätigung – innerhalb der Frist, die du festlegst."],
    ];
    for (let i = 0; i < 2; i++) {
      const x = M + i * (bw2 + 0.3);
      card(s, x, by, bw2, 1.55, { fill: C.soft, noShadow: true });
      await iconDot(s, extras[i][0], x + 0.25, by + 0.28, 0.55, C.white, C.teal);
      T(s, [{ text: extras[i][1], options: { bold: true, breakLine: true, fontSize: 15 } }, { text: extras[i][2], options: { fontSize: 12.5, color: C.mist } }], { x: x + 0.95, y: by + 0.22, w: bw2 - 1.15, h: 1.25, color: C.ink });
    }
    s.addNotes(
`Entlang eines Termins zeigen, was automatisch passiert:
• Buchung online, rund um die Uhr.
• Bestätigung sofort per E-Mail – mit Kalender-Export.
• Erinnerung per E-Mail am Tag vor dem Termin (morgens). Hinweis: Erinnerungen laufen per E-Mail, nicht per SMS oder WhatsApp.
• Beim Termin: Historie und Notizen zur Kundin.
• Danach: Pflegehinweise per E-Mail, wenn du sie bei der Leistung hinterlegst. Im Agency-Paket zusätzlich automatische Bewertungsanfrage.

Plus: Warteliste rückt bei Absagen nach, Kund:innen stornieren selbst über ihren Link – innerhalb deiner Stornofrist.

Frage: „Wie oft passiert es dir, dass jemand einfach nicht kommt?“

Überleitung: „Termine sind das eine – Stammkunden das andere.“`);
  }

  // ════════════ 8 · Kundenbindung ════════════
  {
    const s = add("GB Inhalt soft", SEC.value, "Kundenbindung", "Kund:innen, die wiederkommen");
    const pw = wide ? 3.6 : 3.0;
    fit(s, mock("phone-studio-pass.png"), M - 0.2, 1.65, pw, H - 1.65 - 0.55);
    const rx = M - 0.2 + pw + 0.25, rw = W - M - rx;
    const rows = [
      ["LuSmartphone", "Studio-Pass für jede Kundin", "Nächster Termin, „Wie immer buchen“ mit einem Tipp, Route & Anruf", "alle Pakete"],
      ["LuStamp", "Stempelpass & Treuepunkte", "z. B. nach 10 Besuchen automatisch ein 15-€-Gutschein", "Agency"],
      ["LuGift", "Gutscheine & 10er-Karten", "als PDF per E-Mail – Wert, Sitzungen oder Rabatt", "Agency"],
      ["LuHeartHandshake", "Empfehlungen & Erinnerungen", "Empfehlungscode und E-Mail, wenn der nächste Termin fällig ist", "ab Pro"],
    ];
    for (let i = 0; i < rows.length; i++) {
      const y = 1.7 + i * 1.18;
      card(s, rx, y, rw, 1.02, { fill: C.white, op: 0.08 });
      await iconDot(s, rows[i][0], rx + 0.2, y + 0.22, 0.58, C.soft, C.violet);
      T(s, rows[i][1], { x: rx + 0.95, y: y + 0.14, w: rw - 2.2, h: 0.36, fontSize: 15, bold: true });
      T(s, rows[i][2], { x: rx + 0.95, y: y + 0.5, w: rw - 1.1, h: 0.48, fontSize: 12, color: C.mist });
      planTag(s, rows[i][3], rx + rw - 1.12, y + 0.16);
    }
    s.addNotes(
`Das ist der Studio-Pass – eine persönliche Seite für jede Kundin, ohne App und ohne Passwort.
Sie sieht ihren nächsten Termin, kann mit einem Tipp „wie immer“ buchen, die Route öffnen oder anrufen.

Im Agency-Paket kommt der digitale Stempelpass dazu (z. B. nach 10 Besuchen ein Gutschein – das stellst du selbst ein), Treuepunkte und Gutscheine/10er-Karten als PDF. Ab Pro: Empfehlungsprogramm („Freunde einladen“) und „Kunden erinnern“ – eine E-Mail, wenn der nächste Termin fällig ist (nur mit Einwilligung der Kundin, Double-Opt-in).

Gutscheine werden aktuell vom Team bei der Buchung eingelöst, nicht im Online-Checkout.

Frage: „Was machst du heute, damit Kund:innen wiederkommen?“`);
  }

  // ════════════ 9 · Deine Marke ════════════
  {
    const s = add("GB Inhalt hell", SEC.value, "Individualisierung", "Deine eigene digitale Marke");
    const n = v.brandPhones.length, pw = (wide ? 8.4 : 6.2) / n, ph = H - 1.6 - 0.9;
    for (let i = 0; i < n; i++) {
      const bb = fit(s, mock(v.brandPhones[i][0]), M - 0.15 + i * pw, 1.6, pw, ph - 0.2);
      T(s, v.brandPhones[i][1], { x: M - 0.15 + i * pw, y: bb.y + bb.h + 0.1, w: pw, h: 0.3, fontSize: 13, bold: true, align: "center" });
      T(s, "Demobeispiel", { x: M - 0.15 + i * pw, y: bb.y + bb.h + 0.4, w: pw, h: 0.25, fontSize: 10, color: C.mist, align: "center" });
    }
    const rx = M - 0.15 + n * pw + 0.2, rw = W - M - rx;
    const feats = [["LuPalette", "Logo & Farben"], ["LuLayers", "16 Designvorlagen"], ["LuInstagram", "Link-Seite für Instagram & TikTok"], ["LuQrCode", "QR-Code für Theke & Flyer"], ["LuGlobe", "Eigene Domain (Agency)"]];
    for (let i = 0; i < feats.length; i++) {
      const y = 1.75 + i * 0.95;
      await iconDot(s, feats[i][0], rx, y, 0.5, C.soft, C.violet);
      T(s, feats[i][1], { x: rx + 0.62, y, w: rw - 0.62, h: 0.5, fontSize: 14, bold: true, valign: "middle" });
    }
    s.addNotes(
`Drei Demo-Studios, alle mit GentleBook gebaut – fiktive Namen, echte Vorlagen aus dem System.

Deine Kund:innen sehen deinen Namen, dein Logo, deine Farben – „Powered by GentleBook“ steht nur klein unten. Es gibt 16 Designvorlagen (Starter 9, Pro 14, Agency alle), dazu eine Link-Seite mit Instagram, WhatsApp und Route – perfekt für die Bio – und einen QR-Code zum Ausdrucken.

Ab Pro kann GentleBook Farben, Logo und Leistungen von deiner bestehenden Website übernehmen (Brand-Import). Eigene Domain gibt es im Agency-Paket; die Einrichtung begleiten wir persönlich.

Frage: „Wo sollen deine Kund:innen später buchen – Instagram, Website, Google?“`);
  }

  // ════════════ 9b · Branchenfolie (Varianten) ════════════
  if (v.industry) await industrySlide(v.industry, true);

  async function industrySlide(kind, main) {
    const cfg = {
      friseur: {
        kicker: "Für Friseursalons", title: "Gemacht für Schnitt & Farbe",
        imgs: ["phone-step1-service.png", "phone-step2-staff.png"],
        caps: ["Leistungen mit Preis", "Wunsch-Stylist:in"],
        rows: [
          ["LuScissors", "Preise nach Haarlänge", "Kurz, mittel, lang – Kund:innen wählen selbst, der Preis passt.", "alle Pakete"],
          ["LuPalette", "Farbrezepturen", "Farbformeln pro Kund:in speichern und beim nächsten Termin abrufen.", "ab Pro"],
          ["LuUser", "Wunsch-Stylist:in", "Kund:innen buchen gezielt bei ihrer Friseurin – mit eigenem Kalender.", "alle Pakete"],
          ["LuBell", "Kunden erinnern", "E-Mail, wenn der nächste Schnitt oder Ansatz fällig ist (mit Einwilligung).", "ab Pro"],
        ],
      },
      barber: {
        kicker: "Für Barbershops & Friseure", title: "Für Fades, Farbe & volle Läden",
        imgs: ["phone-walkin.png", "phone-walkin-ticket.png"],
        caps: ["Walk-in-Liste", "Live-Ticket mit Wartezeit"],
        rows: [
          ["LuUsers", "Walk-in-Liste", "Ohne Termin online oder am Tablet eintragen – mit Live-Wartezeit.", "Barbershop"],
          ["LuScissors", "Preise nach Haarlänge", "Kurz, mittel, lang – Kund:innen wählen selbst, der Preis passt.", "Friseur"],
          ["LuPalette", "Farbrezepturen", "Farbformeln pro Kund:in speichern und wiederverwenden.", "Friseur · ab Pro"],
          ["LuClock", "Kurze Slots, volle Auslastung", "Eigene Dauer je Leistung, Kalender je Mitarbeiter:in.", "alle Pakete"],
        ],
      },
      beauty: {
        kicker: "Für Kosmetik- & Beautystudios", title: "Behandlungen mit Verantwortung",
        imgs: ["phone-service-finder.png", "phone-linkpage-beauty.png"],
        caps: ["Service-Finder", "Buchungsseite"],
        rows: [
          ["LuShieldCheck", "NiSV-Dokumentation", "Fachkunde, Gerätebuch und Protokolle mit Unterschrift – digital archiviert.", "ab Pro"],
          ["LuClipboardList", "Digitale Anamnesebögen", "Formulare vor dem Termin – mit automatischer Erinnerung.", "Agency"],
          ["LuUserCheck", "Gesundheitsfragen", "Kritische Antworten stoppen die Online-Buchung bis zur Rücksprache.", "alle Pakete"],
          ["LuLayers", "Behandlungspakete", "Pakete mit Folgeterminen und persönlichem Buchungslink.", "ab Pro"],
        ],
      },
      tattoo: {
        kicker: "Für Tattoo- & Piercingstudios", title: "Ideen, Artists, lange Sessions",
        imgs: ["phone-tattoo-request.png", "phone-linkpage-tattoo.png"],
        caps: ["Tattoo-Anfrage", "Link-Seite"],
        rows: [
          ["LuImage", "Anfragen mit Referenzbildern", "Körperstelle, Größe, Stil, Artist und bis zu 5 Bilder an einem Ort.", "Tattoo"],
          ["LuUserCheck", "Altersbestätigung", "Bei Leistungen mit Mindestalter bestätigen Kund:innen ihr Alter.", "alle Pakete"],
          ["LuUsers", "Termine pro Artist", "Eigener Kalender, eigene Leistungen und Arbeitszeiten je Artist.", "alle Pakete"],
          ["LuClipboardList", "Einwilligung & Anamnese digital", "Formulare vor dem Termin – mit automatischer Erinnerung.", "Agency"],
        ],
      },
    }[kind];
    const s = add("GB Inhalt soft", main ? SEC.value : SEC.app, cfg.kicker, cfg.title);
    const pw = wide ? 2.75 : 2.15;
    for (let i = 0; i < 2; i++) {
      fit(s, mock(cfg.imgs[i]), M - 0.15 + i * pw, 1.6, pw, H - 1.6 - 1.05);
      T(s, cfg.caps[i], { x: M - 0.15 + i * pw, y: H - 1.02, w: pw, h: 0.45, fontSize: 11, bold: true, align: "center" });
    }
    const rx = M - 0.15 + 2 * pw + 0.25, rw = W - M - rx;
    for (let i = 0; i < cfg.rows.length; i++) {
      const y = 1.65 + i * 1.27;
      await iconDot(s, cfg.rows[i][0], rx, y + 0.05, 0.52, C.white, C.violet);
      T(s, cfg.rows[i][1], { x: rx + 0.68, y, w: rw - 0.68, h: 0.34, fontSize: 15, bold: true });
      T(s, cfg.rows[i][2], { x: rx + 0.68, y: y + 0.36, w: rw - 0.68, h: 0.55, fontSize: 12.5, color: C.mist });
      planTag(s, cfg.rows[i][3], rx + 0.68, y + 0.86);
    }
    const notes = {
      friseur: `Preise nach Haarlänge: Kund:innen wählen kurz/mittel/lang, der Preis passt automatisch – keine Preisfragen mehr im Chat.
Farbrezepturen (ab Pro): Formel, Einwirkzeit und Notizen pro Kundin speichern und beim nächsten Termin abrufen.
Wunsch-Stylist:in: jede Friseurin mit eigenem Kalender, Arbeitszeiten und Leistungen.
„Kunden erinnern“ (ab Pro): E-Mail, wenn der nächste Schnitt oder Ansatz fällig ist – nur mit Double-Opt-in.
Hinweis: Die Screens zeigen das Demo-Studio „Studio Mila“ mit fiktiven Daten.
Frage: „Wie viele eurer Kundinnen kommen regelmäßig – und wer erinnert sie heute an den nächsten Termin?“`,
      barber: `Walk-in-Liste: Kunden tragen sich per Link oder am Tablet im Laden ein und sehen live ihre Position und Wartezeit. Du rufst sie im Admin auf. Im Laden-Tablet-Modus direkt zeigen, wenn möglich.
Für Friseure: Preise nach Haarlänge (kurz/mittel/lang) und Farbrezepturen pro Kundin (ab Pro).
Frage: „Wie viel Prozent eurer Kunden kommen ohne Termin?“`,
      beauty: `NiSV: Wer mit Laser/IPL, HF, Ultraschall oder EMS arbeitet, kann Fachkunde-Nachweise, Gerätebuch und Protokolle mit Unterschrift in GentleBook führen – gebucht werden können solche Leistungen nur bei Mitarbeiterinnen mit gültiger Fachkunde. (Hinweis: GentleBook stellt die Dokumentation technisch bereit, die rechtliche Verantwortung bleibt beim Studio.)
Anamnesebögen digital (Agency), Gesundheitsfragen, die bei kritischen Antworten die Online-Buchung stoppen, Mindestabstand zwischen Behandlungen und Behandlungspakete (ab Pro).
Frage: „Wie dokumentiert ihr heute Beratung und Einwilligung?“`,
      tattoo: `Anfrageformular statt DM-Chaos: Körperstelle, Größe, Stil, Wunsch-Artist und Referenzbilder. Das Studio antwortet mit Preisrahmen und Terminvorschlag. Bilder sieht nur das Studio, abgeschlossene Anfragen werden nach spätestens 6 Monaten gelöscht.
Altersbestätigung über Mindestalter je Leistung. Einwilligungs-/Anamneseformulare digital (Agency).
Ehrlich bleiben: Online-Anzahlungen gibt es aktuell nicht – Zahlungen laufen weiter über euch.
Frage: „Wie viele Anfragen bekommt ihr pro Woche – und wie viele davon werden ein Termin?“`,
    }[kind];
    s.addNotes(notes);
  }

  // ════════════ 10 · Intelligente Funktionen ════════════
  {
    const s = add("GB Inhalt hell", SEC.value, "Künstliche Intelligenz – sinnvoll eingesetzt", "Wenn Kund:innen unsicher sind");
    const pw = wide ? 3.6 : 3.0;
    fit(s, mock("phone-service-finder.png"), M - 0.2, 1.65, pw, H - 1.65 - 0.55);
    const rx = M - 0.2 + pw + 0.25, rw = W - M - rx;
    card(s, rx, 1.65, rw, 1.15, { fill: C.soft, noShadow: true });
    T(s, v.finderQuote || "„Ich weiß nicht, welche Behandlung zu meiner Haut passt.“", { x: rx + 0.3, y: 1.75, w: rw - 0.6, h: 0.95, fontFace: HEAD, fontSize: 18, italic: true, color: C.ink, valign: "middle" });
    T(s, "Der Service-Finder fragt kurz nach und schlägt passende Leistungen aus deinem Angebot vor – mit Preis, Dauer und direkter Buchung.", { x: rx, y: 3.0, w: rw, h: 0.95, fontSize: 15, color: C.ink });
    const ai = [
      ["LuWandSparkles", "Brand-Import", "übernimmt Farben, Logo & Leistungen von deiner Website", "ab Pro"],
      ["LuMail", "Texte für „Kunden erinnern“", "KI schreibt Betreff und Einleitung – ohne Kundendaten", "ab Pro"],
      ["LuBot", "KI-Erklärungen & Chat-Assistent", "im Finder und auf deiner Buchungsseite", "Agency"],
    ];
    for (let i = 0; i < ai.length; i++) {
      const y = 4.05 + i * 0.78;
      await iconDot(s, ai[i][0], rx, y, 0.44, C.soft, C.violet);
      T(s, [{ text: ai[i][1] + "  ", options: { bold: true } }, { text: ai[i][2], options: { color: C.mist } }], { x: rx + 0.56, y: y - 0.03, w: rw - 1.7, h: 0.6, fontSize: 12.5 });
      planTag(s, ai[i][3], rx + rw - 0.98, y + 0.08);
    }
    T(s, "Vorschläge sind Empfehlungen – verbindlich bleibt dein Angebot. Keine medizinische Beratung. KI-Funktionen nutzen ein monatliches KI-Kontingent; ist es aufgebraucht, laufen Finder und Chat automatisch ohne KI weiter. Im Test nicht enthalten.", { x: rx, y: H - 1.05, w: rw, h: 0.6, fontSize: 10, color: C.mist, valign: "bottom" });
    s.addNotes(
`Situation: Eine Kundin weiß nicht, welche Behandlung passt – und schreibt dir deshalb lange Chats.

Der Service-Finder (ab Pro) stellt ein paar Fragen bzw. nimmt eine kurze Beschreibung entgegen und schlägt passende Leistungen aus deinem eigenen Angebot vor – inklusive Preis, Dauer und direkter Buchung. Im Pro-Paket regelbasiert, im Agency-Paket mit echten KI-Erklärungen.

Weitere KI-Helfer: Brand-Import (ab Pro), KI-Texte für „Kunden erinnern“ (ab Pro), Chat-Assistent auf der Buchungsseite und KI-Kurzprofile fürs Team (Agency). Für Kosmetik: Diktat und Kurz-Zusammenfassung der Kundenakte (ab Pro).

Keine großen Versprechen: „Die KI ersetzt keine Beratung – sie hilft, schneller zum passenden Termin zu kommen.“
Hinweis: Im 14-Tage-Test sind KI-Funktionen nicht enthalten.

KI-Kontingent: Jedes Studio hat ein monatliches KI-Kontingent, das sich zum Monatsanfang erneuert. Für den normalen Studioalltag reicht es gut. Ist es aufgebraucht, laufen Service-Finder, Chat und KI-Texte automatisch ohne KI weiter (regelbasiert bzw. Standardtext) – Diktat und Akten-Zusammenfassung pausieren bis zum nächsten Monat. Bei 80 % bekommt das Studio eine E-Mail; mehr Kontingent ist jederzeit buchbar.
Intern: Standard 20 $ pro Monat; Zusatzpakete 20 / 50 / 100 €. Keinen Dollarbetrag nennen.`);
  }

  // ════════════ 11 · Warum GentleBook ════════════
  {
    const s = add("GB Inhalt dunkel", SEC.value, "Warum GentleBook?", "Was GentleBook anders macht");
    const pts = [
      ["Keine Provision pro Buchung", "Fester Monatspreis – im Pro-Paket bis 10 Mitarbeiter-Konten ohne Aufpreis pro Kopf."],
      ["Deine Marke im Mittelpunkt", "Eigene Buchungs- und Link-Seite mit deinem Logo, deinen Farben, deinen Kanälen."],
      ["Branchenwissen eingebaut", "Walk-in-Liste, Tattoo-Anfragen, NiSV-Dokumentation, Haarlängen-Preise, Anamnese."],
      ["Kundenbindung inklusive", "Studio-Pass, Stempelpass, Gutscheine, Empfehlungen und „Kunden erinnern“."],
      ["Persönlich aus Wuppertal", "Du sprichst direkt mit den Menschen, die GentleBook entwickeln."],
    ];
    const colW = wide ? (CW - 0.5) / 2 : CW;
    const rows = wide ? 3 : 5, rh = wide ? 1.35 : 0.98;
    for (let i = 0; i < pts.length; i++) {
      const col = wide ? Math.floor(i / 3) : 0, row = wide ? i % 3 : i;
      const x = M + col * (colW + 0.5), y = 1.75 + row * rh;
      T(s, String(i + 1).padStart(2, "0"), { x, y, w: 0.8, h: 0.6, fontFace: HEAD, fontSize: 30, bold: true, color: i % 2 ? C.tealLight : C.violetLight });
      T(s, [{ text: pts[i][0], options: { bold: true, fontSize: 17, breakLine: true } }, { text: pts[i][1], options: { fontSize: 13, color: "C9C6E6" } }], { x: x + 0.9, y: y + 0.02, w: colW - 0.9, h: rh - 0.1, color: C.white });
    }
    s.addNotes(
`Die fünf Punkte zusammenfassen – nicht alle vorlesen, sondern die zwei betonen, die zum Kunden passen.

1 Keine Provision: Du zahlst einen festen Monatspreis – egal, wie viele Termine reinkommen (innerhalb der Paket-Limits). Im Pro-Paket sind bis zu 10 Mitarbeiter-Konten enthalten – kein Aufpreis pro Person.
2 Deine Marke: Die Kund:innen buchen bei dir, nicht in einem Portal neben anderen Studios.
3 Branchenfunktionen, die es so nicht überall gibt.
4 Kundenbindung ist eingebaut – keine Zusatz-App nötig.
5 Persönlicher Kontakt zu uns als Entwicklerteam.

Fair bleiben: Keine Konkurrenten schlechtreden. Wenn der Kunde einen Anbieter nennt: „Das ist ein anderes Modell – ich zeig dir gern den Unterschied“ (siehe Vertriebsleitfaden).`);
  }

  // ════════════ 12 · Was bleibt vom Umsatz ════════════
  {
    const { n, avg, rate } = v.comm;
    const commission = n * avg * rate / 100, pro = 59, diff = commission - pro;
    const s = add("GB Inhalt hell", SEC.value, "Rechenbeispiel – hypothetisch", "Was bleibt von deinem Umsatz?");
    const lw = wide ? 4.4 : 3.6;
    const ass = [[`${num(n)}`, "Buchungen pro Monat über ein provisionspflichtiges Modell"], [eur(avg), "durchschnittlicher Buchungswert"], [`${rate} %`, "angenommene Provision"]];
    for (let i = 0; i < ass.length; i++) {
      const y = 1.75 + i * 0.98;
      T(s, ass[i][0], { x: M, y, w: lw, h: 0.48, fontFace: HEAD, fontSize: 26, bold: true });
      T(s, ass[i][1], { x: M, y: y + 0.47, w: lw, h: 0.42, fontSize: 12, color: C.mist });
    }
    s.addChart(pres.charts.BAR, [{ name: "Kosten pro Monat", labels: [`Provision ${rate} %`, "GentleBook Pro"], values: [commission, pro] }], {
      x: M + lw + 0.1, y: 1.55, w: wide ? 4.0 : 2.9, h: 3.2, barDir: "col", chartColors: ["B9B2F7", "17A398"], showValue: true, dataLabelPosition: "outEnd",
      dataLabelFormatCode: '#,##0 "€"', dataLabelFontSize: 14, dataLabelFontBold: true, dataLabelColor: C.ink, dataLabelFontFace: "+mn-lt",
      catAxisLabelColor: C.mist, catAxisLabelFontSize: 11, catAxisLabelFontFace: "+mn-lt", valAxisHidden: true, valGridLine: { style: "none" }, catGridLine: { style: "none" },
      showLegend: false, barGapWidthPct: 60, catAxisLineShow: false, varyColors: true,
    });
    const rx = M + lw + (wide ? 4.3 : 3.15), rw = W - M - rx;
    card(s, rx, 1.75, rw, 2.85, { fill: C.night, noShadow: true });
    T(s, "Differenz", { x: rx + 0.25, y: 1.95, w: rw - 0.5, h: 0.3, fontSize: 12, color: "C9C6E6", bold: true });
    T(s, eur(diff), { x: rx + 0.25, y: 2.3, w: rw - 0.5, h: 0.75, fontFace: HEAD, fontSize: 34, bold: true, color: C.white, fit: "shrink" });
    T(s, "pro Monat", { x: rx + 0.25, y: 3.0, w: rw - 0.5, h: 0.3, fontSize: 13, color: "C9C6E6" });
    T(s, eur(diff * 12), { x: rx + 0.25, y: 3.4, w: rw - 0.5, h: 0.65, fontFace: HEAD, fontSize: 28, bold: true, color: C.tealLight, fit: "shrink" });
    T(s, "pro Jahr", { x: rx + 0.25, y: 4.05, w: rw - 0.5, h: 0.3, fontSize: 13, color: "C9C6E6" });
    T(s, `Rechnung: ${num(n)} × ${eur(avg)} × ${rate} % = ${eur(commission)} Provision; abzüglich ${eur(pro)} GentleBook Pro = ${eur(diff)} pro Monat, × 12 = ${eur(diff * 12)} pro Jahr. Hypothetisches Modell, keinem Anbieter zugeordnet. Viele Plattformen berechnen Provision nur auf Neukund:innen, die über ihren Marktplatz kommen – rechne deshalb mit deinen echten Zahlen. Zahlungsgebühren: GentleBook wickelt keine Zahlungen ab, du kassierst wie gewohnt vor Ort; Gebühren deines eigenen Kartenterminals bleiben unverändert.`,
      { x: M, y: 4.95, w: CW, h: 1.75, fontSize: 11, color: C.mist });
    s.addNotes(
`Wichtig: Das ist ein hypothetisches Beispiel – keinen Anbieter nennen und keine Provisionssätze einem Wettbewerber zuschreiben.

Erklären: „Angenommen, du zahlst für ${num(n)} Buchungen im Monat ${rate} % Provision bei ${eur(avg)} Durchschnitt – dann sind das ${eur(commission)}. Mit GentleBook Pro zahlst du ${eur(pro)} fest. Rechnerisch bleiben ${eur(diff)} im Monat bzw. ${eur(diff * 12)} im Jahr.“

Fair bleiben: Viele Plattformen nehmen Provision nur auf Neukunden aus ihrem Marktplatz, dafür bringen sie Reichweite. GentleBook bringt keine Marktplatz-Reichweite – du nutzt deine eigenen Kanäle (Instagram, Google, Website). Wenn der Kunde stark auf Neukunden aus Portalen angewiesen ist: ehrlich sagen und ggf. beides kombinieren.

Frage: „Zahlst du aktuell irgendwo Provision oder Gebühren pro Buchung? Wie viel war das letzten Monat?“`);
  }

  // ════════════ 13 · Persönlicher Ansprechpartner ════════════
  {
    const s = add("GB Inhalt soft", SEC.offer, "Gentle Group Studios · Wuppertal", "Die Menschen hinter GentleBook");
    const people = [["team-berkcan.png", "Berk-Can", "Gründer & Lead Developer"], ["team-medin.png", "Medin", "Backend-Spezialist"]];
    const pd = wide ? 2.0 : 1.7;
    for (let i = 0; i < 2; i++) {
      const x = M + i * (pd + 0.45);
      s.addImage({ path: mock(people[i][0]), x, y: 1.85, w: pd, h: pd });
      T(s, people[i][1], { x: x - 0.2, y: 1.95 + pd, w: pd + 0.4, h: 0.35, fontSize: 16, bold: true, align: "center" });
      T(s, people[i][2], { x: x - 0.3, y: 2.3 + pd, w: pd + 0.6, h: 0.3, fontSize: 12, color: C.mist, align: "center" });
    }
    T(s, "GentleBook ist unsere eigene Software – entwickelt in Wuppertal. Du sprichst nicht mit einem anonymen Ticketsystem, sondern mit den Menschen, die das Produkt bauen.",
      { x: M, y: 5.1, w: 2 * pd + 0.45, h: 1.4, fontSize: 13, color: C.ink });
    const rx = M + 2 * pd + 0.45 + (wide ? 0.8 : 0.4), rw = W - M - rx;
    const pts = [
      ["LuCoffee", "Persönliches Erstgespräch", "vor Ort oder per Video – wir verstehen erst dein Studio"],
      ["LuRocket", "Einrichtung gemeinsam mit dir", "Leistungen, Team, Öffnungszeiten, Design"],
      ["LuMessageCircle", "Direkter Draht", "per WhatsApp, E-Mail oder Termin im Kalender"],
      ["LuTrendingUp", "Wir entwickeln weiter", "dein Feedback fließt direkt ins Produkt"],
    ];
    for (let i = 0; i < pts.length; i++) {
      const y = 1.85 + i * 1.1;
      await iconDot(s, pts[i][0], rx, y, 0.56, C.white, C.violet);
      T(s, [{ text: pts[i][1], options: { bold: true, breakLine: true, fontSize: 15 } }, { text: pts[i][2], options: { fontSize: 12, color: C.mist } }], { x: rx + 0.72, y: y - 0.02, w: rw - 0.72, h: 0.95 });
    }
    s.addNotes(
`Hier geht es um Vertrauen. Kurz die eigene Geschichte erzählen: Warum habt ihr GentleBook gebaut?

Was wir konkret anbieten (so steht es auch auf der Website): persönliches Gespräch vor der Einrichtung, persönliche Unterstützung bei der Einrichtung und bei Fragen, Kontakt per WhatsApp, E-Mail oder Kalendertermin. Wünsche und Feedback fließen in die Weiterentwicklung.

Nichts versprechen, was nicht abgestimmt ist (z. B. feste Reaktionszeiten) – außer im Agency-Paket vereinbart.

Frage: „Was müsste ein Buchungssystem können, damit es sich für dich wirklich lohnt?“`);
  }

  // ════════════ 14 · Pakete ════════════
  {
    const s = add("GB Inhalt hell", SEC.offer, "Preise", "Das passende Paket für dich");
    const plans = [
      { name: "Starter", price: "29 €", per: "/ Monat", year: "oder 278 € jährlich", who: "Für Solo & kleine Teams",
        f: ["2 Mitarbeiter-Konten", "15 Leistungen", "200 Buchungen / Monat", "Buchungs- & Link-Seite", "E-Mail-Erinnerungen"] },
      { name: "Pro", price: "59 €", per: "/ Monat", year: "oder 566 € jährlich", who: "Für wachsende Teams", hi: true,
        f: ["10 Mitarbeiter-Konten", "50 Leistungen", "Unbegrenzte Buchungen", "Statistiken & Umsatz", "Empfehlungen & Pakete", "Priority Support"] },
      { name: "Agency", price: "99 €", per: "/ Monat", year: "oder 950 € jährlich", who: "Für Marke & Bindung",
        f: ["Alles unbegrenzt", "Treuepass & Gutscheine", "Bewertungen & Anamnese", "Eigene Domain & API", "KI mit Monatskontingent", "Account Manager"] },
    ];
    const gap = 0.25, cw = (CW - 2 * gap) / 3, cy = 1.6, ch = 4.25;
    for (let i = 0; i < 3; i++) {
      const p = plans[i], x = M + i * (cw + gap);
      card(s, x, p.hi ? cy - 0.1 : cy, cw, p.hi ? ch + 0.2 : ch, { fill: p.hi ? C.night : C.white, line: p.hi ? undefined : C.line, op: p.hi ? 0.25 : 0.08 });
      const fg = p.hi ? C.white : C.ink, sub = p.hi ? "C9C6E6" : C.mist;
      if (p.hi) pill(s, "Empfohlen", x + cw - 1.25, cy + 0.08, { fs: 10, h: 0.28, w: 1.05, fill: C.teal, color: C.white, bold: true });
      T(s, p.name, { x: x + 0.25, y: cy + 0.15, w: cw - 1.4, h: 0.4, fontSize: 18, bold: true, color: fg });
      T(s, [{ text: p.price, options: { fontFace: HEAD, fontSize: p.per ? 34 : 22, bold: true } }, { text: p.per ? " " + p.per : "", options: { fontSize: 12 } }], { x: x + 0.25, y: cy + 0.55, w: cw - 0.4, h: 0.7, color: fg, valign: "bottom" });
      T(s, p.year, { x: x + 0.25, y: cy + 1.25, w: cw - 0.4, h: 0.28, fontSize: 11, color: sub });
      T(s, p.who, { x: x + 0.25, y: cy + 1.58, w: cw - 0.4, h: 0.32, fontSize: 12, color: p.hi ? C.tealLight : C.violet, bold: true });
      for (let k = 0; k < p.f.length; k++) {
        const y = cy + 2.05 + k * 0.36;
        s.addImage({ data: await icon("LuCheck", p.hi ? C.tealLight.toString() : C.teal), x: x + 0.25, y: y + 0.05, w: 0.18, h: 0.18 });
        T(s, p.f[k], { x: x + 0.5, y, w: cw - 0.6, h: 0.3, fontSize: 12.5, color: fg });
      }
    }
    const conds = ["14 Tage kostenlos", "Ohne Kreditkarte", "Monatlich kündbar", "Keine Einrichtungsgebühr"];
    const pw = (CW - 3 * 0.15) / 4;
    for (let i = 0; i < 4; i++) pill(s, conds[i], M + i * (pw + 0.15), 6.12, { w: pw, fs: 11, h: 0.4, fill: C.soft, bold: true });
    T(s, "Endpreise. Gemäß § 19 UStG wird keine Umsatzsteuer ausgewiesen. Jährliche Zahlung im Voraus – rund 20 % günstiger. Test: alle Funktionen außer KI, ohne Limits. KI-Funktionen mit monatlichem Kontingent.", { x: M, y: 6.62, w: CW, h: 0.3, fontSize: 9, color: C.mist });
    s.addNotes(
`Erst fragen, dann empfehlen: „Wie viele Leute im Team sollen Termine bekommen?“

• Starter (29 € / Monat oder 278 € im Jahr): bis 2 Mitarbeiter-Konten, 15 Leistungen, 200 Buchungen im Monat.
• Pro (59 € / Monat oder 566 € im Jahr) – Empfehlung für Teams: bis 10 Mitarbeiter-Konten, 50 Leistungen, unbegrenzte Buchungen, Statistiken, Empfehlungsprogramm, „Kunden erinnern“, Behandlungspakete, Priority Support.
• Agency (99 € / Monat oder 950 € im Jahr): ohne Limits, Treue-/Stempelpass, Gutscheine, Bewertungen, Anamnesebögen, eigene Domain, API, KI-Funktionen mit monatlichem KI-Kontingent, Standort-Admins, Account Manager.
  Zum KI-Kontingent: „Für den normalen Studioalltag großzügig bemessen. Ist es aufgebraucht, laufen Finder und Chat automatisch ohne KI weiter, und zum Monatsanfang ist es wieder voll. Mehr kannst du jederzeit dazubuchen.“

Bedingungen: 14 Tage kostenlos mit allen Funktionen außer KI, ohne Kreditkarte, kein automatisches Abo. Monats- und Jahresabos sind zum Ende des Abrechnungszeitraums kündbar. Preise sind Endpreise (Kleinunternehmer nach § 19 UStG).

Falls gefragt: Ohne aktiven Plan wird die Admin-Oberfläche nach dem Test gesperrt – die Daten gehen dabei nicht verloren. Die Aktivierung eines Plans wird aktuell manuell innerhalb von 24 Stunden bearbeitet.`);
  }

  // ════════════ 15 · Jetzt starten ════════════
  {
    const s = add("GB Inhalt dunkel", SEC.offer, "Nächste Schritte", "Bereit für den ersten Schritt?");
    const steps = [["Testzugang anfragen", "Kurzes Gespräch, wir legen dein Studio an."], ["Studio einrichten", "Leistungen, Team und Design – gemeinsam mit uns."], ["Erste Online-Buchung", "Link teilen und zurücklehnen."]];
    const lw = wide ? 7.2 : 5.6;
    for (let i = 0; i < 3; i++) {
      const y = 1.95 + i * 1.1;
      s.addShape(pres.shapes.OVAL, { x: M, y, w: 0.66, h: 0.66, fill: { color: i === 2 ? C.teal : C.violet }, line: { type: "none" } });
      T(s, String(i + 1), { x: M, y, w: 0.66, h: 0.66, fontFace: HEAD, fontSize: 22, bold: true, color: C.white, align: "center", valign: "middle" });
      T(s, [{ text: steps[i][0], options: { bold: true, fontSize: 18, breakLine: true } }, { text: steps[i][1], options: { fontSize: 13, color: "C9C6E6" } }], { x: M + 0.9, y: y - 0.02, w: lw - 0.9, h: 0.95, color: C.white });
    }
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M, y: 5.45, w: 3.7, h: 0.66, rectRadius: 0.33, fill: { color: C.violet }, line: { type: "none" }, hyperlink: { url: TRIAL_URL, tooltip: "Testzugang anfragen" } });
    T(s, "14 Tage kostenlos testen  →", { x: M, y: 5.45, w: 3.7, h: 0.66, fontSize: 16, bold: true, color: C.white, align: "center", valign: "middle", hyperlink: { url: TRIAL_URL, tooltip: "Testzugang anfragen" } });
    const qx = W - M - (wide ? 3.3 : 2.9), qw = wide ? 3.3 : 2.9;
    card(s, qx, 1.9, qw, qw + 0.55, { fill: C.white, op: 0.3 });
    s.addImage({ path: path.join(QR, "qr-testzugang.png"), x: qx + 0.3, y: 2.15, w: qw - 0.6, h: qw - 0.6, hyperlink: { url: TRIAL_URL } });
    T(s, [{ text: "Scannen & Testzugang anfragen", options: { bold: true, breakLine: true } }, { text: "gentlebook.de/register", options: { color: C.violet } }], { x: qx + 0.15, y: 2.15 + qw - 0.5, w: qw - 0.3, h: 0.7, fontSize: 12, align: "center" });
    T(s, "Wie würde dein Studio mit GentleBook aussehen? Probier es 14 Tage kostenlos aus.", { x: M, y: 6.35, w: CW, h: 0.4, fontFace: HEAD, fontSize: 16, italic: true, color: C.violetLight });
    s.addNotes(
`Abschluss – ruhig, ohne Druck.

Frage: „Wie würde dein Studio mit GentleBook aussehen? Sollen wir das einfach mal 14 Tage ausprobieren?“

Ablauf erklären: Du fragst den Testzugang an (QR-Code oder Button), wir führen ein kurzes Gespräch und legen dein Studio an. Der Test startet, sobald du AGB und Auftragsverarbeitungsvertrag bestätigt hast und wir freischalten – keine Kreditkarte, kein automatisches Abo.

Wenn der Kunde zögert: „Was müsste passieren, damit du sagst: Das probiere ich aus?“

Konkreten nächsten Termin vereinbaren (Einrichtungstermin oder Rückruf). Den Kunden den QR-Code direkt scannen lassen.`);
  }

  // ════════════ Anhang ════════════
  {
    sec(SEC.app);
    const s = pres.addSlide({ masterName: "GB Titel", sectionTitle: SEC.app });
    T(s, "ANHANG", { x: M, y: 2.6, w: CW, h: 0.4, fontSize: 13, bold: true, color: C.tealLight, charSpacing: 2 });
    T(s, "Antworten für Rückfragen", { x: M, y: 3.0, w: CW, h: 1.0, fontFace: HEAD, fontSize: 38, bold: true, color: C.white });
    T(s, v.industry ? "FAQ · Datenschutz · Einrichtung · Wechsel · Vertrag · Funktionen · Vergleich" : "FAQ · Datenschutz · Einrichtung · Wechsel · Vertrag · Funktionen · Branchen · Vergleich", { x: M, y: 4.1, w: CW, h: 0.5, fontSize: 14, color: "C9C6E6" });
    s.addNotes("Anhang – nur bei Rückfragen zeigen. Über die Folienübersicht direkt zur passenden Folie springen.");
  }

  // A1 FAQ
  {
    const s = add("GB Inhalt hell", SEC.app, "Anhang · Häufige Fragen", "Häufig gestellte Fragen");
    const qa = [
      ["Brauchen meine Kund:innen eine App?", "Nein. Die Buchungsseite läuft im Browser – auf Handy, Tablet und Laptop."],
      ["Kann ich weiter telefonisch Termine vergeben?", "Ja. Du trägst sie selbst ein; Online-Buchungen kommen als zusätzlicher Kanal dazu."],
      ["Funktioniert das mit meiner Website?", "Ja. Du verlinkst deine Buchungsseite von Website, Google-Profil oder Instagram."],
      ["Wie werden Kund:innen informiert?", "Per E-Mail: Bestätigung direkt nach der Buchung, Erinnerung am Tag vor dem Termin."],
      ["Können Kund:innen selbst absagen?", "Ja, über ihren persönlichen Link – innerhalb deiner Stornofrist. Umbuchen läuft über eine neue Buchung."],
      ["Nimmt GentleBook Provision?", "Nein. Du zahlst nur den festen Preis deines Pakets."],
    ];
    const colW = (CW - 0.4) / 2;
    for (let i = 0; i < qa.length; i++) {
      const x = M + (i % 2) * (colW + 0.4), y = 1.75 + Math.floor(i / 2) * 1.6;
      card(s, x, y, colW, 1.4, { fill: C.soft, noShadow: true });
      T(s, [{ text: qa[i][0], options: { bold: true, breakLine: true, fontSize: 14 } }, { text: qa[i][1], options: { fontSize: 12.5, color: C.mist } }], { x: x + 0.25, y: y + 0.2, w: colW - 0.5, h: 1.1 });
    }
    s.addNotes("Häufige Fragen. Weitere Einwände und Antworten im separaten Vertriebsleitfaden.\nHinweis: Erinnerungen laufen per E-Mail (nicht SMS/WhatsApp). Kund:innen können online stornieren, aber nicht direkt umbuchen.");
  }

  // A2 Datenschutz
  {
    const s = add("GB Inhalt hell", SEC.app, "Anhang · Datenschutz & Sicherheit", "Deine Kundendaten, dein Studio");
    const pts = [
      ["LuFileText", "Auftragsverarbeitungsvertrag (AVV)", "wird vor dem Start bestätigt – auch schon für den kostenlosen Test"],
      ["LuDownload", "Datenexport auf Knopfdruck", "vollständiger Export deiner Studiodaten und pro Kund:in (DSGVO Art. 15)"],
      ["LuMailCheck", "Einwilligung mit Double-Opt-in", "Erinnerungs-Mails an Kund:innen nur mit bestätigter Einwilligung"],
      ["LuLock", "Kein Kundenkonto nötig", "Kund:innen verwalten Termine über einen persönlichen, geschützten Link"],
      ["LuShieldCheck", "Transparente Rechtstexte", "AVV, TOM, Löschkonzept und Unterauftragsverarbeiter auf gentlebook.de"],
    ];
    for (let i = 0; i < pts.length; i++) {
      const y = 1.7 + i * 0.95;
      await iconDot(s, pts[i][0], M, y, 0.56, C.soft, C.violet);
      T(s, [{ text: pts[i][1], options: { bold: true, breakLine: true, fontSize: 15 } }, { text: pts[i][2], options: { fontSize: 12.5, color: C.mist } }], { x: M + 0.75, y: y - 0.02, w: CW - 0.75, h: 0.85 });
    }
    s.addNotes(
`Nur belegbare Aussagen treffen:
• AVV wird vor der ersten Verarbeitung bestätigt (auch im Test).
• Self-Service-Datenexport (Art. 15), Export pro Kund:in, Löschanfragen werden bearbeitet.
• Marketing-/Erinnerungs-Mails nur mit Double-Opt-in.
• Rechtstexte (Datenschutz, AVV, TOM, Löschkonzept, Unterauftragsverarbeiter) auf der Website.

NICHT behaupten: „Server in Deutschland“ o. Ä. – der Hosting-Standort ist in den Unterlagen noch nicht abschließend dokumentiert. Bei Nachfrage: „Die genauen Angaben findest du in AVV und Unterauftragsverarbeiter-Liste – ich schick sie dir gern.“`);
  }

  // A3 Einrichtung
  {
    const s = add("GB Inhalt hell", SEC.app, "Anhang · Einrichtung & Onboarding", "In wenigen Schritten startklar");
    const st = [
      ["Gespräch", "Wir lernen dein Studio kennen und klären, welches Paket passt."],
      ["Studio anlegen", "Wir legen dein GentleBook an und senden dir den Freischalt-Link."],
      ["Bestätigen", "Du bestätigst AGB und AVV – der 14-Tage-Test startet."],
      ["Einrichten", "Leistungen, Team, Öffnungszeiten, Logo und Farben – mit Checkliste im Dashboard."],
      ["Teilen", "Buchungslink in Instagram, Google-Profil und Website, QR-Code an die Theke."],
    ];
    const colW = CW / 5;
    for (let i = 0; i < 5; i++) {
      const x = M + i * colW;
      s.addShape(pres.shapes.OVAL, { x: x + (colW - 0.7) / 2, y: 1.95, w: 0.7, h: 0.7, fill: { color: i === 4 ? C.teal : C.violet }, line: { type: "none" } });
      T(s, String(i + 1), { x: x + (colW - 0.7) / 2, y: 1.95, w: 0.7, h: 0.7, fontFace: HEAD, fontSize: 22, bold: true, color: C.white, align: "center", valign: "middle" });
      T(s, st[i][0], { x, y: 2.8, w: colW, h: 0.35, fontSize: 15, bold: true, align: "center" });
      T(s, st[i][1], { x: x + 0.08, y: 3.2, w: colW - 0.16, h: 1.5, fontSize: 12, color: C.mist, align: "center" });
    }
    card(s, M, 5.0, CW, 1.2, { fill: C.soft, noShadow: true });
    T(s, [{ text: "Tipp: ", options: { bold: true } }, { text: "Ab dem Pro-Paket kann GentleBook Farben, Logo und Leistungen direkt von deiner bestehenden Website übernehmen (Brand-Import). Den Rest richten wir gemeinsam ein." }], { x: M + 0.3, y: 5.15, w: CW - 0.6, h: 0.9, fontSize: 14, valign: "middle" });
    s.addNotes("Ablauf laut Website und Code: persönliches Gespräch → Mandant wird von uns angelegt → Kunde bestätigt AGB/AVV über den Freischalt-Link → 14-Tage-Test → Einrichtung mit Onboarding-Checkliste im Dashboard → Link teilen.\nKeine Installation, keine Programmierkenntnisse nötig.");
  }

  // A4 Wechsel
  {
    const s = add("GB Inhalt hell", SEC.app, "Anhang · Wechsel", "Umstieg leicht gemacht");
    const pts = [
      ["LuCalendarCheck", "Zukünftige Termine", "trägst du einmalig in GentleBook ein – danach läuft alles an einem Ort."],
      ["LuUsers", "Kundendaten", "Werden bei der ersten Buchung automatisch angelegt. Größere Bestände? Sprich uns an."],
      ["LuRepeat", "Parallelphase", "Altes System und GentleBook können während des Tests nebeneinander laufen."],
      ["LuLink", "Links austauschen", "Neuen Buchungslink in Instagram, Google-Profil und Website hinterlegen."],
    ];
    for (let i = 0; i < pts.length; i++) {
      const x = M + (i % 2) * (CW / 2 + 0.1), y = 1.8 + Math.floor(i / 2) * 2.1, w = CW / 2 - 0.1;
      card(s, x, y, w, 1.85, { fill: C.soft, noShadow: true });
      await iconDot(s, pts[i][0], x + 0.25, y + 0.25, 0.55, C.white, C.violet);
      T(s, [{ text: pts[i][1], options: { bold: true, breakLine: true, fontSize: 15 } }, { text: pts[i][2], options: { fontSize: 12.5, color: C.mist } }], { x: x + 0.25, y: y + 0.9, w: w - 0.5, h: 0.95 });
    }
    s.addNotes("Ehrlich bleiben: Eine automatische Import-Funktion für Kundenlisten gibt es in der Software aktuell nicht. Kund:innen entstehen automatisch bei der ersten Buchung; bestehende Termine werden einmalig eingetragen. Bei großen Beständen: individuell klären, nichts zusagen, was nicht abgestimmt ist.");
  }

  // A5 Vertrag
  {
    const s = add("GB Inhalt hell", SEC.app, "Anhang · Vertrag & Kündigung", "Fair und flexibel");
    const rows = [
      ["Test", "14 Tage kostenlos, alle Funktionen außer KI, ohne Limits. Keine Kreditkarte, kein automatisches Abo."],
      ["Nach dem Test", "Ohne aktiven Plan wird die Admin-Oberfläche gesperrt – deine Daten gehen dabei nicht verloren."],
      ["Laufzeit", "Monatlich oder jährlich im Voraus – Jahresabo rund 20 % günstiger."],
      ["Kündigung", "Jederzeit zum Ende des laufenden Abrechnungszeitraums."],
      ["Wechsel des Pakets", "Upgrade jederzeit; Downgrade, solange deine Nutzung in die Limits passt."],
      ["KI-Kontingent", "KI-Funktionen nutzen ein monatliches Kontingent. Ist es aufgebraucht, laufen Finder und Chat ohne KI weiter – mehr ist jederzeit buchbar."],
      ["Preise", "Endpreise, keine Einrichtungsgebühr. Gemäß § 19 UStG keine Umsatzsteuer."],
    ];
    const rows2 = rows.map((r, i) => [
      { text: r[0], options: { bold: true, color: C.ink, fill: { color: i % 2 ? C.white : C.soft } } },
      { text: r[1], options: { color: C.ink, fill: { color: i % 2 ? C.white : C.soft } } },
    ]);
    s.addTable(rows2, { x: M, y: 1.75, w: CW, colW: [2.2, CW - 2.2], fontSize: 13, fontFace: BODY, border: { type: "none" }, rowH: 0.64, valign: "middle", margin: [0.08, 0.15, 0.08, 0.15] });
    s.addNotes("Bedingungen laut Website und Code. Verbindlich sind die AGB.\nTestende (Formulierung wie Website-FAQ): Ohne aktiven Plan wird die Admin-Oberfläche gesperrt – die Daten gehen dabei nicht verloren. Die Aktivierung eines Plans wird aktuell manuell innerhalb von 24 Stunden bearbeitet.\nIntern: Die aktuelle Software löscht Betriebsdaten 30 Tage nach Testablauf ohne Plan (SubscriptionService, RetentionPeriodDays = 30). Keine Zusage „Daten bleiben dauerhaft“ geben, bis das geklärt ist.");
  }

  // A6 Funktionsvergleich
  {
    const s = add("GB Inhalt hell", SEC.app, "Anhang · Pakete im Detail", "Funktionsvergleich");
    const Y = "✓", N = "–";
    const rows = [
      ["Mitarbeiter-Konten", "2", "10", "unbegrenzt"],
      ["Leistungen / Buchungen pro Monat", "15 / 200", "50 / unbegrenzt", "unbegrenzt"],
      ["Buchungsseite, Link-Seite, QR-Code", Y, Y, Y],
      ["Designvorlagen", "9", "14", "16"],
      ["E-Mail-Bestätigung & Erinnerung, Warteliste", Y, Y, Y],
      ["Studio-Pass, Walk-in-Liste, Tattoo-Anfragen", Y, Y, Y],
      ["Statistiken & Umsatz", N, Y, Y],
      ["Empfehlungen, Kunden erinnern, Pakete", N, Y, Y],
      ["NiSV-Dokumentation, Farbrezepturen", N, Y, Y],
      ["Stempelpass, Treuepunkte, Gutscheine", N, N, Y],
      ["Bewertungen, Anamnesebögen", N, N, Y],
      ["Eigene Domain, API, Standort-Admins", N, N, Y],
      ["KI: Service-Finder", N, "regelbasiert", "mit KI"],
    ];
    const hdr = ["", "Starter", "Pro", "Agency"].map((t) => ({ text: t, options: { bold: true, color: C.white, fill: { color: C.night }, align: t ? "center" : "left" } }));
    const body = rows.map((r, i) => r.map((c, k) => ({ text: c, options: { color: c === N ? "A0A4B4" : k && c === Y ? C.teal : C.ink, bold: k > 0 && c === Y, align: k ? "center" : "left", fill: { color: i % 2 ? C.white : C.soft } } })));
    const c0 = wide ? 6.2 : 4.3, cx = (CW - c0) / 3;
    s.addTable([hdr, ...body], { x: M, y: 1.55, w: CW, colW: [c0, cx, cx, cx], fontSize: 12, fontFace: BODY, border: { type: "solid", color: C.white, pt: 1 }, rowH: 0.36, valign: "middle", margin: [0.03, 0.1, 0.03, 0.1] });
    T(s, "Branchenfunktionen sind abhängig von deiner Branche. KI-Funktionen sind im Test nicht enthalten und nutzen ein monatliches KI-Kontingent. Stand: Dezember 2026.", { x: M, y: 6.72, w: CW, h: 0.3, fontSize: 9, color: C.mist });
    s.addNotes("Detailvergleich laut Tarif-Konfiguration im Code (PlanLimits, Feature-Gates). Bei Unsicherheit lieber nachfragen und nachreichen, als etwas falsch zu versprechen.");
  }

  // A7 Branchen (nur Master)
  if (!v.industry) {
    for (const k of ["barber", "beauty", "tattoo"]) await industrySlide(k, false);
  }

  // A8 Vergleich Organisationsformen
  {
    const s = add("GB Inhalt hell", SEC.app, "Anhang · Vergleich", "Drei Wege zur Terminvergabe");
    const Y = "✓", N = "–";
    const rows = [
      ["Kund:innen buchen selbst, rund um die Uhr", N, Y, Y],
      ["Freie Zeiten automatisch geprüft", N, Y, Y],
      ["Automatische Bestätigung & Erinnerung", N, Y, Y],
      ["Kosten unabhängig davon, woher Neukund:innen kommen", Y, "meist Provision auf Marktplatz-Neukunden", Y],
      ["Deine Marke steht im Vordergrund", Y, "Profil im Portal neben anderen Studios", Y],
      ["Neue Reichweite über ein Endkunden-Portal", N, Y, "eigene Kanäle (Instagram, Google, Website)"],
    ];
    const hdr = ["", "Telefon & Papier", "Plattform mit Marktplatz", "GentleBook"].map((t, i) => ({ text: t, options: { bold: true, color: C.white, fill: { color: i === 3 ? C.violet : C.night }, align: i ? "center" : "left" } }));
    const body = rows.map((r, i) => r.map((c, k) => ({ text: c, options: { color: c === N ? "A0A4B4" : c === Y ? C.teal : C.ink, bold: c === Y, fontSize: c.length > 3 && k ? 11 : 13, align: k ? "center" : "left", fill: { color: i % 2 ? C.white : C.soft } } })));
    const c0 = wide ? 4.6 : 3.1, cx = (CW - c0) / 3;
    s.addTable([hdr, ...body], { x: M, y: 1.6, w: CW, colW: [c0, cx, cx, cx], fontSize: 13, fontFace: BODY, border: { type: "solid", color: C.white, pt: 1 }, rowH: 0.62, valign: "middle", margin: [0.05, 0.1, 0.05, 0.1] });
    T(s, "Vergleich typischer Organisationsformen und Geschäftsmodelle – nicht einzelner Anbieter. Konditionen von Plattformen unterscheiden sich; viele berechnen Provision nur für Neukund:innen aus ihrem Marktplatz.", { x: M, y: 6.3, w: CW, h: 0.5, fontSize: 10, color: C.mist });
    s.addNotes("Fairer Modellvergleich: Plattformen mit Marktplatz bringen Reichweite – dafür zahlt man meist Provision auf Marktplatz-Neukunden. GentleBook bringt keine Portal-Reichweite, sondern stärkt deine eigenen Kanäle zu einem festen Preis. Keine Anbieter namentlich abwerten.");
  }

  const suffix = v.industry ? "" : wide ? "-16-9" : "-iPad";
  const out = path.join(ROOT, `${v.file}${suffix}.pptx`);
  await pres.writeFile({ fileName: out });
  if (SKILL_THEME) await require(SKILL_THEME).applyTheme(out, THEME);
  try { require("child_process").execFileSync("zip", ["-dq", out, "*/"], { stdio: "ignore" }); } catch (e) {}
  console.log("written", path.basename(out));
  return out;
}

const JOBS = { master43: ["master", "43"], master169: ["master", "169"], barber: ["barber", "43"], friseur: ["friseur", "43"], beauty: ["beauty", "43"], tattoo: ["tattoo", "43"] };
(async () => {
  const want = process.argv.slice(2);
  for (const [k, [v, r]] of Object.entries(JOBS)) if (!want.length || want.includes(k)) await buildDeck(v, r);
})().catch((e) => { console.error(e); process.exit(1); });
