/*
 * Erzeugt GentleBook-Vertriebshandbuch.pdf – das Nachschlagewerk für Vertriebler:innen.
 * Alle Produktaussagen entsprechen GentleBook-Quellen-und-Faktencheck.md.
 * node build_handbook.js
 */
const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");
const ROOT = path.join(__dirname, "..");
const img = (p) => "data:image/png;base64," + fs.readFileSync(path.join(ROOT, p)).toString("base64");
const logo = img("Assets/Logos/gentlebook-mark-512.png");
const qr = img("Assets/QR-Codes/qr-testzugang.png");

const CSS = `
@page { size: A4; margin: 16mm 16mm 18mm 16mm; }
* { box-sizing: border-box; }
body { font-family: Arial, Helvetica, sans-serif; color: #14162B; font-size: 10pt; line-height: 1.38; margin: 0; }
h1 { font-family: Georgia, 'DejaVu Serif', serif; font-size: 25pt; margin: 0 0 3mm; line-height: 1.12; }
h2 { font-family: Georgia, 'DejaVu Serif', serif; font-size: 16pt; margin: 0 0 3mm; break-after: avoid; }
h3 { font-size: 10.5pt; margin: 4mm 0 1.5mm; break-after: avoid; }
p { margin: 1.2mm 0 2mm; }
.kicker { color: #6355E4; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; font-size: 8pt; margin-bottom: 1mm; }
.lead { font-size: 11pt; color: #3c4160; }
.head { display: flex; align-items: center; gap: 3mm; margin-bottom: 6mm; font-weight: 700; font-size: 11pt; }
.head img { width: 7mm; height: 7mm; }
.sec { break-before: page; }
.grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 3.5mm; }
.grid3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 3mm; }
.card { background: #F4F3FB; border-radius: 3mm; padding: 3mm 4mm; break-inside: avoid; }
.card h3 { margin-top: 0; }
.card p, .card ul { margin-bottom: 0; }
.dark { background: #14162B; color: #fff; }
.dark .kicker { color: #A89FFF; }
.teal { background: #E6F6F4; }
.warn { background: #FFF3DC; border-radius: 3mm; padding: 3mm 4mm; margin: 2.5mm 0; break-inside: avoid; }
.price { font-family: Georgia, serif; font-size: 17pt; font-weight: 700; margin: 1mm 0 0; }
.muted { color: #5B6478; }
.small { font-size: 8.3pt; color: #5B6478; }
table { width: 100%; border-collapse: collapse; font-size: 8.8pt; margin: 1.5mm 0 3.5mm; break-inside: auto; }
tr { break-inside: avoid; }
th { background: #0B0C1A; color: #fff; text-align: left; padding: 1.3mm 2mm; }
td { padding: 1.05mm 2mm; vertical-align: top; border-bottom: 1px solid #DCDAE8; }
tr:nth-child(even) td { background: #F7F6FC; }
td.c, th.c { text-align: center; }
.yes { color: #0E8A80; font-weight: 700; }
.no { color: #A0A4B4; }
ul { margin: 1mm 0 2mm 4.5mm; padding: 0; } li { margin: .3mm 0; }
.num { display: inline-flex; width: 6mm; height: 6mm; border-radius: 50%; background: #6355E4; color: #fff; font-weight: 700; font-size: 8.5pt; align-items: center; justify-content: center; margin-right: 2mm; }
.steps { display: grid; grid-template-columns: repeat(5, 1fr); gap: 2.5mm; }
.steps .card { padding: 3mm; font-size: 8.8pt; }
.say { font-family: Georgia, serif; font-style: italic; color: #2C2F55; }
.tag { display: inline-block; font-size: 7.5pt; font-weight: 700; padding: .3mm 1.8mm; border-radius: 2mm; background: #E7E4FF; color: #4B3FC4; margin-left: 1mm; white-space: nowrap; }
.tag.pro { background: #DDF3EF; color: #0E6E66; }
.tag.ag { background: #FCE6EF; color: #A3245A; }
.toc td { border: 0; padding: .8mm 2mm; background: none !important; }
.shot { width: 100%; border-radius: 2mm; display: block; }
.box { border: 1.5px dashed #B9B4E8; border-radius: 3mm; padding: 3mm 4mm; break-inside: avoid; }
`;

const Y = '<span class="yes">✓</span>', N = '<span class="no">–</span>';
const T = (t) => `<span class="tag">${t}</span>`, TP = '<span class="tag pro">ab Pro</span>', TA = '<span class="tag ag">Agency</span>';
const sec = (kicker, title, body, first) => `<section class="${first ? "" : "sec"}"><div class="kicker">${kicker}</div><h2>${title}</h2>${body}</section>`;

// ───────────────────── 0 · Deckblatt + Auf einen Blick ─────────────────────
const cover = `
<div class="head"><img src="${logo}">GentleBook</div>
<div class="kicker">Intern · Für den Vertrieb · Stand Dezember 2026</div>
<h1>Vertriebshandbuch</h1>
<p class="lead">Alles, was du brauchst, um GentleBook zu verkaufen: Produkt, Preise, Gesprächsablauf, Folienplan, Einwände und Leitplanken. Seite 1 ist dein Spickzettel – der Rest zum Nachschlagen.</p>

<div class="card dark" style="margin:4mm 0 3.5mm">
  <div class="kicker">Der Satz, der alles sagt</div>
  <p style="font-family:Georgia,serif;font-size:13pt;margin:0">GentleBook ist das Online-Buchungssystem für Friseur-, Barber-, Beauty- und Tattoo-Studios: Kund:innen buchen rund um die Uhr auf der eigenen Seite des Studios – mit seiner Marke, zum festen Monatspreis, ohne Provision.</p>
</div>

<div class="grid3" style="margin-bottom:3.5mm">
  <div class="card"><div class="kicker">Starter</div><div class="price">29 €<span class="small"> / Monat</span></div><p class="small">oder 278 € jährlich</p><p>Solo & kleine Teams: 2 Mitarbeiter-Konten, 15 Leistungen, 200 Buchungen/Monat</p></div>
  <div class="card teal"><div class="kicker">Pro · empfohlen</div><div class="price">59 €<span class="small"> / Monat</span></div><p class="small">oder 566 € jährlich</p><p>Teams: 10 Konten, 50 Leistungen, unbegrenzte Buchungen, Statistiken, Empfehlungen, NiSV, Priority Support</p></div>
  <div class="card"><div class="kicker">Agency</div><div class="price">99 €<span class="small"> / Monat</span></div><p class="small">oder 950 € jährlich</p><p>Alles unbegrenzt + Stempelpass, Gutscheine, Bewertungen, Anamnese, eigene Domain, API, KI (mit Monatskontingent)</p></div>
</div>

<div class="grid2">
  <div class="card">
    <h3>Die 5 Argumente</h3>
    <ul>
      <li><b>Keine Provision</b> – fester Preis, Pro mit 10 Konten ohne Aufpreis pro Kopf</li>
      <li><b>Eigene Marke</b> – Buchungs- und Link-Seite mit Logo & Farben, kein Portal</li>
      <li><b>Branchenfunktionen</b> – Walk-in, Tattoo-Anfragen, NiSV, Haarlängen-Preise</li>
      <li><b>Kund:innen kommen wieder</b> – Studio-Pass, Erinnerungen, Treue (je nach Paket)</li>
      <li><b>Persönlich aus Wuppertal</b> – direkter Draht zu den Entwicklern</li>
    </ul>
  </div>
  <div class="card">
    <h3>Konditionen</h3>
    <ul>
      <li><b>14 Tage kostenlos</b> – alle Funktionen außer KI, ohne Limits</li>
      <li>Keine Kreditkarte, <b>kein automatisches Abo</b></li>
      <li>Keine Einrichtungsgebühr, keine Transaktionsgebühren</li>
      <li>Monatlich oder jährlich (rund 20 % günstiger), kündbar zum Ende des Zeitraums</li>
      <li>Endpreise – § 19 UStG, keine Umsatzsteuer ausgewiesen</li>
    </ul>
  </div>
  <div class="warn" style="margin:0">
    <b>Niemals versprechen</b> (gibt es nicht): SMS/WhatsApp-Erinnerungen · Online-Anzahlung/-Zahlung · Umbuchen durch Kund:innen · Website-Widget · Kundenlisten-Import · Kasse/TSE · „Server in Deutschland“ · KI im Test
  </div>
  <div class="card" style="display:flex;gap:3mm;align-items:center">
    <img src="${qr}" style="width:22mm;height:22mm">
    <div><h3 style="margin:0 0 1mm">Abschluss = Testzugang</h3><p style="margin:0">Kund:in fragt unter <b>gentlebook.de/register</b> den Test an. Wir schalten in der Regel innerhalb von 24 h frei und richten gemeinsam ein.</p></div>
  </div>
</div>
`;

