# zuerich.technology

Die persönliche Projektseite von Ruedi Wirz: DIY-Elektronik, Retro-Technik und Kunst aus Zürich.
Gebaut mit [Astro](https://astro.build) als statische Website, gehostet kostenlos auf GitHub Pages.

## Ein neues Projekt veröffentlichen

### Am einfachsten: im Browser mit Pages CMS

1. https://app.pagescms.org öffnen und mit GitHub anmelden.
2. Das Repository `zuerich.technology-Website` wählen, dann **Projects → Add an entry**.
3. Titel, Datum, Kategorie, Kurztext und Titelbild ausfüllen, den Text schreiben und Bilder einfügen.
   Bilder am besten in einen neuen Ordner mit dem Namen des Projekts hochladen.
4. **Save** klicken. Nach 1–2 Minuten ist das Projekt auf https://zuerich.technology online.

Tipps für den Text:
- Ein YouTube-Link allein auf einer Zeile wird automatisch zum Video.
- Mehrere Bilder direkt hintereinander werden als Galerie angezeigt.
- **Draft** anhaken, wenn das Projekt noch nicht erscheinen soll.
- **Updates** zu einem bestehenden Projekt: unten eine Überschrift und direkt darunter das Datum kursiv,
  dann wird es wie das Datum des Hauptbeitrags angezeigt:

  ```markdown
  ## Update: was neu ist

  *28 November 2026*

  Text zum Update …
  ```

  So geschriebene Updates erscheinen automatisch als eigener Eintrag im RSS-Feed und unter «Latest in the feed».
  Fehlt das Datum, warnt der Build mit `[feed]` und der Eintrag bleibt weg.

### Von Hand (Markdown)

Eine Datei `src/content/projects/mein-neues-projekt.md` anlegen; der Dateiname wird die Adresse
`zuerich.technology/projects/mein-neues-projekt/`. Bilder kommen nach `src/assets/projects/mein-neues-projekt/`.

```markdown
---
title: "Mein neues Projekt"
date: "2026-12-01"
category: "Microcontroller"
summary: "Ein bis zwei Sätze für die Projektkarte auf der Startseite."
cover: "../../assets/projects/mein-neues-projekt/titelbild.jpg"
---

Hier steht der Text. **Fett**, *kursiv* und [Links](https://example.com) gehen wie gewohnt.

![Beschreibung](../../assets/projects/mein-neues-projekt/foto-1.jpg)

https://www.youtube.com/watch?v=VIDEO-ID
```

**Kategorien** (genau so schreiben): `Retro Gaming`, `Displays & Clocks`, `Bitcoin & Crypto`, `Art`,
`Microcontroller`, `VR & AR`, `Audio`. Neue Kategorien werden in `src/consts.ts` **und** `.pages.yml` ergänzt.

## Lokal ansehen

```bash
npm install
npm run dev
```

Danach http://localhost:4321 im Browser öffnen.

## Aufbau

| Pfad | Inhalt |
|---|---|
| `src/content/projects/` | alle Projekte, je eine Markdown-Datei |
| `src/assets/projects/` | die Bilder, je ein Ordner pro Projekt |
| `.pages.yml` | Einstellungen für das Browser-Formular (Pages CMS) |
| `src/pages/` | Startseite, Projektseite, About, RSS, 404 |
| `src/consts.ts` | Seitentitel, Kategorien, Links, Kommentar-Einstellungen |
| `src/styles/global.css` | Farben und Design |
| `src/data/comments/` | neue Kommentare aus dem Formular, je eine JSON-Datei pro Projekt |
| `comments-worker/` | Cloudflare Worker für die Kommentare und die [Einrichtungsanleitung](comments-worker/ANLEITUNG.md) |
| `src/data/redirects.json` | Weiterleitungen von den alten WordPress-Adressen |
| `scripts/import-wordpress.mjs` | einmaliger Import aus dem alten WordPress-Blog |
| `.github/workflows/deploy.yml` | baut und veröffentlicht die Seite bei jedem Push auf `main` |
