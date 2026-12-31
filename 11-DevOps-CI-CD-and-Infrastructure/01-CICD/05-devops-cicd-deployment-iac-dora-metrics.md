This image covers **CI/CD, DevOps, deployment strategies, infrastructure as code, and DORA metrics**. It's a rapid-fire interview revision sheet.

I'll convert it into a structured interview-preparation section, preserving the 22 questions and adding practical explanations.

# **Part 8 — CI/CD and DevOps interview questions**

## **1. Rapid-fire questions and answers**

| #   | Question                            | One-line answer                                                                           |
| --- | ----------------------------------- | ----------------------------------------------------------------------------------------- |
| 1   | What is CI?                         | Frequent merges, each automatically built and tested.                                     |
| 2   | CI vs CD: delivery vs deployment?   | Delivery needs manual approval; deployment is fully automatic.                            |
| 3   | What is an artifact?                | A versioned, immutable build output, such as a Docker image.                              |
| 4   | What is a webhook?                  | An HTTP callback that tells the CI server a repository event happened.                    |
| 5   | What is a runner or agent?          | The machine that executes pipeline jobs.                                                  |
| 6   | What is the test pyramid?           | Many unit tests, fewer integration tests, very few end-to-end tests.                      |
| 7   | What does fail fast mean?           | Run quick, cheap checks first so problems surface early.                                  |
| 8   | What is blue-green deployment?      | Two identical environments; switch traffic between them.                                  |
| 9   | What is a canary release?           | Gradual rollout to a small percentage of users first.                                     |
| 10  | What is a feature flag?             | A switch that turns code paths on or off without redeploying.                             |
| 11  | What is GitOps?                     | Git as the source of truth, with a controller syncing the cluster.                        |
| 12  | Push vs pull deployment?            | Push: CI sends changes out. Pull: an agent inside the cluster fetches them.               |
| 13  | What is IaC?                        | Defining infrastructure in code, such as Terraform or CloudFormation.                     |
| 14  | What is SAST vs DAST?               | SAST scans source code; DAST tests a running application.                                 |
| 15  | What is a smoke test?               | A quick check that critical paths work after deployment.                                  |
| 16  | What is a rollback?                 | Returning to the last known good version.                                                 |
| 17  | What is a flaky test?               | A test that passes and fails randomly without code changes.                               |
| 18  | Name the DORA metrics.              | Deployment frequency, lead time, change failure rate, MTTR.                               |
| 19  | What is trunk-based development?    | Everyone merges small changes to a main trunk often, with short-lived branches.           |
| 20  | What is a quality gate?             | A rule that must pass for the pipeline to continue.                                       |
| 21  | What is a monorepo challenge in CI? | Building and testing only what changed, using path filters or affected-project detection. |
| 22  | What is a merge queue?              | A system that tests each pull request against the latest main before merging.             |

## **2. Important concepts with practical examples**

### **1. CI — Continuous Integration**

Developers frequently merge their code into a shared branch.

Every change triggers automated checks.

```plaintext
Developer pushes code
        |
        v
   Git repository
        |
        v
   CI pipeline
        |
        v
   Install dependencies
        |
        v
   Lint + Unit tests
        |
        v
   Build application
        |
        v
   Report result
```

Example tools: GitHub Actions, Jenkins, GitLab CI.

### **2. Continuous Delivery vs Continuous Deployment**

**Continuous Delivery**

1. Code pushed
2. Build and tests
3. Artifact prepared
4. Manual production approval
5. Deployment

**Continuous Deployment**

1. Code pushed
2. Build and tests
3. Quality checks
4. Automatic production deployment

### **3. Build artifact**

An artifact is the output produced by a build process.

Examples:

- React production bundle.
- Docker image.
- Java JAR file.
- Node.js deployment package.

Important senior-level principle: build once and promote the same immutable artifact through development, QA, staging, and production.

### **4. CI runner or agent**

A runner executes pipeline instructions.

Example GitHub Actions workflow:

```yaml
name: React CI

on:
  push:
    branches: [main]
  pull_request:

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 22

      - run: npm ci
      - run: npm run lint
      - run: npm test -- --run
      - run: npm run build
```

### **5. Test pyramid**

