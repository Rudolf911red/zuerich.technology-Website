# Kommentare ohne Anmeldung – Einrichtung

Besucher schreiben Name und Kommentar ins Formular unter einem Projekt. Ein kleiner
Cloudflare Worker prüft den Spamschutz (Turnstile) und speichert den Kommentar in
`src/data/comments/<projekt>.json` in diesem Repository. Die Website baut sich neu,
nach 1–2 Minuten ist der Kommentar für alle sichtbar. Für jeden neuen Kommentar
kommt eine Push-Nachricht aufs Handy (App «ntfy», siehe unten).

Kosten: keine (Cloudflare-Gratisplan, GitHub).

## 1. GitHub: Zugangsschlüssel (Token) erstellen

1. https://github.com/settings/personal-access-tokens/new öffnen
   (oder: Profilbild → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token).
2. **Token name:** `zuerich-comments`
3. **Expiration:** möglichst lang wählen (oder «No expiration»). Läuft er ab, funktionieren die Kommentare nicht mehr,
   bis ein neuer Token eingetragen ist.
4. **Repository access:** «Only select repositories» → `zuerich.technology-Website`.
5. **Permissions → Repository permissions:**
   - **Contents:** Read and write
6. **Generate token** und den Token kopieren (beginnt mit `github_pat_…`). Er wird nur einmal angezeigt.

## 2. Cloudflare: Spamschutz (Turnstile) einrichten

1. Im Cloudflare-Dashboard links **Turnstile** öffnen → **Add widget**.
2. **Widget name:** `Kommentare`
3. **Hostnames:** `zuerich.technology` hinzufügen.
4. **Widget mode:** Managed (Standard). → **Create**.
5. Es erscheinen zwei Schlüssel:
   - **Site Key** (öffentlich) → an Claude schicken
   - **Secret Key** (geheim) → nur in Schritt 3 bei Cloudflare eintragen

## 3. Cloudflare: Worker anlegen

1. Im Cloudflare-Dashboard links **Workers & Pages** (bzw. «Compute») → **Create** → **Worker**
   → «Start with Hello World».
2. **Name:** `zuerich-comments` → **Deploy**.
3. **Edit code** → den ganzen Inhalt löschen und durch den Inhalt von
   [`comments-worker/worker.js`](worker.js) ersetzen → **Deploy**.
4. Zurück zum Worker → **Settings** → **Variables and Secrets** → **Add**:
   - Typ **Secret**, Name `GITHUB_TOKEN`, Wert = Token aus Schritt 1
   - Typ **Secret**, Name `TURNSTILE_SECRET`, Wert = Secret Key aus Schritt 2
   → **Deploy**.
5. Oben steht die Adresse des Workers, z. B. `https://zuerich-comments.<name>.workers.dev`
   → an Claude schicken.

## Benachrichtigung aufs Handy (ntfy)

1. App **ntfy** installieren (App Store / Google Play, gratis, ohne Konto).
2. In der App **+** → Topic: den geheimen Kanalnamen eingeben (z. B. `zt-comments-…`, steht nicht hier im
   Repository, weil jeder mit dem Namen mitlesen könnte) → **Subscribe**.
3. Beim Worker in Cloudflare → Settings → Variables and Secrets → **Add**: Typ **Secret**,
   Name `NTFY_TOPIC`, Wert = derselbe Kanalname → **Deploy**.

## 4. Website umstellen

In `src/consts.ts` bei `COMMENTS` die Worker-Adresse (`endpoint`) und den Site Key
(`turnstileSiteKey`) eintragen. Danach zeigt die Website das neue Formular statt giscus.

## Kommentar löschen (z. B. Spam)

Auf GitHub die Datei `src/data/comments/<projekt>.json` öffnen → Stift-Symbol → den
Eintrag `{ "author": …, "date": …, "text": … }` samt Komma entfernen → **Commit changes**.
Nach 1–2 Minuten ist er von der Website verschwunden.
