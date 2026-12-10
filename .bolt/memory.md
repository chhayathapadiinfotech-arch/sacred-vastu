# Project memory

## Product intent & audience

- Landing page mockup exclusively for Magnetism Healing & The Ultimate Javanese Magnetism (no Vastu/astrology/unrelated services).
- Audience: people seeking energy healing, bio-magnetic alignment, personal magnetism, and Javanese magnetism training; offers 1-on-1 sessions, training batches, online + in-person (Greater Noida, U.P.; WhatsApp +91-82877 05632).
- Practitioner: Sandeep Sharma, Holistic Spiritual & Magnetism Practitioner; trust markers: 50+ workshops, 45+ healers trained, 100% non-invasive.
- Positioning: ethical, awareness-based energy work — "awareness, never fear"; calm/lightness/clarity outcomes.

## Brand personality & voice

- Serene, grounded, editorial; punchy and concise (2-line copy patterns), never fear-based.
- Tone: calm confidence, conscious, non-mystical fear tactics avoided.

## Visual design & UX direction

- Palette: Deep Forest Green `#0E3B1E`, Emerald `#2E7D32`, Radiant Gold `#F5A623` (CTAs/active), Warm Bronze `#8C4A19` (eyebrows); white `#FFFFFF` alternating with ivory `#FAF8F2`.
- Fonts: Playfair Display (serif headings, tight tracking) + Plus Jakarta Sans (UI/body).
- Brand mark is a circular green-and-gold emblem ONLY — logo-only navbar (h-9 w-9) and footer (h-8 w-8); no company name text next to logo; a forbidden legacy name must never appear anywhere (incl. `<title>`/copyright).
- Compact image discipline: no full-bleed imagery. Hero `max-w-[440px] h-[340px] lg:h-[380px] rounded-2xl`; service thumbs `h-48 object-cover rounded-xl`; portrait `w-52 h-56 rounded-2xl`. Serene Unsplash photos (warm sunlight, calm meditation, botanical wellness).
- Layout: tight section padding `py-14 lg:py-20`, `max-w-6xl mx-auto px-5`; min-h hero ~540px, 7/5 col split.
- Components/patterns: glassmorphic sticky h-16 navbar with mobile drawer; bento grid (4 cards, hover -translate-y-1); dark green spotlight band with gold shimmer + clickable pillar cards; pill-tabbed offerings pre-filling booking modal; 3-question energy alignment quiz with tailored recommendation + one-click booking; 4-step gold-green horizontal stepper; testimonial cards with gold 5-star icons; 2-column FAQ accordion; dark green CTA banner; minimal footer with © 2026.
- Interactions: booking modal (name, WhatsApp number, Online/In-Person toggle, notes, success toast/state), smooth scroll, subtle micro-interactions, gold radial/ambient glow accents.
- Stack per page: React + Vite + Tailwind + lucide-react only; `@/` path alias.

## Decisions, constraints & rationale

- All content is mockup/ephemeral: booking form confirms on screen only, does not send/store submissions yet.
- Strict content guardrails enforced and verified via build/lint checks (forbidden-name scan clean; production build + typecheck pass).
- Icons exclusively from lucide-react; no extra UI/icon packages.

## Open questions & assumptions

- Backend/persistence for booking requests and WhatsApp click handling not yet implemented — real submission flow TBD.
- Unsplash imagery and testimonials (Hemant S., Riya G., Prateek R.) are placeholder/mockup content pending client assets.
- WhatsApp link format and training batch logistics ("next batch" availability) not confirmed.