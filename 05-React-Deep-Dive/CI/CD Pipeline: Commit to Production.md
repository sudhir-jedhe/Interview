# **CI/CD Pipeline — Senior React + Node.js Developer Deep Dive**

Your cheat sheet gives a good end-to-end overview. The next step is understanding what actually happens inside a production pipeline, how artifacts move between environments, how deployments are made safe, and how failures are recovered.

The most important principle:

**A successful build does not automatically mean a safe production release.**

A mature CI/CD pipeline must establish that:

1. The code is correct.
2. The artifact is secure and reproducible.
3. The deployment is compatible with the environment.
4. The application is healthy after deployment.
5. A failed release can be stopped or rolled back safely.

## **1. CI vs Continuous Delivery vs Continuous Deployment**

These three terms are often confused.

CI

**Continuous Integration**

Every code change is automatically built and validated.

Commit

Build

Test

Scan

Continuous Delivery

**Always ready to release**

The production-ready artifact is available, but a person or policy may authorize release.

Validate

Approve

Release

Continuous Deployment

**Automatically release to production**

Every change that passes the required checks can be deployed to production without a manual release approval.

Validate

Auto Release

Interview question:

**Does every CI pipeline need to deploy to production?**

No. CI validates changes. Continuous Delivery makes validated software ready to release. Continuous Deployment automatically releases qualifying changes.

## **2. Production CI/CD architecture**

A realistic React + Node.js application pipeline:

**Developer**

Code changes, commits and pull requests

**GitHub / GitLab**

Webhook triggers pipeline

**CI validation**

Install dependencies

Lint & type-check

Unit tests

Integration tests

Security scans

Build artifacts

**Immutable artifact**

Versioned Docker image / frontend build

**Staging deployment**

Smoke tests, integration tests and health checks

**Production deployment**

Approval or automated release policy

**Observability**

Logs, metrics, traces, alerts and rollback decisions

The artifact is built once and promoted through environments. You should not rebuild the application separately for staging and production if you want to guarantee that the same artifact was tested.

## **3. What happens inside each CI stage?**

| Stage            | What happens                              | Example tools             |
| ---------------- | ----------------------------------------- | ------------------------- |
| Checkout         | Download source code at a specific commit | Git                       |
| Install          | Install exact locked dependencies         | `npm ci`                  |
| Lint             | Check coding standards                    | ESLint                    |
| Type-check       | Detect TypeScript errors                  | `tsc --noEmit`            |
| Unit test        | Test individual functions and modules     | Vitest, Jest              |
| Integration test | Test module/API/database interactions     | Supertest                 |
| Component test   | Test React components and interactions    | React Testing Library     |
| E2E test         | Test complete user journeys               | Playwright                |
| Security         | Scan dependencies, source and secrets     | CodeQL, Dependabot, Trivy |
| Build            | Compile and bundle application            | Vite, Next.js, `tsc`      |
| Package          | Create deployable artifact                | Docker                    |
| Publish          | Store immutable artifact                  | GHCR, ECR, Artifactory    |

### **Recommended test order**

Run cheap checks before expensive checks:

```plaintext
Install
  ↓
Lint + Type Check
  ↓
Unit Tests
  ↓
Build
  ↓
Integration Tests
  ↓
Security / Container Scans
  ↓
E2E Tests
  ↓
Deploy Staging
  ↓
Smoke Tests
```

Some independent jobs can run in parallel.

For example, lint, type-check and unit tests can run concurrently after dependencies are installed.

### **React-specific CI checks**

```bash
npm ci
npm run lint
npm run typecheck
npm run test:unit
npm run build
```

Additional checks for a production frontend:

- Accessibility tests.
- Bundle-size budgets.
- Visual regression tests.
- Browser compatibility tests.
- Lighthouse performance budgets.
- E2E tests for important user journeys.

### **Node.js-specific CI checks**

```bash
npm ci
npm run lint
npm run typecheck
npm run test:unit
npm run test:integration
npm run build
```

Additional checks:

- API contract tests.
- Database migration validation.
- Authorization tests.
- Dependency and container scanning.
- Load tests for critical endpoints.
- Graceful shutdown and health-check tests.

