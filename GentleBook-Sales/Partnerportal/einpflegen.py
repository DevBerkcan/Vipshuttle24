"""Legt GentleBook als Partner-Produkt an (oder aktualisiert es) und lädt die Vertriebsunterlagen hoch.
Aufruf: python3 einpflegen.py [API-Basis]   (Standard: https://gentlebook.runasp.net/api)
Die Anmeldung als SuperAdmin kommt aus der Umgebungsvariable GB_SA_TOKEN oder wird vom Proxy ergänzt."""
import json, os, sys, uuid, urllib.request, urllib.error
B = sys.argv[1] if len(sys.argv) > 1 else 'https://gentlebook.runasp.net/api'
HERE = os.path.dirname(os.path.abspath(__file__)); SALES = os.path.dirname(HERE)
TOKEN = os.environ.get('GB_SA_TOKEN')

def req(method, path, body=None, raw=None, ctype='application/json'):
    data = raw if raw is not None else (json.dumps(body).encode() if body is not None else None)
    r = urllib.request.Request(B + path, data=data, method=method)
    if data is not None: r.add_header('Content-Type', ctype)
    if TOKEN: r.add_header('Authorization', 'Bearer ' + TOKEN)
    try:
        with urllib.request.urlopen(r, timeout=300) as resp:
            t = resp.read()
            return resp.status, (json.loads(t) if t and resp.headers.get_content_type() == 'application/json' else t)
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode(errors='replace')[:400]

PRODUCT = {
    'name': 'GentleBook',
    'tagline': 'Online-Buchung & Studioverwaltung für Friseure, Barber, Beauty & Tattoo',
    'tileColor': '#6355E4',
    'briefing': open(os.path.join(HERE, 'briefing.md'), encoding='utf-8').read().strip(),
    'pricing': open(os.path.join(HERE, 'pricing.md'), encoding='utf-8').read().strip(),
    'commissionInfo': '20 % wiederkehrend, solange die Kund:in zahlt – monatlich oder jährlich',
    'websiteUrl': 'https://www.gentlebook.de',
    'isGentleBook': True, 'isPublished': True, 'sortOrder': 10,
}
DOCS = [  # (Datei, Titel) – Reihenfolge = Anzeige
    ('GentleBook-Vertriebshandbuch.pdf', 'Vertriebshandbuch (intern)'),
    ('GentleBook-Pitchdeck-iPad.pdf', 'Pitchdeck iPad – PDF zum Weitergeben'),
    ('GentleBook-Pitchdeck-iPad.pptx', 'Pitchdeck iPad'),
    ('GentleBook-Pitchdeck-16-9.pptx', 'Pitchdeck 16:9 (Beamer)'),
    ('GentleBook-Friseursalon.pptx', 'Deck Friseursalon'),
    ('GentleBook-Barber-Friseur.pptx', 'Deck Barber'),
    ('GentleBook-Beauty-Kosmetik.pptx', 'Deck Beauty & Kosmetik'),
    ('GentleBook-Tattoo-Piercing.pptx', 'Deck Tattoo & Piercing'),
    ('GentleBook-Vertriebsleitfaden.pdf', 'Einwände-Leitfaden (intern)'),
    ('GentleBook-Nachfass-Vorlagen.pdf', 'Nachfass-Vorlagen Tag 7 und 11 (intern)'),
    ('GentleBook-Wettbewerbsanalyse.pdf', 'Wettbewerbsanalyse (intern)'),
    ('GentleBook-Quellen-und-Faktencheck.pdf', 'Quellen & Faktencheck (intern)'),
]
CT = {'.pdf': 'application/pdf', '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation'}

def multipart(title, fname, content):
    b = '----gb' + uuid.uuid4().hex
    out = f'--{b}\r\nContent-Disposition: form-data; name="title"\r\n\r\n{title}\r\n'.encode()
    out += (f'--{b}\r\nContent-Disposition: form-data; name="file"; filename="{fname}"\r\n'
            f'Content-Type: {CT[os.path.splitext(fname)[1]]}\r\n\r\n').encode() + content + b'\r\n'
    return out + f'--{b}--\r\n'.encode(), 'multipart/form-data; boundary=' + b

s, items = req('GET', '/superadmin/partner-products')
if s != 200: sys.exit(f'Liste fehlgeschlagen: {s} {items}')
existing = next((p for p in items if p.get('isGentleBook') or p.get('name') == 'GentleBook'), None)
if existing:
    s, r = req('PUT', f"/superadmin/partner-products/{existing['id']}", PRODUCT); pid = existing['id']
    print('Produkt aktualisiert', s)
else:
    s, r = req('POST', '/superadmin/partner-products', PRODUCT); pid = r['id'] if s in (200, 201) else None
    print('Produkt angelegt', s)
if not pid or s not in (200, 201, 204): sys.exit(f'Fehler: {s} {r}')
s, detail = req('GET', f'/superadmin/partner-products/{pid}')
have = {d['fileName'] for d in detail.get('documents', [])}
for fname, title in DOCS:
    if fname in have: print('  schon da:', fname); continue
    data, ctype = multipart(title, fname, open(os.path.join(SALES, fname), 'rb').read())
    s, r = req('POST', f'/superadmin/partner-products/{pid}/documents', raw=data, ctype=ctype)
    print('  hochgeladen' if s in (200, 201) else f'  FEHLER {s} {r}', fname)
s, detail = req('GET', f'/superadmin/partner-products/{pid}')
print('Fertig:', detail.get('name'), '·', len(detail.get('documents', [])), 'Unterlagen · veröffentlicht:', detail.get('isPublished'))
