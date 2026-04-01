# Concept Website

A modern, bilingual (Turkish/English) concept website for a pilates studio. Built with SvelteKit, Svelte 5, and Tailwind CSS v4. Features a single-page layout with smooth scroll navigation, interactive components, and full mobile responsiveness.

---

## Technologies Used

| Technology | Version |
|---|---|
| SvelteKit | 2.x |
| Svelte | 5.x |
| Tailwind CSS | 4.x |
| Vite | 7.x |
| JavaScript (ES6+) | — |

---

## Features

- Bilingual UI (Turkish / English) with localStorage persistence
- Responsive, mobile-first design
- Scroll-triggered reveal animations
- Interactive cross-linking between sections (services ↔ instructors ↔ schedule)
- Contact form that pre-fills a WhatsApp message
- Accessible: ARIA labels, semantic HTML, `prefers-reduced-motion` support

---

## Folder Structure

```
src/
├── app.css                  # Global styles, Tailwind theme, animations
├── lib/
│   ├── actions/
│   │   └── scrollReveal.js  # IntersectionObserver scroll-reveal action
│   ├── assets/
│   │   └── favicon.svg
│   ├── components/
│   │   ├── About.svelte
│   │   ├── Contact.svelte
│   │   ├── FAQ.svelte
│   │   ├── Footer.svelte
│   │   ├── Hero.svelte
│   │   ├── Instructors.svelte
│   │   ├── Navbar.svelte
│   │   ├── Pricing.svelte
│   │   ├── Services.svelte
│   │   ├── Timetable.svelte
│   │   └── WhatsAppButton.svelte
│   ├── data/
│   │   └── site.js          # All content data (instructors, services, pricing, schedule, FAQs)
│   ├── i18n/
│   │   └── index.js         # TR/EN translation system with helper functions
│   └── stores/
│       ├── crosslink.svelte.js  # Cross-section highlight state
│       └── lang.svelte.js       # Language toggle store
├── routes/
│   ├── +layout.svelte       # Root layout
│   └── +page.svelte         # Main page — assembles all sections
static/
└── images/stock/            # Stock images for classes and instructors
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
npm run preview
```

---

## Customization

All site content (studio info, instructors, services, pricing, schedule, FAQs) lives in a single file:

```
src/lib/data/site.js
```

Translations for both Turkish and English are managed in:

```
src/lib/i18n/index.js
```
