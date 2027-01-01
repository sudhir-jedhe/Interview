# Scenario: End-to-End Production Readiness Audit & Smoke Verification

### 100. Scenario: End-to-End Production Readiness Audit & Smoke Verification

**Architecture Breakdown:**
A production launch checklist spans five operational pillars:

1. **Runtime & Process:** Active LTS Node pinned (`engines` + Docker), `NODE_ENV=production`, PID 1 direct `node` execution as non-root `USER node`, graceful `SIGTERM` connection draining aligned with reverse proxy `keepAliveTimeout`.
2. **Security & Edge:** Zod startup env validation, `HttpOnly; Secure; SameSite` cookies, strict CORS origin allowlist, Helmet CSP/HSTS headers, Redis-backed rate limiting with calibrated `trust proxy`, parameterized SQL (`$1, $2`), and CI `npm audit --audit-level=high`.
3. **Data & Resilience:** Sized `pg.Pool` with `statement_timeout`, idempotency keys on mutating endpoints, `AbortSignal.timeout()` on all outbound `fetch` calls, and automated point-in-time PostgreSQL backups.
4. **Observability:** Structured JSON logs (`pino`) with `requestId` propagation and secret redaction, `/health/live` vs `/health/ready` probes, event-loop lag + `rss`/`heapUsed` telemetry alerts.
5. **Performance Validation:** Verified p95/p99 latency and zero memory leak plateau under realistic load testing (`autocannon` / `k6`).

```javascript
// predeploy-smoke-audit.mjs
import assert from "node:assert/strict";

const BASE_URL = process.env.SMOKE_URL ?? "http://127.0.0.1:4000";

async function runProductionSmokeAudit() {
  // 1. Liveness & Readiness checks
  const healthRes = await fetch(`${BASE_URL}/health`, { signal: AbortSignal.timeout(3000) });
  assert.equal(healthRes.status, 200, "Health endpoint must return 200");

  // 2. Security headers verification
  assert.equal(healthRes.headers.get("x-content-type-options"), "nosniff");
  assert.equal(healthRes.headers.get("x-powered-by"), null, "X-Powered-By must be stripped");

  // 3. Unauthenticated route enforcement
  const protectedRes = await fetch(`${BASE_URL}/auth/me`, { signal: AbortSignal.timeout(3000) });
  assert.equal(protectedRes.status, 401, "Protected route must reject anonymous requests");

  console.log("All production smoke assertions passed against", BASE_URL);
}

await runProductionSmokeAudit();

```

---
