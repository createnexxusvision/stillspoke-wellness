# StillSpoke Wellness

> Find stillness. Enter the world.

A full-stack wellness platform with an immersive 3D metaverse — built for those seeking mindfulness, community, and transformative wellness experiences.

**Built from zero. Learning in public.**

---

## What This Is

StillSpoke Wellness is a premium digital wellness platform combining:

- **Wellness Content** — curated guided meditations, breathwork, soundscapes, and programs
- **Immersive 3D Metaverse** — real-time 3D environments (Ocean, Rainforest, Meadow, Desert) powered by React Three Fiber and GLSL shaders
- **Community** — shared wellness journeys, group sessions, and 1:1 Sacred coaching
- **Subscription Tiers** — Rooted ($15/mo), Grounded ($35/mo + World access), Sacred ($75/mo + 1:1)
- **Season Engine** — hemisphere-aware dynamic environments that shift with real-world seasons

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 App Router, TypeScript, Tailwind CSS |
| 3D / Metaverse | React Three Fiber, Three.js, @react-three/drei, GLSL shaders |
| Animations | Framer Motion, GSAP |
| Backend | Supabase (PostgreSQL + Auth + RLS + Edge Functions) |
| Payments | Stripe (subscriptions + Coinbase Commerce) |
| Rate Limiting | Upstash Redis + Ratelimit |
| Email | Resend |
| Audio | Web Audio API + Howler |
| Deployment | Vercel |

---

## Project Structure

```
app/
├── (auth)/             # Login, signup, OAuth callbacks
├── (marketing)/        # Landing page, pricing, about
├── (member)/           # Member dashboard, settings, world access
│   ├── dashboard/
│   ├── settings/
│   └── world/          # Metaverse entry point
├── (world)/            # 3D world environments
│   └── world/          # Ocean, Rainforest, Meadow, Desert scenes
└── api/                # Stripe webhooks, Supabase edge functions

components/
├── layout/             # Nav, footer, shell
├── music/              # Audio player + spatial sound
├── payments/           # Stripe checkout, subscription management
├── sections/           # Marketing page sections
├── ui/                 # Design system components
└── world/              # 3D scene components (R3F)
    ├── environments/   # Ocean, Rainforest, Meadow, Desert
    ├── characters/     # Animated avatar system
    ├── particles/      # Season-aware particle systems
    └── shaders/        # Custom GLSL vertex/fragment shaders
```

---

## 3D Metaverse Architecture

The **Grounded World** is built on React Three Fiber with custom GLSL shaders:

### Environments (built)
- **Ocean** — procedural water simulation with big wave + ripple + foam vertex shader
- **Rainforest** — dense instanced geometry (40 trees, 30 ferns) + seasonal rain particles

### Environments (planned)
- **Meadow** — rolling hills with wind shaders and wildflower particle system
- **Joshua Tree / Desert** — arid landscape with heat haze and golden-hour lighting

### Season Engine
Hemisphere-aware season detection — users in the Southern Hemisphere get their seasons correctly reversed. Each season drives:
- Lighting temperature and intensity
- Particle system activation (rain, snow, pollen, fireflies)
- Environment color palette
- Ambient soundscape

---

## Membership Tiers

| Tier | Price | Access |
|---|---|---|
| Rooted | $15/mo | Full content library |
| Grounded | $35/mo | Content + 3D World access |
| Sacred | $75/mo | Content + World + 1:1 coaching sessions |

---

## Security

- Row Level Security (RLS) on all 8 database tables
- Rate limiting via Upstash Redis (sliding window, fail-open pattern)
- Stripe webhook idempotency (event IDs stored, duplicate prevention)
- All secrets via environment variables — never hardcoded

---

## Running Locally

```bash
# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local
# Fill in Supabase, Stripe, Resend, Upstash credentials

# Start dev server
npm run dev
```

> All secrets stay in `.env.local` — never committed. See `.gitignore`.

---

## Status

| Feature | Status |
|---|---|
| Marketing site + pricing | Complete |
| Supabase auth + RLS | Complete |
| Stripe subscriptions | Complete |
| Ocean 3D environment | Complete |
| Rainforest 3D environment | Complete |
| Season engine (hemisphere-aware) | Complete |
| Webhook idempotency + rate limiting | Complete |
| Meadow environment | In Progress |
| Joshua Tree environment | Planned |
| 1:1 Sacred booking system | Planned |
| Mobile app | Planned |

---

## Design Language

**Sacred Naturalism** — Cormorant Garamond (display) + DM Sans (body), soil/moss/ochre palette, noise texture overlays, botanical SVG motifs. Stillness as an aesthetic, not just a feature.

---

## How This Is Being Built

StillSpoke is built by a solo founder with AI agents handling architecture, implementation, and iteration. Claude Code as the primary engineer, specialized agent prompts for each domain, and a continuous learning system that improves with every session.

---

*Built with Claude Code + AI agents. StillSpoke — find stillness.*