**Senior insight:** Code coverage is a useful signal, not proof of quality. A test suite can have 90% coverage while failing to test important business behavior.

## **4. Corrected GitHub Actions example**

Your original YAML is a useful learning example, but it needs several production improvements:

- Run CI for pull requests, not only pushes to `main`.
- Use a maintained Node.js LTS version.
- Use `npm ci` for lockfile-based installation.
- Configure explicit token permissions.
- Authenticate to the container registry securely.
- Use an immutable image tag.
- Promote the same image from staging to production.
- Separate production approval from the build job.
- Add health checks and deployment failure handling.

Here is a more realistic starter workflow for a Node.js application packaged as a Docker image.

```yaml
name: Node.js CI-CD

on:
  pull_request:
    branches: [main]

  push:
    branches: [main]

permissions:
  contents: read

env:
  REGISTRY: ghcr.io
  IMAGE_NAME: ${{ github.repository }}

jobs:
  ci:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: ${{ vars.NODE_VERSION }}
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Lint
        run: npm run lint

      - name: Type check
        run: npm run typecheck

      - name: Unit tests
        run: npm run test:unit

      - name: Build
        run: npm run build

  publish:
    needs: ci
    if: github.event_name == 'push'
    runs-on: ubuntu-latest

    permissions:
      contents: read
      packages: write

    outputs:
      image: ${{ steps.image.outputs.image }}

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Set image name
        id: image
        run: |
          echo "image=${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}:${{ github.sha }}" >> "$GITHUB_OUTPUT"

      - name: Login to GHCR
        uses: docker/login-action@v3
        with:
          registry: ${{ env.REGISTRY }}
          username: ${{ github.actor }}
          password: ${{ secrets.GITHUB_TOKEN }}

      - name: Build and push image
        uses: docker/build-push-action@v6
        with:
          context: .
          push: true
          tags: ${{ steps.image.outputs.image }}

  staging:
    needs: publish
    runs-on: ubuntu-latest

    environment: staging

    steps:
      - name: Deploy staging
        env:
          IMAGE: ${{ needs.publish.outputs.image }}
        run: ./deploy-staging.sh "$IMAGE"

      - name: Staging smoke tests
        run: ./smoke-tests.sh "${{ vars.STAGING_URL }}"

  production:
    needs: staging
    runs-on: ubuntu-latest

    environment: production

    steps:
      - name: Deploy production
        env:
          IMAGE: ${{ needs.publish.outputs.image }}
        run: ./deploy-prod.sh "$IMAGE"

      - name: Production health check
        run: ./health-check.sh "${{ vars.PRODUCTION_URL }}"
```

**Important production hardening:**

1. The example uses version tags for readability. For a hardened workflow, pin third-party actions to verified full commit SHAs and update them deliberately.
2. Configure the `production` GitHub environment with required reviewers and deployment restrictions if manual approval is needed.
3. Protect `main` using branch protection rules and required status checks.
4. Do not expose production secrets to untrusted pull-request workflows.
5. Use short-lived cloud credentials through OIDC where supported instead of long-lived cloud access keys.
6. The deployment scripts must verify deployment success, wait for readiness, and return a failing exit code on failure.
7. The example builds a Docker image from source in the publishing job. For stronger artifact provenance, build and attest it in a controlled pipeline and deploy it by immutable digest.

The example is a foundation, not a complete security-hardened production workflow.

## **5. Immutable artifacts — one of the most important CI/CD concepts**

Consider this deployment:

```plaintext
Source Code
    |
    v
Build
    |
    v
Docker Image
    |
    +------> Staging
    |
    +------> Production
```

The same Docker image should be tested in staging and promoted to production.

Avoid:

```plaintext
Source Code
    |
    +------> Build for Staging
    |
    +------> Build again for Production
```

Why?

The two builds could differ because of:

- Different dependency versions.
- Different environment variables.
- Different build-time configuration.
- Different base images.
- Different build tools.
- Different external dependencies.

### **Image versioning**

Example:

