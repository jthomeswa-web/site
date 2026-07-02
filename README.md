# JT Homes — Luxury Custom Home Builder Website

A production-ready marketing and lead-generation website for **JT Homes** (JT Custom Homes LLC), a
luxury custom home builder serving the Greater Seattle Area. Built with **Next.js (App Router)** and
**Tailwind CSS**, deployed on **Vercel**.

This repository is both a **real business website** and a **software-engineering portfolio project**. It
was planned with a detailed strategy blueprint first, then implemented as a fast, SEO-friendly,
conversion-focused site.

- **Live site:** _coming soon_ — `https://<your-domain>` (to be added after deployment)
- **Strategy blueprint:** [View Website Blueprint & Strategy (PDF)](docs/JT-Homes-Website-Blueprint.pdf)

---

## My Role

I owned the product direction, business requirements, website strategy, SEO direction, content review,
photo selection, and final decision-making for this project. I used Claude as an AI development assistant
to accelerate implementation, generate code, and iterate on changes, while reviewing and guiding the
final product.

---

## Project Overview

JT Homes needed a website that feels like a **luxury architectural portfolio**, not a generic contractor
site — image-first, calm, and premium — while doing the practical job of turning visitors into
consultation requests. The site leads with custom home building, lets the photography carry the story,
and funnels every call-to-action to a single, low-friction consultation form.

## Business Purpose

- **Primary goal:** generate qualified **custom home build** leads (Schedule a Free Consultation).
- **Secondary goals:** capture homeowners who want to **sell their home** and landowners with **land/lots
  to sell**.
- **Brand:** confident and established — 20+ years of family-owned construction experience, craftsmanship,
  quality, and Greater Seattle expertise. Tagline: **"Built to Last."**

---

## Tech Stack

| Area | Choice |
|------|--------|
| Framework | Next.js 14 (App Router) |
| Language | JavaScript (React) |
| Styling | Tailwind CSS (custom navy/gold brand tokens) |
| Images | `next/image` (AVIF/WebP, responsive, lazy-loaded) |
| Fonts | `next/font` (Cormorant Garamond display + Inter body) |
| Gallery | Embla Carousel (fade + autoplay + dots + swipe) |
| Forms | React Hook Form → serverless `/api/contact` |
| Email | Resend (transactional email) |
| SMS (future) | Twilio (handler is pre-wired, commented) |
| Hosting | Vercel (CDN, HTTPS, previews, auto-deploys) |
| SEO | Metadata API, JSON-LD, dynamic `sitemap.xml` / `robots.txt` |

---

## Key Features

- **Luxury, image-first design** — full-bleed hero photography, subtle fade-in / parallax on scroll,
  navy + gold brand system derived from the logo.
- **Rotating project gallery** — one clean slideshow (auto-advance ~5s, smooth crossfade, arrows, dots,
  pause-on-hover, swipe on mobile).
- **Custom-home-focused IA** — 6-item top nav; supporting pages (We Buy Land, Areas We Serve, Privacy,
  Terms) in the footer.
- **Single consultation form** — short, validated, spam-protected, and wired to email delivery.
- **Performance & SEO built in** — optimized images, per-page metadata, structured data, sitemap/robots,
  OG tags, favicon.
- **Fully responsive** — mobile-first layout, click-to-call phone numbers, accessible focus states.

---

## SEO & Lead-Generation Strategy

The site was designed around a documented SEO and conversion plan (see the
[blueprint](docs/JT-Homes-Website-Blueprint.pdf)):

- **Local SEO:** one primary keyword per page (e.g., "custom home builder Seattle"), a single
  *Areas We Serve* page instead of thin per-city pages, and Google Business Profile as the primary
  local engine at launch. City pages are deferred until there's enough unique content to justify them.
- **Structured data:** `LocalBusiness` (GeneralContractor) site-wide, `FAQPage` on Custom Homes, and
  `ImageGallery`/`Article` where relevant.
- **Conversion design:** every page funnels to the consultation form; the primary CTA repeats top and
  bottom; the photography does the selling; forms keep required fields minimal to maximize submissions.

---

## Contact Form & API Route

The consultation form (`components/ConsultationForm.jsx`) posts JSON to the serverless route
**`app/api/contact/route.js`**, which:

1. Rejects bot submissions via a hidden **honeypot** field.
2. Validates required fields server-side (**Name, Phone, Email, Service Needed, City / Property Location**;
   Message / Budget / Timeline are optional).
3. Emails the full lead to **jthomeswa@gmail.com** via **Resend**.
4. Returns a clean success message: *"Thank you — we received your request and will be in touch shortly."*

No lead data is ever stored in the repository or a database — submissions are delivered by email only.
The route also contains a clearly commented **Twilio** block so SMS notifications can be added later
without changing the form.

---

## Environment Variables (no secrets in the repo)

All keys are read from environment variables — **nothing sensitive is committed**. Copy the example file
and fill in your own values locally, and add the same variables in **Vercel → Settings → Environment
Variables** for production.

```bash
cp .env.example .env.local
```

