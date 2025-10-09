# PRD — AI Real Estate Platform (UAE)

## 0) Overview
Three tiers: **Clients (Free)**, **Agents ($15/mo)**, **Enterprise ($200/mo)**.  
Solve listing spam, slow responses, poor lead quality, and weak market intelligence.

## 1) Problems
- **Clients:** duplicate/fake/outdated listings, hard comparisons (ROI/commute/schools), slow replies.
- **Agents:** repetitive WhatsApp Qs, unqualified leads, no lead scoring, manual content, pricing guesswork.
- **Enterprise/Developers:** no real-time demand signals, weak ad→booking attribution, slow manual reports.

## 2) Users & Jobs-to-be-Done
- **Client:** “Find a verified home fast that fits lifestyle + budget.”
- **Agent:** “Qualify and nurture 24/7; tell me who to call now.”
- **Enterprise:** “See demand shifts, price correctly, and report weekly.”

## 3) MVP Features
### Client (Free)
- **AI Property Advisor (EN/AR):** natural queries (“1BR near Metro, <1M, ≥6% yield”).
- **Verified & De-duplicated Listings:** image+text similarity, freshness checks.
- **Smart Compare:** yield, commute, schools, fees, amenities.
- **Saved Searches & Alerts:** daily/weekly notifications.

### Agent ($15/mo)
- **AI Copilot (Web widget + WhatsApp):** FAQ, availability, docs, viewing slots.
- **Lead Scoring:** intent model (budget fit, reply latency, viewing signals).
- **Auto Content:** listing descriptions, social captions, brochures/PDF.
- **Pricing Hints:** “Your Marina 1BR is 5–7% above comps (14d).”
- **Mini-CRM:** pipeline, last contact, tasks, hot-lead list.

### Enterprise ($200/mo)
- **Market Intelligence Dashboard:** demand heatmaps, typology/area trends, rent/price forecast.
- **Competitor & Offer Watch:** launches, payment plans, discounts.
- **Attribution:** ad → chat → viewing → booking funnel.
- **Weekly Reports + API:** CSV/JSON export.

## 4) Out of Scope (MVP)
Payments/escrow, e-sign, VR tours, mortgage brokerage.

## 5) Success Metrics
- **Trust:** ≥90% listings verified; duplicate rate <3%.
- **Agent ROI:** +30% qualified leads; top-score leads close ≥2× baseline.
- **Enterprise:** 70% MoM retention; ≥3 sessions/user/week.
- **Activation:** client → saved search ≥40%.

## 6) Data & Integrations
Listings (partner feeds/manual), Maps/POI (Google/Here), KHDA schools, commute; WhatsApp Cloud API; Stripe; optional bank mortgage read-only.

## 7) Architecture (v1)
- **Frontend:** Next.js (TS, app router), Tailwind, i18n (EN/AR).
- **Backend:** Node/Express (REST), WebSocket for chat events.
- **DB:** Postgres (+ **pgvector** for similarity).
- **AI:** RAG for FAQs; embeddings + reranker for dedupe/lead score; LLM for content.
- **Jobs:** nightly comps, dedupe, alerts, weekly reports (cron/Temporal).

## 8) Core APIs
- Auth: `POST /auth/signup` (role: client|agent|enterprise), `POST /auth/login`.
- Listings: `GET /listings/search`, `POST /listings/ingest` (admin/partner), `GET /listings/:id`.
- Chat: `POST /chat/query` (client), `POST /chat/handshake` (agent widget/WhatsApp).
- Leads: `GET /agent/leads`, `GET /agent/leads/:id/score`, `POST /agent/tasks`.
- Enterprise: `GET /market/heatmap?area&period`, `GET /forecast?area&type`.
- Reports: `GET /reports/weekly?format=csv|json`.

## 9) Dedupe & Verification
- **Hashes:** normalized title/beds/sqft/tower/price + image perceptual hashes.
- **Semantic similarity:** embeddings (cosine ≥0.92) via pgvector.
- **Freshness:** auto-expire after 30d unless refreshed; “verified” requires doc proof.
- **Fraud rules:** ±25% price outliers vs comps; reused phone/email; repeated images.

## 10) Pricing
- **Client:** Free.
- **Agent:** $15/mo → 1 WhatsApp number, 1 web widget, 1k AI msgs; paid add-ons.
- **Enterprise:** $200/mo → dashboard, weekly report, 1 API key (rate-limited).

## 11) Security & Compliance
UAE data residency, RBAC, audit logs, PII minimization, consent toggle; backups in UAE region.

## 12) Risks & Mitigation
Partner feeds slow → start with agents;  
LLM errors → strict RAG + citations + guardrails;  
Spam → rate limits, phone/email verification, HMAC-signed widget.

## 13) Milestones
- **Wk 1–2:** ingest/search/dedupe; Client Advisor; Agent widget.
- **Wk 3–4:** lead scoring v1; Agent mini-CRM; Client compare.
- **Wk 5–6:** Enterprise dashboard (heatmap + trends); weekly reports + API.

## 14) Open Questions
First bank APIs? v1 areas (DM/JLT/Marina/JVC)? Arabic content QA thresholds?
