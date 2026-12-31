***CD pipeline works with a real example.md***

Here is a clean, structured visual breakdown recreating the exact CI/CD pipeline step-by-step workflow shown in the image.

---

# How CI/CD Works (From Code to Production)

**Example:** Front-end Developer Workflow

```text
 ┌───────────────────────────────────┐        ┌───────────────────────────────────┐
 │ 1            Write Code           │        │ 2          Commit & Push          │
 │                                   │        │                                   │
 │ Example:                          │ ──────►│ Example:                          │
 │ • Add new feature (e.g., button) │        │ • git add .                       │
 │                                   │        │ • git commit -m "Add button"      │
 │                                   │        │ • git push                        │
 └───────────────────────────────────┘        └─────────────────┬─────────────────┘
                                                                │
 ┌───────────────────────────────────┐        ┌─────────────────▼─────────────────┐
 │ 4        Release a New Version    │        │ 3         Merge to Master         │
 │                                   │        │                                   │
 │ Example:                          │◄───────│ Example:                          │
 │ • Create Release                  │        │ • Open Pull Request               │
 │ • v1.2.0 (Official version)       │        │ • Merge feature branch to master  │
 └─────────────────┬─────────────────┘        └───────────────────────────────────┘
                   │
                   ▼
 ┌───────────────────────────────────┐        ┌───────────────────────────────────┐
 │ 5       CI Pipeline Triggered     │        │ 6            Build & Test         │
 │                                   │        │                                   │
 │ Example:                          │ ──────►│ Example:                          │
 │ • GitHub Actions / GitLab CI      │        │ • Install dependencies (`npm ci`) │
 │ • Starts automatically after      │        │ • Lint code (`npm run lint`)      │
 │   release / merge                 │        │ • Run unit tests (`npm test`)     │
 │                                   │        │ • Build project (`npm run build`) │
 └───────────────────────────────────┘        └─────────────────┬─────────────────┘
                                                                │
 ┌───────────────────────────────────┐        ┌─────────────────▼─────────────────┐
 │ 8         Deploy to Hosting       │        │ 7      Create Production Build    │
 │                                   │        │                                   │
 │ Example:                          │◄───────│ Example:                          │
 │ • Deploy to Vercel / Netlify /    │        │ • Build optimized files           │
 │   AWS / Docker Registry           │        │ • Create production bundle        │
 │ • Upload new version              │        │   (e.g., dist/ or build/)         │
 └─────────────────┬─────────────────┘        └───────────────────────────────────┘
                   │
                   ▼
 ┌───────────────────────────────────┐        ┌───────────────────────────────────┐
 │ 9          Live & Monitor         │        │ 10       Users Get the Update     │
 │                                   │        │                                   │
 │ Example:                          │ ──────►│ Example:                          │
 │ • New version goes live           │        │ • Users see new features          │
 │ • Monitor errors / performance    │        │ • Faster, safer delivery          │
 │ • Rollback if issue found         │        │                                   │
 └───────────────────────────────────┘        └───────────────────────────────────┘

```

---

# Architectural Breakdown: Continuous Integration vs. Continuous Deployment

To make this explanation even sharper during a senior engineering interview, group these 10 steps into their two core architectural phases:

### Phase 1: Continuous Integration (CI) — Steps 1 to 7

* **Objective:** Guarantee that code merged into the main branch compiles cleanly, adheres to code standards, passes all unit/integration tests, and generates a valid build artifact.
* **Key Mechanisms:**
* Automated triggers on `git push` or `pull_request` creation.
* Dependency installation (enforcing `npm ci` for lockfile immutability).
* Static analysis (ESLint, TypeScript type checking).
* Automated test suites (Jest, React Testing Library).
* Containerization & Artifact storage (Building Docker image or static `dist/` bundle).

### Phase 2: Continuous Deployment / Delivery (CD) — Steps 8 to 10

* **Objective:** Deliver the built artifact safely to staging, QA, and production environments with zero downtime.
* **Key Mechanisms:**
* Environment promotion (Deploying the *exact same* Docker container / build artifact to QA, Staging, and Production).
* Smoke testing & Health checks (Confirming API HTTP 200 responses post-deployment).
* Rollback strategies (Instant DNS or container tag swaps if errors trigger alerts in Datadog/Sentry).

---

## Senior Engineer Interview Additions

If asked follow-up questions about this pipeline during an interview, consider highlighting these critical production optimizations:

1. **`npm ci` vs. `npm install`:** Always use `npm ci` in pipelines. It performs a clean install strictly based on `package-lock.json`, ensuring deterministic, identical builds across environments.
2. **Build Caching:** Cache `node_modules` and Docker layer caches between pipeline runs using GitHub Actions cache actions to reduce pipeline runtimes from 10 minutes down to 90 seconds.
3. **Environment Secrets:** Inject environment variables (API endpoints, private keys) at build or runtime through secure secrets managers (e.g., GitHub Secrets, AWS Secrets Manager) rather than committing `.env` files.

![alt text](image.png)

*****************

***CD pipeline works with a real example.md***

Here is a clean, structured visual breakdown recreating the exact CI/CD pipeline step-by-step workflow shown in the image.

---

# How CI/CD Works (From Code to Production)

**Example:** Front-end Developer Workflow

```text
 ┌───────────────────────────────────┐        ┌───────────────────────────────────┐
 │ 1            Write Code           │        │ 2          Commit & Push          │
 │                                   │        │                                   │
 │ Example:                          │ ──────►│ Example:                          │
 │ • Add new feature (e.g., button) │        │ • git add .                       │
 │                                   │        │ • git commit -m "Add button"      │
 │                                   │        │ • git push                        │
 └───────────────────────────────────┘        └─────────────────┬─────────────────┘
                                                                │
 ┌───────────────────────────────────┐        ┌─────────────────▼─────────────────┐
 │ 4        Release a New Version    │        │ 3         Merge to Master         │
 │                                   │        │                                   │
 │ Example:                          │◄───────│ Example:                          │
 │ • Create Release                  │        │ • Open Pull Request               │
 │ • v1.2.0 (Official version)       │        │ • Merge feature branch to master  │
 └─────────────────┬─────────────────┘        └───────────────────────────────────┘
                   │
                   ▼
 ┌───────────────────────────────────┐        ┌───────────────────────────────────┐
 │ 5       CI Pipeline Triggered     │        │ 6            Build & Test         │
 │                                   │        │                                   │
 │ Example:                          │ ──────►│ Example:                          │
 │ • GitHub Actions / GitLab CI      │        │ • Install dependencies (`npm ci`) │
 │ • Starts automatically after      │        │ • Lint code (`npm run lint`)      │
 │   release / merge                 │        │ • Run unit tests (`npm test`)     │
 │                                   │        │ • Build project (`npm run build`) │
 └───────────────────────────────────┘        └─────────────────┬─────────────────┘
                                                                │
 ┌───────────────────────────────────┐        ┌─────────────────▼─────────────────┐
 │ 8         Deploy to Hosting       │        │ 7      Create Production Build    │
 │                                   │        │                                   │
 │ Example:                          │◄───────│ Example:                          │
 │ • Deploy to Vercel / Netlify /    │        │ • Build optimized files           │
 │   AWS / Docker Registry           │        │ • Create production bundle        │
 │ • Upload new version              │        │   (e.g., dist/ or build/)         │
 └─────────────────┬─────────────────┘        └───────────────────────────────────┘
                   │
                   ▼
 ┌───────────────────────────────────┐        ┌───────────────────────────────────┐
 │ 9          Live & Monitor         │        │ 10       Users Get the Update     │
 │                                   │        │                                   │
 │ Example:                          │ ──────►│ Example:                          │
 │ • New version goes live           │        │ • Users see new features          │
 │ • Monitor errors / performance    │        │ • Faster, safer delivery          │
 │ • Rollback if issue found         │        │                                   │
 └───────────────────────────────────┘        └───────────────────────────────────┘

```

---

# Architectural Breakdown: Continuous Integration vs. Continuous Deployment

To make this explanation even sharper during a senior engineering interview, group these 10 steps into their two core architectural phases:

### Phase 1: Continuous Integration (CI) — Steps 1 to 7

* **Objective:** Guarantee that code merged into the main branch compiles cleanly, adheres to code standards, passes all unit/integration tests, and generates a valid build artifact.
* **Key Mechanisms:**
* Automated triggers on `git push` or `pull_request` creation.
* Dependency installation (enforcing `npm ci` for lockfile immutability).
* Static analysis (ESLint, TypeScript type checking).
* Automated test suites (Jest, React Testing Library).
* Containerization & Artifact storage (Building Docker image or static `dist/` bundle).

### Phase 2: Continuous Deployment / Delivery (CD) — Steps 8 to 10

* **Objective:** Deliver the built artifact safely to staging, QA, and production environments with zero downtime.
* **Key Mechanisms:**
* Environment promotion (Deploying the *exact same* Docker container / build artifact to QA, Staging, and Production).
* Smoke testing & Health checks (Confirming API HTTP 200 responses post-deployment).
* Rollback strategies (Instant DNS or container tag swaps if errors trigger alerts in Datadog/Sentry).

---

## Senior Engineer Interview Additions

If asked follow-up questions about this pipeline during an interview, consider highlighting these critical production optimizations:

1. **`npm ci` vs. `npm install`:** Always use `npm ci` in pipelines. It performs a clean install strictly based on `package-lock.json`, ensuring deterministic, identical builds across environments.
2. **Build Caching:** Cache `node_modules` and Docker layer caches between pipeline runs using GitHub Actions cache actions to reduce pipeline runtimes from 10 minutes down to 90 seconds.
3. **Environment Secrets:** Inject environment variables (API endpoints, private keys) at build or runtime through secure secrets managers (e.g., GitHub Secrets, AWS Secrets Manager) rather than committing `.env` files.