| Variable | Required | Purpose |
|----------|----------|---------|
| `RESEND_API_KEY` | Yes | Resend API key (create a free account at resend.com) |
| `CONTACT_TO_EMAIL` | Yes | Where leads are sent (e.g. `jthomeswa@gmail.com`) |
| `CONTACT_FROM_EMAIL` | Yes | Verified sender; start with `onboarding@resend.dev` |
| `TWILIO_ACCOUNT_SID` | Optional | For future SMS notifications |
| `TWILIO_AUTH_TOKEN` | Optional | For future SMS notifications |
| `TWILIO_FROM_NUMBER` | Optional | Your Twilio number |
| `TWILIO_TO_NUMBER` | Optional | Mobile number that receives texts |

`.env`, `.env.local`, and all `.env*` files are git-ignored (only `.env.example` is committed).

---

## Run Locally

```bash
npm install
cp .env.example .env.local     # add your RESEND_API_KEY
npm run dev                    # http://localhost:3000
```

> New to this? See **`PREVIEW-GUIDE.md`** for a click-by-click, non-technical walkthrough.

---

## Deploy to Vercel

1. Push this project to a **GitHub** repository.
2. In **Vercel**, click **Add New → Project**, import the repo, and **Deploy**.
3. Add the environment variables above in **Settings → Environment Variables**.
4. Add your domain in **Settings → Domains** and set the DNS records Vercel shows (HTTPS is automatic).
5. Update `site.url` in `lib/site.js` to the final domain (used by the sitemap and structured data).
6. Verify the domain in **Google Search Console** and submit `/sitemap.xml`.

---

## Blueprint-First Development Process

This website was **not** built from a vague prompt. It was first planned through a detailed strategy
blueprint (included in [`docs/`](docs/JT-Homes-Website-Blueprint.pdf)) that defined, and got sign-off on,
the direction before any code was written:

- Business goals and success metrics
- Target audience
- Brand positioning and voice
- SEO strategy (keywords, local SEO, structured data)
- Page structure and navigation
- Lead-generation flow and calls-to-action
- Contact form requirements
- Photo usage strategy (hero vs. gallery, ordering, cropping)
- Deployment plan
- Future improvements

Only after the blueprint was reviewed and approved did implementation begin — so the code maps directly
back to documented product and marketing decisions.

## AI-Assisted Development Workflow

This project followed a **blueprint-first, AI-assisted development workflow**. Before implementation, a
detailed business, SEO, design, and conversion strategy was created for JT Homes. **Claude** was then used
as an AI development assistant to help translate the approved blueprint into a production-ready Next.js
website.

To be clear about ownership: the **business requirements, blueprint, brand and design direction, review
feedback, and all final decisions came from me (the project owner).** Claude assisted with implementation
— scaffolding, component/page code, the API route, and iteration against my feedback. Every change went
through my review, and the site reflects my decisions, not automated output.

**What this project demonstrates:**

- **Product thinking** — translating business goals into an information architecture and conversion flow.
- **Prompt engineering** — driving an AI assistant with a precise, structured brief and iterative review.
- **AI-assisted software development** — using AI to accelerate implementation while keeping human control.
- **SEO-aware web development** — metadata, structured data, local-SEO strategy, performance.
- **Lead-generation strategy** — a focused funnel and a reliable, spam-resistant contact pipeline.
- **Real-world business implementation** — shipping a genuine site for a real company, not a toy demo.

---

## Security & Privacy Notes

- **No secrets in the repo.** All API keys/tokens are environment variables; `.env*` files are ignored.
- **No client/lead data stored.** The contact form emails submissions; nothing is written to the repo or a
  database.
- **Public business contact only.** The phone numbers and email in the code are the business's public
  contact details, shown on the live site by design — they are not private credentials.
- **Photography.** All project photos are the business's own work, published with permission; public
  filenames are generic (no addresses or client-identifying details).
- **Spam protection.** The form uses a honeypot; rate limiting / reCAPTCHA can be added if needed.

---

## Future Improvements

- Enable Twilio SMS lead notifications (handler already scaffolded).
- Add Google Analytics 4 and Search Console once the domain is live.
- Add a founder/team photo and real client testimonials.
- Launch the blog and, over time, dedicated city pages backed by unique content.
- Add automated tests (unit + Playwright E2E) and a CI check on pull requests.
- Basic rate limiting on the contact API and optional CMS for editing content.

---

## Screenshots

_Add screenshots after running the site locally or deploying:_

<!--
![Home hero](docs/screenshots/home.png)
![Custom Homes](docs/screenshots/custom-homes.png)
![Previous Projects gallery](docs/screenshots/previous-projects.png)
![Contact form](docs/screenshots/contact.png)
-->

> Place image files in `docs/screenshots/` and uncomment the lines above.

---

## Project Structure

```
app/                 # pages (App Router) + api/contact route, sitemap, robots
components/          # Nav, Footer, Hero, Gallery, ConsultationForm, CTABand, ...
lib/                 # site config (site.js) and photo mapping (photos.js)
public/photos/       # hero/ and gallery/ images (optimized at build time)
docs/                # strategy blueprint (PDF) + screenshots
```

---

_Built for JT Homes — Built to Last._
