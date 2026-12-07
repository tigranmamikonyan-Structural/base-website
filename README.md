# BASE — baseteam.am

Ստատիկ կայք (Astro)։ Տեղադրվում է GitHub Pages-ում։

## Տեքստեր և նախագծեր փոխել
- Ընդհանուր տվյալներ, ծառայություններ, թվեր — `src/data/site.js`
- Նախագծեր (պորտֆոլիո) — `src/data/projects.js`
- Նկարներ — `public/img/`

## Աշխատեցնել տեղում
```
npm install
npm run dev
```

## Hosting
Cloudflare Pages (project `base-website`), connected to this GitHub repo.
- `main` = production (baseteam.am, www.baseteam.am)
- `full-site` = test (https://full-site.base-website-2y6.pages.dev)
Build: Astro, `npm run build`, output `dist`.