![alt text](image.png)

********************

# **CI/CD Pipeline – Senior React + Node.js Interview Preparation**

Your document explains the basic CI/CD workflow correctly, but a few architectural details need correction for a senior-level interview.

Let's use a real-world example: **deploying a banking application with React frontend, Node.js backend and MongoDB.**

## **1. Review of your existing CI/CD document**

| Existing explanation             | Senior-level correction                                                                           |
| -------------------------------- | ------------------------------------------------------------------------------------------------- |
| CI starts after release or merge | CI should run on pull requests, before merging.                                                   |
| Steps 1–7 are CI                 | CI includes automated validation and artifact creation. Release management is a separate concern. |
| Build after release              | Build and test should happen before production approval.                                          |
| Deploy directly to hosting       | Usually deploy to staging first, validate, then promote to production.                            |
| Deploying means zero downtime    | Zero-downtime deployment requires an appropriate deployment strategy and infrastructure.          |
| Cache `node_modules`             | Prefer caching npm's download cache; `npm ci` still performs a clean dependency installation.     |
| Rollback means switching DNS     | Rollback may involve traffic switching, container image rollback or application version rollback. |

**Most important correction:** Build the application once and promote the exact same immutable artifact through environments. Don't independently rebuild for QA, staging and production, because the resulting artifacts may differ.

## **2. Real-world banking application architecture**

Imagine this application:

* React: Customer dashboard, accounts, transfers.
* Node.js: Authentication, customer, account and transaction APIs.
* MongoDB: Customer and application data.
* AWS: Hosting and deployment infrastructure.
* GitHub: Source control and CI/CD orchestration.
* Docker: Application packaging.
* Sentry / Datadog: Monitoring.

## **Banking CI/CD workflow**

**Developer**

Develop feature and push Git branch

**GitHub Pull Request**

Code review and automated CI checks

**CI Pipeline**

Lint · Type check · Unit tests · Security scans · Build

**Immutable Build Artifact**

Versioned Docker image or frontend bundle

**Staging Deployment**

Integration tests · E2E tests · Smoke tests

**Production Approval**

Authorized release approval

**Production Deployment**

Canary / Blue-Green · Health checks

**Monitoring**

Errors · Latency · Logs · Alerts · Rollback

## **3. Step-by-step real example**

Suppose you are implementing a new beneficiary management feature.

### **Step 1: Developer writes code**

You create a feature branch:

```bash
git checkout -b feature/beneficiary-management
```

You implement:

* React beneficiary form.
* Axios API integration.
* Node.js beneficiary endpoint.
* Backend validation.
* Unit tests.

### **Step 2: Commit and push**

```bash
git add .
git commit -m "Add beneficiary management"
git push origin feature/beneficiary-management
```

### **Step 3: Pull request triggers CI**

You create a pull request to the `main` branch.

GitHub Actions automatically runs:

1. Dependency installation.
2. ESLint.
3. TypeScript validation.
4. React unit tests.
5. Node.js unit tests.
6. Integration tests.
7. Security and dependency checks.
8. Production build.

If any mandatory check fails, the PR cannot be merged under the configured branch protection rules.

### **Step 4: CI pipeline example**

A simplified GitHub Actions workflow:

```yaml
name: Banking Application CI

on:
  pull_request:
    branches: [main]
  push:
    branches: [main]

permissions:
  contents: read

jobs:
  frontend-ci:
    runs-on: ubuntu-latest

    defaults:
      run:
        working-directory: frontend

    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
          cache-dependency-path: frontend/package-lock.json

      - name: Install dependencies
        run: npm ci

      - name: Run ESLint
        run: npm run lint

      - name: Run tests
        run: npm test -- --run

      - name: Build React application
        run: npm run build

  backend-ci:
    runs-on: ubuntu-latest

    defaults:
      run:
        working-directory: backend

    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
          cache-dependency-path: backend/package-lock.json

      - name: Install dependencies
        run: npm ci

      - name: Run lint
        run: npm run lint

      - name: Run unit tests
        run: npm test

      - name: Build backend
        run: npm run build
```

This is a simplified CI example. In a production pipeline, I would also add:

* TypeScript type checking.
* Integration tests using a test database.
* Dependency vulnerability scanning.
* Secret scanning.
* SAST (static application security testing).
* License and container image scanning.
* Artifact generation and retention.

### **Step 5: Merge and create a production artifact**

After all checks pass and reviewers approve the PR, the feature is merged into `main`.

The pipeline builds the application and packages it.

For example, the backend Docker image:

```dockerfile
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build

FROM node:22-alpine

WORKDIR /app

ENV NODE_ENV=production

COPY package*.json ./

RUN npm ci --omit=dev

COPY --from=builder /app/dist ./dist

EXPOSE 5000

CMD ["node", "dist/server.js"]
```

The image might be tagged:

```plaintext
banking-api:commit-a82f91
```

The image is pushed to a container registry such as Amazon ECR.

The React production build can similarly be packaged into a static hosting artifact or an Nginx container.

**Senior-level point:** Use the commit SHA or another immutable digest to identify the artifact. Avoid deploying a mutable tag such as `latest`.

## **4. Continuous Delivery: Staging deployment**

Once the artifact is available, deploy it to staging.

For example:

```plaintext
React build
    ↓
S3 / CloudFront staging

Node.js Docker image
    ↓
Amazon ECR
    ↓
ECS staging service
```

Run the following validations:

| Test             | What it verifies                           |
| ---------------- | ------------------------------------------ |
| Smoke test       | Application and APIs are responding        |
| Integration test | Frontend and backend communicate correctly |
| E2E test         | Beneficiary workflow works end to end      |
| Security test    | Important security controls are enforced   |
| Performance test | Response times remain within agreed limits |

Example:

```bash
curl --fail https://staging.example.com/health
```

For a banking application, I would also test:

* User authentication.
* Role-based access.
* Beneficiary creation permissions.
* Input validation.
* Duplicate request handling.
* Transaction authorization.

A successful deployment is not enough; the application must pass post-deployment validation.

## **5. Continuous Delivery: Production approval**

After staging validation, the deployment waits for approval.

For example:

```plaintext
Staging deployment successful
          |
          v
QA approval
          |
          v
Security / release approval
          |
          v
Production deployment
```

GitHub Environments can enforce required reviewers and environment-specific secrets.

For AWS authentication, I would prefer GitHub Actions OIDC with an appropriately restricted IAM role rather than storing long-lived AWS access keys in GitHub secrets.

## **6. Production deployment strategies**

For a banking application, I would consider these strategies:

