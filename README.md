# > super**eye**see

**Strategy for single-person marketing teams.**

How one operator uses AI, automation, and sharp thinking to do the work of five.

## Project Structure

```
supereyesee/
├── studio/                  # Sanity CMS
│   ├── schemas/             # Content models (post, author, category, etc.)
│   └── sanity.config.ts     # Studio configuration
├── docs/                    # Project documentation
│   ├── MASTER-BUILD-GUIDE.md   # Full setup playbook
│   ├── BRAND-VOICE.md         # Tone, style, visual direction
│   ├── BEEHIIV-SETUP.md       # Newsletter integration guide
│   ├── LOVABLE-PROMPT.md      # Frontend build prompt for Lovable
│   └── brand-final.html       # Visual brand mockup
├── .env.example             # Environment variable template
└── .gitignore
```

## Quick Start

See [docs/MASTER-BUILD-GUIDE.md](docs/MASTER-BUILD-GUIDE.md) for the full setup playbook.

## Stack

- **CMS:** Sanity.io (project: `qs95bq7w`)
- **Frontend:** React/Vite via Lovable → Vercel
- **Newsletter:** Beehiiv
- **Domain:** supereyesee.com (Porkbun)
- **Email:** Porkbun email hosting

## Credentials

Copy `.env.example` to `.env.local` and fill in your API keys. Never commit `.env.local`.
