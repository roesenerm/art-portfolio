# Matthew Roesener — Fine Art Portfolio

A static, gallery-first portfolio website for **Matthew Roesener** (`matthewwilliamroesener.com`), built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**.

No backend or database is required—the production `dist/` output deploys cleanly to Cloudflare Pages, Netlify, or Vercel.

---

## Local Development

```bash
npm install
npm run dev
```

Build and preview the static production bundle:

```bash
npm run build
npm run preview
```

---

## Adding or Updating Artworks

All artworks are managed in a single file: **`src/data/artworks.ts`**.

1. Drop your high-resolution artwork photo into `public/art/` (JPG, WebP, or PNG).
   - Recommended size: ~1600–2200px on the longest edge, compressed to ~150–400 KB for fast loading.
2. Open `src/data/artworks.ts` and add a new object to the `artworks` array (items display in array order, so put newest or featured pieces at the top):

```ts
{
  id: 'morning-glass-no-1',
  title: 'Morning Glass No. 1',
  category: 'Paintings', // 'Paintings' | 'Surfboard Art' | 'Stencils'
  medium: 'Oil and cold wax on linen',
  dimensions: '36 × 48 in',
  year: 2026,
  image: '/art/morning-glass-no-1.jpg',
  status: 'Available', // 'Available' | 'Sold' | 'NFS'
  description: 'Short studio note shown inside the full-screen Lightbox.',
},
```

> **Note:** The seeded files in `public/art/` are placeholder images so you can preview the layout right away. Replace them with your own photography and update `src/data/artworks.ts` and `src/data/site.ts`.

---

## Updating Studio Process Clips, Bio & Contact Form

All non-artwork site settings live in **`src/data/site.ts`**:

- **Process / Studio clips (`processEntries`)**:
  - **Local `.mp4` loops:** Place short, muted `.mp4` clips in `public/video/` and set `videoSrc: '/video/your-clip.mp4'` alongside a `poster` image.
  - **Embedded videos (Vimeo / YouTube):** Set `embedUrl` (for example, `https://player.vimeo.com/video/123456789?autoplay=1&title=0&byline=0&portrait=0`). The iframe loads only when a visitor clicks play.
- **About & Social Links (`siteConfig`)**:
  - Replace `public/art/studio-portrait.jpg` with your own studio portrait and update `bio`, `practiceNotes`, and `socialLinks` (Instagram, Substack, etc.).
- **Contact Form (`siteConfig.formEndpoint`)**:
  - **Formspree:** Create a free form at [formspree.io](https://formspree.io) and replace `https://formspree.io/f/YOUR_FORM_ID` with your endpoint.
  - **Web3Forms:** Alternatively, submit to `https://api.web3forms.com/submit` and include your `access_key` in the JSON payload inside `src/components/Contact.tsx`.
  - A direct `mailto:` fallback is always available beneath the form.

---

## Deploying the `dist/` Build

Because the site is 100% static, any static host works out of the box:

- **Build command:** `npm run build`
- **Publish / Output directory:** `dist`

### Cloudflare Pages
1. Connect your Git repository in the Cloudflare dashboard under **Workers & Pages → Create → Pages**.
2. Set **Framework preset** to `Vite`, **Build command** to `npm run build`, and **Build output directory** to `dist`.
3. Attach your custom domain `matthewwilliamroesener.com`.

### Netlify
1. Import the repository at [app.netlify.com](https://app.netlify.com) (or drag-and-drop the `dist/` folder directly).
2. Set **Build command** to `npm run build` and **Publish directory** to `dist`.

### Vercel
1. Import the repository at [vercel.com](https://vercel.com).
2. Vercel auto-detects Vite (`npm run build` → `dist`) and deploys automatically on every push.
