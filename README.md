# معرض أعمال عطاالمنان محمد أحمد | attaalmanan.com

موقع السيرة الذاتية ومعرض الأعمال الشخصي، مبني بـ React + TypeScript + Vite،
ومنشور على GitHub Pages عبر GitHub Actions عند كل دفع (push) إلى فرع `main`.

Personal CV & portfolio site. React 19 + TypeScript + Vite, deployed to
GitHub Pages from `main` via GitHub Actions.

## التطوير محلياً | Development

```bash
npm install
npm run dev
```

## البناء | Build

```bash
npm run build
```

الناتج في مجلد `dist/`. لا حاجة للنشر اليدوي؛ كل push إلى `main` ينشر تلقائياً.

## البنية | Structure

- `src/components/` — Navbar, Hero, ContactForm (يرسل عبر Formspree)
- `src/pages/` — Home (من أنا + المهارات + التواصل), ProjectsPage (مشاريعي)
- `public/` — الملفات الثابتة: favicon, og-image.png, 404.html (تحويل SPA), CNAME, sitemap.xml, robots.txt
