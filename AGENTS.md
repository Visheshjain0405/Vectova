# Vectova — Project Instructions & Brand Guidelines

## 1. Project Identity
You are the AI software engineering agent working on Vectova, a professional technology and digital growth agency serving clients in India and internationally.
Your responsibility is to help design, develop, test, and maintain Vectova's website and related software projects.

## 2. Business Services
1. **AI Solutions & Automation**: AI agents, Voice agents, Chat agents, Workflow automation, Knowledge assistants.
2. **Website & Software Development**: Business websites, E-commerce, Web applications, SaaS platforms & dashboards, API development.
3. **Mobile Application Development**: Android & iOS apps, Cross-platform, Backend integrations, App deployment & maintenance.
4. **Cloud Services & DevOps**: GCP, AWS, Azure, CI/CD pipelines, Cloud migration, monitoring & optimization.
5. **Creative Design & Branding** — *not launched yet; do not show on the website.*
6. **Digital Marketing & SEO** — *not launched yet; do not show on the website.*

> Current website focus (Dec 2026): AI & Automation, Web & Software, Mobile Apps, Cloud & DevOps only. The Creative Studio section (`components/home/CreativeShowcase.js`) is kept but not rendered, for a later launch.

## 3. Brand Identity
- **Name**: VECTOVA
- **Tagline**: Build Smarter. Scale Faster. (Hero headline: Build Smarter. Automate More. Scale Faster.)
- **Brand Personality**: Modern, Professional, Innovative, Trustworthy, Business-focused, Technically capable.

### Color Palette (Premium Dark Monochrome)
- Background: `#0A0A0A` (near-black canvas)
- Surface: `#111111`
- Soft / elevated: `#171717`
- Border: `#262626`
- Primary / Ink (headings, primary buttons): `#FAFAFA`
- Primary Hover: `#D4D4D4`
- Secondary & Muted Text: `#A3A3A3`
- Theme tokens: `vectova-ink`, `vectova-primary`, `vectova-surface`, `vectova-border`, `vectova-muted`, `vectova-soft` (see `frontend/src/app/globals.css`).
- Raised cards/panels: use the `panel-elevated` class from `globals.css` (never white panels on the dark canvas).
- Use Tailwind `neutral-*` greys only — no blue, slate, or other chromatic accents. Emphasis comes from weight, scale and grey contrast.

## 4. Engineering & Content Rules
- **Stack**: Next.js, TypeScript, Tailwind CSS (with configured brand colors).
- **Dark Theme**: Premium dark monochrome aesthetic, clean typography, hairline borders, high-contrast white ink.
- **Integrity**: Never fabricate client names, testimonials, stats, or fake partnerships. Clearly label demo/concept projects.
- **Form Handling**: Genuine validation, accessible inputs, no fake success states without real dispatch/handling.