const toc = `
<section class="sec">
<div class="kicker">Inhalt</div><h2>Was in diesem Handbuch steht</h2>
<table class="toc">
<tr><td><span class="num">1</span>Das Produkt – was GentleBook kann</td></tr>
<tr><td><span class="num">2</span>Funktionen nach Paket (verbindliche Matrix)</td></tr>
<tr><td><span class="num">3</span>Preise, Test & Vertrag</td></tr>
<tr><td><span class="num">4</span>Zielgruppen, Branchen & Qualifizierung</td></tr>
<tr><td><span class="num">5</span>Der Verkaufsprozess – vom ersten Kontakt bis zur ersten Buchung</td></tr>
<tr><td><span class="num">6</span>Die Pitchdecks & dein Folienplan</td></tr>
<tr><td><span class="num">7</span>Einwände – Kurzantworten</td></tr>
<tr><td><span class="num">8</span>Wettbewerb – wie wir darüber sprechen</td></tr>
<tr><td><span class="num">9</span>Leitplanken: Was wir sagen – und was nicht</td></tr>
<tr><td><span class="num">10</span>Nach dem Abschluss: Onboarding & Übergabe</td></tr>
<tr><td><span class="num">11</span>Checklisten, Materialien & Kontakte</td></tr>
</table>
<div class="warn"><b>Wichtig:</b> Dieses Handbuch ist intern. Bitte nicht an Kund:innen weitergeben – für Kund:innen gibt es die Pitchdecks und die Website gentlebook.de. Alle Aussagen sind gegen den Quellcode geprüft (siehe „Quellen & Faktencheck“). Wenn du dir bei einer Funktion unsicher bist: lieber nachfragen als versprechen.</div>
<h3>So arbeitest du mit dem Material</h3>
<ul>
<li><b>Vor dem ersten Termin:</b> Dieses Handbuch einmal komplett lesen, danach das Hauptdeck mit Sprechernotizen einmal laut durchgehen.</li>
<li><b>Vor jedem Termin:</b> Branche klären → passendes Deck wählen (Kapitel 6) → Folien für die Gesprächslänge ausblenden → Spickzettel (Seite 1) einstecken.</li>
<li><b>Im Gespräch:</b> Vertriebsleitfaden für Einwände in Langform, dieses Handbuch für Fakten.</li>
</ul>
</section>`;

// ───────────────────── 1 · Produkt ─────────────────────
const s1 = sec("Kapitel 1", "Das Produkt – was GentleBook kann", `
<p>GentleBook besteht aus drei Teilen. Kund:innen des Studios brauchen <b>keine App und kein Konto</b> – alles läuft im Browser.</p>
<div class="grid3">
  <div class="card"><h3>Buchungsseite</h3><p>Kund:in wählt Leistung → Mitarbeiter:in → freien Termin → erhält die Bestätigung per E-Mail. Freie Zeiten werden live geprüft, rund um die Uhr.</p></div>
  <div class="card"><h3>Link-Seite</h3><p>Die „Visitenkarte“ für Instagram-Bio, TikTok und Google-Profil: Logo, Farben, Buchen-Button, WhatsApp, Route, Social Links. Dazu ein QR-Code für Theke und Flyer.</p></div>
  <div class="card"><h3>Admin-Bereich</h3><p>Kalender (Tag/Woche), Kund:innen mit Historie & Notizen, Leistungen, Team mit Arbeitszeiten & Abwesenheiten, Design, Einstellungen, Dashboard. Läuft auf iPad, Laptop, Handy.</p></div>
</div>

<div class="grid2" style="margin-top:3.5mm;grid-template-columns:1.45fr 1fr">
  <div><img class="shot" src="${img("Assets/Mockups/browser-dashboard.png")}"><p class="small">Dashboard im Demo-Studio „Studio Mila“ (fiktive Daten)</p></div>
  <div>
    <h3 style="margin-top:0">Was automatisch passiert</h3>
    <ul>
      <li><b>Bestätigung</b> sofort per E-Mail, mit Kalender-Export</li>
      <li><b>Erinnerung</b> per E-Mail am Tag vor dem Termin</li>
      <li><b>Selbst stornieren</b> über den persönlichen Link – innerhalb der Frist des Studios (Umbuchen = neue Buchung)</li>
      <li><b>Warteliste</b>: Wird ein Termin frei, bekommt die nächste Person Bescheid, der Platz wird kurz reserviert</li>
      <li><b>No-Show</b> wird nach dem Termin markiert</li>
      <li><b>Pflegehinweise</b> per E-Mail nach dem Termin</li>
    </ul>
  </div>
</div>

<h3>Kundenbindung</h3>
<table>
<tr><th style="width:32%">Funktion</th><th>Was es ist</th><th style="width:14%">Paket</th></tr>
<tr><td><b>Studio-Pass</b></td><td>Persönliche Webseite pro Kund:in: nächster Termin, „Wie immer buchen“ mit einem Tipp, Route & Anruf. (Kein Apple/Google Wallet.)</td><td>alle</td></tr>
<tr><td><b>Empfehlungsprogramm</b></td><td>Empfehlungscode, den Kund:innen weitergeben</td><td>ab Pro</td></tr>
<tr><td><b>„Kunden erinnern“</b></td><td>E-Mail, wenn der nächste Termin fällig ist – nur mit Double-Opt-in</td><td>ab Pro</td></tr>
<tr><td><b>Behandlungspakete</b></td><td>Mehrere Sitzungen als Paket</td><td>ab Pro</td></tr>
<tr><td><b>Stempelpass & Treuepunkte</b></td><td>z. B. nach 10 Besuchen automatisch ein Gutschein</td><td>Agency</td></tr>
<tr><td><b>Gutscheine & 10er-Karten</b></td><td>Als PDF per E-Mail – Wert, Sitzungen oder Rabatt. Eingelöst wird durch das Team bei der Buchung.</td><td>Agency</td></tr>
<tr><td><b>Bewertungen</b></td><td>Bitte um Bewertung nach dem Termin</td><td>Agency</td></tr>
</table>

<h3>Eigene Marke</h3>
<p>Logo, Farben und Designvorlagen (Starter 9, Pro 14, Agency 16). Eigene Domain nur im Agency-Paket. <b>Brand-Import:</b> GentleBook übernimmt Farben, Logo und Leistungen von der bestehenden Website (KI-Analyse ab Pro).</p>

<h3>KI – sinnvoll eingesetzt</h3>
<ul>
<li><b>Service-Finder</b> für unsichere Kund:innen („Welche Behandlung passt zu mir?“): ab Pro regelbasiert, im Agency-Paket mit KI-Erklärungen.</li>
<li><b>KI-Texte</b> für „Kunden erinnern“ (ab Pro) · <b>Chat-Assistent</b> auf der Buchungsseite (Agency).</li>
<li>Vorschläge sind Empfehlungen, <b>keine medizinische Beratung</b>. <b>Im Test ist KI nicht enthalten.</b></li>
</ul>
<div class="card teal" style="margin-top:2mm">
<h3>KI-Kontingent – so erklärst du es</h3>
<p class="say" style="margin:0 0 1.5mm">„Die KI-Funktionen haben ein monatliches Kontingent, das für den normalen Studioalltag großzügig bemessen ist. Ist es aufgebraucht, laufen Finder und Chat automatisch ohne KI weiter – deine Kund:innen bekommen trotzdem passende Vorschläge. Zum Monatsanfang ist es wieder voll, und mehr kannst du jederzeit dazubuchen.“</p>
<table style="margin:0">
<tr><th style="width:38%">Was passiert, wenn es leer ist</th><th>Funktion</th></tr>
<tr><td>läuft <b>ohne KI</b> weiter</td><td>Service-Finder (regelbasiert), Chat, KI-Texte „Kunden erinnern“ (Standardtext), KI-Vorschläge fürs Team</td></tr>
<tr><td><b>pausiert</b> bis Monatsanfang</td><td>Diktat & Akten-Zusammenfassung (ab Pro – gilt also auch für Pro-Studios)</td></tr>
</table>
<p class="small" style="margin:1.5mm 0 0"><b>Intern:</b> Standard 20 $ KI-Kosten pro Studio und Monat (grob: über 10.000 Finder-Erklärungen oder rund 2.000 Diktate). Warn-Mail an das Studio bei 80 %, bei 100 % Mail an Studio und Team. Zusatzpakete A/B/C: 20 / 50 / 100 €, gelten <b>bis Monatsende</b> (Berk-Can schaltet frei, Rechnung geht einmalig automatisch raus). <b>Nach außen keinen Dollarbetrag nennen.</b></p>
</div>
`, true);

