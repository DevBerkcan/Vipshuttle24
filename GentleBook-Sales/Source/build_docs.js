/*
 * Erzeugt GentleBook-Vertriebsleitfaden.pdf und GentleBook-Wettbewerbsanalyse.pdf
 * (HTML -> PDF über Playwright/Chromium).  node build_docs.js
 */
const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");
const ROOT = path.join(__dirname, "..");
const logo = "data:image/png;base64," + fs.readFileSync(path.join(ROOT, "Assets/Logos/gentlebook-mark-512.png")).toString("base64");

const CSS = `
@page { size: A4; margin: 18mm 17mm 18mm 17mm; }
* { box-sizing: border-box; }
body { font-family: Arial, Helvetica, sans-serif; color: #14162B; font-size: 10.5pt; line-height: 1.5; margin: 0; }
h1 { font-family: Georgia, 'DejaVu Serif', serif; font-size: 26pt; margin: 0 0 4mm; line-height: 1.15; }
h2 { font-family: Georgia, 'DejaVu Serif', serif; font-size: 15pt; margin: 9mm 0 3mm; break-after: avoid; }
h3 { font-size: 11pt; margin: 0 0 1.5mm; }
.kicker { color: #6355E4; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; font-size: 8.5pt; }
.lead { font-size: 12pt; color: #3c4160; }
.head { display: flex; align-items: center; gap: 3mm; margin-bottom: 10mm; font-weight: 700; font-size: 12pt; }
.head img { width: 8mm; height: 8mm; }
.card { background: #F4F3FB; border-radius: 3mm; padding: 4mm 5mm; margin: 0 0 3.5mm; break-inside: avoid; }
.card p { margin: 1mm 0; }
.q { font-family: Georgia, 'DejaVu Serif', serif; font-size: 12pt; font-weight: 700; margin-bottom: 1.5mm; }
.label { font-size: 8pt; font-weight: 700; color: #6355E4; text-transform: uppercase; letter-spacing: .08em; }
.follow { color: #0E6E66; }
.warn { background: #FFF6E0; border-radius: 3mm; padding: 3mm 5mm; margin: 3mm 0; break-inside: avoid; }
table { width: 100%; border-collapse: collapse; font-size: 9pt; margin: 2mm 0 4mm; }
th { background: #0B0C1A; color: #fff; text-align: left; padding: 2mm; }
td { padding: 2mm; vertical-align: top; border-bottom: 1px solid #DCDAE8; }
tr:nth-child(even) td { background: #F7F6FC; }
ul { margin: 1mm 0 2mm 5mm; padding: 0; } li { margin: .6mm 0; }
.small { font-size: 8.5pt; color: #5B6478; }
.pb { break-before: page; }
a { color: #6355E4; }
`;
const page = (title, body) => `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><title>${title}</title><style>${CSS}</style></head><body>
<div class="head"><img src="${logo}">GentleBook</div>${body}</body></html>`;

