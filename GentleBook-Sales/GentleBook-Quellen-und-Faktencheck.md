# GentleBook – Quellen & Faktencheck

Stand: 18.12.2026 · Grundlage für alle Aussagen in Pitchdecks, Vertriebsleitfaden und Wettbewerbsanalyse.

## 1. Quellen

| Quelle | Genutzt für | Status |
|---|---|---|
| `DevBerkcan/Gentle.Book.API` (.NET 8) | Funktionsumfang, Tarif-Gates, Limits, Test-/Löschlogik | lokal geklont, **nicht verändert** |
| `DevBerkcan/Gentle.Book.UI` (Next.js 14) | Screens, Buchungsablauf, Admin-Funktionen | lokal geklont, **nicht verändert** |
| `gentlebook-website` (Marketing-Seite) | Preise (`src/lib/pricing.ts`), Paketinhalte & Bedingungen (`src/lib/dictionaries.ts`), Testzeitraum (`src/lib/siteConfig.ts`), Team, Rechtstexte, interne Positionierung (`docs/competitive-positioning.md`) | lokal geklont, **nicht verändert** |
| gentlebook.de, gentlebook-website.vercel.app, Vercel-Projekt | – | **aus der Arbeitsumgebung nicht erreichbar** (Proxy-Sperre) – Live-Stand nicht geprüft |
| Web-Recherche Wettbewerb (18.12.2026) | Wettbewerbsanalyse | offizielle Preisseiten nicht direkt abrufbar → siehe Abschnitt 5 |

**Screenshots:** Alle Produktbilder stammen aus einer lokalen, isolierten Demo-Installation (eigene SQL-Server-Datenbank `GentleBookDemo`, API im Development-Modus, UI-Production-Build auf localhost) mit **fiktiven Daten**. Es wurden keine echten Kundendaten, Zugangsdaten oder produktiven Systeme verwendet oder verändert. Demo-Studios: *Studio Mila* (Friseur), *Noir Barber Club*, *Atelier Belle Kosmetik*, *Black Lotus Tattoo* – im Deck als „Demobeispiel“ / „Demo-Studio mit fiktiven Daten“ gekennzeichnet. In den Admin-Screenshots wurde die angezeigte Demo-URL `localhost:3000` per Text-Ersetzung durch `https://app.gentlebook.de` ersetzt (künftige App-Domain nach dem Domain-Tausch; Screenshots neu aufgenommen am 18.12.2026).

## 2. Funktionsmatrix (aus dem Code verifiziert)