```plaintext
myapp:1.0.0
myapp:1.0.1
myapp:1.0.2
```

A commit SHA is also useful:

```plaintext
myapp:a82f91c...
```

For stronger immutability, deploy using the image digest:

```plaintext
ghcr.io/company/myapp@sha256:abc123...
```

A tag can be moved to another image. A digest identifies the exact image content.

**Interview question:** What happens if staging works, but production fails?

You can identify the exact deployed artifact by its digest and return to the previous known-good version. You don't need to rebuild the old source code.

## **6. Deployment strategies**

Your four strategies are important, but there is one distinction worth making: A/B testing is primarily an experimentation strategy, not necessarily a deployment strategy.

**1. Rolling deployment**

Replace old instances gradually.

Old

Old

Old

Old

New

Old

Old

Old

New

New

Old

Old

New

New

New

New

Advantage: gradual replacement. Risk: old and new versions coexist temporarily.

**2. Blue/Green deployment**

**Blue**

Live

Current version

**Green**

New

Ready for validation

**Traffic switch: Blue → Green**

Advantage: fast traffic switch and straightforward application rollback. Risk: infrastructure cost and database compatibility.

**3. Canary deployment**

**90%**

Old version

**10%**

New

Start with a small percentage, measure health and progressively increase exposure.

**4. A/B testing**

**Variant A**

# **50%**

**Variant B**

# **50%**

Compare product or UI outcomes using controlled experiments. Both variants may be deployed in the same application.

### **When to choose what?**

| Strategy    | Good fit                                   |
| ----------- | ------------------------------------------ |
| Rolling     | Standard services with multiple instances  |
| Blue/Green  | Releases requiring fast traffic switching  |
| Canary      | High-risk changes needing gradual exposure |
| A/B testing | Comparing user or business outcomes        |

For a high-traffic banking application, a canary deployment with automated health gates can reduce the impact of a bad release.

But remember: traffic percentage alone is not enough. Monitor errors, latency, business outcomes and cohort differences.

## **7. Database migrations — a major production risk**

One of the biggest CI/CD mistakes is assuming that rolling back application code automatically rolls back database changes.

It doesn't.

Consider:

- Version 1 uses `customer_name`.
- Version 2 renames it to `full_name`.
- Version 1 is rolled back.
- The old application expects `customer_name`, but the database no longer has it.

The application rollback now fails.

### **Use the Expand → Migrate → Contract approach**

1. **Expand**

   Add the new database column without removing the old one.

   ```sql
   ALTER TABLE customers
   ADD COLUMN full_name VARCHAR(255);
   ```

2. **Migrate**

   Update application code to support both fields, backfill existing records and gradually switch reads and writes.

3. **Contract**

   After all old application versions are retired, remove the obsolete column.

   ```sql
   ALTER TABLE customers
   DROP COLUMN customer_name;
   ```

This pattern is especially important for:

- Rolling deployments.
- Blue/Green deployments.
- Microservices.
- Zero-downtime releases.
- Applications with multiple running versions.

**Senior interview point:** Database migrations should be backward-compatible during the deployment window. Destructive schema changes should generally be delayed until old application versions are no longer running.

## **8. Deployment health checks and rollback**

A deployment can succeed technically while the application is broken.

For example:

- Docker container starts.
- Kubernetes reports the pod as running.
- Node.js process responds.
- Database connection fails.
- Users receive HTTP 500 errors.

This is why we need different health checks.

| Check                | Purpose                                  |
| -------------------- | ---------------------------------------- |
| Liveness             | Is the process alive?                    |
| Readiness            | Can the instance accept traffic?         |
| Startup              | Has the application completed startup?   |
| Smoke test           | Do essential application functions work? |
| Synthetic monitoring | Can a simulated user complete a journey? |

Example Node.js endpoints:

```javascript
app.get("/health/live", (req, res) => {
  res.status(200).json({
    status: "alive",
  });
});

app.get("/health/ready", async (req, res) => {
  try {
    await database.query("SELECT 1");

    res.status(200).json({
      status: "ready",
    });
  } catch {
    res.status(503).json({
      status: "not-ready",
    });
  }
});
```

