# PIERO

Next.js website for the Piero daily interactive video project.

## Local development
1. Copy `.env.example` to `.env.local`.
2. Run `npm install`.
3. Run `npm run dev`.

## Current MVP scaffold
- Public landing page explaining the daily battle.
- Three offer cards: Mossa (€2.99), Raffica (€9.99), Fastidio su misura (€24.99).
- Daily cycle explanation: purchases close at midnight Europe/Rome; creator manually uploads the next day's video.
- Stripe Payment Links can be configured with `STRIPE_LINK_MOVE`, `STRIPE_LINK_BURST`, and `STRIPE_LINK_CUSTOM`.

## Important before accepting payments
The current landing page is a visual MVP scaffold. Do not enable live payments until the transactional backend is implemented:
- Supabase schema for fastidi, daily rounds, orders and custom proposals.
- Stripe Checkout Sessions and signed webhook verification.
- Atomic midnight close in Europe/Rome, idempotent daily snapshot.
- Admin authentication and manual video publishing.
- Validation preventing removal of inactive fastidi and preventing post-close mutations.

Never expose service-role keys, Stripe secret keys, webhook secrets, or admin credentials in client-side code.