// ───────────────────── 2 · Matrix ─────────────────────
const M = [
  ["Mitarbeiter-Konten", "2", "10", "unbegrenzt"],
  ["Leistungen", "15", "50", "unbegrenzt"],
  ["Buchungen pro Monat", "200", "unbegrenzt", "unbegrenzt"],
  ["Online-Buchung 24/7, Live-Verfügbarkeit", Y, Y, Y],
  ["E-Mail-Bestätigung & Erinnerung am Vortag", Y, Y, Y],
  ["Selbst stornieren, Warteliste, No-Show-Markierung", Y, Y, Y],
  ["Buchungsseite, Link-Seite, QR-Code", Y, Y, Y],
  ["Designvorlagen", "9", "14", "16"],
  ["Studio-Pass", Y, Y, Y],
  ["Branche: Walk-in-Liste (Barber), Tattoo-Anfragen mit Referenzbildern, Mindestalter", Y, Y, Y],
  ["Branche: Haarlängen-Preise (Friseur), Gesundheitsfragen (Beauty)", Y, Y, Y],
  ["Pflegehinweis-Mails, Onboarding-Checkliste", Y, Y, Y],
  ["Standorte", Y, Y, Y],
  ["Datenexport (DSGVO), Löschanfrage", Y, Y, Y],
  ["Statistiken & Umsatz", N, Y, Y],
  ["Empfehlungsprogramm, „Kunden erinnern“, Behandlungspakete", N, Y, Y],
  ["NiSV-Dokumentation (Beauty), Farbrezepturen (Friseur/Nail)", N, Y, Y],
  ["Diktat & Akten-Zusammenfassung", N, Y, Y],
  ["Service-Finder", N, "regelbasiert", "mit KI"],
  ["Brand-Import mit KI-Analyse", N, Y, Y],
  ["Stempelpass, Treuepunkte, Gutscheine & 10er-Karten", N, N, Y],
  ["Bewertungen, Anamnesebögen", N, N, Y],
  ["Eigene Domain, API-Zugang, Standort-Admins", N, N, Y],
  ["KI-Chat-Assistent, KI-Design", N, N, Y],
  ["Priority Support", N, Y, Y],
  ["Account Manager", N, N, Y],
];
const s2 = sec("Kapitel 2", "Funktionen nach Paket", `
<p>Diese Tabelle ist verbindlich. Wenn eine Funktion hier nicht steht, gibt es sie nicht – bitte nicht zusagen.</p>
<table>
<tr><th>Funktion</th><th class="c" style="width:13%">Starter</th><th class="c" style="width:13%">Pro</th><th class="c" style="width:13%">Agency</th></tr>
${M.map((r) => `<tr><td>${r[0]}</td><td class="c">${r[1]}</td><td class="c">${r[2]}</td><td class="c">${r[3]}</td></tr>`).join("")}
</table>
<p class="small">Branchenfunktionen erscheinen je nach eingestellter Branche des Studios. Im 14-Tage-Test sind alle Funktionen ohne Limits enthalten – außer KI. KI-Funktionen nutzen ein monatliches KI-Kontingent (siehe Kapitel 1).</p>
<div class="warn"><b>Gibt es nicht:</b> SMS- oder WhatsApp-Erinnerungen · Umbuchen durch Kund:innen (nur Storno + neue Buchung) · Online-Anzahlungen/-Zahlungen der Endkund:innen · Einbettung als Widget/iFrame auf der Website (nur Verlinkung) · Import von Kundenlisten (nur Export) · Auslastungs-/Uhrzeit-Analysen · Kassensystem/TSE · Apple/Google Wallet · Marktplatz/Reichweite.</div>
`);