// ───────────────────────── Vertriebsleitfaden ─────────────────────────
const objections = [
  ["„Ich habe bereits ein Buchungssystem.“",
   "Super, dann kennst du die Vorteile schon. Mich würde interessieren: Was gefällt dir daran – und was nervt dich? GentleBook ist dann spannend, wenn dir eine eigene Marke statt eines Portalprofils wichtig ist, wenn du keine Provision zahlen willst oder wenn dir Branchenfunktionen fehlen (z. B. Walk-in-Liste, Tattoo-Anfragen, NiSV-Dokumentation). Du kannst 14 Tage parallel testen, ohne etwas zu kündigen.",
   "Was müsste ein neues System besser machen, damit sich ein Wechsel für dich lohnt?"],
  ["„Meine Kunden rufen lieber an.“",
   "Das ist völlig okay – Telefonbuchungen trägst du weiter selbst ein. Die Online-Buchung ist ein zusätzlicher Kanal, vor allem für Anfragen abends und am Wochenende und für jüngere Kund:innen, die lieber tippen als telefonieren. Jede Buchung, die online reinkommt, ist ein Anruf weniger während der Behandlung.",
   "Wie viele Anfragen kommen bei dir außerhalb der Öffnungszeiten rein?"],
  ["„Das ist mir zu teuer.“",
   "Verstehe ich. Lass uns kurz rechnen: Starter kostet 29 € im Monat. Wenn GentleBook dir nur einen ausgefallenen Termin im Monat erspart oder ein paar Stunden Telefonzeit, ist das meist schon ausgeglichen. Es gibt keine Provision und keine Einrichtungsgebühr. Und du kannst 14 Tage kostenlos testen, ohne Kreditkarte.",
   "Was kostet dich ein Termin, der nicht wahrgenommen wird?"],
  ["„Ich habe keine Zeit für die Einrichtung.“",
   "Genau deshalb machen wir das gemeinsam: Nach einem kurzen Gespräch legen wir dein Studio an; Leistungen, Team und Öffnungszeiten richten wir zusammen ein. Im Dashboard führt dich eine Checkliste durch die Schritte. Ab Pro kann GentleBook Farben, Logo und Leistungen von deiner Website übernehmen.",
   "Wann hättest du diese Woche eine halbe Stunde, damit wir das zusammen machen?"],
  ["„Ich nutze bereits Treatwell / Planity / Fresha / Booksy …“",
   "Das sind etablierte Anbieter, und gerade Marktplätze können dir neue Kund:innen bringen. Der Unterschied liegt im Modell: Bei GentleBook buchen Kund:innen auf deiner eigenen Seite mit deiner Marke, zu einem festen Monatspreis ohne Provision. Manche Studios nutzen einen Marktplatz für Reichweite und eine eigene Buchungsseite für Stammkund:innen. (Keine Konkurrenten abwerten, keine Konditionen anderer Anbieter aus dem Kopf nennen.)",
   "Wie viele deiner Buchungen kommen heute über das Portal – und wie viele von Stammkund:innen?"],
  ["„Ich möchte keine Provision zahlen.“",
   "Musst du bei GentleBook auch nicht. Du zahlst nur den festen Preis deines Pakets – egal, wie viele Termine reinkommen (Starter bis 200 Buchungen im Monat, ab Pro unbegrenzt). GentleBook wickelt keine Zahlungen ab; du kassierst wie gewohnt vor Ort.",
   "Weißt du, wie viel du im letzten Monat an Provision oder Gebühren gezahlt hast?"],
  ["„Ich brauche eine eigene Website.“",
   "GentleBook ersetzt keine komplette Website, aber du bekommst eine eigene Buchungsseite und eine Link-Seite mit deinem Logo, deinen Farben, Instagram, WhatsApp und Route – viele nutzen das als Link in der Instagram-Bio. Hast du eine Website, verlinkst du deine Buchungsseite einfach von dort. Im Agency-Paket ist auch eine eigene Domain möglich.",
   "Wo landen deine Kund:innen heute, wenn sie dich bei Instagram oder Google finden?"],
  ["„Ich möchte erst darüber nachdenken.“",
   "Klar, das ist eine Entscheidung für deinen Alltag. Damit du sie gut treffen kannst: Was müsstest du noch wissen oder sehen? Du kannst den Testzugang auch ganz unverbindlich anfragen – kein Auto-Abo, keine Kreditkarte.",
   "Was ist der wichtigste Punkt, über den du nachdenken möchtest?"],
  ["„Funktioniert das auch für mein Team?“",
   "Ja. Jede Mitarbeiterin bekommt ihren eigenen Kalender mit Arbeitszeiten, Pausen und Abwesenheiten, und Kund:innen können ihre Wunsch-Mitarbeiterin wählen. Mitarbeiter:innen können einen eigenen Login bekommen. Starter enthält 2 Mitarbeiter-Konten, Pro bis zu 10 – ohne Aufpreis pro Person –, Agency unbegrenzt, auch mit mehreren Standorten.",
   "Wie viele Personen in deinem Team sollen online buchbar sein?"],
  ["„Was passiert mit meinen Kundendaten?“",
   "Die Daten gehören deinem Studio. Vor dem Start bestätigst du einen Auftragsverarbeitungsvertrag; AVV, TOM, Löschkonzept und Unterauftragsverarbeiter stehen auf der Website. Du kannst deine Daten selbst exportieren, und Marketing-E-Mails an Kund:innen gehen nur mit Double-Opt-in raus. (Keine Aussagen zum Serverstandort machen, solange er nicht offiziell dokumentiert ist – auf AVV verweisen.)",
   "Gibt es bei dir bestimmte Datenschutz-Anforderungen, die ich mit dir prüfen soll?"],
  ["„Kann ich jederzeit kündigen?“",
   "Ja – Monats- und Jahresabos sind zum Ende des laufenden Abrechnungszeitraums kündbar. Der Test endet automatisch, es gibt kein automatisches Abo. Ohne aktiven Plan wird die Admin-Oberfläche nach dem Test gesperrt – deine Daten gehen dabei nicht verloren. (Intern: Die Software löscht Betriebsdaten aktuell 30 Tage nach Testende ohne Plan – keine Zusage „Daten bleiben dauerhaft“ geben, bis das geklärt ist.)",
   "Würdest du eher monatlich starten oder direkt jährlich mit rund 20 % Ersparnis?"],
  ["„Wie schnell kann ich starten?“",
   "Sehr schnell: Testzugang anfragen, kurzes Gespräch, wir legen dein Studio an – laut unseren Bedingungen erfolgt die Freischaltung in der Regel innerhalb von 24 Stunden. Danach Leistungen und Team eintragen, Link teilen, fertig.",
   "Sollen wir direkt einen Termin für die Einrichtung festlegen?"],
];