[The Testing Pyramid: The Key to Efficient Software Testing](https://images.openai.com/static-rsc-4/QCP87CIoX--yMAs8NyiZrMn6hZybOs64SBYZkq02_VGiFIx1FjO0kTMV2jsrlVSfSHV7BFDpxzU8SLr8K-A8rtaUGiBXC_Zxbhv3JxxFg06K2Dsbfhrr3I7tIDvw7WQPI_6mJrubCBaf_PqIqZIO1NcSsbcrChZV10af-5RCij4?purpose=inline)

[headspin.io](https://www.headspin.io/blog/the-testing-pyramid-simplified-for-one-and-all?utm_source=chatgpt.com)

| Test type   | Purpose                              | Example               |
| ----------- | ------------------------------------ | --------------------- |
| Unit        | Test individual functions/components | Utility function      |
| Integration | Test components working together     | React component + API |
| E2E         | Test complete user workflows         | Login and checkout    |

### **6. Blue-green deployment**

Two environments run the application.

```plaintext
              Load Balancer
                    |
             Current traffic
                    |
          +---------+---------+
          |                   |
      Blue (v1)           Green (v2)
       Active              Standby
```

Deploy the new version to Green, validate it, then switch traffic.

**Benefit:** Fast traffic switching and simpler rollback.

### **7. Canary deployment**

Release a new version gradually.

```plaintext
Initial:
Version 1 → 100%

Canary:
Version 1 → 95%
Version 2 → 5%

After validation:
Version 1 → 50%
Version 2 → 50%

Final:
Version 2 → 100%
```

Monitor errors, latency, and business metrics before increasing traffic.

### **8. Feature flags**

Feature flags control functionality independently of deployment.

```javascript
function Dashboard({ flags }) {
  return <div>{flags.newDashboard ? <NewDashboard /> : <OldDashboard />}</div>;
}
```

Use cases:

- Gradual rollout.
- A/B experiments.
- Emergency feature disablement.
- Environment-specific functionality.

Feature flags should have ownership, expiry or review dates, and secure server-side enforcement for protected functionality.

### **9. GitOps**

Git is the desired-state source of truth.

```plaintext
Developer
   |
   v
Git repository
   |
   v
Kubernetes manifests
   |
   v
GitOps controller
   |
   v
Kubernetes cluster
```

Examples: Argo CD and Flux.

The controller continuously reconciles the actual cluster state with the declared desired state.

### **10. SAST vs DAST**

| SAST                                       | DAST                                  |
| ------------------------------------------ | ------------------------------------- |
| Static Application Security Testing        | Dynamic Application Security Testing  |
| Analyzes source or compiled code           | Tests a running application           |
| Doesn't require a running application      | Requires a running target             |
| Finds potential code-level vulnerabilities | Finds runtime-exposed vulnerabilities |

They complement each other.

### **11. DORA metrics**

| Metric                         | What it measures                                  |
| ------------------------------ | ------------------------------------------------- |
| Deployment frequency           | How often deployments happen                      |
| Lead time for changes          | Time from code committed to running in production |
| Change failure rate            | Percentage of deployments causing failures        |
| Time to restore service (MTTR) | How quickly service is restored after an incident |

These metrics help evaluate delivery performance and stability together.

### **12. Trunk-based development**

Developers integrate small changes frequently into a shared main branch.

Benefits:

- Fewer long-running branches.
- Less merge conflict.
- Faster feedback.
- Easier continuous integration.

Feature flags can keep unfinished functionality disabled.

### **13. Quality gates**

Example pipeline quality gates:

```plaintext
Build
  |
  v
Unit tests
  |
  v
Code quality
  |
  v
Security scan
  |
  v
Integration tests
  |
  v
Approval / deployment
```

A pipeline stops when a required gate fails.

### **14. Monorepo CI optimization**

Imagine a repository:

```plaintext
company/
  apps/
    customer-portal/
    admin-portal/
  packages/
    ui-library/
    api-client/
    utilities/
```

If only `customer-portal` changes, CI can avoid unnecessarily rebuilding unrelated projects.

However, changes to `ui-library` or `api-client` may affect multiple applications. Dependency-aware affected-project detection is more reliable than simple folder filtering.

### **15. Merge queue**

A merge queue prevents pull requests from passing individually but failing when merged together.

```plaintext
PR A ----\
PR B -----+--> Test against latest main --> Merge
PR C ----/
```

The queue validates changes against the latest target branch state before merging.

## **3. Senior-level scenario questions**

1. Your CI pipeline takes 25 minutes. How would you reduce execution time?
2. A deployment succeeds, but users receive HTTP 500 errors. How would you respond?
3. Your Docker image works in QA but fails in production. How would you investigate?
4. A canary deployment shows increased error rates. What should happen next?
5. A feature flag is disabled, but users can still access the feature through an API. What's wrong?
6. Your monorepo has 30 applications. How would you optimize CI?
7. A flaky test blocks production deployment. How would you investigate it?
8. How would you implement rollback for a database schema change?
9. How would you secure secrets in a CI/CD pipeline?
10. How would you implement zero-downtime deployment?

**Important senior interview distinction:** Rolling back application code is usually easier than rolling back database changes. Use backward-compatible schema migrations, often following an expand-and-contract approach.

I can next turn these 22 rapid-fire questions into a **CI/CD practical implementation guide using React, Node.js, Docker, GitHub Actions, and AWS**.

# **Part 9 — Senior CI/CD scenario-based interview answers**

The best way to answer these questions in a senior interview is to explain four things:

1. **How you identify the root cause.**
2. **What immediate action you take.**
3. **What technical solution you implement.**
4. **How you prevent the issue from happening again.**

Let's use a React frontend, Node.js API, Docker containers, GitHub Actions, and AWS as the example architecture.

## **1. Your CI pipeline takes 25 minutes. How would you reduce execution time?**

**Senior-level answer:**

I would first identify which pipeline stages consume the most time instead of randomly optimizing commands.

### **Step 1: Measure pipeline duration**

```plaintext
CI Pipeline — 25 minutes

Install dependencies     5 min
Lint                     2 min
Unit tests               8 min
Build                    4 min
Docker build             4 min
Security scan            2 min
```

### **Step 2: Optimize**

| Problem                           | Solution                                       |
| --------------------------------- | ---------------------------------------------- |
| Dependencies installed repeatedly | Cache package-manager dependencies             |
| All tests run sequentially        | Split independent test suites across jobs      |
| Entire monorepo tested            | Run affected-project tests                     |
| Docker builds are slow            | Use BuildKit and layer caching                 |
| Repeated builds                   | Reuse artifacts between stages                 |
| Large test suite                  | Identify slow tests and improve test isolation |
| Unnecessary workflow triggers     | Use path filters carefully                     |

### **Example: GitHub Actions dependency caching**

```yaml
name: React CI

on:
  pull_request:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - run: npm ci
      - run: npm run lint
      - run: npm test -- --run
      - run: npm run build
```

For a larger application, split independent test jobs and use a test sharding strategy.

**Senior consideration:** Caching should improve speed without compromising correctness. Don't reuse stale build outputs or skip required tests just to make CI faster.

## **2. Deployment succeeds, but users receive HTTP 500 errors. How would you respond?**

Production incident

**Senior-level answer:**

I would prioritize restoring service, then investigate the root cause.

### **Immediate response**

```plaintext
Deployment completed
       |
       v
Monitor error rate
       |
       v
HTTP 500 increases
       |
       v
Stop further rollout
       |
       v
Check logs, traces and metrics
       |
       v
Rollback if necessary
       |
       v
Verify service recovery
```

### **Investigation checklist**

- Check CloudWatch application logs.
- Check ECS task health and container restarts.
- Check database connectivity.
- Check environment variables and secrets.
- Check external API failures.
- Compare the previous and current deployment.
- Check whether database migrations were applied.
- Inspect error rate and latency by endpoint.

Example Node.js error middleware:

```javascript
function errorHandler(err, req, res, next) {
  console.error({
    message: err.message,
    requestId: req.id,
    path: req.path,
  });

  if (res.headersSent) {
    return next(err);
  }

  res.status(err.statusCode || 500).json({
    error: {
      code: err.code || "INTERNAL_SERVER_ERROR",
      message: "Something went wrong",
      requestId: req.id,
    },
  });
}
```

Never expose internal error details to the user.

### **Prevention**

- Add post-deployment smoke tests.
- Add automated health checks.
- Monitor error-rate thresholds.
- Use canary or blue-green deployments.
- Keep the previous known-good artifact available.

**Interview point:** A successful deployment means the deployment process completed. It does not prove the application is healthy.

## **3. Docker image works in QA but fails in production. How would you investigate?**

**Senior-level answer:**

I would compare the actual runtime environments and verify that the exact same immutable image is being promoted.

### **Investigation**

| Area                  | What I check                           |
| --------------------- | -------------------------------------- |
| Environment variables | Missing or different configuration     |
| Secrets               | Incorrect secret values or permissions |
| Node version          | Runtime version mismatch               |
| Architecture          | ARM vs x86_64 image compatibility      |
| Network               | Security groups, DNS, routing          |
| Database              | Credentials, connectivity, schema      |
| Filesystem            | Permissions and missing files          |
| Memory                | Container memory limits                |
| Dependencies          | Production dependencies missing        |
| Ports                 | Container and service port mismatch    |

### **Example: Multi-stage Node.js Dockerfile**

```dockerfile
FROM node:22-alpine AS dependencies

WORKDIR /app

COPY package*.json ./
RUN npm ci

FROM node:22-alpine AS production

WORKDIR /app

ENV NODE_ENV=production

COPY --from=dependencies /app/node_modules ./node_modules
COPY . .

EXPOSE 3000

USER node

CMD ["node", "server.js"]
```

This is a simplified example; for production, separate development and production dependency installation, and ensure build-time dependencies are available where required.

### **Important Docker practices**

- Use a `.dockerignore`.
- Pin base image versions or digests.
- Don't copy secrets into images.
- Run as a non-root user.
- Use multi-stage builds.
- Add container health checks where appropriate.
- Keep images small.
- Test the production image in a production-like environment.

Example:

```dockerignore
node_modules
.git
.env
coverage
npm-debug.log
```

**Senior consideration:** Don't rebuild the image separately for QA and production. Build once, tag it with an immutable commit or digest, and promote that same artifact.

## **4. A canary deployment shows increased error rates. What should happen next?**

Stop rollout

**Senior-level answer:**

I would stop increasing traffic to the new version and compare its behavior with the stable version.

Example:

```plaintext
Stable version: 95%
Canary version: 5%

Canary error rate increases
        |
        v
Stop rollout
        |
        v
Check metrics and logs
        |
        v
Determine whether regression is real
        |
        +------> Confirmed regression
        |              |
        |              v
        |          Shift traffic back
        |
        +------> False alarm
                       |
                       v
                 Investigate threshold
```

Monitor:

- HTTP 5xx rate.
- p95 and p99 latency.
- CPU and memory.
- Database errors.
- Failed transactions.
- Business-specific metrics.

Example rollout policy:

```plaintext
5% traffic
   |
   v
Evaluate health
   |
   v
25% traffic
   |
   v
Evaluate health
   |
   v
50% traffic
   |
   v
Evaluate health
   |
   v
100% traffic
```

The thresholds and observation windows should be based on traffic volume and service behavior.

**Senior consideration:** Don't automatically promote a canary merely because a fixed timer has expired. Promotion should depend on reliable health signals.

## **5. A feature flag is disabled, but users can still access the feature through an API. What's wrong?**

**Senior-level answer:**

The feature flag may only be enforced in the frontend.

Hiding a button or React component does not secure a backend API.

Incorrect:

```javascript
{
  flags.newPayment && <PaymentButton />;
}
```

This controls UI visibility, not API authorization.

A user can still call the endpoint directly.

### **Correct architecture**

```plaintext
React frontend
     |
     v
Feature visibility check
     |
     v
Node.js API
     |
     v
Authentication
     |
     v
Authorization
     |
     v
Server-side feature policy
     |
     v
Business operation
```

Example:

```javascript
app.post("/api/payments", authenticate, async (req, res) => {
  const enabled = await featureFlags.isEnabled("newPayment", {
    userId: req.user.id,
  });

  if (!enabled) {
    return res.status(404).json({
      error: {
        code: "FEATURE_NOT_AVAILABLE",
      },
    });
  }

  // Continue with payment business logic.
});
```

Also:

- Check user permissions independently.
- Evaluate flags on the server for protected operations.
- Avoid trusting client-provided flag values.
- Define safe behavior when the flag service is unavailable.
- Ensure cached flag values have suitable expiry.

## **6. Your monorepo has 30 applications. How would you optimize CI?**

**Senior-level answer:**

I would use dependency-aware affected-project detection rather than building every application for every change.

Example repository:

```plaintext
company/
  apps/
    customer-portal/
    admin-portal/
    reporting-portal/
  packages/
    ui-library/
    api-client/
    shared-utils/
```

### **Change detection**

```plaintext
Pull request changes:
apps/customer-portal/src/App.tsx

Affected projects:
customer-portal
```

But:

```plaintext
Pull request changes:
packages/ui-library/Button.tsx

Affected projects:
customer-portal
admin-portal
reporting-portal
```

### **Recommended techniques**

- Nx or Turborepo for dependency-aware affected builds.
- Package-manager workspace caching.
- Parallel independent jobs.
- Shared build cache.
- Path-based workflow filtering where appropriate.
- Separate deployment workflows by application.
- Run shared-package tests when dependencies change.

Example GitHub Actions path filtering:

```yaml
on:
  pull_request:
    paths:
      - "apps/customer-portal/**"
      - "packages/ui-library/**"
      - "packages/shared-utils/**"
```

This example is only a basic filter. It does not automatically calculate all transitive dependencies.

**Senior consideration:** A change to a shared package can affect many applications. Never optimize CI by accidentally skipping dependent tests.

## **7. A flaky test blocks production deployment. How would you investigate it?**

**Senior-level answer:**

I would identify whether the test is failing because of application behavior, timing, environment, or test isolation.

Common causes:

- Race conditions.
- Fixed delays such as `setTimeout`.
- Shared mutable test data.
- Tests running in parallel without isolation.
- External API dependencies.
- Timezone differences.
- Uncontrolled randomness.
- Incomplete cleanup.

Bad test:

```javascript
it("loads users", async () => {
  render(<Users />);

  await new Promise((resolve) => {
    setTimeout(resolve, 3000);
  });

  expect(screen.getByText("Alex")).toBeInTheDocument();
});
```

Better approach with Testing Library:

```javascript
it("loads users", async () => {
  render(<Users />);

  expect(await screen.findByText("Alex")).toBeInTheDocument();
});
```

Use deterministic API mocks and isolate test data.

### **What about production deployment?**

- Investigate and record the failure.
- Don't silently ignore it.
- Don't routinely rerun tests until they pass.
- Temporarily quarantine a confirmed flaky test only through an explicit, reviewed process.
- Keep other relevant quality gates active.
- Assign an owner and fix deadline.

## **8. How would you implement rollback for a database schema change?**

**Senior-level answer:**

Database rollback is more complicated than application rollback because the database may already contain data written by the new application version.

I would use the **expand-and-contract migration strategy**.

### **Example: Rename **`full_name`** to **`display_name`

**Phase 1 — Expand**

- Add `display_name`.
- Keep `full_name`.
- Update the application to support both fields.

  **Phase 2 — Migrate**

- Backfill `display_name`.
- Validate data consistency.
- Deploy code that reads the new field and safely writes compatible data.

  **Phase 3 — Contract**

- Verify old application versions no longer need `full_name`.
- Remove the old field in a later migration.

Example SQL:

```sql
ALTER TABLE users
ADD COLUMN display_name VARCHAR(255);
```

Backfill:

```sql
UPDATE users
SET display_name = full_name
WHERE display_name IS NULL;
```

Don't drop `full_name` in the same deployment that introduces `display_name`.

**Senior considerations:**

- Make migrations backward-compatible.
- Test migration performance on realistic data volumes.
- Use transactions when supported and appropriate.
- Take backups and test recovery.
- Avoid long locks on large production tables.
- Prefer forward-fix migrations when reversing data changes would be unsafe.

## **9. How would you secure secrets in a CI/CD pipeline?**

**Senior-level answer:**

I would never hardcode credentials in source code, Dockerfiles, or committed configuration files.

Use short-lived credentials and a secrets manager.

For GitHub Actions deploying to AWS, use OpenID Connect (OIDC) to assume an AWS IAM role rather than storing long-lived AWS access keys in GitHub secrets.

```plaintext
GitHub Actions
      |
      v
GitHub OIDC identity
      |
      v
AWS IAM role trust policy
      |
      v
Temporary AWS credentials
      |
      v
ECR / ECS deployment
```

Example:

```yaml
permissions:
  id-token: write
  contents: read

steps:
  - uses: actions/checkout@v4

  - name: Configure AWS credentials
    uses: aws-actions/configure-aws-credentials@v4
    with:
      role-to-assume: ${{ secrets.AWS_DEPLOY_ROLE_ARN }}
      aws-region: ap-south-1
```

The IAM role should trust only the intended GitHub repository and branch or protected environment.

For application secrets:

- Use AWS Secrets Manager or Systems Manager Parameter Store.
- Grant least-privilege IAM permissions.
- Rotate secrets.
- Never print secrets in pipeline logs.
- Avoid baking secrets into Docker images.
- Restrict who can modify deployment workflows.

## **10. How would you implement zero-downtime deployment?**

**Senior-level answer:**

I would use a deployment strategy that keeps healthy application instances serving requests while new instances start and pass health checks.

For AWS ECS, a rolling deployment can maintain service availability when configured with suitable capacity and health-check settings. For stronger traffic-switching and rollback controls, consider ECS blue-green deployment with AWS CodeDeploy.

### **Rolling deployment**

```plaintext
Before:
Task 1 → v1
Task 2 → v1
Task 3 → v1

Deployment:
Task 1 → v2
Task 2 → v1
Task 3 → v1

Then:
Task 1 → v2
Task 2 → v2
Task 3 → v1

After:
Task 1 → v2
Task 2 → v2
Task 3 → v2
```

### **Required considerations**

- Maintain enough healthy capacity.
- Configure readiness and health checks.
- Stop sending traffic to unhealthy tasks.
- Allow graceful shutdown.
- Handle in-flight requests.
- Use backward-compatible database migrations.
- Monitor latency and error rates.
- Have an automated rollback strategy.

Example Node.js graceful shutdown:

```javascript
const server = app.listen(3000);

process.on("SIGTERM", () => {
  console.log("Shutdown requested");

  server.close(() => {
    console.log("HTTP server closed");
    process.exit(0);
  });

  setTimeout(() => {
    process.exit(1);
  }, 10000).unref();
});
```

For a production server, also close database connections and other resources, and ensure the shutdown deadline is compatible with the container platform's termination grace period.

# **Part 10 — Practical CI/CD implementation: React + Node.js + Docker + GitHub Actions + AWS**

Now let's connect the 22 rapid-fire concepts into one realistic deployment architecture.

We'll use this example:

- **Frontend:** React + Vite
- **Backend:** Node.js + Express
- **Containerization:** Docker
- **CI/CD:** GitHub Actions
- **Container registry:** Amazon ECR
- **Backend hosting:** Amazon ECS Fargate
- **Frontend hosting:** Amazon S3 + CloudFront
- **Secrets:** AWS Secrets Manager
- **Monitoring:** Amazon CloudWatch
- **Infrastructure:** Terraform or AWS CloudFormation

## **1. Overall architecture**

**Developer**

Changes React or Node.js code

**GitHub repository**

Pull request → review → merge

**GitHub Actions CI pipeline**

**React checks**

Lint, tests, build

**Node checks**

Lint, tests, build

**Quality gates**

Security scanning, integration tests, approval rules

**Build and publish**

React build → S3 · Node Docker image → ECR

**S3 + CloudFront**

React frontend

**ECS Fargate**

Node.js API containers

**Application monitoring**

CloudWatch logs, metrics, alarms and traces

## **2. Suggested project structure**

```plaintext
financial-dashboard/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   └── middleware/
│   ├── tests/
│   ├── package.json
│   └── Dockerfile
│
├── infrastructure/
│   └── terraform/
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
└── README.md
```

## **3. Create the Node.js API**

A minimal Express application:

```javascript
// backend/src/server.js

const express = require("express");

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
  });
});

app.get("/api/transactions", (req, res) => {
  res.json({
    data: [
      {
        id: "txn_101",
        amount: 5000,
        currency: "INR",
      },
    ],
  });
});

const server = app.listen(3000, () => {
  console.log("API running on port 3000");
});

process.on("SIGTERM", () => {
  server.close(() => process.exit(0));
});
```

A production implementation should also have:

- Authentication and authorization.
- Request validation.
- Centralized error handling.
- Structured logging.
- Graceful shutdown of database connections.
- Readiness and liveness checks.

## **4. Create the Dockerfile**

`backend/Dockerfile`

```dockerfile
FROM node:22-alpine AS dependencies

WORKDIR /app

COPY package*.json ./

RUN npm ci

FROM node:22-alpine AS runtime

WORKDIR /app

ENV NODE_ENV=production

COPY package*.json ./

RUN npm ci --omit=dev \
    && npm cache clean --force

COPY --from=dependencies /app/node_modules ./node_modules
COPY src ./src

USER node

EXPOSE 3000

CMD ["node", "src/server.js"]
```

This example assumes the application runs directly from JavaScript in `src/server.js`. For TypeScript, add a build stage and copy the compiled output into the runtime image.

Build and run locally:

```bash
docker build -t financial-api:local ./backend

docker run \
  --rm \
  -p 3000:3000 \
  financial-api:local
```

Test:

```bash
curl http://localhost:3000/health
```

Expected response:

```json
{
  "status": "healthy"
}
```

## **5. Configure AWS resources**

Create these resources before running the deployment workflow:

| AWS service               | Responsibility                          |
| ------------------------- | --------------------------------------- |
| IAM                       | Deployment permissions                  |
| ECR                       | Store Node.js Docker images             |
| ECS cluster               | Manage container workloads              |
| ECS service               | Maintain desired task count             |
| Fargate                   | Run containers without managing servers |
| Application Load Balancer | Route HTTP traffic                      |
| S3                        | Store React build                       |
| CloudFront                | Deliver frontend globally               |
| Secrets Manager           | Store application secrets               |
| CloudWatch                | Logs, metrics and alarms                |

Use an Application Load Balancer in front of ECS and configure its health check to call `/health`.

The ECS service should run across multiple Availability Zones where possible, with sufficient healthy capacity during deployment.

## **6. Configure GitHub Actions authentication with AWS**

Use GitHub OIDC instead of storing permanent AWS access keys.

The deployment role needs a trust policy that restricts access to the intended GitHub repository and deployment branch or environment.

Example trust-policy structure:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": {
        "Federated": "arn:aws:iam::123456789012:oidc-provider/token.actions.githubusercontent.com"
      },
      "Action": "sts:AssumeRoleWithWebIdentity",
      "Condition": {
        "StringEquals": {
          "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",
          "token.actions.githubusercontent.com:sub": "repo:YOUR_ORG/YOUR_REPO:environment:production"
        }
      }
    }
  ]
}
```

Replace the account and repository placeholders. Configure the GitHub `production` environment to use the intended protected deployment branch.

Use separate least-privilege permissions for:

- ECR image publishing.
- ECS task-definition updates and service deployment.
- S3 frontend publishing.
- CloudFront invalidation.

## **7. Create the GitHub Actions pipeline**

Create `.github/workflows/deploy.yml`.

This example:

- Runs React and Node.js checks.
- Builds the React application.
- Builds and pushes the backend Docker image to ECR.
- Deploys React to S3.
- Updates the ECS task definition.
- Deploys the backend to ECS.
- Invalidates CloudFront cache.

```yaml
name: CI-CD