// ───────────────────── 3 · Preise ─────────────────────
const s3 = sec("Kapitel 3", "Preise, Test & Vertrag", `
<table>
<tr><th style="width:18%">Paket</th><th style="width:15%">Monatlich</th><th style="width:15%">Jährlich</th><th>Limits</th><th style="width:26%">Für wen</th></tr>
<tr><td><b>Starter</b></td><td>29 €</td><td>278 €</td><td>2 Konten · 15 Leistungen · 200 Buchungen/Monat</td><td>Solo, Duo, überschaubares Angebot</td></tr>
<tr><td><b>Pro</b> (empfohlen)</td><td>59 €</td><td>566 €</td><td>10 Konten · 50 Leistungen · unbegrenzte Buchungen</td><td>Teams ab 3 Personen, wachsende Studios</td></tr>
<tr><td><b>Agency</b></td><td>99 €</td><td>950 €</td><td>alles unbegrenzt</td><td>Marke, Treueprogramm, mehrere Standorte</td></tr>
</table>
<div class="grid2">
<div class="card">
<h3>Bedingungen</h3>
<ul>
<li><b>Test:</b> 14 Tage kostenlos, alle Funktionen außer KI, ohne Limits. Keine Kreditkarte, kein automatisches Abo.</li>
<li><b>Nach dem Test:</b> Ohne aktiven Plan wird die Admin-Oberfläche gesperrt.</li>
<li><b>Laufzeit:</b> monatlich oder jährlich, Zahlung im Voraus. Jährlich rund 20 % günstiger.</li>
<li><b>Kündigung:</b> jederzeit zum Ende des laufenden Abrechnungszeitraums.</li>
<li><b>Paketwechsel:</b> Upgrade jederzeit; Downgrade, solange die Nutzung in die Limits passt.</li>
<li><b>Preise:</b> Endpreise, keine Einrichtungsgebühr, keine Provision. Gemäß § 19 UStG keine Umsatzsteuer.</li>
</ul>
</div>
<div class="card">
<h3>Paket in 3 Fragen finden</h3>
<p><span class="num">1</span><b>Wie viele Personen sollen buchbar sein?</b><br>1–2 → Starter · 3–10 → Pro · mehr → Agency</p>
<p><span class="num">2</span><b>Wie viele Online-Buchungen im Monat?</b><br>Mehr als 200 → mindestens Pro</p>
<p><span class="num">3</span><b>Was ist dir besonders wichtig?</b><br>Statistiken, Empfehlungen, NiSV, Farbrezepturen → Pro<br>Stempelpass, Gutscheine, Bewertungen, Anamnese, eigene Domain, KI → Agency</p>
<p class="small">Im Zweifel mit Pro testen – im Test ist ohnehin alles (außer KI) freigeschaltet. Danach passend entscheiden.</p>
</div>
</div>
<div class="warn"><b>Intern – vor Zusagen klären:</b>
<ul style="margin-bottom:0">
<li><b>Agency</b> kostet 99 € im Monat oder 950 € im Jahr – so steht es auch im Deck und auf der Website. Sonderwünsche (mehrere Standorte, eigene Domain) mit Berk-Can abstimmen.</li>
<li><b>Daten nach dem Test:</b> Die Software löscht Betriebsdaten aktuell 30 Tage nach Testende ohne Plan. Daher <b>nicht</b> „deine Daten bleiben für immer“ sagen. Sicher ist: „Ohne Plan wird der Zugang gesperrt. Buch rechtzeitig, dann geht es nahtlos weiter.“</li>
<li><b>Rabatte, Sonderkonditionen, verlängerte Tests:</b> nur nach Rücksprache.</li>
</ul></div>
<h3>Rechenbeispiele für das Gespräch</h3>
<p>Immer mit den Zahlen der Kund:in rechnen, nie Ersparnisse versprechen. Die Decks enthalten zwei Beispielrechnungen:</p>
<ul>
<li><b>Zeit:</b> Anfragen pro Tag × Minuten pro Anfrage × 22 Arbeitstage. Beispiel Hauptdeck: 10 × 3 Min. × 22 = 11 Std. im Monat. Formulierung: „Nicht alles davon fällt weg – aber jede Online-Buchung musst du nicht selbst eintragen.“</li>
<li><b>Provision (hypothetisch):</b> Buchungen × Ø-Preis × 10 % minus 59 €. Beispiel: 100 × 50 € × 10 % = 500 € − 59 € = 441 € im Monat. <b>Keinem Anbieter zuordnen</b> und dazusagen: Viele Plattformen berechnen Provision nur auf Neukund:innen aus dem Marktplatz.</li>
</ul>
`);

// ───────────────────── 4 · Zielgruppen ─────────────────────
const s4 = sec("Kapitel 4", "Zielgruppen, Branchen & Qualifizierung", `
<table>
<tr><th style="width:19%">Branche</th><th>Typischer Schmerz</th><th>Was du zeigst</th><th style="width:21%">Deck</th></tr>
<tr><td><b>Friseursalon</b></td><td>Telefon klingelt, während die Farbe einwirkt; Kund:innen wissen nicht, welche Leistung passt</td><td>Preise nach Haarlänge, Wunsch-Stylist:in, Farbrezepturen ${TP}, „Kunden erinnern“ ${TP}</td><td>Friseursalon</td></tr>
<tr><td><b>Barbershop</b></td><td>Volle Läden, Walk-ins und Termine durcheinander</td><td>Walk-in-Liste mit Ticket, schnelle Buchung, Studio-Pass „Wie immer buchen“</td><td>Barber-Friseur</td></tr>
<tr><td><b>Kosmetik & Beauty</b></td><td>Dokumentationspflichten, Beratungsbedarf, Unverträglichkeiten</td><td>NiSV-Dokumentation ${TP}, Gesundheitsfragen, Service-Finder ${TP}, Anamnesebögen ${TA}</td><td>Beauty-Kosmetik</td></tr>
<tr><td><b>Tattoo & Piercing</b></td><td>Lange Sessions, Anfragen per DM mit Bildern, Altersnachweis</td><td>Anfragen mit Referenzbildern, Mindestalter-Bestätigung, Artists wählbar</td><td>Tattoo-Piercing</td></tr>
<tr><td><b>Gemischt / andere</b></td><td>–</td><td>Allgemeine Vorteile, Branchenfolien im Anhang</td><td>Hauptdeck (iPad oder 16:9)</td></tr>
</table>

<div class="grid2">
<div class="card teal">
<h3>Passt gut, wenn …</h3>
<ul>
<li>Termine heute per Telefon, WhatsApp oder Instagram-DM vergeben werden</li>
<li>das Studio unterbrochen wird, während es arbeitet</li>
<li>eigene Marke & Instagram wichtig sind</li>
<li>Provision oder Preis pro Mitarbeiter:in stört</li>
<li>ein Team von 2–10 Personen gemeinsam plant</li>
<li>Stammkund:innen gebunden werden sollen</li>
</ul>
</div>
<div class="card">
<h3>Passt (noch) nicht, wenn …</h3>
<ul>
<li>SMS-/WhatsApp-Erinnerungen Pflicht sind</li>
<li>Online-Anzahlungen gegen No-Shows gebraucht werden</li>
<li>Kasse/TSE im selben System laufen soll</li>
<li>vor allem Marktplatz-Reichweite für Neukund:innen gesucht wird</li>
<li>ein Widget direkt in die Website eingebettet sein muss</li>
</ul>
<p class="small">Dann ehrlich sagen – ein enttäuschter Kunde kostet mehr als ein verlorener Abschluss. Wunsch notieren und an das Team weitergeben.</p>
</div>
</div>

<h3>Qualifizierungsfragen (5 Minuten)</h3>
<table>
<tr><th style="width:46%">Frage</th><th>Wofür du die Antwort brauchst</th></tr>
<tr><td>Wie vergebt ihr Termine heute – Telefon, WhatsApp, Instagram oder schon ein System?</td><td>Ausgangslage, Wechselaufwand</td></tr>
<tr><td>Wie viele Personen arbeiten mit Terminen?</td><td>Paket (Starter / Pro / Agency)</td></tr>
<tr><td>Wie viele Anfragen kommen am Tag rein – und wie lange dauert eine?</td><td>Zeit-Rechnung auf Folie 3</td></tr>
<tr><td>Wie viele Termine platzen im Monat?</td><td>Erinnerung, Warteliste</td></tr>
<tr><td>Was ist für dich am wichtigsten: Zeit, Marke, Kosten oder Stammkund:innen?</td><td>Welche Folien du vertiefst</td></tr>
<tr><td>Wer entscheidet mit?</td><td>Wer beim nächsten Termin dabei sein sollte</td></tr>
</table>
`);