const leitfaden = page("GentleBook – Vertriebsleitfaden", `
<div class="kicker">Intern · Vertrieb</div>
<h1>Vertriebsleitfaden</h1>
<p class="lead">Für Gespräche mit Salons und Studios. Begleitend zum Pitchdeck – Ton: ruhig, ehrlich, beratend. Keine aggressiven Abschlusstechniken.</p>

<h2>Gesprächsablauf (ca. 20–30 Minuten)</h2>
<table>
<tr><th style="width:24%">Phase</th><th style="width:16%">Folien</th><th>Ziel & Leitfragen</th></tr>
<tr><td><b>1 Einstieg</b></td><td>1–2</td><td>Beziehung aufbauen, aktuelle Situation verstehen. „Wie vergebt ihr Termine heute?“ „Wie oft wirst du während einer Behandlung unterbrochen?“</td></tr>
<tr><td><b>2 Problem greifbar machen</b></td><td>3</td><td>Beispielrechnung mit den Zahlen des Kunden. Keine Ersparnis versprechen.</td></tr>
<tr><td><b>3 Lösung zeigen</b></td><td>4–6</td><td>Buchungsablauf und Dashboard; wenn möglich Live-Demo auf dem iPad.</td></tr>
<tr><td><b>4 Mehrwert</b></td><td>7–10 (+ Branchenfolie)</td><td>Nur die Punkte vertiefen, die zum Studio passen. Paketzuordnung immer offen sagen.</td></tr>
<tr><td><b>5 Unterschied</b></td><td>11–13</td><td>Modell statt Anbieter vergleichen. Persönlichen Support betonen.</td></tr>
<tr><td><b>6 Angebot & Abschluss</b></td><td>14–15</td><td>Erst Teamgröße erfragen, dann Paket empfehlen. Nächsten Schritt konkret vereinbaren.</td></tr>
</table>

<h2>Leitplanken – was wir sagen und was nicht</h2>
<div class="warn"><b>Nicht versprechen</b> (gibt es aktuell nicht): SMS- oder WhatsApp-Erinnerungen · Online-Anzahlungen oder Online-Zahlungen · Umbuchen durch Kund:innen (nur Stornieren) · Einbettung als Widget/iFrame (nur Verlinkung) · Import-Funktion für Kundenlisten · Auslastungs-/Uhrzeit-Analysen · „Server in Deutschland“ (nicht dokumentiert) · feste Reaktionszeiten außerhalb vereinbarter Agency-SLAs.</div>
<ul>
<li>Erinnerungen laufen <b>per E-Mail am Tag vor dem Termin</b>.</li>
<li>Stempelpass, Treuepunkte, Gutscheine, Bewertungen, Anamnesebögen, eigene Domain, API und KI-Chat sind <b>Agency</b>. Empfehlungen, „Kunden erinnern“, Behandlungspakete, NiSV und Statistiken <b>ab Pro</b>.</li>
<li>Im 14-Tage-Test sind <b>alle Funktionen außer KI</b> enthalten.</li>
<li>KI-Funktionen haben ein <b>monatliches KI-Kontingent</b>: großzügig für den Studioalltag, erneuert sich zum Monatsanfang, erweiterbar. Ist es leer, laufen Finder und Chat ohne KI weiter; Diktat und Akten-Zusammenfassung pausieren. Nie „KI unbegrenzt“ sagen.</li>
<li>Wettbewerber nie abwerten und keine Konditionen anderer Anbieter nennen, die nicht aktuell geprüft sind. Die Provisionsrechnung im Deck ist <b>hypothetisch</b>.</li>
<li>Demo-Studios (Studio Mila, Noir Barber Club, Atelier Belle Kosmetik, Black Lotus Tattoo) sind <b>fiktiv</b> – so auch benennen.</li>
</ul>

<h2>Die 12 häufigsten Einwände</h2>
${objections.map(([q, a, f], i) => `<div class="card"><div class="q">${i + 1}. ${q}</div><p><span class="label">Antwort</span><br>${a}</p><p class="follow"><span class="label">Rückfrage</span><br>${f}</p></div>`).join("")}

<h2>Paketempfehlung – Faustregeln</h2>
<table>
<tr><th>Situation</th><th>Empfehlung</th></tr>
<tr><td>Solo oder zu zweit, überschaubares Angebot, unter 200 Online-Buchungen im Monat</td><td><b>Starter</b> – 29 €/Monat (278 €/Jahr)</td></tr>
<tr><td>Team ab 3 Personen, mehr als 15 Leistungen, Wunsch nach Statistiken, Empfehlungen oder NiSV</td><td><b>Pro</b> – 59 €/Monat (566 €/Jahr)</td></tr>
<tr><td>Treue-/Stempelpass, Gutscheine, Bewertungen, Anamnesebögen, eigene Domain, mehrere Standorte, KI</td><td><b>Agency</b> – 99 €/Monat (950 €/Jahr)</td></tr>
</table>

<h2>Nach dem Gespräch</h2>
<ul>
<li>Testzugang über <b>gentlebook.de/register</b> anfragen lassen (QR-Code im Deck).</li>
<li>Einrichtungstermin direkt im Kalender vereinbaren.</li>
<li>Bei offenen Fragen (Datenschutz, Datenübernahme, Sonderwünsche im Agency-Paket) schriftlich nachfassen – nur Zusagen machen, die intern abgestimmt sind.</li>
</ul>
<p class="small">Stand: Dezember 2026. Grundlage: Quellcode GentleBook API/UI und Marketing-Website. Details siehe GentleBook-Quellen-und-Faktencheck.md.</p>
`);