on:
  pull_request:
    branches: [main]

  push:
    branches: [main]

  workflow_dispatch:

permissions:
  contents: read

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
          cache-dependency-path: |
            frontend/package-lock.json
            backend/package-lock.json

      - name: Frontend install
        working-directory: frontend
        run: npm ci

      - name: Frontend lint
        working-directory: frontend
        run: npm run lint

      - name: Frontend tests
        working-directory: frontend
        run: npm test -- --run

      - name: Frontend build
        working-directory: frontend
        run: npm run build

      - name: Backend install
        working-directory: backend
        run: npm ci

      - name: Backend tests
        working-directory: backend
        run: npm test

      - name: Backend lint
        working-directory: backend
        run: npm run lint

  deploy:
    needs: test
    if: github.event_name != 'pull_request'

    runs-on: ubuntu-latest
    environment: production

    permissions:
      contents: read
      id-token: write

    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
          cache-dependency-path: frontend/package-lock.json

      - name: Build React
        working-directory: frontend
        run: |
          npm ci
          npm run build

      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: ${{ secrets.AWS_DEPLOY_ROLE_ARN }}
          aws-region: ${{ vars.AWS_REGION }}

      - name: Login to Amazon ECR
        id: login-ecr
        uses: aws-actions/amazon-ecr-login@v2

      - name: Build and push backend image
        id: build-image
        env:
          REGISTRY: ${{ steps.login-ecr.outputs.registry }}
          REPOSITORY: ${{ vars.ECR_REPOSITORY }}
          IMAGE_TAG: ${{ github.sha }}
        run: |
          docker build \
            -t $REGISTRY/$REPOSITORY:$IMAGE_TAG \
            ./backend

          docker push \
            $REGISTRY/$REPOSITORY:$IMAGE_TAG

          echo "image=$REGISTRY/$REPOSITORY:$IMAGE_TAG" >> "$GITHUB_OUTPUT"

      - name: Deploy React to S3
        run: |
          aws s3 sync frontend/dist \
            s3://${{ vars.FRONTEND_BUCKET }} \
            --delete

      - name: Render ECS task definition
        id: task-def
        uses: aws-actions/amazon-ecs-render-task-definition@v1
        with:
          task-definition: infrastructure/task-definition.json
          container-name: api
          image: ${{ steps.build-image.outputs.image }}

      - name: Deploy backend to ECS
        uses: aws-actions/amazon-ecs-deploy-task-definition@v2
        with:
          task-definition: ${{ steps.task-def.outputs.task-definition }}
          service: ${{ vars.ECS_SERVICE }}
          cluster: ${{ vars.ECS_CLUSTER }}
          wait-for-service-stability: true

      - name: Invalidate CloudFront
        run: |
          aws cloudfront create-invalidation \
            --distribution-id ${{ vars.CLOUDFRONT_DISTRIBUTION_ID }} \
            --paths "/*"