// ───────────────────── 5 · Prozess ─────────────────────
const s5 = sec("Kapitel 5", "Der Verkaufsprozess", `
<div class="steps">
  <div class="card"><span class="num">1</span><b>Kontakt</b><p>Laden, Instagram, Empfehlung. Kurz vorstellen, Termin für 20–30 Min. vereinbaren.</p></div>
  <div class="card"><span class="num">2</span><b>Gespräch</b><p>Fragen stellen, Deck zeigen, live auf dem iPad demonstrieren.</p></div>
  <div class="card"><span class="num">3</span><b>Test</b><p>Kund:in fragt unter gentlebook.de/register den Testzugang an.</p></div>
  <div class="card"><span class="num">4</span><b>Einrichtung</b><p>Gemeinsam Leistungen, Team, Zeiten und Design anlegen.</p></div>
  <div class="card"><span class="num">5</span><b>Abschluss</b><p>Vor Testende nachfassen, Paket wählen, Link teilen.</p></div>
</div>

<h3>1 · Erstkontakt – ruhig und ohne Druck</h3>
<div class="grid2">
<div class="card"><div class="kicker">Im Laden</div><p class="say">„Hi, ich bin [Name] von GentleBook aus Wuppertal. Wir machen Online-Terminbuchung für Studios wie eures – ohne Provision. Ich will euch nicht aufhalten: Hättet ihr diese Woche 20 Minuten, wenn es ruhiger ist? Ich zeig’s euch auf dem iPad.“</p></div>
<div class="card"><div class="kicker">Instagram-DM</div><p class="say">„Hi [Studio], eure Arbeiten sind richtig stark! Kurze Frage: Wie bucht man bei euch – nur per DM? Wir haben mit GentleBook eine Buchungsseite mit eurem Logo und euren Farben gebaut, ohne Provision. Wenn ihr mögt, zeige ich euch das in 20 Minuten.“</p></div>
</div>
<p class="small">Nach einem Nein nicht nachbohren. Höchstens einmal freundlich nachfassen. Keine künstliche Verknappung, keine „nur heute“-Angebote.</p>

<h3>2 · Das Gespräch (20–30 Minuten)</h3>
<table>
<tr><th style="width:22%">Phase</th><th style="width:10%">Min.</th><th>Was du tust</th></tr>
<tr><td><b>Einstieg</b></td><td>3</td><td>Situation erfragen (Qualifizierungsfragen). Zuhören, Notizen machen.</td></tr>
<tr><td><b>Problem</b></td><td>4</td><td>Folien „Kennst du das?“ und „Was dich Termine kosten“ – mit den Zahlen der Kund:in.</td></tr>
<tr><td><b>Lösung zeigen</b></td><td>8</td><td>Buchungsablauf, Dashboard, Automatik. Am besten live: Buchungsseite auf dem Handy der Kund:in öffnen.</td></tr>
<tr><td><b>Passende Vorteile</b></td><td>5</td><td>Nur 2–3 Themen vertiefen, die zur Kund:in passen (Branchenfolie, Bindung, Marke). Paket immer dazusagen.</td></tr>
<tr><td><b>Preis & nächster Schritt</b></td><td>5</td><td>Paket empfehlen, Test erklären, QR-Code scannen lassen oder Termin für die Einrichtung festlegen.</td></tr>
</table>

<h3>3–5 · Test, Einrichtung, Abschluss</h3>
<ul>
<li><b>Tag 0:</b> Testzugang über gentlebook.de/register angefragt → wir schalten in der Regel innerhalb von 24 h frei. Kund:in bestätigt AGB und AVV, der Test startet.</li>
<li><b>Tag 1–3:</b> Einrichtungstermin (vor Ort oder Video): Leistungen, Team, Öffnungszeiten, Logo, Farben. Checkliste im Dashboard hilft.</li>
<li><b>Tag 3:</b> Buchungslink in Instagram-Bio, Google-Profil und Website; QR-Code an die Theke.</li>
<li><b>Tag 7:</b> Kurz nachfragen: Erste Online-Buchungen? Fragen? Probleme?</li>
<li><b>Tag 11–12:</b> Rückblick und Paketentscheidung, damit der Zugang nach Tag 14 nicht gesperrt wird.</li>
</ul>
`);

// ───────────────────── 6 · Decks & Folienplan ─────────────────────
const slides = [
  ["1", "Titel", "Begrüßung, Studio-Name nennen", "✓", "✓"],
  ["2", "Kennst du das?", "Alltagsprobleme – Kund:in erzählen lassen", "✓", "✓"],
  ["3", "Was dich Termine kosten", "Zeit-Rechnung mit den Zahlen der Kund:in", "–", "✓"],
  ["4", "Du arbeitest. GentleBook bucht.", "Buchung in 4 Schritten", "✓", "✓"],
  ["5", "So einfach buchen deine Kunden", "Echte Screens der Buchung", "–", "✓"],
  ["6", "Dein Dashboard", "Admin-Bereich", "✓", "✓"],
  ["7", "Weniger Verwaltung pro Termin", "Automatik: Bestätigung, Erinnerung, Warteliste, Storno", "–", "✓"],
  ["8", "Kund:innen, die wiederkommen", "Kundenbindung – Pakete dazusagen", "–", "✓"],
  ["9", "Deine eigene digitale Marke", "Logo, Farben, Link-Seite, QR", "✓", "✓"],
  ["(10)", "Branchenfolie", "Nur in den Branchen-Decks: Funktionen für die Branche", "✓", "✓"],
  ["10/11", "Wenn Kund:innen unsicher sind", "KI / Service-Finder – nur bei Interesse", "–", "optional"],
  ["11/12", "Was GentleBook anders macht", "Die 5 Argumente", "✓", "✓"],
  ["12/13", "Was bleibt von deinem Umsatz?", "Provisionsrechnung (hypothetisch) – nur wenn Kund:in Plattform nutzt", "–", "optional"],
  ["13/14", "Die Menschen hinter GentleBook", "Persönlicher Support, Wuppertal", "–", "✓"],
  ["14/15", "Das passende Paket für dich", "Preise", "✓", "✓"],
  ["15/16", "Bereit für den ersten Schritt?", "QR-Code & nächster Schritt", "✓", "✓"],
  ["Anhang", "FAQ, Datenschutz, Einrichtung, Wechsel, Vertrag, Funktionsvergleich, Branchen, Vergleich", "Nur bei Rückfragen anspringen", "–", "bei Bedarf"],
];
const s6 = sec("Kapitel 6", "Die Pitchdecks & dein Folienplan", `
<table>
<tr><th style="width:36%">Datei</th><th style="width:12%">Format</th><th>Wann</th></tr>
<tr><td><b>GentleBook-Pitchdeck-iPad.pptx</b> (+ PDF)</td><td>4:3</td><td>Standard für Termine im Studio auf dem iPad; PDF als Backup</td></tr>
<tr><td><b>GentleBook-Pitchdeck-16-9.pptx</b></td><td>16:9</td><td>Bildschirm, Beamer, Video-Call</td></tr>
<tr><td><b>GentleBook-Friseursalon.pptx</b></td><td>4:3</td><td>Friseursalons</td></tr>
<tr><td><b>GentleBook-Barber-Friseur.pptx</b></td><td>4:3</td><td>Barbershops</td></tr>
<tr><td><b>GentleBook-Beauty-Kosmetik.pptx</b></td><td>4:3</td><td>Kosmetik-, Nagel-, Beautystudios</td></tr>
<tr><td><b>GentleBook-Tattoo-Piercing.pptx</b></td><td>4:3</td><td>Tattoo- und Piercingstudios</td></tr>
</table>
<p>Das Hauptdeck hat 15 Hauptfolien + Anhang (26 Folien). Die Branchen-Decks haben eine zusätzliche Branchenfolie an Position 10, dadurch verschieben sich die folgenden Folien um eins. <b>Jede Folie hat Sprechernotizen</b> mit Formulierungen und Hinweisen – in Keynote/PowerPoint über die Moderatoransicht.</p>

<h3>Welche Folien für welches Gespräch</h3>
<table>
<tr><th style="width:9%">Folie</th><th style="width:29%">Titel</th><th>Zweck</th><th class="c" style="width:11%">Kurz (10 Min.)</th><th class="c" style="width:12%">Voll (30 Min.)</th></tr>
${slides.map((r) => `<tr><td>${r[0]}</td><td><b>${r[1]}</b></td><td>${r[2]}</td><td class="c">${r[3]}</td><td class="c">${r[4]}</td></tr>`).join("")}
</table>
<div class="grid2">
<div class="card"><h3>Folien ausblenden statt löschen</h3>
<p><b>Keynote (iPad):</b> In der Folienübersicht Folie antippen → „Überspringen“.<br><b>PowerPoint:</b> Rechtsklick auf die Folie → „Folie ausblenden“.<br>So bleibt der Anhang für Rückfragen erreichbar – Folie in der Übersicht antippen, um hinzuspringen.</p></div>
<div class="card"><h3>Vor dem Termin anpassen</h3>
<ul>
<li>Folie 3 und Provisionsfolie: Zahlen in den Sprechernotizen durch die der Kund:in ersetzen oder mündlich rechnen</li>
<li>Demo-Studios sind <b>fiktiv</b> – so benennen</li>
<li>Teamfotos nur nach Freigabe zeigen</li>
<li>Offline prüfen: Deck einmal ohne WLAN öffnen</li>
</ul></div>
</div>
`);