[Mastering Blue-Green Deployment. Introduction | by Deepal Jain | Medium](https://images.openai.com/static-rsc-4/pFBpZsqseXAT8A6YjfOhfz-MRbnjzPrrDI2GDMrT3ACIPcgCp5HX7zdxOnDytMd8vGML1CGG0DRFxnz1hU_OYE2Kc3NsaW3EJiGD6vNRFkonqEo2L7JvRQ8iL1YKStwc-5LX2pPpOP__CgyB5QUjDd2QdHYyrop22MlpFx1ty7E?purpose=inline)

**Blue-Green Deployment**

Maintain two environments. Deploy the new version to the inactive environment, validate it, then switch traffic.

Rollback means switching traffic back to the previous healthy environment.

[Canary Deployment](https://images.openai.com/static-rsc-4/uS-OC4uiOL-AZ8YzD7CxcoRQRswAmAUvvMcSXpyuT6Wi9v5ggngPSrwMGPhlVR3V4d71X1ljbMb91zjEpS3vyljtxgiheeJSo64jLhoaMeKurOgXMgsgNarruEA3qbxIpC4NOMtQ9ifbkqUoxwHWdZf_-VkPS6NaK5FVoZ1ixf0?purpose=inline)

**Canary Deployment**

Release to a small percentage of users first. Increase traffic gradually if monitoring remains healthy.

Useful for identifying issues before a full rollout.

[A Simple Guide To Deployment Strategies in System Rollouts | by Ahmed Waheed | Medium](https://images.openai.com/static-rsc-4/t52fs7GCr7AQdxChXgNdz1je_HQHz5pQbHjUG-iCsksX7gq3w0zAointgweQr-qGiVMAJLKVvWt8FBmwkEVbJxIIaYlQYPOUHXVeKoF9cLx0OOUcHKe8txBcL8b_hm4R8vVYZUJo8gZUVSx8bK8c6h0fi7GUOnuuU6n6x_oqZ3g?purpose=inline)

**Rolling Deployment**

Replace old application instances gradually with new instances.

Useful when infrastructure supports multiple healthy instances and compatible versions.

For a sensitive banking API, I would favor canary or blue-green deployment where infrastructure, cost and operational requirements allow it.

## **7. Database migration is a critical senior-level topic**

Suppose the new beneficiary feature requires a database field:

```javascript
{
  beneficiaryName: String,
  beneficiaryAccountNumber: String
}
```

Never assume that application rollback automatically rolls back the database.

I would use an **expand-and-contract migration strategy**:

1. Add the new field in a backward-compatible way.
2. Deploy backend code that supports both old and new representations.
3. Backfill existing records.
4. Switch application reads and writes.
5. Verify data integrity.
6. Remove obsolete fields in a later deployment.

This allows old and new application versions to coexist during a rolling deployment.

For banking data, migration scripts also need backups, auditability, validation and a tested recovery plan.

## **8. Monitoring and automatic rollback**

After production deployment, monitor:

| Metric               | Example issue                 |
| -------------------- | ----------------------------- |
| HTTP 5xx rate        | Backend errors increase       |
| API latency          | Transaction API becomes slow  |
| CPU / memory         | Container resource exhaustion |
| Login failures       | Authentication regression     |
| Transaction failures | Business workflow regression  |
| Frontend exceptions  | React runtime errors          |

Tools can include CloudWatch, Datadog and Sentry.

Example:

```plaintext
New version deployed
        |
        v
Monitor production
        |
        v
Error rate exceeds threshold?
       / \
     Yes  No
      |    |
      v    v
  Rollback  Continue monitoring
      |
      v
  Investigate
```

The rollback mechanism must be defined before deployment. For example, ECS can restore the previous task definition, while frontend hosting can switch to a previous immutable asset release.

A rollback of application code must not blindly reverse a database migration that may already contain production data.

## **9. CI vs Continuous Delivery vs Continuous Deployment**

This is a common senior interview question.

| Concept                | Meaning                                                                     | Example                                               |
| ---------------------- | --------------------------------------------------------------------------- | ----------------------------------------------------- |
| Continuous Integration | Frequently integrate code and automatically validate it                     | PR triggers tests and build                           |
| Continuous Delivery    | Keep validated software ready for production, usually with an approval step | Staging passes, release awaits approval               |
| Continuous Deployment  | Automatically deploy every qualifying change to production                  | Successful main-branch pipeline deploys automatically |

**Remember:** Continuous Delivery does not necessarily mean automatic production deployment.

## **10. Senior-level optimizations**

These are useful points to mention in your interview:

1. **Build caching:** Cache npm downloads and Docker layers to reduce pipeline duration.
2. **Immutable artifacts:** Promote the same artifact through environments.
3. **Security:** Use SAST, dependency scanning, secret scanning and container scanning.
4. **Secrets:** Use AWS Secrets Manager or Parameter Store; never commit credentials.
5. **Deployment safety:** Use canary or blue-green deployments.
6. **Database safety:** Use backward-compatible migrations.
7. **Rollback:** Keep the previous known-good artifact available.
8. **Observability:** Monitor logs, metrics, traces and business-level failures.
9. **Concurrency control:** Prevent two production deployments from racing.
10. **Auditability:** Record who approved and deployed each production release.

## **11. Interview-ready answer**

"If I am responsible for a React and Node.js banking application's CI/CD pipeline, I would use GitHub Actions for automation.

Whenever a developer creates a pull request, CI runs dependency installation using npm ci, linting, type checking, unit tests, integration tests, security scans and production builds.

After successful checks and code review, the code is merged into the main branch. We create immutable frontend and backend artifacts and publish the backend Docker image to Amazon ECR.

We deploy the exact same artifacts to staging, execute smoke tests, integration tests and end-to-end tests, and obtain production approval.

For production, I would use blue-green or canary deployment to minimize risk. After deployment, I would monitor API errors, latency, frontend exceptions and transaction failures.

If deployment causes a regression, we automatically or manually roll back to the previous healthy application version. Database changes follow backward-compatible migration practices so application rollback does not corrupt production data.

I would also ensure deployment security through OIDC, restricted IAM permissions, secrets management and auditable approvals."

## **12. Test your senior-level understanding**

**CI/CD interview assessment**

0/4 answered

**1. A developer merges code into main. Unit tests pass, but the production build fails. Should deployment continue?**

Yes, unit tests passed

No, the build is a mandatory gate

Deploy first and fix later

**2. Staging passes, but production has a higher API error rate after deployment. What should happen?**

Wait until users report issues

Ignore it if deployment succeeded

Trigger rollback or halt rollout based on the configured threshold

**3. The backend is rolled back, but the new database migration has already run. What is the safest approach?**

Always reverse the migration immediately

Use backward-compatible migrations and a planned recovery strategy

Delete the affected database records

**4. Why deploy the same artifact to staging and production?**

To avoid rebuilding differences and preserve artifact integrity

To reduce code review time

To skip production testing

Submit answers

**Next practical challenge:** Design a complete GitHub Actions workflow for a React + Node.js banking application with separate development, staging and production environments, including Docker image publishing, AWS deployment, manual approval and automated rollback.

# **Complete CI/CD pipeline: React + Node.js Banking Application**

For a banking application, I would design the pipeline around one important principle:

**Build once, promote the same immutable Docker image through Development → Staging → Production.**

We should never rebuild the application separately for production. The exact image tested in staging should be the image deployed to production.

I'll use this example architecture:

* Frontend: React
* Backend: Node.js + Express
* Container registry: AWS ECR
* Hosting: AWS ECS Fargate
* Load balancer: AWS Application Load Balancer
* Pipeline: GitHub Actions
* AWS authentication: GitHub OIDC (no long-lived AWS access keys)
* Monitoring: CloudWatch + application health checks

## **1. Overall architecture**

**Developer**

Feature branch → Pull request → Merge to main

**GitHub Actions — CI**

Install dependencies

Lint + type check

Unit + integration tests

Security scanning

**Docker Build + ECR**

Build once · Scan · Publish immutable SHA-tagged image

Automatic

**Development**

Deploy + smoke test

Approval

**Staging**

Deploy + integration/UAT tests

Approval

**Production**

Canary/rolling deploy + monitoring

**Production verification**

Health checks · Error rates · Latency · Rollback if unhealthy

## **2. Repository structure**

I would keep the frontend and backend in a monorepo for this example.

```plaintext
banking-application/
│
├── frontend/
│   ├── src/
│   ├── package.json
│   └── Dockerfile
│
├── backend/
│   ├── src/
│   ├── tests/
│   ├── package.json
│   └── Dockerfile
│
├── infrastructure/
│   └── ecs/
│       ├── frontend-task-definition.json
│       └── backend-task-definition.json
│
├── scripts/
│   ├── deploy-ecs.sh
│   └── smoke-test.sh
│
└── .github/
    └── workflows/
        └── banking-cicd.yml
```

For a large organization, frontend and backend can also have separate pipelines. The monorepo example keeps the deployment flow easier to understand.

## **3. Environment configuration**

Create three GitHub Environments under repository Settings → Environments.

| Environment | Deployment                                | Approval            |
| ----------- | ----------------------------------------- | ------------------- |
| development | Automatic                                 | None                |
| staging     | Automatic after development, or protected | Required if desired |
| production  | After staging succeeds                    | Required reviewers  |

Configure these environment variables separately.

| Variable         | Example purpose                |
| ---------------- | ------------------------------ |
| `AWS_REGION`     | AWS deployment region          |
| `AWS_ROLE_ARN`   | OIDC role for that environment |
| `ECR_REPOSITORY` | Docker repository              |
| `ECS_CLUSTER`    | ECS cluster                    |
| `ECS_SERVICE`    | ECS service                    |
| `CONTAINER_NAME` | Task definition container name |
| `SMOKE_TEST_URL` | Environment health endpoint    |

Use separate AWS IAM roles for development, staging and production. Restrict each role to only its own ECR/ECS resources.

**Important:** GitHub Environment approval is configured in GitHub settings, not by a simple YAML `approval: true` property. Configure required reviewers for staging and production.

## **4. Dockerfiles**

Frontend example using Nginx to serve the React production build:

`frontend/Dockerfile`

```dockerfile
FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

Backend example:

`backend/Dockerfile`

```dockerfile
FROM node:22-alpine

WORKDIR /app

ENV NODE_ENV=production

COPY package*.json ./
RUN npm ci --omit=dev

COPY src ./src

USER node

EXPOSE 5000

CMD ["node", "src/server.js"]
```

Use pinned base-image digests and regularly update them through a controlled dependency process in production. Add `.dockerignore` files so secrets, local dependencies and development files never enter the build context.

For the React application, avoid baking production secrets into the frontend bundle. Browser-visible configuration is not secret.

## **5. GitHub Actions workflow**

Create:

`.github/workflows/banking-cicd.yml`

This workflow performs:

1. CI checks.
2. Docker image builds.
3. Image publishing to ECR.
4. Automatic development deployment.
5. Staging deployment.
6. Production deployment after approval.
7. Deployment health verification and rollback.

The example assumes separate frontend and backend ECS services.

```yaml

name: Banking Application CI-CD

on:
  pull_request:
    branches: [main]

  push:
    branches: [main]

  workflow_dispatch:

permissions:
  contents: read

concurrency:
  group: banking-${{ github.ref }}
  cancel-in-progress: false

jobs:

  # -----------------------------------
  # 1. CONTINUOUS INTEGRATION
  # -----------------------------------

  ci:
    name: React + Node CI
    runs-on: ubuntu-latest

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 22

      - name: Install frontend dependencies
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

      - name: Install backend dependencies
        working-directory: backend
        run: npm ci

      - name: Backend lint
        working-directory: backend
        run: npm run lint

      - name: Backend tests
        working-directory: backend
        run: npm test

  # -----------------------------------
  # 2. BUILD AND PUBLISH DOCKER IMAGES
  # -----------------------------------

  build:
    name: Build and publish images
    needs: ci

    if: github.event_name != 'pull_request'

    runs-on: ubuntu-latest

    permissions:
      contents: read
      id-token: write

    outputs:
      image_tag: ${{ steps.meta.outputs.image_tag }}
      registry: ${{ steps.login-ecr.outputs.registry }}

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Create immutable image tag
        id: meta
        run: |
          echo "image_tag=${GITHUB_SHA}" >> "$GITHUB_OUTPUT"

      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: ${{ vars.AWS_ROLE_ARN }}
          aws-region: ${{ vars.AWS_REGION }}

      - name: Login to ECR
        id: login-ecr
        uses: aws-actions/amazon-ecr-login@v2

      - name: Setup Docker Buildx
        uses: docker/setup-buildx-action@v3

      - name: Build and push frontend
        uses: docker/build-push-action@v6
        with:
          context: ./frontend
          push: true
          tags: |
            ${{ steps.login-ecr.outputs.registry }}/banking-frontend:${{ steps.meta.outputs.image_tag }}
          cache-from: type=gha,scope=frontend
          cache-to: type=gha,mode=max,scope=frontend

      - name: Build and push backend
        uses: docker/build-push-action@v6
        with:
          context: ./backend
          push: true
          tags: |
            ${{ steps.login-ecr.outputs.registry }}/banking-backend:${{ steps.meta.outputs.image_tag }}
          cache-from: type=gha,scope=backend
          cache-to: type=gha,mode=max,scope=backend

  # -----------------------------------
  # 3. DEVELOPMENT DEPLOYMENT
  # -----------------------------------

  deploy-development:
    name: Deploy Development
    needs: build

    runs-on: ubuntu-latest

    environment: development

    concurrency:
      group: deploy-development
      cancel-in-progress: false

    permissions:
      contents: read
      id-token: write

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Configure AWS
        uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: ${{ vars.AWS_ROLE_ARN }}
          aws-region: ${{ vars.AWS_REGION }}

      - name: Deploy frontend and backend
        env:
          IMAGE_TAG: ${{ needs.build.outputs.image_tag }}
          REGISTRY: ${{ needs.build.outputs.registry }}
          ECR_REPOSITORY: ${{ vars.ECR_REPOSITORY }}
          ECS_CLUSTER: ${{ vars.ECS_CLUSTER }}
          FRONTEND_SERVICE: ${{ vars.FRONTEND_SERVICE }}
          BACKEND_SERVICE: ${{ vars.BACKEND_SERVICE }}
        run: |
          chmod +x scripts/deploy-ecs.sh

          ./scripts/deploy-ecs.sh frontend
          ./scripts/deploy-ecs.sh backend

      - name: Smoke test
        env:
          SMOKE_TEST_URL: ${{ vars.SMOKE_TEST_URL }}
        run: ./scripts/smoke-test.sh

  # -----------------------------------
  # 4. STAGING DEPLOYMENT
  # -----------------------------------

  deploy-staging:
    name: Deploy Staging
    needs: [build, deploy-development]

    runs-on: ubuntu-latest

    environment: staging

    concurrency:
      group: deploy-staging
      cancel-in-progress: false

    permissions:
      contents: read
      id-token: write

    steps:
      - uses: actions/checkout@v4

      - name: Configure AWS
        uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: ${{ vars.AWS_ROLE_ARN }}
          aws-region: ${{ vars.AWS_REGION }}

      - name: Deploy frontend and backend
        env:
          IMAGE_TAG: ${{ needs.build.outputs.image_tag }}
          REGISTRY: ${{ needs.build.outputs.registry }}
          ECR_REPOSITORY: ${{ vars.ECR_REPOSITORY }}
          ECS_CLUSTER: ${{ vars.ECS_CLUSTER }}
          FRONTEND_SERVICE: ${{ vars.FRONTEND_SERVICE }}
          BACKEND_SERVICE: ${{ vars.BACKEND_SERVICE }}
        run: |
          chmod +x scripts/deploy-ecs.sh

          ./scripts/deploy-ecs.sh frontend
          ./scripts/deploy-ecs.sh backend

      - name: Smoke test
        env:
          SMOKE_TEST_URL: ${{ vars.SMOKE_TEST_URL }}
        run: ./scripts/smoke-test.sh

      - name: Integration tests
        working-directory: backend
        run: npm run test:integration

  # -----------------------------------
  # 5. PRODUCTION DEPLOYMENT
  # -----------------------------------

  deploy-production:
    name: Deploy Production
    needs: [build, deploy-staging]

    runs-on: ubuntu-latest

    environment: production

    concurrency:
      group: deploy-production
      cancel-in-progress: false

    permissions:
      contents: read
      id-token: write

    steps:
      - uses: actions/checkout@v4

      - name: Configure AWS
        uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: ${{ vars.AWS_ROLE_ARN }}
          aws-region: ${{ vars.AWS_REGION }}

      - name: Deploy frontend and backend
        env:
          IMAGE_TAG: ${{ needs.build.outputs.image_tag }}
          REGISTRY: ${{ needs.build.outputs.registry }}
          ECR_REPOSITORY: ${{ vars.ECR_REPOSITORY }}
          ECS_CLUSTER: ${{ vars.ECS_CLUSTER }}
          FRONTEND_SERVICE: ${{ vars.FRONTEND_SERVICE }}
          BACKEND_SERVICE: ${{ vars.BACKEND_SERVICE }}
        run: |
          chmod +x scripts/deploy-ecs.sh

          ./scripts/deploy-ecs.sh frontend
          ./scripts/deploy-ecs.sh backend

      - name: Production smoke test
        env:
          SMOKE_TEST_URL: ${{ vars.SMOKE_TEST_URL }}
        run: ./scripts/smoke-test.sh

```

**How manual approval works:** Before `deploy-staging` or `deploy-production` starts, GitHub checks the corresponding Environment protection rules. If required reviewers are configured, the job pauses until approval. The production job cannot start until staging has succeeded.

For a workflow that requires manual staging approval too, configure required reviewers on both environments.

This is a pipeline skeleton: the deployment script, environment-specific AWS configuration and smoke-test script below complete the deployment behavior.

## **6. ECS deployment with automatic rollback**

The deployment script is important because simply running `aws ecs update-service` does not prove that the new application is healthy.

The script should:

1. Find the currently deployed task definition.
2. Save its ARN.
3. Register a new task definition with the new image.
4. Update the ECS service.
5. Wait for the service to become stable.
6. Run smoke tests.
7. Restore the previous task definition if deployment verification fails.

Create `scripts/deploy-ecs.sh`:

```bash

#!/usr/bin/env bash

set -Eeuo pipefail

COMPONENT="${1:?Usage: deploy-ecs.sh frontend|backend}"

case "$COMPONENT" in
  frontend)
    SERVICE="$FRONTEND_SERVICE"
    CONTAINER="frontend"
    IMAGE="${REGISTRY}/banking-frontend:${IMAGE_TAG}"
    ;;
  backend)
    SERVICE="$BACKEND_SERVICE"
    CONTAINER="backend"
    IMAGE="${REGISTRY}/banking-backend:${IMAGE_TAG}"
    ;;
  *)
    echo "Unknown component: $COMPONENT"
    exit 1
    ;;
