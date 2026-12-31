# System Design & Scalability — Quick Cheat Sheet

> **Back to Track:** [README.md](README.md) · **Searchable Index:** [INDEX.md](INDEX.md) · **Start Lesson 1 →** [01-Frontend-System-Design/](01-Frontend-System-Design/README.md)

---

## 1. Frontend System Design Framework (RADIO)

| Step | Time (45 min) | Focus |
| :---: | :---: | :--- |
| **R** — Requirements | 5 min | Functional + non-functional (offline, a11y, mobile, scale) |
| **A** — Architecture | 10 min | Component tree, rendering model (SSR/CSR/ISR), state & store |
| **D** — Data Model | 10 min | Normalized entities, cache keys, pagination cursors |
| **I** — Interface / API | 10 min | Component props, REST/GraphQL/WS contracts, error payloads |
| **O** — Optimizations | 10 min | Virtualization, code-splitting, caching, a11y, security |

---

## 2. Core Web Vitals Targets (Google)

| Metric | Measures | Good | Poor |
| :--- | :--- | :---: | :---: |
| **LCP** | Loading (largest visible element) | ≤ 2.5s | > 4.0s |
| **INP** | Interactivity (input → next paint) | ≤ 200ms | > 500ms |
| **CLS** | Visual Stability (layout shift) | ≤ 0.1 | > 0.25 |

---

## 3. Distributed System Design Building Blocks

```text
Client ──▶ CDN / WAF ──▶ Load Balancer ──▶ API Gateway (Auth, Rate Limit)
                                              ├──▶ Stateless App Services
                                              │       ├──▶ Cache (Redis)
                                              │       ├──▶ Primary DB + Read Replicas
                                              │       └──▶ Message Queue (Kafka/SQS) ──▶ Workers
                                              └──▶ Observability (Metrics, Logs, Traces)
```

---

## 4. Classic Caching & Pagination Choices

| Problem | Prefer |
| :--- | :--- |
| Infinite feed with frequent inserts | **Cursor-based pagination** (no skipped/duplicate rows!) |
| Admin table jumping to page 12 | **Offset pagination** |
| Read-heavy profile/catalog data | **Cache-Aside** (Redis) + TTL |
| Typeahead search box | **Debounce (250–300ms)** + `AbortController` + LRU prefix cache |

---

## 5. Self-Check Quiz (Try Before Expanding!)

### Q1. Why does **cursor-based pagination** beat `OFFSET / LIMIT` for an infinite social feed?
<details><summary>Show Answer</summary>

New posts shift offsets, causing duplicate/skipped rows across pages. Deep `OFFSET 100000` also forces the DB to scan & discard 100k rows. Cursors jump straight to the index key in $O(\log n)$.
</details>

### Q2. A feed renders 50,000 rows and scrolls at 12 FPS. What is the single highest-impact fix?
<details><summary>Show Answer</summary>

**DOM Virtualization (windowing)** — only render the ~20–30 visible rows plus a small overscan buffer, recycling DOM height with transforms/spacers.
</details>

### Q3. How do you fix stale API race conditions in an autocomplete input?
<details><summary>Show Answer</summary>

Cancel superseded requests using **`AbortController`** on cleanup/new keystroke, AND/OR track a monotonically increasing request ID and ignore responses that don't match the latest ID.
</details>