// ───────────────────── 7 · Einwände ─────────────────────
const obj = [
  ["Ich habe schon ein Buchungssystem.", "Was gefällt dir daran, was nervt? Spannend wird GentleBook bei eigener Marke, keiner Provision oder fehlenden Branchenfunktionen. 14 Tage parallel testen, ohne etwas zu kündigen."],
  ["Meine Kund:innen rufen lieber an.", "Bleibt möglich – Telefontermine trägst du selbst ein. Online ist ein zusätzlicher Kanal, vor allem abends und am Wochenende."],
  ["Zu teuer.", "Starter 29 €/Monat, keine Provision, keine Einrichtungsgebühr. Gemeinsam rechnen: Was kostet ein geplatzter Termin? 14 Tage kostenlos testen."],
  ["Keine Zeit für die Einrichtung.", "Wir richten gemeinsam ein, Checkliste im Dashboard; ab Pro übernimmt der Brand-Import Farben, Logo und Leistungen von der Website."],
  ["Ich bin schon bei einer Plattform.", "Andere Modelle, keine Abwertung. Plattform für Reichweite, GentleBook für Stammkund:innen und eigene Kanäle – beides kann parallel laufen."],
  ["Ich will keine Provision zahlen.", "Musst du nicht – fester Paketpreis. GentleBook wickelt keine Zahlungen ab, du kassierst wie gewohnt vor Ort."],
  ["Ich brauche eine Website.", "GentleBook ersetzt keine Website, aber Buchungs- und Link-Seite mit deiner Marke – ideal für die Instagram-Bio. Eigene Domain im Agency-Paket."],
  ["Ich muss darüber nachdenken.", "Klar. Was müsstest du noch wissen oder sehen? Den Test kannst du unverbindlich anfragen – kein Auto-Abo, keine Kreditkarte."],
  ["Klappt das mit meinem Team?", "Eigener Kalender pro Person mit Arbeitszeiten, Pausen, Abwesenheiten, Wunsch-Mitarbeiter:in. Starter 2, Pro 10 Konten, Agency unbegrenzt."],
  ["Was passiert mit meinen Kundendaten?", "Die Daten gehören dem Studio. AVV vor dem Start, Export auf Knopfdruck, Double-Opt-in für Marketing-Mails. Rechtstexte auf gentlebook.de. Keine Aussage zum Serverstandort."],
  ["Kann ich jederzeit kündigen?", "Ja, zum Ende des Abrechnungszeitraums. Der Test endet automatisch, kein Abo. Ohne Plan wird der Zugang gesperrt."],
  ["Wie schnell kann ich starten?", "Test anfragen, Freischaltung in der Regel innerhalb von 24 h, gemeinsam einrichten, Link teilen."],
  ["Gibt es SMS- oder WhatsApp-Erinnerungen?", "Nein – Erinnerung per E-Mail am Tag vor dem Termin. Ehrlich sagen, Wunsch notieren und weitergeben."],
  ["Können Kund:innen anzahlen?", "Nein, GentleBook wickelt keine Zahlungen ab. Gegen Ausfälle helfen Erinnerung, Stornofrist, Warteliste und No-Show-Markierung."],
  ["Ist die KI unbegrenzt?", "Nein – es gibt ein monatliches KI-Kontingent, großzügig für den Studioalltag. Ist es leer, laufen Finder und Chat ohne KI weiter; zum Monatsanfang ist es wieder voll, mehr ist für den laufenden Monat dazubuchbar."],
  ["Kann ich meine Kundenliste importieren?", "Es gibt keinen Import. Kund:innen werden bei der ersten Buchung angelegt; künftige Termine trägst du einmalig ein. Größere Bestände: mit dem Team besprechen."],
];
const s7 = sec("Kapitel 7", "Einwände – Kurzantworten", `
<p>Grundhaltung: <b>erst verstehen, dann antworten</b> – mit einer Rückfrage abschließen. Die ausführlichen Antworten mit Rückfragen stehen im Vertriebsleitfaden.</p>
<table>
<tr><th style="width:32%">Einwand</th><th>Kernantwort</th></tr>
${obj.map((o) => `<tr><td><b>„${o[0]}“</b></td><td>${o[1]}</td></tr>`).join("")}
</table>
<h3>Häufige Sachfragen</h3>
<table>
<tr><td style="width:32%"><b>Brauchen Kund:innen eine App?</b></td><td>Nein, läuft im Browser auf Handy, Tablet, Laptop.</td></tr>
<tr><td><b>Funktioniert das mit meiner Website?</b></td><td>Ja, per Link (Button) von Website, Google-Profil oder Instagram. Kein eingebettetes Widget.</td></tr>
<tr><td><b>Können Kund:innen umbuchen?</b></td><td>Sie stornieren über ihren Link und buchen neu.</td></tr>
<tr><td><b>Wie bekomme ich Telefontermine rein?</b></td><td>Das Team trägt sie im Kalender ein.</td></tr>
<tr><td><b>Läuft das auf dem iPad?</b></td><td>Ja, Admin-Bereich im Browser auf iPad, Laptop und Handy.</td></tr>
</table>
`);