esac

: "${ECS_CLUSTER:?Missing ECS_CLUSTER}"
: "${SERVICE:?Missing ECS service}"
: "${IMAGE:?Missing image}"

echo "Deploying $COMPONENT to $SERVICE"

# Capture current task definition for rollback.
PREVIOUS_TASK_DEF=$(
  aws ecs describe-services \
    --cluster "$ECS_CLUSTER" \
    --services "$SERVICE" \
    --query 'services[0].taskDefinition' \
    --output text
)

if [[ -z "$PREVIOUS_TASK_DEF" || "$PREVIOUS_TASK_DEF" == "None" ]]; then
  echo "Unable to find current task definition"
  exit 1
fi

# Download current task definition.
aws ecs describe-task-definition \
  --task-definition "$PREVIOUS_TASK_DEF" \
  --query 'taskDefinition' > current-task.json

# Create a new revision with the new image.
jq \
  --arg container "$CONTAINER" \
  --arg image "$IMAGE" \
  '.containerDefinitions |= map(
    if .name == $container
    then .image = $image
    else .
    end
  )
  | del(
      .taskDefinitionArn,
      .revision,
      .status,
      .requiresAttributes,
      .compatibilities,
      .registeredAt,
      .registeredBy
    )' \
  current-task.json > new-task.json

# Register new task definition.
NEW_TASK_DEF=$(
  aws ecs register-task-definition \
    --cli-input-json file://new-task.json \
    --query 'taskDefinition.taskDefinitionArn' \
    --output text
)

rollback() {
  echo "Deployment failed. Rolling back to $PREVIOUS_TASK_DEF"

  aws ecs update-service \
    --cluster "$ECS_CLUSTER" \
    --service "$SERVICE" \
    --task-definition "$PREVIOUS_TASK_DEF"

  aws ecs wait services-stable \
    --cluster "$ECS_CLUSTER" \
    --services "$SERVICE"

  echo "Rollback completed"
}

# Deploy new task definition.
aws ecs update-service \
  --cluster "$ECS_CLUSTER" \
  --service "$SERVICE" \
  --task-definition "$NEW_TASK_DEF"

# Wait for ECS deployment.
if ! aws ecs wait services-stable \
  --cluster "$ECS_CLUSTER" \
  --services "$SERVICE"; then

  rollback
  exit 1
fi

echo "$COMPONENT deployment completed"

```

This script automatically rolls back when ECS cannot reach a stable state.

However, the script above does not yet roll back when the application passes ECS stability checks but fails its HTTP smoke test. We should handle that too.

A straightforward improvement is to run the smoke test inside the deployment script, before declaring success, and call `rollback` if it fails. Alternatively, use the deployment job's failure handler to restore both services to their recorded previous task definitions.

For production, I would prefer a deployment controller with health-based automatic rollback, such as ECS blue/green deployment with CloudWatch alarms, rather than relying exclusively on a shell script.

## **7. Smoke testing**

Create `scripts/smoke-test.sh`:

```bash

