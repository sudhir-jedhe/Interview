# Scenario: Coordinated Kubernetes Rolling Deployment & Readiness Drain

### 92. Scenario: Coordinated Kubernetes Rolling Deployment & Readiness Drain

**Architecture Breakdown:**
During a Kubernetes rolling deployment, `SIGTERM` is sent to the container **concurrently** with Kubernetes updating EndpointSlices/iptables to remove the Pod IP from the Service load balancer. If Node closes its listening socket immediately on `SIGTERM`, in-flight requests routed during that ~1–2s propagation window fail with `Connection Refused`:

1. Flip `/health/ready` to `503 Service Unavailable` immediately upon `SIGTERM`.
2. Wait a brief propagation delay (e.g., `2_000ms`, or configure a K8s `preStop` hook) so load balancers stop routing new traffic.
3. Track active HTTP requests (`activeRequests` counter) and wait for `activeRequests === 0` before closing PostgreSQL/Redis pools.

```javascript
// k8s-readiness-drain.mjs
let isReady = true;
let activeRequests = 0;

export function readinessProbe(_req, res) {
  res.writeHead(isReady ? 200 : 503, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ ready: isReady, activeRequests }));
}

export function trackInFlight(req, res, next) {
  activeRequests++;
  let decremented = false;
  const done = () => {
    if (!decremented) {
      decremented = true;
      activeRequests--;
    }
  };
  res.on("finish", done);
  res.on("close", done);
  next();
}

export async function drainBeforeExit(server, cleanupDeps) {
  isReady = false;
  // Allow load balancer endpoint removal propagation
  await new Promise((r) => setTimeout(r, 2_000));

  server.close();
  server.closeIdleConnections?.();

  const deadline = Date.now() + 20_000;
  while (activeRequests > 0 && Date.now() < deadline) {
    await new Promise((r) => setTimeout(r, 50));
  }

  await cleanupDeps();
  process.exit(0);
}

```

---

