# Lovable Build Prompt — Super Eye See

> Paste this into Lovable as your initial prompt. It gives Lovable everything it needs to scaffold the frontend.

---

## Project Overview

Build a modern blog website called **Super Eye See** (supereyesee.com). It's the operating manual for **solo marketing leads** — the one-person marketing department at $1–20M companies — showing how to use AI, automation, and sharp strategy to outperform teams of five.

The tone is **operator-to-operator**: direct, practical, system-focused. Think of the best Slack message you've ever gotten from a peer who built something brilliant and just wants to show you how it works. No hype, no fluff — just "here's the system, steal it."

## Tech Stack

- **Framework:** React (Vite) with TypeScript — Lovable's default
- **CMS:** Sanity.io (project ID: `qs95bq7w`, dataset: `production`)
- **Newsletter:** Beehiiv embedded subscribe form
- **Styling:** Tailwind CSS
- **Hosting:** Vercel (will connect later)

## Design Direction

**Reference site:** superpower.com — borrow the structural confidence (single accent color, tight typography, clean inline CTA forms, smooth micro-interactions) but apply it to a dark, terminal-inflected aesthetic.

### Color System

- **Page background:** `#0A0A0A` (Terminal Black)
- **Card/input surfaces:** `#111111`
- **Borders/dividers:** `#1A1A1A`
- **Heading text:** `#FAFAFA` (Terminal White)
- **Body text:** `#B0B0B0` (warm gray — readable, not harsh green-on-black)
- **Secondary text:** `#666666` (excerpts, descriptions)
- **Muted text:** `#333333` (timestamps, meta)
- **Primary accent:** `#10B981` (Signal Green) — CTAs, active states, logo accent
- **Accent hover:** `#34D399` (Green Light)
- **Accent active:** `#059669` (Green Deep)

### Typography

- **Headings:** Inter, weight 700-800, letter-spacing -0.025em to -0.035em, color #FAFAFA
- **Body:** Inter, weight 400, 16px, line-height 1.7, color #B0B0B0
- **Monospace accents:** JetBrains Mono — use for: the logo, all meta text (dates, read times, category labels), code blocks, callout labels, and section eyebrow text. Do NOT use monospace for headings or body text.

### Terminal Touches (keep subtle)