#!/usr/bin/env bash

set -Eeuo pipefail

: "${SMOKE_TEST_URL:?Missing SMOKE_TEST_URL}"

echo "Checking application health..."

for attempt in {1..12}; do

  STATUS=$(
    curl -sS -o /tmp/health-response.json \
      -w "%{http_code}" \
      --max-time 5 \
      "${SMOKE_TEST_URL}/health" || true
  )

  if [[ "$STATUS" == "200" ]]; then
    echo "Health check passed"
    cat /tmp/health-response.json
    exit 0
  fi

  echo "Health check attempt $attempt failed: $STATUS"
  sleep 5

done

echo "Application health check failed"
exit 1

```

For the backend, expose a health endpoint:

```javascript
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy"
  });
});
```

For production, I would go further than checking HTTP 200. Verify:

* Application readiness.
* Database connectivity.
* Required dependent services.
* Authentication service availability.
* Critical API response behavior.
* Error rate and latency after deployment.

Do not expose sensitive infrastructure details through a public health endpoint.

## **8. Important correction: Roll back the complete release, not just one service**

The earlier deployment script demonstrates per-service rollback. But consider this banking deployment:

```plaintext
Frontend v1.2.0 → Successfully deployed
Backend v1.2.0  → Deployment failed
```

Now the frontend and backend may be running incompatible versions.

For a real banking application, I would implement a **release-level deployment transaction**:

1. Capture the currently deployed frontend and backend task definitions.
2. Deploy the new frontend and backend.
3. Wait for both services to stabilize.
4. Run end-to-end smoke tests against the combined release.
5. If either deployment or the tests fail, restore both previous task definitions.
6. Verify that both old services are healthy.

Conceptually:

**Capture current release**

Frontend v1.1 + Backend v1.1

**Deploy release v1.2**

Frontend + Backend

**Combined health verification**

Pass

**Complete release**

v1.2 becomes active

Fail

**Restore both services**

Return to v1.1

This is particularly important when frontend and backend APIs change together.

Use backward-compatible API changes (expand-and-contract migrations) so that old and new versions can coexist during rolling or blue/green deployments.

## **9. Production deployment strategy: Blue/Green**

For banking applications, I would prefer ECS blue/green deployment over a simple rolling deployment for critical services.

[Seamless Blue-Green Deployment with CodeDeploy | Capital One](https://images.openai.com/static-rsc-4/3TFx8eIOQd1g6CC6MgWqkCeFsVQM_6wIda84LQbDt0f3FpRLVfAnNAAZzbnA0DnqeZqjDsI_wHCuMAOVron60jb7sW2By03ZkxXvPK87CeLi9QLIImql19FSyJaCnftbMfvc1tSqCNCKeMX2n7iQv4qpGgIi9TU9_a7_bk2H9As?purpose=inline)

[capitalone.com](https://www.capitalone.com/tech/cloud/seamless-blue-green-deployment-using-aws-codedeploy/?utm_source=chatgpt.com)

How it works:

1. Blue represents the currently running application.
2. Green represents the new application version.
3. Deploy the new version to the Green target group.
4. Run health checks and smoke tests against Green.
5. Shift traffic from Blue to Green.
6. Monitor the new version.
7. If CloudWatch alarms detect problems, shift traffic back to Blue.

AWS ECS supports blue/green deployment through its deployment controller integrations. Configure CloudWatch alarms and automatic rollback as part of the deployment configuration.

This provides a safer recovery path than simply replacing running containers.

## **10. AWS infrastructure required**

| AWS resource              | Purpose                                      |
| ------------------------- | -------------------------------------------- |
| ECR                       | Store frontend and backend Docker images     |
| ECS Cluster               | Run application services                     |
| ECS Fargate               | Container hosting                            |
| Application Load Balancer | Route application traffic                    |
| Target Groups             | Blue/Green traffic management                |
| IAM                       | Restrict deployment permissions              |
| Secrets Manager           | Database credentials and application secrets |
| CloudWatch                | Logs, metrics and alarms                     |
| Route 53                  | Domain and DNS management                    |
| KMS                       | Encryption key management                    |

### **GitHub OIDC security**

Instead of storing AWS access keys in GitHub Secrets, configure GitHub OIDC.

The GitHub workflow assumes an IAM role using a short-lived identity token.

Restrict the AWS trust policy by:

* GitHub repository.
* Branch or GitHub Environment.
* Deployment environment.
* Specific AWS resources.

For example, production should only allow the approved GitHub production environment to assume its deployment role.

## **11. Banking-specific production safeguards**

These are important senior-engineer interview points.

| Area                | Production approach                           |
| ------------------- | --------------------------------------------- |
| Image security      | Scan dependencies and Docker images           |
| Image integrity     | Immutable tags and image digests              |
| Secrets             | AWS Secrets Manager                           |
| Database migrations | Backward-compatible migrations                |
| Deployment          | Blue/green or controlled rolling deployment   |
| Approval            | Required production reviewers                 |
| Authorization       | Never trust frontend permissions              |
| Monitoring          | CloudWatch, application metrics and alerts    |
| Rollback            | Restore previous known-good release           |
| Audit               | Record who approved and deployed each release |

**A critical banking consideration: database rollback is different from application rollback.**

If a deployment changes the database schema, simply reverting the Docker image may not restore compatibility.

Use expand-and-contract migrations:

1. Add the new database field or table.
2. Deploy code that supports old and new structures.
3. Migrate existing data.
4. Switch application behavior.
5. Remove obsolete structures in a later release.

Never automatically reverse financial ledger transactions or committed business transactions just because an application deployment is rolled back.

## **12. Improvements I would make before production**

The workflow above is a teaching skeleton. These are the changes I would require before approving it for a real banking environment:

1. **Pin GitHub Actions:** Replace action version tags with verified full commit SHAs.
2. **Immutable artifacts:** Enable ECR tag immutability and record image digests, not just Git SHA tags.
3. **Complete release rollback:** Deploy frontend and backend as one coordinated release, not two independent shell operations.
4. **Automatic smoke-test rollback:** Connect application-level health verification to the release rollback controller.
5. **Separate AWS permissions:** Use different least-privilege OIDC roles for each environment.
6. **Security scanning:** Add SAST, dependency scanning, container scanning and secret scanning.
7. **Concurrency protection:** Prevent two production deployments from running simultaneously.
8. **Deployment audit:** Record commit SHA, image digests, task definition revisions, approver and deployment result.
9. **Observability gates:** Check error rate, latency and critical business API health before completing deployment.
10. **Disaster recovery:** Retain known-good images and task definitions for recovery.

One additional issue: the example uses the same ECR image tag across environments. That is intentional. The tag must be immutable, and the digest should be the final deployment identity.

## **13. Interview questions to prepare**

| Interview question                              | What the interviewer tests |
| ----------------------------------------------- | -------------------------- |
| Why use `npm ci` instead of `npm install`?      | Reproducible builds        |
| Why build Docker images only once?              | Artifact consistency       |
| Why use GitHub OIDC?                            | Cloud security             |
| How does manual approval work?                  | Release governance         |
| What if staging passes but production fails?    | Rollback                   |
| What if the backend deploys but frontend fails? | Release coordination       |
| How do you deploy database changes?             | Migration strategy         |
| How do you prevent two deployments from racing? | Concurrency                |
| How do you know deployment is successful?       | Observability              |
| How do you handle a compromised Docker image?   | Supply-chain security      |

## **14. Senior-level interview answer**

"I would implement GitHub Actions with separate CI and CD stages.

On pull requests, CI would install dependencies using npm ci, run linting, type checks, unit and integration tests, security scans and production builds.

After merging into main, I would build frontend and backend Docker images, scan them, publish them to AWS ECR and identify them by immutable image digests.

The same images would be promoted through Development, Staging and Production. Development would deploy automatically, staging would undergo integration and UAT testing, and production would require authorized manual approval through GitHub Environments.

For AWS authentication, I would use GitHub OIDC with separate least-privilege IAM roles. ECS Fargate would host the application, with blue/green deployment, load balancer health checks and CloudWatch alarms.

If deployment verification fails, I would restore the complete previous application release, including both frontend and backend. Database changes would use backward-compatible migrations.

Finally, I would maintain deployment audit logs, monitor application metrics and provide a controlled rollback mechanism."

## **Next practical exercise**

**Scenario: Production deployment failure during a banking transaction**

Your new release is deployed to 50% of production traffic.

* 50% of users receive the new frontend.
* 50% still receive the old frontend.
* The new backend has a changed API response structure.
* Some transactions are failing.
* A few transactions have already committed successfully.
* CloudWatch triggers a deployment alarm.

**How would you design the deployment rollback so that you restore application availability without duplicating, losing or reversing successfully committed transactions?**

This tests deployment architecture, API backward compatibility, idempotency, distributed transaction safety and production incident management.

# **Senior Banking System Design: Safe Rollback During a Production Transaction Failure**

I would use a **release rollback + backward-compatible API + transaction idempotency + reconciliation** strategy.

The most important principle is:

**Roll back application code, not successfully committed financial transactions.**

A deployment failure does not mean that transactions already committed should be reversed.

Let's walk through the production scenario.

## **1. First, understand the failure**

Assume we have:

**Old frontend**

50% traffic

v1.1.0

**New frontend**

50% traffic

v1.2.0

**Backend v1.2.0**

Changed transaction API response structure

Deployment alarm

**Transaction failures detected**

There are three separate problems:

1. Old frontend may not understand the new backend response.
2. New frontend may have a bug.
3. Some transactions may have committed even though the client received an error or timeout.

The third problem is the most important because a retry could accidentally create another financial transaction.

## **2. Immediate incident response**

My first action would be to stop the rollout.

```plaintext
CloudWatch alarm
      |
      v
