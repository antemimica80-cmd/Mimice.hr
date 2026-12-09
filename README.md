# Mimice.hr

Turističko-informativna stranica za mjesto **Mimice** (Općina Omiš, Splitsko-dalmatinska županija).
Astro (statički site) · TypeScript · Markdown sadržaj · hr / en / de / pl / cs (sl kostur).

> Detaljne upute (uređivanje sadržaja, Hostinger deploy, domena) dolaze u fazi 7.

## Brzi start

```bash
npm install
npm run dev        # http://localhost:4321 – PROVJERITI oznake su vidljive
npm run build      # produkcijski build u dist/ – PROVJERITI oznake su skrivene
npm run preview    # pregled builda
npm run check      # provjera tipova i sadržaja
npm run provjeriti # popis svih {{PROVJERITI: ...}} oznaka
```

## Struktura

| Mapa | Sadržaj |
|---|---|
| `content/` | **Sav tekst** (Markdown/YAML) – uređuje se bez diranja koda |
| `content/_izvori.md` | Izvori za sve činjenice |
| `content/_fotografije.yaml` | Popis fotografija koje treba snimiti (generira placeholdere) |
| `public/img/` | Fotografije (`placeholder-*.jpg` zamijeniti svojima) |
| `public/.htaccess` | Apache/LiteSpeed postavke za Hostinger |
| `src/i18n/` | Jezici, prijevodi sučelja, URL-ovi po jeziku (`routes.ts`) |
| `src/components/`, `src/layouts/`, `src/views/` | Izgled |
| `.github/workflows/deploy.yml` | Push na `main` → build → grana `deploy` (Hostinger) |
