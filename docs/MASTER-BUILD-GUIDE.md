# Super Eye See — Master Build Guide

Everything you need to go from zero to live at **supereyesee.com**.

---

## Phase 1: Sanity CMS Setup

You already have the project created at `qs95bq7w`. Now you need to deploy the schemas.

### Option A: Use Sanity's hosted Studio (quickest)

1. In your terminal:
   ```bash
   npm create sanity@latest -- --project qs95bq7w --dataset production --template clean
   ```
2. When prompted, name the project `supereyesee-studio`
3. Copy all the files from the `sanity-schemas/` folder I've provided into the project's `schemas/` directory (replacing whatever's there)
4. Copy the `sanity.config.ts` I've provided to the project root (replacing the default)
5. Run:
   ```bash
   npx sanity deploy
   ```
   Choose a hostname like `supereyesee` — your studio will live at `supereyesee.sanity.studio`

### Option B: Embed Studio in Lovable later (advanced)
Skip for now. Get the standalone studio working first.

### After deploying the studio:
1. Open `supereyesee.sanity.studio`
2. Go to **Site Settings** and fill in your site name, tagline, and Beehiiv publication ID
3. Create your author profile
4. Create a few categories (e.g. "Strategy", "Tools", "Workflows", "Mindset")
5. Write a test blog post to verify everything works

---

## Phase 2: Porkbun DNS Configuration

You have the domain `supereyesee.com` on Porkbun. Once Lovable deploys your site to Vercel, you'll need to point the domain there.

### Step 1: Get Vercel's DNS values
After deploying from Lovable, go to your Vercel project → Settings → Domains → Add `supereyesee.com`. Vercel will give you DNS records to add.

### Step 2: Configure DNS in Porkbun
1. Log into [Porkbun](https://porkbun.com) → Domain Management → `supereyesee.com` → DNS Records
2. **Delete** any existing A or CNAME records for the root domain and `www`
3. Add these records:

| Type  | Host | Value               | TTL  |
|-------|------|---------------------|------|
| A     |      | `76.76.21.21`       | 600  |
| CNAME | www  | `cname.vercel-dns.com` | 600 |

> The A record IP is Vercel's standard. Confirm the exact values in your Vercel dashboard.

### Step 3: Email hosting (Porkbun)
Your Porkbun email hosting is pending setup. You'll need MX records. These should already be configured by Porkbun's email setup wizard, but verify:

| Type | Host | Value                        | Priority | TTL  |
|------|------|------------------------------|----------|------|
| MX   |      | `fwd1.porkbun.com`           | 10       | 600  |
| MX   |      | `fwd2.porkbun.com`           | 20       | 600  |
| TXT  |      | `v=spf1 include:_spf.porkbun.com ~all` |  | 600  |

> **Important:** Complete the Porkbun email setup wizard first (your link shows "pending-setup"). Porkbun should add the MX records automatically. Only add them manually if the wizard doesn't.

### Step 4: Verify
- DNS propagation takes 10 min to 48 hours (usually <1 hour)
- Check propagation at [whatsmydns.net](https://www.whatsmydns.net)
- Test email delivery after MX records propagate

---

## Phase 3: Build Frontend in Lovable

1. Create a new Lovable project
2. Paste the contents of `LOVABLE-PROMPT.md` as your initial prompt
3. Lovable will scaffold the site — iterate with it on design and functionality
4. Key things to check:
   - Sanity data is loading (posts appear on home page)
   - Post pages render portable text correctly
   - Newsletter form is present (even if not wired up yet)
   - Mobile responsive
   - SEO meta tags are correct

### Connecting to Vercel
Lovable projects deploy to their own hosting, but you can also connect to Vercel:
1. Push the Lovable code to a GitHub repo
2. Import the repo in Vercel
3. Add environment variables from `.env.local`
4. Deploy and add your custom domain (see Phase 2)

---

## Phase 4: Beehiiv Newsletter Integration

### Step 1: Set up Beehiiv
1. Create a publication at [beehiiv.com](https://www.beehiiv.com)
2. Name it "Super Eye See" and set the URL to match
3. Go to Settings → Publication Info and copy your Publication ID
4. Go to Settings → API Keys and generate a V2 API key

### Step 2: Simple embed (launch approach)
The fastest way to get signups working:
1. In Beehiiv, go to Grow → Opt-in Forms → Create a new embed form
2. Style it to match your site
3. Copy the embed code
4. In Lovable, replace the placeholder newsletter form with the Beehiiv embed

### Step 3: Custom form via API (upgrade later)
For a fully custom-styled form that matches your site perfectly:

1. Create a Vercel API route (`/api/subscribe`):
   ```ts
   // api/subscribe.ts
   export default async function handler(req, res) {
     if (req.method !== 'POST') return res.status(405).end()

     const { email } = req.body

     const response = await fetch(
       `https://api.beehiiv.com/v2/publications/${process.env.BEEHIIV_PUBLICATION_ID}/subscriptions`,
       {
         method: 'POST',
         headers: {
           'Content-Type': 'application/json',
           'Authorization': `Bearer ${process.env.BEEHIIV_API_KEY}`,
         },
         body: JSON.stringify({
           email,
           utm_source: 'supereyesee.com',
           referring_site: 'supereyesee.com',
         }),
       }
     )

     if (response.ok) {
       return res.status(200).json({ success: true })
     }
     return res.status(500).json({ error: 'Subscription failed' })
   }
   ```

2. Update the frontend form to POST to `/api/subscribe`

### Step 4: Add env vars to Vercel
In Vercel → Project Settings → Environment Variables:
- `BEEHIIV_API_KEY` = your API key
- `BEEHIIV_PUBLICATION_ID` = your publication ID

---

## Phase 5: Go Live Checklist

- [ ] Sanity Studio deployed and accessible
- [ ] At least one test post published in Sanity
- [ ] Lovable frontend built and working locally
- [ ] Sanity data flowing to frontend correctly
- [ ] Newsletter signup form working (embed or API)
- [ ] Code pushed to GitHub
- [ ] Vercel project created, env vars set
- [ ] Custom domain added in Vercel
- [ ] Porkbun DNS records pointed to Vercel
- [ ] Porkbun email hosting completed
- [ ] DNS propagated — site live at supereyesee.com
- [ ] Test email: send yourself a test at your @supereyesee.com address
- [ ] Test newsletter: subscribe and verify Beehiiv receives it
- [ ] Check OG tags: paste URL in Twitter/LinkedIn card validators
- [ ] Mobile test on a real phone
- [ ] Submit sitemap to Google Search Console

---

## File Inventory

| File | Purpose |
|------|---------|
| `sanity-schemas/*.ts` | Content models — drop into your Sanity project |
| `sanity.config.ts` | Studio config with custom desk structure |
| `.env.local` | Environment variables (keep private!) |
| `LOVABLE-PROMPT.md` | Paste into Lovable to build the frontend |
| `MASTER-BUILD-GUIDE.md` | This file — your step-by-step playbook |