// ───────────────────────── Wettbewerbsanalyse ─────────────────────────
const comp = [
  ["Treatwell", "Marktplatz + Salon-Software", "Software ab ca. 39 €/Monat (Starter) bzw. 49 € (Advanced), zzgl. MwSt.; TSE-Kasse ca. 7,50 €/Monat. Provision auf Neukund:innen über den Marktplatz „je nach Standort“; über eigene Kanäle 0 %.", "Höhe der Marktplatz-Provision nur aus Drittquellen (genannt ~35 %) – nicht offiziell bestätigt."],
  ["Planity", "Marktplatz + Software", "Keine öffentlichen Preise; wirbt mit „keine Provision“. Kartenterminal ca. 0,79 % + 0,19 € je Zahlung.", "Abo-Preise nur auf Anfrage."],
  ["Beautinda", "Marktplatz + Software", "Free / Pro ca. 19,90 € / VIP ca. 39,90 € netto (bei jährlicher Zahlung). Online-Zahlung ca. 1,95 % + 0,45 €.", "Konditionen bei monatlicher Zahlung nicht geprüft."],
  ["Salonized", "Salon-Software", "Basic ca. 39 € + 7,50 € je weiterem Mitarbeiter; Pro ca. 59 €. SMS ca. 0,11–0,15 €; Payments ca. 1 %; Website-Add-on ca. 19 €.", "Preise können je Land/Zahlweise abweichen."],
  ["Fresha", "Marktplatz + Software", "Abo ca. 19,95 $ (Independent) bzw. 14,95 $ je Teammitglied; einmalig 20 % auf Neukund:innen aus dem Marktplatz (mind. ca. 6 $); eigene Kanäle provisionsfrei.", "USD-Angaben; EUR-Preise nicht verifiziert."],
  ["Booksy", "Marktplatz + Software", "ca. 35 €/Monat + 7 € je weiterer Person; keine Mindestlaufzeit.", "Stand der Recherche, nicht offiziell gegengeprüft."],
  ["Shore", "Salon-/Dienstleister-Software", "ca. 39,90–49,90 €/Monat laut Drittquellen; Jahresverträge verbreitet; Buchungsseite auf Shore-Subdomain.", "Nur Drittquellen – nicht verifiziert."],
  ["TIMIFY", "Terminbuchungs-Software", "Free-Tarif; Premium ca. 31 € (jährlich ca. 25 €) je Standort.", "—"],
  ["Celmae", "—", "Keine belastbaren Informationen gefunden.", "Nicht verifiziert – nicht verwenden."],
];
const wa = page("GentleBook – Wettbewerbsanalyse (intern)", `
<div class="kicker">Intern · Nicht zur Weitergabe</div>
<h1>Wettbewerbsanalyse</h1>
<p class="lead">Überblick über Geschäftsmodelle im DACH-Markt für Salon- und Studio-Buchung. Grundlage für Positionierung und Gesprächsführung – <b>nicht</b> für öffentliche Vergleichswerbung.</p>
<div class="warn"><b>Rechtlicher Hinweis:</b> Vergleichende Werbung ist nach § 6 UWG nur eingeschränkt zulässig. Im Pitchdeck werden daher keine Anbieter genannt; verglichen werden nur Organisationsformen (Telefon & Papier / Plattform mit Marktplatz / GentleBook). Die Provisionsrechnung im Deck ist hypothetisch und keinem Anbieter zugeordnet.</div>
<div class="warn"><b>Datenstand:</b> Web-Recherche vom 18.12.2026. Die offiziellen Preisseiten der Anbieter konnten aus der Arbeitsumgebung nicht direkt abgerufen werden; Angaben stammen aus Suchergebnissen, Anbieter-Snippets und Drittquellen. <b>Vor jeder Verwendung im Gespräch auf der offiziellen Anbieterseite prüfen.</b> Alle Preise ca.-Angaben.</div>

<h2>Anbieter im Überblick</h2>
<table>
<tr><th style="width:14%">Anbieter</th><th style="width:18%">Modell</th><th>Öffentlich auffindbare Konditionen (ca.)</th><th style="width:24%">Verifizierung</th></tr>
${comp.map((r) => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td class="small">${r[3]}</td></tr>`).join("")}
</table>