Stop traffic shifting
      |
      v
Freeze further deployments
      |
      v
Preserve transaction processing state
      |
      v
Identify healthy application version
      |
      v
Restore compatible release
```

I would:

* Stop shifting traffic to the new release.
* Keep the last known-good release available.
* Check transaction success and failure rates.
* Identify whether failures are caused by the frontend, backend or downstream banking services.
* Preserve logs, traces and transaction IDs.
* Avoid blindly retrying failed transaction requests.

Importantly, stopping a deployment must not terminate already accepted transaction workflows.

## **3. Use backward-compatible API versioning**

The root architectural mistake is deploying a backend response change that breaks the old frontend.

Suppose the old API returns:

```json
{
  "transactionId": "TX101",
  "status": "SUCCESS",
  "amount": 50000
}
```

The new backend returns:

```json
{
  "data": {
    "id": "TX101",
    "state": "COMPLETED",
    "amount": 50000
  }
}
```

The old frontend expects `transactionId` and `status`.

It may fail even though the transaction was successfully processed.

### **Better approach: API compatibility**

During deployment, the backend should support both response contracts.

For example:

```javascript
function mapTransactionResponse(transaction) {
  return {
    transactionId: transaction.id,
    status: transaction.status,

    data: {
      id: transaction.id,
      state: transaction.status,
      amount: transaction.amount
    }
  };
}
```

Now both frontend versions can consume the response.

An even better long-term approach is to use explicit API versions or a compatibility adapter.

```plaintext
Old frontend ──► API v1 ──┐
                          ├──► Transaction Service
New frontend ──► API v2 ──┘
```

Both contracts should be supported until old clients have been retired.

**Interview point:** API compatibility should be designed before deployment, not introduced as an emergency fix.

## **4. Use idempotency keys for financial transactions**

This protects us against duplicate transactions during retries.

Suppose the user initiates a ₹50,000 transfer.

The frontend generates an idempotency key:

```javascript
const idempotencyKey = crypto.randomUUID();

await api.post(
  "/transactions",
  {
    fromAccount: "A101",
    toAccount: "A202",
    amount: 50000
  },
  {
    headers: {
      "Idempotency-Key": idempotencyKey
    }
  }
);
```

The same key must be reused when retrying the same logical transaction.

It must not generate a new key simply because the HTTP request timed out.

### **Backend implementation**

Create a unique index:

```javascript
db.transactions.createIndex(
  {
    customerId: 1,
    idempotencyKey: 1
  },
  {
    unique: true
  }
);
```

Store:

```json
{
  "customerId": "C101",
  "idempotencyKey": "IDEMP-1001",
  "requestHash": "hash-of-normalized-request",
  "transactionId": "TX101",
  "status": "COMPLETED"
}
```

The backend follows this logic:

```javascript
async function createTransfer({
  customerId,
  idempotencyKey,
  request
}) {
  const requestHash = hashRequest(request);

  const existing = await Transaction.findOne({
    customerId,
    idempotencyKey
  });

  if (existing) {
    if (existing.requestHash !== requestHash) {
      throw new Error("IDEMPOTENCY_KEY_REUSED");
    }

    return existing;
  }

  return createTransferAtomically({
    customerId,
    idempotencyKey,
    requestHash,
    request
  });
}
```

This is illustrative pseudocode. In production, the lookup, unique-key reservation, ledger writes and transaction state transition must be designed atomically, with duplicate-key races handled explicitly.

The critical outcomes:

| Situation                   | Backend behavior            |
| --------------------------- | --------------------------- |
| First request               | Create transaction          |
| Same key, same payload      | Return existing transaction |
| Same key, different payload | Reject with conflict        |
| Client timeout after commit | Return existing result      |
| Deployment rollback         | Preserve transaction record |

## **5. Separate deployment state from transaction state**

This is an especially important senior-level distinction.

A deployment can fail while a financial transaction succeeds.

These are separate state machines.

**Deployment state**

1. DEPLOYING
2. HEALTH_CHECK_FAILED
3. ROLLING_BACK
4. ROLLED_BACK

**Transaction state**

1. INITIATED
2. AUTHORIZED
3. DEBIT_COMMITTED
4. CREDIT_PENDING
5. COMPLETED

Suppose a debit has committed but the credit is still pending.

Rolling back the application must not erase the transaction or assume the debit never happened.

The transaction workflow must continue independently using durable records and workers.

## **6. Protect committed transactions using a durable transaction workflow**

For a distributed banking transfer, I would use a saga pattern.

Example:

```plaintext
Transfer initiated
       |
       v
Authorization accepted
       |
       v
Debit committed
       |
       v
Credit pending
       |
       +------> Credit succeeds
       |              |
       |              v
       |          Completed
       |
       +------> Definitive credit failure
                      |
                      v
                Compensating refund
                      |
                      v
                   Refunded
```

If the application deployment fails after debit commitment:

* The transaction record remains durable.
* A worker continues processing the pending credit.
* Duplicate events are handled idempotently.
* The old application version can still query the transaction status.
* If credit definitively fails, a compensating ledger entry is created.

Never delete the original debit.

Never reverse a successful transaction merely because deployment failed.

A compensation is a new, auditable business operation.

## **7. Handle unknown transaction outcomes**

This is a common banking interview trap.

Consider:

1. User submits transfer.
2. Backend commits debit.
3. Backend crashes before responding.
4. Frontend receives a timeout.
5. Deployment rollback begins.
6. User retries.

The frontend cannot conclude that the transfer failed.

I would provide a transaction-status API:

```http
GET /api/transactions/TX101
```

The response:

```json
{
  "transactionId": "TX101",
  "status": "COMPLETED",
  "amount": 50000
}
```

If the client doesn't know the transaction ID because the initial response was lost, it can retry the original POST with the original idempotency key, and the backend returns the existing transaction.

The transaction-status API should remain compatible with both frontend versions.

## **8. Execute a safe production rollback**

I would use blue/green deployment with a release manifest.

For example:

```json
{
  "releaseId": "release-102",
  "frontend": "frontend@sha256:abc123",
  "backend": "backend@sha256:def456",
  "apiContract": "v2"
}
```

The previous release:

```json
{
  "releaseId": "release-101",
  "frontend": "frontend@sha256:111111",
  "backend": "backend@sha256:222222",
  "apiContract": "v1"
}
```

The release controller stores the previous known-good configuration.

On failure:

1. Stop further traffic shifting.
2. Restore the previous frontend and backend task definitions.
3. Route traffic to the previous healthy target group.
4. Verify application health.
5. Verify transaction-processing health separately.
6. Continue durable pending transaction workflows.
7. Reconcile transactions with unknown outcomes.

The release rollback should restore the application pair, not just the frontend or backend independently.

For ECS, configure blue/green deployment with CloudWatch alarms and automatic rollback. The release controller should also retain the prior task definition ARNs and verify both services after restoration.

## **9. React frontend handling**

The React application should not automatically resubmit a financial transaction when it encounters a network error.

Instead, distinguish three outcomes:

```javascript
async function submitTransfer(payload, idempotencyKey) {
  try {
    const response = await api.post(
      "/transactions",
      payload,
      {
        headers: {
          "Idempotency-Key": idempotencyKey
        }
      }
    );

    return {
      type: "SUCCESS",
      data: response.data
    };

  } catch (error) {
    if (!error.response) {
      return {
        type: "UNKNOWN",
        message: "Checking transaction status"
      };
    }

    if (error.response.status >= 500) {
      return {
        type: "UNKNOWN",
        message: "Transaction outcome is being verified"
      };
    }

    return {
      type: "FAILED",
      message: error.response.data.message
    };
  }
}
```

The frontend should then:

* Preserve the original idempotency key.
* Query transaction status.
* Show a pending/verification state when the result is unknown.
* Avoid generating a second transaction request with a new key.
* Display the authoritative server result when available.

The idempotency key must survive the retry workflow, including navigation or browser refresh if the application supports resuming the transaction.

It should be associated with the logical transfer, not generated anew for every HTTP attempt.

## **10. Production incident decision table**

| Problem                       | Correct action                    |
| ----------------------------- | --------------------------------- |
| New frontend broken           | Restore previous frontend         |
| New backend incompatible      | Restore compatible backend        |
| Both services unhealthy       | Restore complete previous release |
| Debit already committed       | Preserve debit                    |
| Credit pending                | Continue saga processing          |
| Request timed out             | Reconcile by idempotency key      |
| Duplicate retry               | Return existing transaction       |
| Credit definitively failed    | Create compensating ledger entry  |
| Unknown external bank outcome | Reconcile with external system    |

## **11. Monitoring and automatic rollback conditions**

I would monitor more than deployment health.

**Production release gates**

Transaction error rate

Critical

API p95 / p99 latency

Monitor

Duplicate transaction attempts

Critical

Pending transaction age

Monitor

Ledger reconciliation mismatches

Critical

Thresholds should be defined against historical baselines and business SLOs, not arbitrary universal percentages.

A deployment rollback should not automatically stop transaction workers or roll back durable business state.

## **12. Senior-level interview answer**

"I would separate application deployment from financial transaction processing.

First, I would stop the traffic rollout and restore the previous known-good frontend and backend release using blue/green deployment. I would ensure that the backend maintains backward-compatible API contracts so old frontend versions can continue operating safely.

For financial transactions, I would implement idempotency keys with database-level uniqueness and durable transaction state. If a request times out after a debit commits, retrying with the same idempotency key must return the existing transaction rather than creating another debit.

I would use a saga or durable transaction state machine for distributed transfers, ensuring that pending credits continue independently of application deployment. If a transfer definitively fails, I would create a compensating ledger entry rather than deleting or reversing historical entries.

Finally, I would reconcile unknown transaction outcomes, monitor ledger consistency, and retain complete audit logs.

My key design principle is that application rollback restores software availability, while transaction correctness is maintained through durable state, idempotency and reconciliation."

## **Next senior-level challenge**

**Scenario: Database migration is incompatible with the previous application version**

You deploy backend v2, which changes the customer database schema:

* `customerName` is replaced with `fullName`.
* New backend writes only `fullName`.
* Old backend still reads `customerName`.
* Production deployment fails.
* You must roll back to backend v1.
* Some customers have already been updated by v2.

**How would you design a zero-downtime database migration that allows v1 and v2 to run simultaneously and makes rollback safe?**

This tests expand-and-contract migrations, dual writes, backfills, schema compatibility, data consistency and deployment sequencing.

# **Senior System Design: Zero-Downtime Database Migration with Safe Rollback**

I would use the **Expand → Migrate → Switch → Contract** strategy.

The key principle is:

**Never remove or rename a database field while an older application version still depends on it.**

In this scenario, backend v1 reads `customerName`, while backend v2 expects `fullName`. We need both versions to work simultaneously during deployment and rollback.

## **1. Understand the problem**

Initial database:

```json
{
  "_id": "C101",
  "customerName": "Rahul Sharma"
}
```

Backend v1:

```javascript
const customer = await Customer.findById(customerId);