| Funktion | Starter | Pro | Agency | Test | Hinweis |
|---|---|---|---|---|---|
| Mitarbeiter-Konten | 2 | 10 | unbegrenzt | unbegrenzt | PlanLimits |
| Leistungen | 15 | 50 | unbegrenzt | unbegrenzt | |
| Buchungen / Monat | 200 | unbegrenzt | unbegrenzt | unbegrenzt | |
| Online-Buchung 24/7, Live-Verfügbarkeit | ✓ | ✓ | ✓ | ✓ | |
| E-Mail-Bestätigung inkl. Kalender-Export | ✓ | ✓ | ✓ | ✓ | |
| Erinnerung | E-Mail | E-Mail | E-Mail | E-Mail | Job täglich 08:00 UTC für Termine am Folgetag – **nicht** exakt 24 h vorher, **kein SMS/WhatsApp** |
| Self-Storno durch Kund:in | ✓ | ✓ | ✓ | ✓ | innerhalb `CancellationHoursNotice`; **kein Umbuchen** |
| Warteliste | ✓ | ✓ | ✓ | ✓ | bei Absage E-Mail an Nächste:n, Slot 15 Min. reserviert |
| No-Show-Markierung | ✓ | ✓ | ✓ | ✓ | automatisch 2 h nach Terminende |
| Link-Seite, QR-Code | ✓ | ✓ | ✓ | ✓ | |
| Designvorlagen (16 gesamt) | 9 | 14 | 16 | 16 | |
| Studio-Pass (`/pass/{token}`) | ✓ | ✓ | ✓ | ✓ | Webseite, **kein Apple/Google Wallet**; Teilfunktionen planabhängig |
| Walk-in-Liste | ✓ | ✓ | ✓ | ✓ | Branche Barbershop, abschaltbar |
| Tattoo-Anfragen mit Referenzbildern | ✓ | ✓ | ✓ | ✓ | Branche Tattoo |
| Mindestalter-Bestätigung | ✓ | ✓ | ✓ | ✓ | |
| Haarlängen-Preise | ✓ | ✓ | ✓ | ✓ | Branche Friseur |
| Gesundheitsfragen, Mindestabstand | ✓ | ✓ | ✓ | ✓ | Branche Beauty |
| Pflegehinweis-Mails nach Termin | ✓ | ✓ | ✓ | ✓ | nach Status „Completed“ |
| Onboarding-Checkliste | ✓ | ✓ | ✓ | ✓ | |
| Standorte | ✓ | ✓ | ✓ | ✓ | Standort-Admins nur Agency |
| Brand-Import per URL/manuell | ✓ | ✓ | ✓ | ✓ | KI-Analyse ab Pro |
| Statistiken & Umsatz | – | ✓ | ✓ | ✓ | |
| Empfehlungsprogramm | – | ✓ | ✓ | ✓ | |
| „Kunden erinnern“ (Recall) | – | ✓ | ✓ | ✓ | nur mit Double-Opt-in; KI-Texte ab Pro |
| Behandlungspakete | – | ✓ | ✓ | ✓ | |
| NiSV-Dokumentation | – | ✓ | ✓ | ✓ | Branche Beauty |
| Farbrezepturen | – | ✓ | ✓ | ✓ | Friseur/Nail |
| Service-Finder | – | regelbasiert | mit KI-Erklärungen | – | Screenshot im Deck zeigt den regelbasierten Modus |
| Diktat & Akten-Zusammenfassung | – | ✓ | ✓ | – | |
| Treuepunkte, Stempelpass | – | – | ✓ | ✓ | |
| Gutscheine / 10er-Karten (PDF + E-Mail) | – | – | ✓ | ✓ | Einlösung nur durch Team bei manueller Buchung |
| Bewertungen | – | – | ✓ | ✓ | |
| Anamnesebögen | – | – | ✓ | ✓ | Beauty/Hair/Nail/Barber/Tattoo/Massage |
| Eigene Domain | – | – | ✓ | | manuelle Verifizierung durch SuperAdmin |
| API-Zugang | – | – | ✓ | | |
| KI-Chat-Assistent, KI-Design, KI-Kurzprofile | – | – | ✓ | – | KI im Test ausgeschlossen |
| DSGVO-Selbstexport (Art. 15), Löschanfrage | ✓ | ✓ | ✓ | ✓ | |

### KI-Kontingent (aus dem Code, Stand 23.12.2026)
- Monatsbudget je Studio: Standard **20 $** (`Configuration/OpenAiPricing.cs`, `PlatformDefaultMonthlyBudgetUsd`), pro Studio im SuperAdmin überschreibbar; Reset zum Monatsersten.
- Prüfung vor jedem KI-Aufruf (`AiUsageGate`); Warn-Mail an Studio bei 80 %, bei 100 % Mail an Studio + Ops-Alert (`AiBudgetService`).
- Bei leerem Budget: Service-Finder, Chat, KI-Texte „Kunden erinnern“, Mitarbeiter-Taglines laufen **ohne KI** weiter; **Diktat und Akten-Zusammenfassung** (ab Pro) liefern eine Fehlermeldung (503).
- Studio sieht den Verbrauch im Admin (in $) und kann „Mehr KI-Kapazität anfragen“; SuperAdmin verkauft Zusatzpakete A/B/C (20/50/100 €) mit automatischer Rechnung; ein Paket gilt nur für den laufenden Kalendermonat (`TenantAiBudget.PeriodTopUpUsd`, API-PR vom 23.12.2026) und schließt die offene Anfrage des Studios.
- Nicht ins Budget gezählt: KI-Analyse beim Brand-Import (`LlmServiceListExtractor`).
- Kommunikation: Deck, Website (Paketliste, FAQ, AGB § 5) und Vertriebsunterlagen nennen „monatliches KI-Kontingent“ ohne Dollarbetrag.