<h2>Erkenntnisse</h2>
<ul>
<li><b>Zwei Grundmodelle:</b> Marktplätze (Reichweite, dafür häufig Provision auf Neukund:innen aus dem Marktplatz) und reine Software (Abo, oft mit Aufpreis pro Mitarbeiter:in oder Zusatzgebühren für SMS/Payments).</li>
<li><b>Provision betrifft meist nur Marktplatz-Neukund:innen</b> – nicht alle Buchungen. Das im Gespräch fair darstellen.</li>
<li><b>Preis pro Kopf</b> ist verbreitet. GentleBook Pro enthält bis zu 10 Mitarbeiter-Konten zum Festpreis von 59 €.</li>
<li><b>Zusatzgebühren</b> (SMS, Payment, Website-Add-ons, Kasse) sind bei vielen Anbietern üblich. GentleBook: keine Einrichtungsgebühr, keine Transaktionsgebühren (wickelt aber auch keine Zahlungen ab und versendet keine SMS).</li>
<li><b>Ehrliche Lücken von GentleBook</b> gegenüber dem Markt: keine Marktplatz-Reichweite, keine SMS-/WhatsApp-Erinnerungen, keine Online-Anzahlung, kein Kassensystem, kein Umbuchen durch Kund:innen, kein Website-Widget.</li>
</ul>