return customer.customerName;
```

Backend v2:

```javascript
const customer = await Customer.findById(customerId);

return customer.fullName;
```

If v2 writes only `fullName`, v1 cannot read the updated customer name.

**Backend v1**

Reads and writes customerName

**Backend v2**

Reads and writes fullName

**Shared MongoDB database**

Both application versions must remain compatible.

The solution is to maintain compatibility at the database and application layers.

## **2. Phase 1: Expand the database schema**

First, add `fullName` without removing `customerName`.

Database:

```json
{
  "_id": "C101",
  "customerName": "Rahul Sharma",
  "fullName": null
}
```

Now the schema supports both fields.

Update the Mongoose model:

```javascript
const CustomerSchema = new mongoose.Schema({
  customerName: {
    type: String
  },

  fullName: {
    type: String
  }
});
```

At this stage:

* Backend v1 continues working.
* Backend v2 can be deployed without requiring immediate removal of the old field.
* Existing records remain valid.

This is called an **expand migration**.

## **3. Phase 2: Deploy a compatibility version**

Before deploying backend v2, I would introduce a compatibility layer.

The compatibility layer understands both field names.

For example:

```javascript
function getCustomerName(customer) {
  return customer.fullName ??
         customer.customerName;
}
```

For writes, during the transition, maintain both fields:

```javascript
async function updateCustomerName(
  customerId,
  name
) {
  return Customer.updateOne(
    { _id: customerId },
    {
      $set: {
        customerName: name,
        fullName: name
      }
    }
  );
}
```

Now both v1 and v2 can read the same customer name.

Compatibility achieved

| Application           | Reads          | Writes                |
| --------------------- | -------------- | --------------------- |
| Backend v1            | `customerName` | `customerName`        |
| Compatibility backend | Both           | Both                  |
| Backend v2            | `fullName`     | Both during migration |

One important detail: I would not let independently deployed services casually dual-write these fields without a clear ownership and concurrency strategy. The compatibility write should be centralized in the customer service or a shared persistence layer.

## **4. Phase 3: Backfill existing records**

Now existing customers need their `fullName` populated.

A background migration job can process records in batches.

```javascript
async function backfillCustomerNames() {
  const batchSize = 500;
  let lastId = null;

  while (true) {
    const filter = lastId
      ? { _id: { $gt: lastId } }
      : {};

    const customers = await Customer.find(filter)
      .sort({ _id: 1 })
      .limit(batchSize)
      .lean();

    if (customers.length === 0) break;

    const operations = customers
      .filter(customer => !customer.fullName)
      .map(customer => ({
        updateOne: {
          filter: {
            _id: customer._id,
            fullName: { $in: [null, ""] },
            customerName: customer.customerName
          },
          update: {
            $set: {
              fullName: customer.customerName
            }
          }
        }
      }));

    if (operations.length) {
      await Customer.bulkWrite(operations);
    }

    lastId = customers[customers.length - 1]._id;
  }
}
```

Why use conditional updates?

Imagine the migration reads:

```plaintext
customerName = Rahul Sharma
```

Meanwhile, a user changes the name to:

```plaintext
Rahul Mehta
```

If the migration blindly writes its older value, it could overwrite the latest update.

The conditional filter prevents that stale backfill from overwriting a changed source value.

For high-volume systems, I would also use:

* Batch processing.
* Rate limiting.
* Progress checkpoints.
* Retry handling.
* Migration metrics.
* Dead-letter handling for problematic records.

## **5. Phase 4: Validate data consistency**

Before switching application reads to `fullName`, verify that the migration is complete.

Example MongoDB check:

```javascript
db.customers.countDocuments({
  $or: [
    { fullName: null },
    { fullName: { $exists: false } },
    { fullName: "" }
  ]
});
```

Also compare the two fields:

```javascript
db.customers.countDocuments({
  $expr: {
    $ne: ["$customerName", "$fullName"]
  }
});
```

The second query is useful only if the fields are expected to remain identical and both are populated.

I would not rely on a single count alone. Also validate:

* Records modified during backfill.
* Records with missing or invalid names.
* Concurrent updates.
* Application error rates.
* Data reconciliation results.

## **6. Phase 5: Switch backend reads to fullName**

Once backfill and consistency checks pass, backend v2 can use `fullName` as its primary field.

```javascript
async function getCustomer(customerId) {
  const customer = await Customer.findById(
    customerId
  );

  return {
    id: customer._id,
    fullName: customer.fullName
  };
}
```

But I would keep dual writes for a rollback window.

This is important because backend v1 may still need `customerName` if we have to roll back.

**Migration state**

1. **Expand**

   Add fullName; preserve customerName.
2. **Compatibility**

   Support both fields and both application versions.
3. **Backfill**

   Populate fullName for existing records.
4. **Validate**

   Verify consistency and completeness.
5. **Switch**

   Make fullName the primary read field.
6. **Contract**

   Remove customerName only after rollback is no longer required.

## **7. What happens if backend v2 fails?**

This is the main scenario in your question.

Suppose:

```plaintext
Customer C101
customerName = Rahul Mehta
fullName     = Rahul Mehta

Customer C102
customerName = Priya Sharma
fullName     = Priya Sharma
```

Backend v2 has already updated some customers.

Now production deployment fails.

Because we maintained both fields, backend v1 can be restored without losing those updates.

```plaintext
Backend v2 failure
       |
       v
Stop deployment
       |
       v
Restore backend v1
       |
       v
Read customerName
       |
       v
Continue processing
```

We do not need to reverse the data migration.

This is the major benefit of expand-and-contract.

**Application rollback does not require database rollback.**

A database rollback can be dangerous if new data has already been written and there is no safe reverse transformation.

## **8. The difficult case: Concurrent writes from v1 and v2**

Now let's make this more realistic.

Two application versions are running simultaneously.

* v1 updates `customerName`.
* v2 updates `fullName`.
* Both update the same customer.
* Their writes happen concurrently.

This can produce inconsistent data.

For example:

```plaintext
Initial:
customerName = Rahul Sharma
fullName     = Rahul Sharma

v1 writes:
customerName = Rahul Mehta

v2 writes:
fullName = Rahul Patil
```

Final result:

```plaintext
customerName = Rahul Mehta
fullName     = Rahul Patil
```

Which value is correct?

This is a data consistency problem.

### **My solution: Centralize writes and use optimistic concurrency control**

I would require all customer updates to go through one authoritative Customer Service.

Add a version field:

```json
{
  "_id": "C101",
  "customerName": "Rahul Sharma",
  "fullName": "Rahul Sharma",
  "version": 10
}
```

Use atomic conditional updates:

```javascript
async function updateCustomerName({
  customerId,
  expectedVersion,
  newName
}) {
  const updated = await Customer.findOneAndUpdate(
    {
      _id: customerId,
      version: expectedVersion
    },
    {
      $set: {
        customerName: newName,
        fullName: newName
      },
      $inc: {
        version: 1
      }
    },
    {
      new: true,
      runValidators: true
    }
  );

  if (!updated) {
    throw new Error("VERSION_CONFLICT");
  }

  return updated;
}
```

Now only one update can succeed against version 10.

The other request receives a conflict and must reload the latest data before retrying with an appropriate expected version.

This prevents the two field values from silently diverging.

In MongoDB, the conditional update is atomic for the single document.

## **9. Phase 6: Contract migration**

Only after all these conditions are satisfied should we remove `customerName`:

* No v1 application instances remain.
* No older consumers read `customerName`.
* No rollback path requires v1.
* Backfill and consistency checks are complete.
* All API clients support the new contract.
* Monitoring confirms that old-field access has stopped.

Then deploy a later release that removes the old field from writes and eventually removes it from the database.

For example:

```javascript
await Customer.updateMany(
  {},
  {
    $unset: {
      customerName: ""
    }
  }
);
```

This should be a separately reviewed migration, not something automatically executed during the initial v2 deployment.

## **10. Complete production deployment sequence**

| Stage                | Backend version            | Database                       |
| -------------------- | -------------------------- | ------------------------------ |
| Initial              | v1                         | customerName                   |
| Expand               | v1                         | customerName + fullName        |
| Compatibility        | v1 + compatibility release | Both fields                    |
| Backfill             | Compatibility release      | Both populated                 |
| Deploy v2            | v1 + v2                    | Both fields                    |
| Rollback if needed   | v1                         | Both fields remain             |
| Successful migration | v2                         | Both fields remain temporarily |
| Contract             | v2 only                    | fullName only                  |

Zero-downtime approach

This assumes the application and migration are designed to support mixed-version operation, and that deployments and database changes are coordinated.

## **11. Senior-level interview answer**

"I would use an expand-and-contract migration rather than renaming the database field directly.

First, I would add `fullName` while retaining `customerName`. I would introduce a compatibility layer that allows both old and new application versions to operate against the same schema.

Next, I would backfill existing records in batches using conditional updates, so concurrent customer updates are not overwritten by stale migration data.

After validating consistency, I would switch the new backend to read `fullName` while maintaining dual writes during the rollback window. I would centralize customer writes and use optimistic concurrency control with a version field to prevent conflicting updates.

If v2 fails, I can safely restore v1 because `customerName` is still populated. I would remove the old field only in a later contract migration, after confirming that no application or consumer depends on it.

My key principle is that application rollback should not require destructive database rollback."

## **12. Next senior-level challenge: Dual-write failure**

**Scenario: Customer update succeeds in one field but fails in the other**

Your compatibility layer performs:

```javascript
await Customer.updateOne(
  { _id: customerId },
  { $set: { customerName: newName } }
);

