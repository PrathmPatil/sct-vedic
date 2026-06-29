# SCT Vedic — Digital Agriculture Platform

> **शाश्वत व समृद्ध शेतकरी – SCT वैदिक सोबत**
> _Permanent & Prosperous Farmers through Natural & Vedic Agriculture_

A complete digital agriculture platform for **SCT Vedic** — not just a company profile, but an
ecosystem that helps farmers, promotes products, generates leads and builds trust. Built around the
company's strong credibility (277K+ YouTube subscribers, 7000+ educational videos, 83M+ views).

## Tech Stack

- **Next.js 16** (App Router) + **React 19**
- **TypeScript**
- **Tailwind CSS v4** (custom vedic-agriculture theme)
- **lucide-react** icons
- Bilingual UI (**Marathi + English**) with Noto Sans Devanagari

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve production build
npm run lint     # eslint
```

Optional integrations — copy `.env.example` to `.env.local`:

| Variable         | Purpose                                                                 |
| ---------------- | ----------------------------------------------------------------------- |
| `GEMINI_API_KEY` | Powers the AI Assistant with Google Gemini. Falls back to a built-in rule engine if absent. |
| `WEATHER_API_KEY`| For live data in the Weather Advisory tool (currently demo data).       |

## What's Included

### Core pages

| Route | Description |
| ----- | ----------- |
| `/` | Home — hero, CTAs, key stats, featured crops, differentiators, products & success previews |
| `/about` | Founder story (Ram Sir), mission/vision, journey timeline, founder video |
| `/products` + `/products/[slug]` | Catalog with category filter; product detail with benefits, **dosage calculator**, FAQs, reviews, WhatsApp buy |
| `/advisory` + `/advisory/[crop]` | Crop Advisory Center — diseases, schedules, seasonal calendar, videos, PDF guide |
| `/ai-assistant` | **Marathi AI farming assistant** (chat UI + `/api/chat`) |
| `/success-stories` + `/[slug]` | Before/after farmer case studies with video interviews |
| `/videos` | YouTube knowledge hub — search + category filter |
| `/blog` + `/blog/[slug]` | Knowledge center with crop/season filters |
| `/courses` | Training programs (lessons, certificates) |
| `/events` | Workshops, field visits, webinars with registration |
| `/community` | Farmer discussion forum |
| `/mobile-app` | App showcase |
| `/dealers` | Dealer/distributor lead-generation form |
| `/contact` | Contact form, farm-visit request, WhatsApp, Google Maps |

### Smart farmer tools (`/tools`)

- **Yield Calculator** — estimate yield, investment & profit
- **Fertilizer / Dosage Calculator** — exact quantity per tank
- **Crop Calendar** — month-wise guidance
- **Weather Advisory** — weather-based spray/irrigation advice
- **Disease Detection** — upload a crop photo → disease + treatment
- **Soil Report Analyzer** — upload soil test → nutrient analysis + recommendations

### Platform-wide

- Floating **WhatsApp "Ask Ram Sir"** button on every page
- Responsive header with dropdown navigation + mobile menu
- SEO metadata per route
- Static generation for all content pages

## Project Structure

```
app/
  layout.tsx            # root layout (fonts, header, footer, whatsapp)
  page.tsx              # home
  about/ products/ advisory/ ai-assistant/ ...
  tools/               # 6 farmer tools
  api/
    chat/route.ts      # AI assistant (Gemini-ready + fallback)
    leads/route.ts     # lead capture (dealer/contact/farm-visit)
components/            # header, footer, buttons, cards, forms, embeds
lib/
  site.ts              # company info, nav, stats, WhatsApp helper
  data.ts              # typed mock content (API-ready shapes)
  utils.ts             # cn(), INR formatter
```

## How to go to production

The UI is built against **API-ready data shapes** in `lib/data.ts`. To make it fully dynamic:

1. **CMS / DB** — replace the exports in `lib/data.ts` with fetches to Strapi CMS or a REST/MySQL
   backend. The component props won't need to change.
2. **AI Assistant** — set `GEMINI_API_KEY`. Extend `app/api/chat/route.ts` for voice (Marathi) and
   image-based disease detection.
3. **Leads** — `app/api/leads/route.ts` currently logs; wire it to your DB/CRM and a WhatsApp/email
   notification.
4. **Weather** — connect a provider (OpenWeather / IMD) in `app/tools/weather`.
5. **Disease detection & soil analyzer** — connect a Vision AI / OCR model in those tool routes.
6. **Payments / e-commerce** — add checkout to enable product sales and course subscriptions.

## Revenue opportunities (built-in hooks)

Product sales, online courses, premium advisory, dealer registration, farm consultancy, soil testing,
and sponsored content — pages and CTAs are already in place for each.

---

Contact: **Ram Sir** · 9881798028 / 7972732526
