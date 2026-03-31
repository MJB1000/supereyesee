# Beehiiv Setup Guide — Super Eye See

## Your Credentials (already saved in .env.local)

- **Publication ID:** `pub_8115cd79-d2a8-48ff-a97b-2ca6b47b9ac1`
- **API Key:** saved in `.env.local`

---

## Step 1: Configure Your Publication

In Beehiiv → **Settings → Publication Info**:

- **Publication name:** Super Eye See
- **Description:** Strategy for single-person marketing teams. How one operator uses AI, automation, and sharp thinking to do the work of five.
- **Website URL:** `https://supereyesee.com`
- **From name:** Matthew Bedwell (or just "Super Eye See")
- **Reply-to email:** your @supereyesee.com address (once Porkbun email is set up), or matthewjbedwell@gmail.com for now

## Step 2: Branding

In Beehiiv → **Settings → Branding**:

- **Primary color:** `#10B981` (Signal Green)
- **Background:** `#0A0A0A` (Terminal Black)
- **Text color:** `#FAFAFA`
- **Font:** Use their closest match to Inter (usually "Sans Serif" or "Modern")
- **Logo:** Use the text logo for now — you can upload a proper one later

## Step 3: Welcome Email

In Beehiiv → **Grow → Automations** (or **Settings → Welcome Email**):

Subject: `> you're in`

Body (keep it short, on-brand):

---

Hey — you're subscribed.

Every Tuesday you'll get The Operator's Briefing:

**One insight** — a strategic idea or framework for solo marketing teams
**One system** — a concrete build, automation, or workflow you can steal
**One link** — the best thing I read that week, with a sharp take on why it matters

No fluff. No "10 tools" listicles. Just the stuff that actually moves the needle when you're the entire marketing department.

Talk soon,
Matthew

P.S. If you want to start now, here's the latest: [link to most recent post]

---

## Step 4: Create the Embed Form

In Beehiiv → **Grow → Opt-in Forms → Embeds**:

1. Click **Create New** → **Embedded Form**
2. Style it:
   - Background: transparent (the site handles the background)
   - Button color: `#10B981`
   - Button text: "Subscribe"
   - Input placeholder: "you@company.com"
   - Remove any Beehiiv branding if on a paid plan
3. Copy the embed code
4. You'll paste this into Lovable to replace the placeholder newsletter forms

### Alternative: Custom API Form (for later)

If you want a fully custom-styled form (no iframe), use this Vercel API route:

```ts
// api/subscribe.ts (Vercel serverless function)
import type { VercelRequest, VercelResponse } from '@vercel/node'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { email } = req.body

  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Valid email required' })
  }

  try {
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
          reactivate_existing: true,
          send_welcome_email: true,
          utm_source: 'supereyesee.com',
          utm_medium: 'website',
          referring_site: 'https://supereyesee.com',
        }),
      }
    )

    const data = await response.json()

    if (response.ok) {
      return res.status(200).json({ success: true, data })
    }

    return res.status(response.status).json({ error: data })
  } catch (error) {
    return res.status(500).json({ error: 'Subscription failed' })
  }
}
```

Frontend form component:

```tsx
// components/NewsletterForm.tsx
import { useState } from 'react'

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      if (res.ok) {
        setStatus('success')
        setEmail('')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="font-mono text-sm text-emerald-400">
        > subscribed. check your inbox.
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 max-w-md">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@company.com"
        required
        className="flex-1 px-4 py-3 rounded-lg border border-[#222] bg-[#111] text-[#FAFAFA] text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20"
      />
      <button
        type="submit"
        disabled={status === 'loading'}
        className="px-5 py-3 rounded-lg bg-emerald-500 text-[#0A0A0A] text-sm font-semibold hover:bg-emerald-400 transition-colors disabled:opacity-50"
      >
        {status === 'loading' ? '...' : 'Subscribe'}
      </button>
    </form>
  )
}
```

## Step 5: UTM Tracking

When the site goes live, configure these UTM defaults in Beehiiv → **Settings → Tracking**:

- `utm_source`: supereyesee
- `utm_medium`: newsletter

This keeps your GA4 data clean — you'll be able to see newsletter-driven traffic separately.

## Step 6: Verify

- [ ] Send yourself a test welcome email
- [ ] Test the embed form on a staging URL
- [ ] Verify the subscriber appears in Beehiiv → Audience
- [ ] Check UTM parameters are passing correctly