For a real readiness check, include only dependencies required to serve traffic. Avoid making liveness depend on the database, because a database outage could otherwise cause unnecessary restart loops.

### **Automated rollback example**

```plaintext
Deploy new version
       |
       v
Wait for readiness
       |
       v
Run smoke tests
       |
       v
Monitor error rate and latency
       |
       v
Are health thresholds satisfied?
       |
   +---+---+
   |       |
  Yes      No
   |       |
   v       v
Continue  Stop rollout
traffic   Roll back / disable flag
   |
   v
Monitor production
```

Rollback should be based on measurable conditions, such as:

- Error rate exceeding a defined threshold.
- p95 latency increasing significantly.
- Health checks failing.
- Critical business operations failing.
- Abnormal payment or transaction failure rates.

Don't automatically roll back on every small temporary error. Use an appropriate observation window and account for traffic volume.

## **9. Secrets and pipeline security**

CI/CD pipelines have access to sensitive resources:

- Database credentials.
- Cloud credentials.
- Container registry credentials.
- API keys.
- Signing keys.
- Deployment credentials.

A compromised pipeline can become a production security incident.

### **Recommended practices**

| Risk                                      | Mitigation                                     |
| ----------------------------------------- | ---------------------------------------------- |
| Hardcoded API key                         | Use a secrets manager                          |
| Credentials exposed in logs               | Mask secrets and avoid printing them           |
| Long-lived cloud keys                     | Prefer OIDC and short-lived credentials        |
| Untrusted PR executes privileged workflow | Restrict permissions and secrets               |
| Vulnerable dependencies                   | Dependency scanning and controlled updates     |
| Malicious container image                 | Scan, verify provenance and use trusted images |
| Overprivileged pipeline                   | Least-privilege permissions                    |
| Unreviewed production deployment          | Protected environments and approvals           |

### **Example: OIDC-based cloud authentication**

Instead of storing permanent AWS access keys in GitHub Secrets:

```plaintext
GitHub Actions
      |
      | OIDC identity token
      v
AWS IAM
      |
      | Validate identity and trust policy
      v
Temporary AWS credentials
      |
      v
Deploy to AWS
```

The IAM trust policy should restrict which repository, branch or GitHub environment can assume the deployment role.

Also protect your workflow definitions themselves. An attacker who can modify a privileged workflow may be able to misuse its deployment permissions.

## **10. Feature flags and CI/CD**

Feature flags allow you to deploy code without immediately exposing a feature to every user.

Example:

```javascript
function Checkout({ flags }) {
  if (flags.newCheckout) {
    return <NewCheckout />;
  }

  return <OldCheckout />;
}
```

Imagine deploying a new checkout feature:

| Stage          | Feature flag                |
| -------------- | --------------------------- |
| Development    | Enabled                     |
| QA             | Enabled                     |
| Production     | Disabled                    |
| Internal users | Enabled                     |
| 10% rollout    | Enabled for selected cohort |
| 100% rollout   | Enabled for everyone        |

This separates two activities:

- **Deployment:** Delivering code to an environment.
- **Release:** Making a feature available to users.

Important: frontend feature flags are not security controls. Backend authorization must still enforce permissions.

A feature flag also doesn't remove the need for rollback. A database migration, API contract or background job can still cause problems even when a UI feature is disabled.

## **11. Pipeline performance optimization**

A slow pipeline discourages developers from running it frequently.

Useful optimization techniques:

| Technique            | Benefit                                |
| -------------------- | -------------------------------------- |
| Dependency caching   | Avoid repeated package downloads       |
| Parallel jobs        | Reduce total pipeline duration         |
| Incremental builds   | Build only changed packages where safe |
| Test selection       | Run relevant tests early               |
| Docker layer caching | Avoid rebuilding unchanged layers      |
| Build artifact reuse | Avoid duplicate compilation            |
| Test sharding        | Distribute tests across workers        |
| Self-hosted runners  | Optimize specialized workloads         |

### **Example: Parallel pipeline**