<h2>Positionierung von GentleBook</h2>
<table>
<tr><th style="width:28%">Säule</th><th>Belegbare Aussage</th></tr>
<tr><td><b>Unabhängigkeit</b></td><td>Eigene Buchungs- und Link-Seite in eigener Marke; Kund:innen buchen nicht in einem Portal neben anderen Studios.</td></tr>
<tr><td><b>Wirtschaftlichkeit</b></td><td>Festpreis ohne Provision; Pro bis 10 Mitarbeiter-Konten; keine Einrichtungsgebühr; 14 Tage Test ohne Kreditkarte und ohne Auto-Abo.</td></tr>
<tr><td><b>Automatisierung</b></td><td>24/7-Buchung, Live-Verfügbarkeit, E-Mail-Bestätigung und -Erinnerung, Warteliste mit Nachrücken, Self-Storno, No-Show-Markierung.</td></tr>
<tr><td><b>Kundenbindung</b></td><td>Studio-Pass (alle), Empfehlungen & „Kunden erinnern“ (ab Pro), Stempelpass/Treuepunkte/Gutscheine/Bewertungen (Agency).</td></tr>
<tr><td><b>Branchentiefe</b></td><td>Walk-in-Liste, Tattoo-Anfragen mit Referenzbildern, NiSV-Dokumentation, Haarlängen-Preise, Farbrezepturen, Gesundheitsfragen, Anamnesebögen.</td></tr>
<tr><td><b>Persönlichkeit</b></td><td>Entwicklerteam aus Wuppertal als direkter Ansprechpartner.</td></tr>
</table>

<h2>Gesprächsregeln</h2>
<ul>
<li>Nie Schwächen anderer Anbieter behaupten. Stattdessen: „Das ist ein anderes Modell.“</li>
<li>Wenn der Kunde Konditionen eines Anbieters nennt: zuhören, nicht korrigieren, mit seinen Zahlen rechnen.</li>
<li>Marktplatz-Reichweite anerkennen; ggf. Kombination empfehlen (Marktplatz für Neukund:innen, GentleBook für Stammkund:innen und eigene Kanäle).</li>
</ul>
<p class="small">Erstellt im Dezember 2026. Interne Grundlage zusätzlich: gentlebook-website/docs/competitive-positioning.md.</p>
`);

(async () => {
  const b = await chromium.launch();
  for (const [html, name] of [[leitfaden, "GentleBook-Vertriebsleitfaden.pdf"], [wa, "GentleBook-Wettbewerbsanalyse.pdf"]]) {
    const p = await b.newPage();
    await p.setContent(html, { waitUntil: "load" });
    await p.pdf({ path: path.join(ROOT, name), format: "A4", printBackground: true, displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate: `<div style="font-size:7pt;color:#8A90A2;width:100%;padding:0 17mm;display:flex;justify-content:space-between;font-family:Arial"><span>GentleBook · ${name.replace(".pdf", "").replace("GentleBook-", "")}</span><span class="pageNumber"></span></div>`,
      margin: { top: "18mm", bottom: "18mm", left: "17mm", right: "17mm" } });
    console.log("written", name);
  }
  await b.close();
})();