```

**Important setup details:**

- The frontend and backend must each have the scripts used in the workflow, such as `lint`, `test`, and `build` where applicable.
- Configure GitHub repository variables for the AWS region, ECR repository, S3 bucket, ECS cluster, ECS service, and CloudFront distribution.
- Configure `AWS_DEPLOY_ROLE_ARN` as a GitHub environment secret.
- The ECS task definition must already exist and match the container name `api`.
- The workflow deploys only after the checks pass.
- Protect the production environment with required reviewers if manual approval is needed.
- For production, pin third-party Actions to reviewed commit SHAs rather than relying solely on mutable version tags.

### **ECS task definition example**

Create `infrastructure/task-definition.json`:

```json
{
  "family": "financial-api",
  "networkMode": "awsvpc",
  "requiresCompatibilities": ["FARGATE"],
  "cpu": "512",
  "memory": "1024",
  "executionRoleArn": "arn:aws:iam::123456789012:role/ecsTaskExecutionRole",
  "taskRoleArn": "arn:aws:iam::123456789012:role/financialApiTaskRole",
  "containerDefinitions": [
    {
      "name": "api",
      "image": "REPLACED_BY_PIPELINE",
      "essential": true,
      "portMappings": [
        {
          "containerPort": 3000,
          "protocol": "tcp"
        }
      ],
      "environment": [
        {
          "name": "NODE_ENV",
          "value": "production"
        }
      ],
      "secrets": [
        {
          "name": "DATABASE_URL",
          "valueFrom": "arn:aws:secretsmanager:ap-south-1:123456789012:secret:financial-api-db"
        }
      ],
      "healthCheck": {
        "command": [
          "CMD-SHELL",
          "node -e \"require('http').get('http://localhost:3000/health',r=>process.exit(r.statusCode===200?0:1)).on('error',()=>process.exit(1))\""
        ],
        "interval": 30,
        "timeout": 5,
        "retries": 3,
        "startPeriod": 20
      }
    }
  ]
}
```

Use your actual AWS account, region, IAM roles, and secret ARN. The task execution role needs permission to pull from ECR and retrieve the specified secret. The application task role should have only the permissions the API itself requires.

This example assumes the application exposes `/health` and listens on port `3000`.

## **8. Connect the 22 rapid-fire concepts to this implementation**

| Concept                 | Where it appears in this architecture             |
| ----------------------- | ------------------------------------------------- |
| CI                      | Pull request and push workflows                   |
| Continuous Delivery     | Tested artifact awaiting production approval      |
| Continuous Deployment   | Automatic production deployment after checks      |
| Artifact                | React build and Docker image                      |
| Webhook                 | GitHub event triggering the workflow              |
| Runner                  | `ubuntu-latest`                                   |
| Test pyramid            | Unit, integration, and E2E test stages            |
| Fail fast               | Lint and unit checks before deployment            |
| Blue-green              | ECS/CodeDeploy traffic switching                  |
| Canary                  | Gradual production traffic rollout                |
| Feature flag            | Server-side feature configuration                 |
| GitOps                  | Git-managed infrastructure and deployment state   |
| Push vs pull            | GitHub Actions push workflow vs GitOps controller |
| IaC                     | Terraform or CloudFormation                       |
| SAST vs DAST            | Source scanning vs testing deployed application   |
| Smoke test              | Verify `/health` and critical API endpoints       |
| Rollback                | Restore previous task definition/image            |
| Flaky test              | Investigate and isolate nondeterministic tests    |
| DORA metrics            | Deployment and incident metrics                   |
| Trunk-based development | Frequent small merges to `main`                   |
| Quality gate            | Tests, scans, approvals                           |
| Monorepo CI             | Affected-project detection                        |
| Merge queue             | Test pull requests against latest `main`          |

## **9. Add post-deployment smoke tests**

A successful deployment doesn't guarantee the application works.

Run basic checks after deployment:

```bash
# API health check
curl --fail \
  https://api.example.com/health