```plaintext
             Pull Request
                  |
                  v
              Install
                  |
       +----------+----------+
       |          |          |
       v          v          v
      Lint      Unit       Type
               Tests      Check
       |          |          |
       +----------+----------+
                  |
                  v
                Build
                  |
                  v
          Integration Tests
                  |
                  v
            E2E / Security
                  |
                  v
             Merge Gate
```

For a monorepo, use dependency-aware builds so a change to one package doesn't necessarily trigger every test and build.

But don't skip tests merely to make the pipeline faster. Optimize execution without weakening the required quality gates.

## **12. CI/CD metrics — DORA metrics**

Your metrics list is good. Four important software delivery metrics are:

| Metric                          | Meaning                                                                     |
| ------------------------------- | --------------------------------------------------------------------------- |
| Deployment Frequency            | How frequently changes reach production                                     |
| Lead Time for Changes           | Time from a code change being committed to successfully reaching production |
| Change Failure Rate             | Proportion of deployments that cause a failure requiring intervention       |
| Failed Deployment Recovery Time | Time needed to recover from a failed deployment                             |

These metrics measure delivery performance, not just pipeline speed.

For example:

- 20 deployments per day isn't necessarily good if many releases break production.
- A 2-minute build isn't useful if production recovery takes 8 hours.
- A high test pass rate doesn't prove that important user journeys work.

Track both delivery performance and user impact.

## **13. Common senior-level CI/CD scenarios**

These are especially useful for React + Node.js interviews.

| #   | Scenario                                                    | What should you consider?                                 |
| --- | ----------------------------------------------------------- | --------------------------------------------------------- |
| 1   | Build passes locally but fails in CI                        | Node version, lockfile, environment, OS differences       |
| 2   | Tests pass locally but randomly fail in CI                  | Flaky tests, shared state, timing, parallelism            |
| 3   | Deployment succeeds but users see errors                    | Readiness, smoke tests, monitoring and rollback           |
| 4   | Production has a bad release                                | Rollback to known-good immutable artifact                 |
| 5   | Database migration breaks old app version                   | Expand-contract migration                                 |
| 6   | Docker image works locally but fails in production          | Base image, environment, ports, permissions, dependencies |
| 7   | CI takes 30 minutes                                         | Parallelism, caching, sharding, incremental builds        |
| 8   | Production credentials exposed in logs                      | Revoke, rotate, investigate and improve secret handling   |
| 9   | Two deployments happen simultaneously                       | Concurrency controls and deployment coordination          |
| 10  | A new version works for internal users but fails for others | Canary, cohort monitoring, environment differences        |
| 11  | React frontend deploys but API is incompatible              | Versioned contracts and backward compatibility            |
| 12  | Rollback restores application but not database              | Backward-compatible schema and compensating recovery      |

### **Deep dive: Three particularly important scenarios**

**Scenario A: Two deployments happen simultaneously**

Imagine deployment A starts, followed by deployment B.

If A finishes after B, the older version might overwrite the newer version.

Solutions:

- Deployment concurrency groups.
- Cancel or queue superseded deployments.
- Serialize production deployments.
- Use deployment version checks.
- Avoid blindly deploying an old commit.

**Scenario B: Frontend deployment succeeds, but backend deployment fails**

Suppose the new React frontend calls an API endpoint that the old backend doesn't support.

The solution is backward-compatible API evolution:

1. Deploy the backend with the new endpoint while keeping the old endpoint.
2. Verify backend compatibility.
3. Deploy the frontend that uses the new endpoint.
4. Monitor.
5. Remove the old endpoint only after all consumers migrate.

**Scenario C: Production deployment succeeds, but payment processing breaks**

Don't assume application rollback is enough.

Investigate:

- API compatibility.
- Payment provider status.
- Database transaction state.
- Idempotency records.
- Queue backlog.
- Outbox events.
- Webhook processing.

For financial operations, an already committed transaction cannot necessarily be undone by rolling back the application. Reconciliation or a compensating business operation may be required.

## **14. How I would structure CI/CD for a React + Node.js project**

For a larger full-stack project:

