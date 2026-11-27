# zuerich.technology

Die persönliche Projektseite von Ruedi Wirz: DIY-Elektronik, Retro-Technik und Kunst aus Zürich.
Gebaut mit [Astro](https://astro.build) als statische Website, gehostet kostenlos auf GitHub Pages.

## Ein neues Projekt veröffentlichen

1. Einen neuen Ordner unter `src/content/projects/` anlegen, z. B. `src/content/projects/mein-neues-projekt/`.
   Der Ordnername wird die Adresse: `zuerich.technology/projects/mein-neues-projekt/`.
2. Die Bilder in den Unterordner `images/` legen.
3. Eine Datei `index.md` anlegen:

   ```markdown
   ---
   title: "Mein neues Projekt"
   date: "2026-12-01"
   category: "Microcontroller"
   summary: "Ein bis zwei Sätze für die Projektkarte auf der Startseite."
   cover: "./images/titelbild.jpg"
   ---

   Hier steht der Text zum Projekt. **Fett**, *kursiv* und [Links](https://example.com) gehen wie gewohnt.

   ![Beschreibung des Bildes](./images/foto-1.jpg)

   Mehrere Bilder direkt untereinander (ohne Leerzeile) werden als Galerie angezeigt:

   ![](./images/foto-2.jpg)
   ![](./images/foto-3.jpg)

   Ein YouTube-Link allein auf einer Zeile wird automatisch zum Video:

   https://www.youtube.com/watch?v=VIDEO-ID
   ```

4. Änderungen auf GitHub hochladen (auf den Branch `main`). Nach ein bis zwei Minuten ist das Projekt online.

**Kategorien** (genau so schreiben): `Retro Gaming`, `Displays & Clocks`, `Bitcoin & Crypto`, `Art`,
`Microcontroller`, `VR & AR`, `Audio`. Neue Kategorien werden in `src/consts.ts` ergänzt.

**Entwurf:** `draft: true` im Kopfteil, dann erscheint das Projekt noch nicht.

## Lokal ansehen

```bash
npm install
npm run dev
```

Danach http://localhost:4321 im Browser öffnen.

## Aufbau

| Pfad | Inhalt |
|---|---|
| `src/content/projects/` | alle Projekte, je ein Ordner mit `index.md` und Bildern |
| `src/pages/` | Startseite, Projektseite, About, RSS, 404 |
| `src/consts.ts` | Seitentitel, Kategorien, Links, Kommentar-Einstellungen |
| `src/styles/global.css` | Farben und Design |
| `src/data/redirects.json` | Weiterleitungen von den alten WordPress-Adressen |
| `scripts/import-wordpress.mjs` | einmaliger Import aus dem alten WordPress-Blog |
| `.github/workflows/deploy.yml` | baut und veröffentlicht die Seite bei jedem Push auf `main` |