- **Logo:** Render as `> supereye see` in JetBrains Mono with "eye" highlighted in Signal Green
- **Hero eyebrow:** Use monospace with `//` prefix, e.g. `// the solo marketer's operating system`
- **Blinking cursor:** Add a blinking `_` after the hero headline text (CSS animation, homepage only)
- **Post card images:** Use faint green CSS grid lines (24px grid, ~8% opacity) over dark backgrounds as placeholder/decorative imagery instead of photos
- **Code blocks:** Terminal-style with dark background (#111), three dots in header, filename label
- **Callout blocks:** Green left border, `> steal this` label in monospace
- **Green glow:** Very faint radial gradient of Signal Green behind hero area (rgba(16,185,129,0.06))
- **Trust line:** Monospace text under newsletter CTA: "Join 0 operators — shipped every Tuesday"

### What NOT to do

- Do NOT make body text green — keep it #B0B0B0 for readability
- Do NOT add matrix rain, CRT scanlines, screen flicker, or ASCII art
- Do NOT use monospace for headings — headings are always Inter
- Do NOT add glitch animations — all transitions should be smooth 200ms ease
- Cards should have modern 12px rounded corners, not sharp terminal edges

### Layout

- Max width ~720px for article content (reading width)
- Wider (1200px max) for post grids and homepage
- Consistent 20px gap on post grid
- Mobile first, responsive, fast

### Imagery

- No stock photos anywhere
- Post card decorative images: dark backgrounds with faint green geometric grid overlays
- Content imagery: diagrams, system maps, architecture visuals
- If illustrations needed: minimal, geometric, monochrome + green only

## Pages & Routes

### 1. Home (`/`)

**Hero section:**
- Eyebrow text in JetBrains Mono: `// the solo marketer's operating system`
- Site name: "Super Eye See" — large display text with blinking cursor `_` after it
- Tagline: "Strategy for single-person marketing teams"
- Subtext: "How one operator uses AI, automation, and sharp thinking to do the work of five. Systems you can steal, every week."
- Newsletter signup form (email input + green "Subscribe" button) — Beehiiv embed
- Below form: trust line in monospace `Join 0 operators — shipped every Tuesday`
- Very faint green radial glow behind the hero area
- Clean, minimal — no hero image. Let the typography and dark space do the work.

**Latest posts:** Grid of 3 featured post cards (hero image, title, excerpt, category badge, date)

**All posts:** Full post list below with pagination (10 per page). Each row: title, excerpt snippet, category, date.

**Footer:** Social links (Twitter/X, LinkedIn), Beehiiv newsletter link, copyright. Second newsletter CTA: "The weekly operator's briefing. One insight, one system, one link."

### 2. Blog Post (`/blog/:slug`)
- Hero image (full width with subtle gradient overlay fading to white at bottom)
- Post title (large, bold), author name + small avatar, published date, category badges
- Rich text body rendered from Sanity portable text (use `@portabletext/react`)
- Custom block renderers for:
  - **Callout blocks** — tip (blue left border), warning (amber), info (gray). Clean box with icon.
  - **Code blocks** — syntax highlighted, dark background, monospace
  - **Newsletter CTA blocks** — inline card with heading, body text, and email signup form. Stands out from the content flow.
- Author bio card at the bottom (avatar, name, role, short bio, social links)
- "Related posts" section (same category, max 3 cards)

### 3. Category Page (`/category/:slug`)
- Category title + description at top
- Filtered post grid with pagination
- Subtle color accent matching the category's assigned color

### 4. About (`/about`)
- Author photo/avatar
- "Why this exists" section — the story behind the blog
- "What you'll find here" — brief overview of the content pillars
- Newsletter signup

### 5. Newsletter (`/newsletter`)
- Dedicated landing page for the Beehiiv newsletter
- Headline: "The Operator's Briefing"
- Value prop: "Every week: one strategic insight, one system you can steal, one link worth your time. Built for the solo marketing lead who doesn't have time for noise."
- Embedded Beehiiv subscribe form (prominent)
- Social proof section (subscriber count or testimonials — placeholder for now)

## Content Categories (for reference)

These are the categories that will exist in Sanity. The frontend should render category badges with the assigned color:

1. **AI Marketing Stack** (`#3B82F6` blue) — Building your personal AI team
2. **Automation Systems** (`#10B981` green) — Reporting, backstops, retros that run themselves
3. **Strategic Frameworks** (`#8B5CF6` purple) — Impact analysis, escalation, human elements
4. **Brand Intelligence** (`#F59E0B` amber) — Brand bots, messaging strategy, voice of customer
5. **Customer Intelligence** (`#EC4899` pink) — Interviews, journey mapping, golden paths
6. **Competitive Intel** (`#6366F1` indigo) — Market monitoring, competitor tracking

## Sanity Integration

Install `@sanity/client` and `@portabletext/react`. Create a sanity client:

```ts
import { createClient } from '@sanity/client'

export const sanityClient = createClient({
  projectId: 'qs95bq7w',
  dataset: 'production',
  useCdn: true,
  apiVersion: '2024-01-01',
})
```

### Key GROQ Queries

```groq
// Latest posts (home page)
*[_type == "post"] | order(publishedAt desc) [0...10] {
  title, slug, excerpt, publishedAt, heroImage,
  categories[]->{ title, slug, color },
  author->{ name, avatar }
}

// Single post
*[_type == "post" && slug.current == $slug][0] {
  title, slug, excerpt, publishedAt, heroImage, body, seo,
  categories[]->{ title, slug, color },
  author->{ name, avatar, bio, role, social }
}

// Posts by category
*[_type == "post" && $categorySlug in categories[]->slug.current] | order(publishedAt desc) {
  title, slug, excerpt, publishedAt, heroImage,
  categories[]->{ title, slug, color },
  author->{ name, avatar }
}

// Site settings
*[_type == "siteSettings"][0]
```

## Beehiiv Newsletter Integration

For the initial build, use a simple form with visual styling that matches the site. The form should:
- Collect email address
- Show a success state ("You're in. Check your inbox.")
- Show an error state if something goes wrong

For now, just make the form POST to a placeholder `/api/subscribe` endpoint. We'll wire up the Beehiiv API backend separately via Vercel.

## SEO Requirements

- Dynamic `<title>` and `<meta description>` per page from Sanity's SEO fields
- Open Graph tags for social sharing (og:title, og:description, og:image)
- Semantic HTML (article, header, nav, main, footer)
- Sitemap generation
- Clean URL structure

## Components to Build

1. `Navbar` — logo as `> supereye see` in JetBrains Mono (with "eye" in #10B981), links (Blog, About, Newsletter), mobile hamburger. Sticky on scroll. Background #0A0A0A with bottom border #1A1A1A.
2. `PostCard` — hero image, title, excerpt, category badge(s), date. Hover: subtle lift or border accent.
3. `PostGrid` — responsive grid (3 cols desktop, 2 tablet, 1 mobile)
4. `NewsletterForm` — email input + submit button. Success/error states. Compact version for inline use, expanded version for dedicated page.
5. `CategoryBadge` — small pill in JetBrains Mono. Background uses category color at ~10% opacity, text uses the full color. 4px border-radius.
6. `AuthorCard` — avatar, name, role, bio, social icon links. Used at bottom of posts.
7. `PortableTextRenderer` — renders Sanity block content including custom blocks:
   - `callout` → styled box with left border color by type
   - `codeBlock` → syntax highlighted code
   - `newsletterCta` → inline newsletter signup card
8. `Footer` — minimal. Border-top #1A1A1A. Copyright in JetBrains Mono. Social text links (not icons). Muted colors.
9. `SEOHead` — dynamic head tags per page (react-helmet or similar)