# Critical API endpoint
curl --fail \
  https://api.example.com/api/transactions
```

For authenticated endpoints, use a dedicated test identity and a securely supplied token.

For the frontend:

```bash
curl --fail \
  https://app.example.com/
```

A more complete smoke-test suite should verify:

- Frontend loads.
- API responds.
- Database connectivity works.
- Authentication works.
- Critical business operations work.
- No unexpected increase in HTTP 5xx responses.

Use synthetic monitoring and integration tests for critical user journeys.

## **10. Implement deployment strategies**

**Rolling deployment**

[Deployment strategies: Types, trade-offs, and how to choose - CircleCI](https://images.openai.com/static-rsc-4/GAOUd0RB6wuJEDY-WlGvqZKB8HAeDBLVznte0nmK9JP0mKeYpExYF69sMqcTUEmwAlMwb_7IaRy-oU-huQSUmWlY22Mca9ooMZdLEj31tW6qR_IknI3TXp9y8kmVOP_-TpXKfVXLUb760RBoCY_sKAmjA9o0NkiH5iJM9Fege-M?purpose=inline)

[circleci.com](https://circleci.com/blog/deployment-strategies-types-trade-offs-and-how-to-choose/?utm_source=chatgpt.com)

Replace old tasks gradually. Useful as a baseline for ECS deployments.

**Blue-green deployment**

[5 Must-Know Deployment Strategies - by Saurabh Dashora](https://images.openai.com/static-rsc-4/li2dib3Nf-4pWrAYHf3qIhdZcEwHjPh9pYncGsv4XF-1xkSYOSt_26SNx353ZiobYS2NcxXtqieCaO7R6IdkYy1Bngrq36gjlYTxQ2KyY01ihnXm7_v3DRvVkhZOFyh-43T-DqL2RAt8HpTctOCSJaBr1uH-A2-Chx3TJ6dQz2k?purpose=inline)

[newsletter.systemdesigncodex.com](https://newsletter.systemdesigncodex.com/p/5-must-know-deployment-strategies?utm_source=chatgpt.com)

Run two environments and switch traffic after validation.

**Canary deployment**

[🚀 Service Mesh Mastery: From Zero to Istio Hero — A DevOps Engineer’s Complete Guide to Modern Microservices Architecture | by Salwan Mohamed | Medium](https://images.openai.com/static-rsc-4/4H3-gdeH1e29skGUbYvD-wt-TVZ_cY4d9Zr8HW449-D7pLFT3eJ5a8BKByUafNCBSi_nSGC9YbQrdEp4xEHjHGRYgYJCHZvmG0g9wxd2HxzxRA5MRgT9qCidSQl3WCJOw2An4KF84-soGX4knOLIFppKykBthgJ4iU3HC5aMMCk?purpose=inline)

[medium.com](https://medium.com/%40salwan.mohamed/service-mesh-mastery-from-zero-to-istio-hero-a-devops-engineers-complete-guide-to-modern-34974a63ba16?utm_source=chatgpt.com)

Send a small percentage of traffic to the new version, then increase gradually.

For AWS:

| Strategy   | Typical AWS implementation                        |
| ---------- | ------------------------------------------------- |
| Rolling    | ECS rolling deployment                            |
| Blue-green | ECS with CodeDeploy                               |
| Canary     | CodeDeploy traffic shifting or controlled routing |

For ECS rolling deployments, configure deployment circuit-breaker rollback and appropriate minimum/maximum healthy percentages. For blue-green or canary deployments, configure traffic shifting and CloudWatch alarms.

## **11. Implement rollback**

Imagine the current production version is `v10`, and the new version `v11` causes errors.

```plaintext
Production: v10
     |
     v