await Customer.updateOne(
  { _id: customerId },
  { $set: { fullName: newName } }
);
```

Now imagine:

1. The first update succeeds.
2. The application crashes.
3. The second update never executes.
4. Backend v1 and v2 now read different customer names.
5. A user updates the customer again while a repair process is running.

**How would you guarantee consistency between both fields?**

Consider MongoDB transactions, atomic single-document updates, change streams, retry mechanisms, optimistic concurrency, and migration reconciliation.

# **Senior-level solution: Preventing dual-write inconsistency**

My first choice would be to **avoid two separate database writes entirely**.

Both `customerName` and `fullName` belong to the same MongoDB document. MongoDB guarantees atomicity for a single-document update, so I can update both fields in one operation.

## **1. Best solution: Atomic single-document update**

Instead of:

```javascript
await Customer.updateOne(
  { _id: customerId },
  { $set: { customerName: newName } }
);

await Customer.updateOne(
  { _id: customerId },
  { $set: { fullName: newName } }
);
```

Use:

```javascript
await Customer.updateOne(
  { _id: customerId },
  {
    $set: {
      customerName: newName,
      fullName: newName
    }
  }
);
```

Now both fields are updated atomically.

**What happens if the application crashes?**

**Update committed**

Both fields contain the new value.

**Update not committed**

Neither field is changed.

There is no intermediate committed state where only one field is updated.

## **2. Add optimistic concurrency control**

Atomicity alone does not solve concurrent updates.

Consider:

* Request A updates the name to Rahul Mehta.
* Request B updates the name to Rahul Patil.
* Both requests read version 10.

I would use a version field.

```json
{
  "_id": "C101",
  "customerName": "Rahul Sharma",
  "fullName": "Rahul Sharma",
  "version": 10
}
```

Implementation:

```javascript
async function updateCustomerName({
  customerId,
  expectedVersion,
  newName
}) {
  const result = await Customer.findOneAndUpdate(
    {
      _id: customerId,
      version: expectedVersion
    },
    {
      $set: {
        customerName: newName,
        fullName: newName
      },
      $inc: {
        version: 1
      }
    },
    {
      new: true,
      runValidators: true
    }
  );

  if (!result) {
    throw new Error("VERSION_CONFLICT");
  }

  return result;
}
```

Example:

**Concurrent update**

1. Both requests read version 10.
2. Request A updates both fields and increments version to 11.

   Success
3. Request B tries to update version 10.

   Conflict
4. Request B reloads the latest record and asks the caller to resolve or retry the update.

This prevents stale writes from silently overwriting newer data.

## **3. What if the application crashes after the update?**

There is another distributed-systems issue.

Suppose MongoDB commits the update, but the application crashes before returning the HTTP response.

The client doesn't know whether the update succeeded.

I would introduce an idempotency key for the customer update.

Example request:

```http
PATCH /customers/C101
Idempotency-Key: customer-update-123
```

Request body:

```json
{
  "fullName": "Rahul Mehta",
  "expectedVersion": 10
}
```

The backend should atomically store:

* The idempotency key.
* The request payload hash.
* The customer update.
* The resulting version and response.

These should be committed in one MongoDB transaction if the idempotency record is stored separately from the customer document.

Create a unique index:

```javascript
db.idempotency.createIndex(
  {
    customerId: 1,
    idempotencyKey: 1
  },
  {
    unique: true
  }
);
```

On retry:

* Same key and same payload: return the previous result.
* Same key and different payload: return `409 Conflict`.
* New key: process a new logical update.

This prevents duplicate logical updates when the response is lost.

## **4. Where do MongoDB transactions fit?**

For this particular example, a single-document atomic update is sufficient.

However, suppose the update also needs to modify:

* Customer document.
* Audit log.
* Idempotency record.
* Customer profile history.

These are multiple documents.

I would use a MongoDB transaction:

```javascript
const session = await mongoose.startSession();

try {
  await session.withTransaction(async () => {
    const customer = await Customer.findOneAndUpdate(
      {
        _id: customerId,
        version: expectedVersion
      },
      {
        $set: {
          customerName: newName,
          fullName: newName
        },
        $inc: {
          version: 1
        }
      },
      {
        new: true,
        session,
        runValidators: true
      }
    );

    if (!customer) {
      throw new Error("VERSION_CONFLICT");
    }

    await AuditLog.create(
      [{
        customerId,
        action: "CUSTOMER_NAME_UPDATED",
        version: customer.version
      }],
      { session }
    );

    // Insert the idempotency result here too.
  });
} finally {
  await session.endSession();
}
```

A transaction ensures the related database changes commit together or roll back together.

MongoDB transactions require a supported deployment, such as a replica set or sharded cluster.

## **5. What about Change Streams?**

Change Streams are useful for detecting and repairing inconsistencies, but they should not be the primary consistency mechanism.

I would use them for:

* Monitoring customer updates.
* Triggering downstream cache invalidation.
* Updating search indexes.
* Detecting legacy records.
* Supporting reconciliation.

For example:

```javascript
const stream = Customer.watch();

stream.on("change", async (change) => {
  if (change.operationType === "update") {
    // Trigger downstream processing.
    // Use document version to reject stale events.
  }
});
```

Important: Change Streams are asynchronous. They cannot guarantee that v1 and v2 see consistent values immediately after a write.

Use durable resume tokens, retry handling, and reconciliation to recover from missed processing.

## **6. What if a repair process is running concurrently?**

This is the trickiest part.

Suppose:

```plaintext
Initial:
customerName = Rahul Sharma
fullName     = Rahul Sharma
version      = 10
```

A repair process reads the document and decides to synchronize `fullName`.

Meanwhile, the user updates the name to Rahul Mehta, creating version 11.

The repair process must not overwrite version 11 using its stale version 10 data.

Use a conditional update:

```javascript
await Customer.updateOne(
  {
    _id: customerId,
    version: 10
  },
  {
    $set: {
      fullName: "Rahul Sharma"
    }
  }
);
```

Since the current version is 11, the repair updates zero documents.

The repair process must reload the latest document and determine the correct canonical value before trying again.

**Important design decision:** During migration, define one authoritative source of truth. For example, all customer-name changes go through the Customer Service, which writes both fields atomically. A repair job must never guess which field is correct when they differ.

## **7. Complete architecture**

**React / API Client**

Idempotency key + expected version

**Customer Service**

Validation + idempotency + authorization

**MongoDB atomic update / transaction**

**customerName**

**fullName**

Both fields and version updated atomically.

**Change Streams + Reconciliation**

Asynchronous monitoring and repair

## **8. Interview-ready answer**

"I would first eliminate the dual-write problem by updating both fields in a single MongoDB document operation. MongoDB guarantees single-document atomicity, so both fields are committed together.

I would add optimistic concurrency control using a version field to prevent stale concurrent updates. For operations involving multiple documents, such as customer updates, audit logs and idempotency records, I would use MongoDB transactions.

I would also use idempotency keys to handle unknown outcomes when the database commits but the API response is lost.

Change Streams would support downstream synchronization and monitoring, while a reconciliation process would detect and repair legacy inconsistencies. The repair process would use version-based conditional updates so it could never overwrite a newer customer update.

Most importantly, I would maintain one authoritative source of truth and centralize writes rather than allowing multiple application versions to independently synchronize fields."

## **Next challenge: Out-of-order events during migration**

**Scenario: Change Stream events arrive out of order**

Your system publishes customer updates to Kafka.

1. Customer name changes to Rahul Mehta, version 11.
2. Customer name changes to Rahul Patil, version 12.
3. Kafka consumer receives version 12 first.
4. Consumer updates its read model to Rahul Patil.
5. Version 11 arrives afterward.
6. Consumer overwrites the read model with Rahul Mehta.

**How would you guarantee that stale events never overwrite newer customer data?**

Consider event versioning, idempotent consumers, conditional database updates, Kafka partition keys, duplicate delivery and replay.
