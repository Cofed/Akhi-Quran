# Quran with Akhi

A premium, production-quality Islamic education website for live online Quran
classes — Quran reading, Tajweed, and Hifz (memorization).

Built with **Next.js 14 (App Router)**, **React 18**, **TypeScript**,
**Tailwind CSS**, and **Framer Motion**. Dark mode by default, with a light
mode toggle, glassmorphism, subtle animations, and an immersive Islamic-inspired
hero scene.

## ✨ Quick start

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
npm run start
```

## 📂 Project structure

```
app/              # Next.js App Router pages + layout
components/       # All UI sections / reusable components
lib/
  content.ts      # ⭐ Editable site content (see below)
  hooks.ts        # Client-only hooks
  utils.ts        # Helpers
public/           # Static assets
```

## ✏️ Editing content (admin-friendly)

Nearly every piece of copy, schedule, pricing, testimonials, FAQ, contact
details, and the **Zoom link** live in **`lib/content.ts`**. Open that file and
update the relevant fields — no component edits needed.

### Updating the Zoom link before each class

In `lib/content.ts` find the `zoom` object:

```ts
export const zoom = {
  heading: "Live Zoom Classes",
  joinUrl: "",              // <-- paste the current Zoom link here
  label: "Join Current Zoom Class",
  note: "The Zoom link is updated before each scheduled class.",
};
```

Replace `joinUrl` with the active session link. Leave it as `""` to show an
"updating soon" state. The Zoom card on the homepage updates automatically.

### Updating schedule, pricing, testimonials, FAQ, contact info

- `schedule` — weekly class times; set `time` omitted / use `note: "Break"` for
  off days.
- `price`, `trial` — pricing block copy.
- `testimonials` — review cards; edit or add new entries.
- `faq` — questions and answers.
- `site.phone`, `site.email`, `site.cashApp` — contact / payment info.

## 🎨 Design notes

- Dark mode is the default; light mode is available via the navbar toggle and
  is persisted in `localStorage`.
- Animations are intentionally subtle (float, glow, parallax, fade, ripple) to
  keep the site feeling calm and respectful, not "game-like".
- No sacred figures are depicted. All artwork is geometric patterns,
  architectural silhouettes, and abstract illumination.
- Qur'anic verses and hadith on the site are referenced to authentic sources
  (Sahih al-Bukhari, Jami' at-Tirmidhi, and the Qur'an with surah:ayah).
- Mobile-first responsive layout across all breakpoints.
- Accessibility: skip link, reduced-motion support, ARIA labels, semantic HTML.
- SEO: OpenGraph/Twitter metadata, robots.txt, descriptive metadata.

## 🚀 Deployment

The app is a standard Next.js 14 project and can be deployed to Vercel, Netlify,
or any Node host. For Vercel, just connect the repo — no additional config
required.

---

> May Allah reward everyone seeking beneficial knowledge.
