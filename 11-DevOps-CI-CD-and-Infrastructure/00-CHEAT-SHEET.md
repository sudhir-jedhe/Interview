# DevOps, CI/CD, Docker & Kubernetes — Quick Cheat Sheet

> **Back to Track:** [README.md](README.md) · **Searchable Index:** [INDEX.md](INDEX.md) · **Start Lesson 1 →** [01-CICD/](01-CICD/README.md)

---

## 1. Docker Essentials

| Command | Action |
| :--- | :--- |
| `docker build -t app:1 .` | Build image from `Dockerfile` |
| `docker run -d -p 3000:3000 --name api app:1` | Run detached container mapping port |
| `docker logs -f api` | Stream stdout/stderr |
| `docker exec -it api sh` | Open shell inside running container |
| `docker compose up -d --build` | Start multi-container stack |

**Dockerfile optimization tips:**
- Use **multi-stage builds** (build in full Node image → copy `dist/` to slim/alpine runtime)
- Copy `package*.json` and run `npm ci` **before** copying source code (maximizes layer cache)
- Run as a **non-root user** (`USER node`) and add `.dockerignore`

---

## 2. Kubernetes Core Objects

| Object | Role |
| :--- | :--- |
| **Pod** | Smallest deployable unit (1+ tightly coupled containers) |
| **Deployment** | Manages ReplicaSets, rolling updates & rollbacks |
| **Service** | Stable virtual IP / DNS (`ClusterIP`, `NodePort`, `LoadBalancer`) |
| **Ingress** | HTTP/HTTPS path/host routing + TLS termination |
| **ConfigMap / Secret** | Decoupled env config / base64-encoded secrets |
| **HPA** | Horizontal Pod Autoscaler (CPU/memory/custom metrics) |

---

## 3. Safe Deployment Strategies

| Strategy | Downtime | Rollback Speed | Cost |
| :--- | :---: | :---: | :--- |
| **Rolling Update** | Zero | Fast | Low |
| **Blue / Green** | Zero | Instant (switch LB) | 2× infra temporarily |
| **Canary** | Zero | Instant (route 0%) | Low + metrics required |

---

## 4. Self-Check Quiz (Try Before Expanding!)

### Q1. Docker **Image** vs. **Container** — how do they differ?
<details><summary>Show Answer</summary>

An **image** is an immutable, layered blueprint (OS, runtime, app code). A **container** is a live, running instance of that image with a thin writable layer on top.
</details>

### Q2. In Kubernetes, what is the difference between a **Liveness Probe** and a **Readiness Probe**?
<details><summary>Show Answer</summary>

**Liveness** restarts the container if it's deadlocked/unhealthy. **Readiness** removes the pod from Service load-balancing traffic while it warms up or loses DB connectivity (without killing it).
</details>

### Q3. Why do multi-stage Docker builds shrink production images so dramatically?
<details><summary>Show Answer</summary>

Build tools, devDependencies, TypeScript compilers, and source files stay in the throwaway builder stage; only the compiled production artifacts are copied into the minimal final runtime stage.
</details>