### Nicht vorhanden (im Deck bewusst nicht beworben)
- SMS- oder WhatsApp-Erinnerungen
- Umbuchen durch Kund:innen (nur Storno)
- Online-Anzahlungen / Online-Zahlungen der Endkund:innen (Mollie rechnet nur das GentleBook-Abo ab)
- Website-Widget / iFrame (`X-Frame-Options: SAMEORIGIN`) – nur Verlinkung
- Import-Funktion für Kundenlisten (nur Export)
- Auslastungs- / Uhrzeit-Analysen
- Kassensystem / TSE

## 3. Preise & Bedingungen (Quelle: Website-Code)

| Paket | Monatlich | Jährlich | Quelle |
|---|---|---|---|
| Starter | 29 € | 278 € | `pricing.ts` |
| Pro (empfohlen) | 59 € | 566 € | `pricing.ts` |
| Agency | 99 € | 950 € | `pricing.ts` (`business`); `Pricing.tsx` zeigt den Preis seit dem Website-PR vom 23.12.2026 (vorher „Preis auf Anfrage“) |

- 14 Tage Test, keine Kreditkarte, kein automatisches Abo (`siteConfig`: `trialDays 14`, `trialRequiresCreditCard false`, `trialAutoConverts false`)
- Test: alle Funktionen außer KI, ohne Limits
- Kündbar zum Ende des Abrechnungszeitraums; Zahlung im Voraus; „bis zu 20 % sparen“ jährlich (Deck: „rund 20 %“; rechnerisch 278/348 = 20,1 %, 566/708 = 20,1 %)
- Endpreise, Kleinunternehmer § 19 UStG; keine Provision
- Freischaltung manuell, laut Website innerhalb von 24 h

## 4. Rechenbeispiele im Deck

| Deck | Zeit-Rechnung | Provisions-Beispiel (hypothetisch) |
|---|---|---|
| Hauptdeck | 10 × 3 Min. × 22 = 660 Min. = 11 Std./Monat; × 12 = 132 Std. (≈ 3 Wochen à 40 Std.) | 100 × 50 € × 10 % = 500 € − 59 € = **441 €/Monat**, **5.292 €/Jahr** |
| Barber/Friseur | 15 × 2 × 22 = 660 Min. = 11 Std.; 132 Std./Jahr | 200 × 30 € × 10 % = 600 € − 59 € = 541 €/Monat, 6.492 €/Jahr |
| Beauty/Kosmetik | 8 × 4 × 22 = 704 Min. ≈ 11,7 Std.; ≈ 141 Std./Jahr | 80 × 75 € × 10 % = 600 € → 541 €/Monat, 6.492 €/Jahr |
| Tattoo/Piercing | 6 × 8 × 22 = 1.056 Min. = 17,6 Std.; ≈ 211 Std./Jahr | 40 × 150 € × 10 % = 600 € → 541 €/Monat, 6.492 €/Jahr |
| Friseursalon | 12 × 3 × 22 = 792 Min. = 13,2 Std.; ≈ 158 Std./Jahr | 120 × 60 € × 10 % = 720 € − 59 € = 661 €/Monat, 7.932 €/Jahr |

Alle Beispiele sind als Beispielrechnung / hypothetisch gekennzeichnet; die Provision ist keinem Anbieter zugeordnet. Hinweis auf der Folie: Viele Plattformen berechnen Provision nur auf Marktplatz-Neukund:innen; GentleBook wickelt keine Zahlungen ab.