// ───────────────────── 8 · Wettbewerb ─────────────────────
const s8 = sec("Kapitel 8", "Wettbewerb – wie wir darüber sprechen", `
<p>Im Markt gibt es zwei Grundmodelle: <b>Marktplätze</b> (Reichweite, häufig Provision auf Neukund:innen aus dem Marktplatz) und <b>reine Software</b> (Abo, oft mit Aufpreis pro Mitarbeiter:in und Zusatzgebühren für SMS, Zahlungen oder Website). GentleBook ist reine Software mit Festpreis und eigener Marke.</p>
<table>
<tr><th style="width:26%"></th><th>Telefon & Papier</th><th>Plattform mit Marktplatz</th><th>GentleBook</th></tr>
<tr><td><b>Buchung</b></td><td>nur zu Öffnungszeiten</td><td>24/7 im Portal</td><td>24/7 auf der eigenen Seite</td></tr>
<tr><td><b>Marke</b></td><td>eigene</td><td>Profil neben anderen Studios</td><td>eigene Buchungs- & Link-Seite</td></tr>
<tr><td><b>Kosten</b></td><td>Zeit</td><td>häufig Provision auf Neukund:innen</td><td>Festpreis, keine Provision</td></tr>
<tr><td><b>Neukund:innen</b></td><td>Empfehlung</td><td><b>Stärke: Marktplatz-Reichweite</b></td><td>über eigene Kanäle (Instagram, Google)</td></tr>
</table>
<div class="warn"><b>Regeln (§ 6 UWG – vergleichende Werbung):</b>
<ul style="margin-bottom:0">
<li>Keine Anbieter abwerten, keine Schwächen behaupten. Stattdessen: „Das ist ein anderes Modell.“</li>
<li>Keine Preise oder Provisionen anderer Anbieter aus dem Kopf nennen. Wenn die Kund:in Zahlen nennt: mit <b>ihren</b> Zahlen rechnen.</li>
<li>Die Provisionsrechnung im Deck ist hypothetisch und keinem Anbieter zugeordnet – so auch sagen.</li>
<li>Reichweite von Marktplätzen anerkennen; Kombination ist legitim.</li>
<li>Details zu einzelnen Anbietern: <b>Wettbewerbsanalyse</b> (intern, Preise vor Nutzung prüfen).</li>
</ul></div>
<h3>Unsere ehrlichen Lücken – und wie du damit umgehst</h3>
<table>
<tr><th style="width:34%">Lücke</th><th>Ehrliche Antwort</th></tr>
<tr><td>Keine Marktplatz-Reichweite</td><td>„Wir bringen dir keine Fremden aus einem Portal – wir machen es deinen Kund:innen leicht, bei dir zu buchen und wiederzukommen.“</td></tr>
<tr><td>Keine SMS/WhatsApp</td><td>„Erinnerung per E-Mail am Vortag. SMS haben wir aktuell nicht.“</td></tr>
<tr><td>Keine Online-Anzahlung</td><td>„Du kassierst vor Ort. Gegen Ausfälle helfen Erinnerung, Stornofrist und Warteliste.“</td></tr>
<tr><td>Keine Kasse</td><td>„GentleBook ist dein Terminsystem, deine Kasse bleibt.“</td></tr>
</table>
`);

// ───────────────────── 9 · Leitplanken ─────────────────────
const s9 = sec("Kapitel 9", "Leitplanken: Was wir sagen – und was nicht", `
<div class="grid2">
<div class="card teal"><h3>Das sagen wir</h3>
<ul>
<li>„Erinnerung per E-Mail am Tag vor dem Termin“</li>
<li>„Keine Provision – fester Monatspreis“</li>
<li>„14 Tage kostenlos, alle Funktionen außer KI, keine Kreditkarte, kein Auto-Abo“</li>
<li>„Funktion X gibt es ab Pro / im Agency-Paket“ – <b>Paket immer dazusagen</b></li>
<li>„Das ist ein Demo-Studio mit fiktiven Daten“</li>
<li>„Das gibt es aktuell nicht – ich nehme den Wunsch mit“</li>
<li>„AVV, TOM und Unterauftragsverarbeiter findest du auf gentlebook.de“</li>
</ul></div>
<div class="card" style="background:#FDECEF"><h3>Das sagen wir nicht</h3>
<ul>
<li>„SMS/WhatsApp-Erinnerung“, „24 Stunden vorher“</li>
<li>„Kund:innen können online anzahlen / umbuchen“</li>
<li>„Server in Deutschland“ (nicht dokumentiert)</li>
<li>„KI unbegrenzt“ oder Dollarbeträge zum KI-Kontingent</li>
<li>„Deine Daten bleiben nach dem Test für immer“</li>
<li>„Du sparst X € / X Stunden“ als Versprechen</li>
<li>„Anbieter Y ist schlecht / nimmt 35 %“</li>
<li>Rabatte, SLAs oder Fristen ohne Rücksprache</li>
<li>„Kommt bald“ für Funktionen ohne Termin</li>
</ul></div>
</div>
<h3>Datenschutz im Vertrieb</h3>
<ul>
<li>Keine echten Kundendaten von Studios in Demos zeigen – nur die Demo-Studios.</li>
<li>Keine Zugangsdaten von Kund:innen annehmen oder notieren; Studios richten ihr Passwort selbst ein.</li>
<li>Lead-Daten (Studio, Ansprechpartner, Telefon) nur für die Kontaktaufnahme nutzen und nicht weitergeben.</li>
</ul>
<h3>Ton</h3>
<p>Wir duzen, wie im Deck. Beratend, ehrlich, ruhig. Kein Druck, keine künstliche Verknappung, keine Rabattschlachten. Ein „Nein, passt gerade nicht“ ist okay – lieber in drei Monaten wiederkommen.</p>
`);

// ───────────────────── 10 · Onboarding ─────────────────────
const s10 = sec("Kapitel 10", "Nach dem Abschluss: Onboarding & Übergabe", `
<div class="steps">
  <div class="card"><span class="num">1</span><b>Gespräch</b><p>Studio verstehen, Paket klären.</p></div>
  <div class="card"><span class="num">2</span><b>Studio anlegen</b><p>Wir legen GentleBook an und senden den Freischalt-Link.</p></div>
  <div class="card"><span class="num">3</span><b>Bestätigen</b><p>Kund:in bestätigt AGB & AVV – 14-Tage-Test startet.</p></div>
  <div class="card"><span class="num">4</span><b>Einrichten</b><p>Leistungen, Team, Zeiten, Logo, Farben – mit Checkliste.</p></div>
  <div class="card"><span class="num">5</span><b>Teilen</b><p>Link in Instagram, Google, Website; QR-Code an die Theke.</p></div>
</div>
<h3>Wechsel von einem anderen System</h3>
<ul>
<li><b>Künftige Termine</b> einmalig in GentleBook eintragen – danach läuft alles an einem Ort.</li>
<li><b>Kundendaten</b> entstehen automatisch bei der ersten Buchung. Es gibt kein Import-Tool – bei größeren Beständen das Team einbinden.</li>
<li><b>Parallelphase:</b> Altes System und GentleBook laufen während des Tests nebeneinander.</li>
<li><b>Links austauschen:</b> neuer Buchungslink in Instagram-Bio, Google-Profil, Website.</li>
</ul>
<h3>Übergabe an das Team – diese Infos brauchen wir</h3>
<div class="box">
<table style="margin:0">
<tr><td style="width:40%">Studio-Name, Adresse, Branche</td><td>Ansprechpartner:in, E-Mail, Telefon</td></tr>
<tr><td>Anzahl Mitarbeiter:innen, Anzahl Leistungen</td><td>Gewünschtes Paket, monatlich oder jährlich</td></tr>
<tr><td>Heutiges System / Wechsel von …</td><td>Besondere Wünsche (Branchenfunktionen, Agency-Anfrage)</td></tr>
<tr><td>Termin für die Einrichtung</td><td>Offene Fragen, Zusagen im Gespräch (schriftlich!)</td></tr>
</table>
</div>
`);