Deploy v11
     |
     v
Smoke test fails
     |
     v
Stop rollout
     |
     v
Restore v10
     |
     v
Verify recovery
```

A good rollback design should preserve:

- Previous Docker image.
- Previous ECS task definition revision.
- Previous frontend artifact.
- Database compatibility.
- Deployment history.

**Important:** ECS deployment rollback and frontend S3 rollback are separate operations. Keep versioned frontend artifacts and a way to restore the previous release. Never assume rolling back application code automatically reverses database migrations.

## **12. Add observability**

Use CloudWatch to monitor the API and deployment.

| Metric               | What it tells you                     |
| -------------------- | ------------------------------------- |
| HTTP 5xx             | Server-side failures                  |
| HTTP 4xx             | Client-side or authorization failures |
| Request latency      | API response performance              |
| CPU utilization      | Container processing load             |
| Memory utilization   | Memory pressure                       |
| Task count           | Available backend capacity            |
| Database connections | Database pressure                     |

Create alarms for:

- Sudden increases in HTTP 5xx.
- High p95 latency.
- Unhealthy ECS tasks.
- High CPU or memory.
- Failed deployment health checks.

For distributed tracing, instrument the Node.js API with OpenTelemetry and connect traces to your monitoring backend.

## **13. Track DORA metrics**

Measure deployment performance over time rather than focusing only on pipeline duration.

| DORA metric             | Example                                     |
| ----------------------- | ------------------------------------------- |
| Deployment frequency    | 5 production deployments per week           |
| Lead time for changes   | 2 hours from commit to production           |
| Change failure rate     | 5% of deployments cause production failures |
| Time to restore service | 20 minutes to recover from an incident      |

These numbers are illustrative, not targets. Evaluate them in context and avoid optimizing deployment frequency at the expense of reliability.

## **14. Senior developer production checklist**

**Release readiness**

0/14 complete

CI runs on pull requests

Unit and integration tests pass

Quality and security gates pass

Docker image is built and versioned

Same image is promoted across environments

Secrets are stored outside source code and images

IAM uses least privilege and OIDC

Database migrations are backward-compatible

Health checks are configured

Deployment strategy supports recovery

Smoke tests run after deployment

CloudWatch alarms and logs are configured

Previous release artifacts are retained

Production deployment requires appropriate approval

## **15. How to explain this in a senior interview**

A concise answer you can use:

> I design CI/CD pipelines around fast feedback, immutable artifacts, automated quality gates, and safe deployments.
>
> For a React and Node.js application, I use GitHub Actions to run linting, unit tests, integration tests, and production builds. I containerize the Node.js API using Docker and publish versioned images to Amazon ECR.
>
> I deploy the React application through S3 and CloudFront, and run the backend on ECS Fargate behind an Application Load Balancer.
>
> I use GitHub OIDC for AWS authentication, Secrets Manager for application secrets, and CloudWatch for logs, metrics, and alarms.
>
> For production releases, I use rolling, blue-green, or canary deployment depending on risk. I also include smoke tests, backward-compatible database migrations, rollback procedures, and DORA metrics to continuously improve delivery reliability.

**My recommended learning sequence:** First implement the React + Node.js GitHub Actions pipeline locally, then Dockerize the API, then publish to ECR, and finally deploy to ECS and S3/CloudFront. This gives you a complete project to discuss in senior full-stack interviews.




Can you explain how a CI/CD pipeline works w


