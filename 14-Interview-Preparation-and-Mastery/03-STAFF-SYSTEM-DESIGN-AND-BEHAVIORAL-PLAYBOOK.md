# Staff System Design & Behavioral Interview Playbook

> **45-Minute Interview Blueprints, Grading Rubrics & STAR Story Worksheet**  
> **Back to:** [Interview Hub](00-INTERVIEW-HUB.md) · [Top 100 Q&A](01-TOP-100-MUST-KNOW-INTERVIEW-QA.md) · [30-Day Sprint](02-30-DAY-INTERVIEW-SPRINT-PLAN.md) · [Track 12](../12-System-Design-and-Scalability/README.md)

---

## 1. 45-Minute System Design Pacing Template (RADIO)

| Time | Phase | What Strong Senior/Staff Candidates Say Out Loud |
| :---: | :--- | :--- |
| `00–05m` | **R — Requirements** | Clarify top 3–4 functional features + non-functional targets (scale, mobile, a11y, offline, p95 latency) |
| `05–15m` | **A — Architecture** | Draw component/service tree, rendering strategy (SSR/CSR/ISR), state placement & failure boundaries |
| `15–25m` | **D — Data Model** | Normalized entity map (avoid deeply nested duplicated trees!), cache keys, cursor pagination schema |
| `25–35m` | **I — Interface / API** | Exact REST/GraphQL/WS contracts, prop APIs, error payloads, rate limits, idempotency keys |
| `35–45m` | **O — Optimizations** | Virtualization, code-splitting, caching/invalidation, Core Web Vitals (LCP/INP/CLS), security & observability |

---

## 2. 8 High-Frequency System Design Scorecards

| Problem | Must-Mention Architecture Pillars | Biggest Trap to Avoid |
| :--- | :--- | :--- |
| **Autocomplete / Typeahead** | Debounce (250–300ms), `AbortController`, prefix LRU cache, ARIA `combobox` + keyboard nav | Out-of-order stale response overwriting newer results |
| **Infinite Social Feed** | Cursor pagination, DOM virtualization, normalized entity store, optimistic likes + rollback | Deep `OFFSET` drift & rendering 10k DOM nodes |
| **Real-Time Chat** | WebSockets + exponential backoff reconnect, optimistic client temp IDs, read receipts, offline queue | Losing message order on reconnect |
| **Enterprise Data Table** | Server-side sort/filter, URL-synced query state, row/column virtualization, sticky headers | Client-side filtering 100k rows on main thread |
| **Multi-Step Form / Checkout** | Schema-driven validation (Zod), RHF uncontrolled perf, draft persistence, `Idempotency-Key` | Losing valid fields on partial error or double-charging |
| **Micro-Frontends Shell** | Module Federation, shared singleton React/design system, independent CI deploys, error boundaries | Version drift & duplicated megabyte bundles |
| **Notification System** | Priority queue, SSE/WS push + polling fallback, dead-letter queue, per-user rate limit/dedup | Flooding UI or retrying non-retryable 4xx errors |
| **Distributed Rate Limiter** | Token Bucket / Sliding Window in Redis (atomic Lua script), `429 Retry-After` header | Non-atomic `GET` + `SET` race condition under burst |

---

## 3. What Interviewers Grade (Mid vs. Senior vs. Staff)

| Dimension | Mid-Level | Senior | Staff / Architect |
| :--- | :--- | :--- | :--- |
| **Ambiguity** | Jumps straight into coding | Clarifies edge cases & scope | Frames business trade-offs & cuts non-MVP scope |
| **Trade-offs** | Names one solution | Compares 2 options with pros/cons | Ties choices to team size, cost, rollout & rollback |
| **Reliability** | Happy path works | Handles loading, error, retries | Designs graceful degradation, observability & kill-switches |
| **Scale** | Works for 100 items | Plans caching, pagination, memo | Bottleneck math, RUM alerting & long-term migration path |

---

## 4. Behavioral STAR Story Worksheet (Prepare 6 Stories!)

Fill these 6 buckets with **real projects and concrete numbers** (latency cut, crash rate drop, delivery saved, revenue/adoption lifted):

1. **Performance / Quality Win:** *(e.g., cut INP / LCP / API p95 by X% before launch)*
   - **S:** · **T:** · **A:** · **R:**
2. **Hardest Production Bug / Outage:** *(root cause, mitigation, permanent prevention)*
   - **S:** · **T:** · **A:** · **R:**
3. **Technical Disagreement / Influence Without Authority:** *(aligned peers using data/RFC)*
   - **S:** · **T:** · **A:** · **R:**
4. **Architecture / Refactor Ownership:** *(migrated safely without downtime)*
   - **S:** · **T:** · **A:** · **R:**
5. **Mentorship / Raising the Bar:** *(reviews, docs, tooling, unblocking junior/mid engineers)*
   - **S:** · **T:** · **A:** · **R:**
6. **Failure / Mistake & What Changed:** *(own it cleanly, emphasize concrete process change)*
   - **S:** · **T:** · **A:** · **R:**

---

## 5. High-Signal Questions to Ask *Them*
- *"What is the biggest frontend/platform bottleneck your team is tackling in the next 6 months?"*
- *"How do you measure and protect performance & reliability in production (RUM, canary, feature flags)?"*
- *"What separates an engineer who simply ships tickets from someone who has major impact here in their first 90 days?"*