// ───────────────────── 11 · Checklisten ─────────────────────
const s11 = sec("Kapitel 11", "Checklisten, Materialien & Kontakte", `
<div class="grid2">
<div class="card"><h3>Vor dem Termin</h3>
<ul>
<li>☐ Branche & Teamgröße bekannt? Passendes Deck gewählt</li>
<li>☐ Folien für Kurz/Voll ausgeblendet</li>
<li>☐ iPad geladen, Deck offline geöffnet, Moderatoransicht getestet</li>
<li>☐ Instagram / Website des Studios angeschaut</li>
<li>☐ QR-Code auf der letzten Folie einmal selbst gescannt</li>
<li>☐ Spickzettel (Seite 1) dabei</li>
</ul></div>
<div class="card"><h3>Nach dem Termin</h3>
<ul>
<li>☐ Notizen & Zusagen schriftlich festhalten</li>
<li>☐ Testzugang angefragt? Sonst nächsten Schritt vereinbaren</li>
<li>☐ Einrichtungstermin im Kalender</li>
<li>☐ Übergabe-Infos ans Team (Kapitel 10)</li>
<li>☐ Funktionswünsche weitergeben</li>
<li>☐ Nachfassen an Tag 7 und Tag 11–12 eingeplant</li>
</ul></div>
</div>
<h3>Deine Materialien</h3>
<table>
<tr><th style="width:38%">Datei</th><th>Wofür</th><th style="width:14%">Weitergabe</th></tr>
<tr><td>Pitchdecks (6 Dateien)</td><td>Präsentieren – siehe Kapitel 6</td><td>Zeigen; PDF darf weitergegeben werden</td></tr>
<tr><td>GentleBook-Vertriebshandbuch.pdf</td><td>Dieses Dokument – Fakten & Ablauf</td><td>intern</td></tr>
<tr><td>GentleBook-Vertriebsleitfaden.pdf</td><td>12 Einwände in Langform mit Rückfragen</td><td>intern</td></tr>
<tr><td>GentleBook-Wettbewerbsanalyse.pdf</td><td>Anbieter & Modelle im Markt</td><td>intern</td></tr>
<tr><td>GentleBook-Quellen-und-Faktencheck.pdf</td><td>Woher jede Aussage stammt, offene Punkte</td><td>intern</td></tr>
<tr><td>Ordner „Bilder und Logos“</td><td>Logos, QR-Codes, Screenshots für Social Media/Flyer</td><td>nach Rücksprache</td></tr>
</table>
<h3>Wichtige Adressen</h3>
<table>
<tr><td style="width:38%"><b>gentlebook.de</b></td><td>Website: Funktionen, Preise, FAQ, Rechtstexte (AGB, AVV, TOM, Unterauftragsverarbeiter)</td></tr>
<tr><td><b>gentlebook.de/register</b></td><td>Testzugang anfragen (QR-Code im Deck)</td></tr>
<tr><td><b>app.gentlebook.de</b></td><td>Die App: Admin-Login der Studios und Buchungsseiten</td></tr>
</table>
<p class="small">Hinweis: Die Domains werden aktuell umgestellt (App → app.gentlebook.de, Website → gentlebook.de). Bis zur Umstellung Links vor dem Termin einmal prüfen.</p>
<h3>Ansprechpartner im Team</h3>
<div class="grid2">
<div class="card"><b>Berk-Can</b> · Gründer & Lead Developer<br><span class="muted">Agency-Angebote, Sonderkonditionen, Produktfragen, Freischaltung, Provisionsabrechnung</span></div>
<div class="card"><b>Medin</b> · Backend-Spezialist<br><span class="muted">Technische Fragen, Datenübernahme, Schnittstellen</span></div>
</div>
<h3>Deine Vergütung</h3>
<div class="card teal">
<p style="margin-top:0">Du bekommst <b>20 % Provision</b> auf die Paketpreise der Kund:innen, die du gewinnst – <b>so lange, wie die Kund:in zahlt</b>.</p>
<ul style="margin-bottom:1.5mm">
<li><b>Abrechnung im Rhythmus der Kund:in:</b> zahlt sie monatlich, bekommst du deine Provision monatlich; zahlt sie jährlich, bekommst du sie jährlich.</li>
<li><b>Kündigt die Kund:in, endet auch deine Provision</b> für dieses Studio.</li>
<li>Der kostenlose Test zählt nicht – Provision gibt es erst für bezahlte Pakete.</li>
</ul>
<table style="margin-bottom:1mm">
<tr><th>Paket</th><th class="c">Kund:in zahlt</th><th class="c">Deine Provision</th></tr>
<tr><td>Starter monatlich</td><td class="c">29 €</td><td class="c"><b>5,80 €</b> / Monat</td></tr>
<tr><td>Pro monatlich</td><td class="c">59 €</td><td class="c"><b>11,80 €</b> / Monat</td></tr>
<tr><td>Agency monatlich</td><td class="c">99 €</td><td class="c"><b>19,80 €</b> / Monat</td></tr>
<tr><td>Starter jährlich</td><td class="c">278 €</td><td class="c"><b>55,60 €</b> / Jahr</td></tr>
<tr><td>Pro jährlich</td><td class="c">566 €</td><td class="c"><b>113,20 €</b> / Jahr</td></tr>
<tr><td>Agency jährlich</td><td class="c">950 €</td><td class="c"><b>190,00 €</b> / Jahr</td></tr>
</table>
<p class="small" style="margin:0">Beispiel: 10 Studios im Pro-Paket (monatlich) = 118 € Provision jeden Monat, solange alle zahlen. Tipp: Gute Einrichtung und Nachbetreuung halten Kund:innen – und damit deine Provision.</p>
</div>
<div class="box" style="margin-top:3.5mm"><b>Intern zu ergänzen:</b> interner Kanal für Leads & Übergaben · wer die Freischaltung macht und wie schnell · Freigabe der Teamfotos für Präsentationen.</div>
<p class="small" style="margin-top:4mm">Stand: Dezember 2026. Grundlage: Quellcode GentleBook API & App, Marketing-Website, Pitchdecks. Änderungen an Preisen oder Funktionen werden zuerst im Faktencheck nachgezogen.</p>
`);

const html = `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><title>GentleBook – Vertriebshandbuch</title><style>${CSS}</style></head><body>
${cover}${toc}${s1}${s2}${s3}${s4}${s5}${s6}${s7}${s8}${s9}${s10}${s11}</body></html>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.setContent(html, { waitUntil: "load" });
  const name = "GentleBook-Vertriebshandbuch.pdf";
  await p.pdf({ path: path.join(ROOT, name), format: "A4", printBackground: true, displayHeaderFooter: true,
    headerTemplate: "<span></span>",
    footerTemplate: `<div style="font-size:7pt;color:#8A90A2;width:100%;padding:0 16mm;display:flex;justify-content:space-between;font-family:Arial"><span>GentleBook · Vertriebshandbuch · intern</span><span class="pageNumber"></span></div>`,
    margin: { top: "16mm", bottom: "18mm", left: "16mm", right: "16mm" } });
  await b.close();
  console.log("written", name);
})();