## 5. Abweichungen Website ↔ Code (bitte prüfen)

1. **Daten nach Testende:** Website-FAQ sinngemäß „deine Daten gehen nicht verloren“. Code (`SubscriptionService.cs`, `RetentionPeriodDays = 30`): Zugang wird gesperrt, Betriebsdaten werden **30 Tage nach Ablauf gelöscht**. Deck (Anhang „Vertrag & Kündigung“ und Sprechernotizen der Preisfolie) übernimmt seit 18.12.2026 die Website-Formulierung; die Sprechernotiz der Anhangsfolie weist intern auf die 30-Tage-Löschung hin. Der Vertriebsleitfaden (Einwand 11) ebenfalls, mit internem Hinweis auf die 30-Tage-Löschung.
2. **Agency-Preis:** Website zeigt „auf Anfrage“, `pricing.ts` enthält 99 €/950 €. **Entscheidung 23.12.2026: 99 €/Monat bzw. 950 €/Jahr** (wie `pricing.ts`). Pitchdecks, Vertriebshandbuch und Leitfaden nennen diese Preise; die Website zeigt sie nach dem Merge von gentlebook-website PR 1 (bis dahin live noch „auf Anfrage“).
3. **Erinnerung „24 h vorher“:** Falls irgendwo so formuliert – technisch E-Mail am Vortag (08:00 UTC).
4. **„Dedizierter Account Manager“ und „SLA“ (Agency):** Website-Versprechen, im Code nicht abbildbar – organisatorisch sicherstellen.
5. **Hosting-Standort:** nicht dokumentiert (API + SQL bei MonsterASP, Frontend bei Vercel). Im Deck **keine** Aussage „Server in Deutschland“.

## 6. Offene Punkte vor dem Einsatz

- [ ] **QR-Code / Button-Ziel** `https://www.gentlebook.de/register` live prüfen (Domain war aus der Umgebung nicht erreichbar; Route `/register` existiert im Website-Code, deutsche Seiten ohne `/de`-Präfix).
- [ ] Domain-Tausch umsetzen: App unter `app.gentlebook.de` (so in den Screenshots), Website unter `gentlebook.de` (QR-Code-Ziel `/register`).
- [ ] KI-Funktionen: Ist der KI-Provider in Produktion aktiv konfiguriert (und welches Modell)?
- [ ] AGB-Ergänzung zum KI-Kontingent (§ 5) und Agency-Preis (§ 6) rechtlich prüfen.
- [ ] Hosting-Region in AVV/Unterauftragsverarbeiter-Liste klären.
- [ ] Widerspruch Testende/Datenlöschung (Punkt 5.1) auflösen.
- [ ] Wettbewerbspreise vor jeder Nutzung auf den offiziellen Anbieterseiten gegenprüfen; Celmae nicht gefunden.
- [ ] Datenübernahme bei Wechsel: Vorgehen für größere Kundenbestände intern festlegen (kein Import-Tool).
- [ ] Freigabe der Teamfotos (Berk-Can, Medin) für Kundenpräsentationen.

## 7. Technische Hinweise zu den Dateien

- Schriften: Georgia (Überschriften) und Arial (Text) – auf iPad (Keynote, PowerPoint) und Office vorinstalliert; keine externen Fonts.
- Alle Bilder eingebettet, keine Animationen, keine Online-Abhängigkeit. Button und QR-Code auf Folie 15 sind verlinkt.
- Sprechernotizen auf jeder Folie.
- Generator: `Source/build_decks.js` (pptxgenjs), Assets: `Source/make_assets.py`, `Source/make_backgrounds.py`, Dokumente: `Source/build_docs.js`.
- Qualitätsprüfung: alle Decks per `validate.py` geprüft und über LibreOffice gerendert und sichtgeprüft. In LibreOffice wird Georgia ersetzt; in Keynote/PowerPoint fällt Georgia etwas schmaler aus.