```plaintext
project/
│
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.ts
│
├── backend/
│   ├── src/
│   ├── package.json
│   └── Dockerfile
│
├── shared/
│   └── contracts/
│
├── tests/
│   ├── integration/
│   └── e2e/
│
├── infrastructure/
│   ├── terraform/
│   └── kubernetes/
│
└── .github/
    └── workflows/
        ├── frontend-ci.yml
        ├── backend-ci.yml
        ├── integration.yml
        └── production-deploy.yml
```

Recommended pipeline responsibilities:

| Workflow       | Responsibilities                                                     |
| -------------- | -------------------------------------------------------------------- |
| Frontend CI    | Lint, type-check, unit tests, build, accessibility and bundle checks |
| Backend CI     | Lint, type-check, unit and integration tests, build                  |
| Integration CI | API contracts, database integration and E2E tests                    |
| Security CI    | Dependency, source, secret and container scans                       |
| Deployment     | Artifact promotion, deployment, smoke tests and health checks        |

For a monorepo, you can share workflows and use path filters or dependency graphs. Don't create separate pipelines just for the sake of separation.

## **15. Interview questions to practice**

**Senior interview practice**

15/15 reviewed

1\. What's the difference between Continuous Delivery and Continuous Deployment?Explain the architecture, trade-offs, failure scenarios, security implications and rollback strategy in your answer.2. Why should the same Docker image be promoted from staging to production?Explain the architecture, trade-offs, failure scenarios, security implications and rollback strategy in your answer.3. How would you implement zero-downtime deployment?Explain the architecture, trade-offs, failure scenarios, security implications and rollback strategy in your answer.4. What is the difference between rolling, blue/green and canary deployment?Explain the architecture, trade-offs, failure scenarios, security implications and rollback strategy in your answer.5. How would you roll back a deployment that includes a database migration?Explain the architecture, trade-offs, failure scenarios, security implications and rollback strategy in your answer.6. How do you prevent two production deployments from running simultaneously?Explain the architecture, trade-offs, failure scenarios, security implications and rollback strategy in your answer.7. How would you reduce a CI pipeline from 30 minutes to 5 minutes?Explain the architecture, trade-offs, failure scenarios, security implications and rollback strategy in your answer.8. How do you securely deploy to AWS from GitHub Actions without permanent credentials?Explain the architecture, trade-offs, failure scenarios, security implications and rollback strategy in your answer.9. What is the difference between a readiness probe and a liveness probe?Explain the architecture, trade-offs, failure scenarios, security implications and rollback strategy in your answer.10. How would you handle a frontend deployment when the backend API is not yet compatible?Explain the architecture, trade-offs, failure scenarios, security implications and rollback strategy in your answer.11. What are DORA metrics and why are they important?Explain the architecture, trade-offs, failure scenarios, security implications and rollback strategy in your answer.12. How do feature flags separate deployment from release?Explain the architecture, trade-offs, failure scenarios, security implications and rollback strategy in your answer.13. How would you detect and recover from a failed canary deployment?Explain the architecture, trade-offs, failure scenarios, security implications and rollback strategy in your answer.14. How do you prevent secrets from being exposed in CI logs?Explain the architecture, trade-offs, failure scenarios, security implications and rollback strategy in your answer.15. How would you design CI/CD for a React + Node.js monorepo?Explain the architecture, trade-offs, failure scenarios, security implications and rollback strategy in your answer.

## **Final revision sheet**

# **CI/CD: Commit to Production**

1. **Code:** Commit and push.
2. **Build:** Install, compile and package.
3. **Test:** Unit, integration, component and E2E.
4. **Secure:** Scan dependencies, source, secrets and images.
5. **Publish:** Store immutable, versioned artifacts.
6. **Stage:** Deploy and validate.
7. **Approve:** Apply production release policy.
8. **Deploy:** Rolling, Blue/Green or Canary.
9. **Monitor:** Logs, metrics, traces and health.
10. **Improve:** Learn from failures and delivery metrics.

**The senior engineer's mindset:**

Don't measure success by whether the pipeline turns green. Measure it by whether the right software reaches users safely, and whether the system can recover when something goes wrong.
