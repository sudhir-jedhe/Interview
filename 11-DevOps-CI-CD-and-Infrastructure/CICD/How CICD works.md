# **How a CI/CD pipeline works — real React application example**

Your explanation is a good foundation for a senior developer interview. Let's make it more technically accurate and connect every step to an actual React login bug fix.

**Scenario:** A user reports that the Login button keeps spinning even after the login API returns a successful response. You fix the issue and need to release it safely.

## **1. Understand the complete workflow**

**Developer changes code**

Fix login bug → run local tests

**Git commit and push**

Feature branch → GitHub

**Pull Request**

Review, CI checks, approval

**CI pipeline**

1

Checkout source code

2

Install dependencies

3

Run ESLint

4

Run unit and integration tests

5

Build production application

6

Build and scan Docker image

**Publish immutable artifact**

Docker registry: ECR / Docker Hub / ACR

**CD pipeline**

**Deploy to QA**

Smoke tests and acceptance tests

**Production approval / release gate**

**Deploy to Production**

Promote the same tested artifact

**Monitor production**

Logs, metrics, alerts and rollback

## **2. What happens at each stage?**

| Stage             | Tool                        | What happens                       |
| ----------------- | --------------------------- | ---------------------------------- |
| Source control    | Git + GitHub                | Developer pushes code              |
| Code review       | GitHub PR                   | Team reviews changes               |
| CI trigger        | GitHub Actions              | Workflow starts                    |
| Checkout          | `actions/checkout`          | Gets source code                   |
| Dependencies      | `npm ci`                    | Installs locked dependencies       |
| Code quality      | ESLint                      | Finds code issues                  |
| Unit tests        | Jest / Vitest               | Tests individual units             |
| Integration tests | Testing Library / API tests | Tests connected components         |
| Build             | Vite                        | Generates optimized frontend files |
| Containerization  | Docker                      | Packages application               |
| Registry          | AWS ECR                     | Stores versioned image             |
| QA                | ECS / test environment      | Runs application                   |
| Smoke tests       | Playwright / curl           | Verifies critical functionality    |
| Production        | ECS / hosting platform      | Releases application               |
| Monitoring        | CloudWatch                  | Tracks production health           |

## **3. Example: Fix the React login bug**

Suppose the existing component has this problem:

```javascript
async function handleLogin() {
  setLoading(true);

  const response = await loginApi(credentials);

  if (response.ok) {
    navigate("/dashboard");
  }

  // Bug: loading never resets on failure
}
```

Fix it:

```javascript
async function handleLogin() {
  setLoading(true);
  setError("");

  try {
    const response = await loginApi(credentials);

    if (!response.ok) {
      throw new Error("Login failed");
    }

    navigate("/dashboard");
  } catch (error) {
    setError(error.message);
  } finally {
    setLoading(false);
  }
}
```

Now add tests:

```javascript
it("stops loading after successful login", async () => {
  loginApi.mockResolvedValue({ ok: true });

  render(<Login />);

  await user.click(screen.getByRole("button", { name: /login/i }));

  expect(screen.getByRole("button", { name: /login/i })).not.toBeDisabled();
});
```

The test verifies the behavior you intended to fix.

## **4. Example GitHub Actions CI workflow**

Create:

`.github/workflows/ci.yml`

```yaml
name: React CI

on:
  pull_request:
    branches: [main]

  push:
    branches: [main]

jobs:
  build-and-test:
    runs-on: ubuntu-latest

    steps:
      # 1. Download source code
      - name: Checkout
        uses: actions/checkout@v4

      # 2. Install Node.js
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      # 3. Install dependencies
      - name: Install dependencies
        run: npm ci

      # 4. Check code quality
      - name: ESLint
        run: npm run lint

      # 5. Run unit tests
      - name: Unit tests
        run: npm test -- --run

      # 6. Build React application
      - name: Production build
        run: npm run build

      # 7. Upload build output
      - name: Upload build artifact
        uses: actions/upload-artifact@v4
        with:
          name: react-build
          path: dist/
```

Notice two important things:

- The workflow runs on pull requests, so problems are detected before merging.
- It runs again on pushes to `main`, allowing the merged code to be packaged for release.

## **5. How does Docker package the React application?**

One important correction to the original explanation:

A React application built with Vite produces static files. It does not necessarily need Node.js running in production.

You can use Node.js to build the application and Nginx to serve the resulting files.

Example `Dockerfile`:

```dockerfile
# Build stage
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build

# Production stage
FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

Build the image:

```bash
docker build -t react-login:v1 .
```

Run locally:

```bash
docker run --rm -p 8080:80 react-login:v1
```

Open:

```plaintext
http://localhost:8080
```

For a React SPA, configure Nginx to fall back to index.html for client-side routes. Also configure API routing, cache headers and runtime configuration appropriately.

## **6. Why do we push the Docker image to a registry?**

For example:

```bash
docker tag react-login:v1 \
  123456789012.dkr.ecr.ap-south-1.amazonaws.com/react-login:v1

docker push \
  123456789012.dkr.ecr.ap-south-1.amazonaws.com/react-login:v1
```

The registry stores the image so deployment environments can pull it.

A better production tagging strategy uses the Git commit SHA:

```plaintext
react-login:a81c93f
```

Even better, record the image digest:

```plaintext
react-login@sha256:abc123...
```

The digest identifies the exact image content.

## **7. How do we promote the same image from QA to Production?**

**Docker registry**

# **Image A**

react-login:a81c93f

**QA**

Tests passed

Image A

**Production**

Released

Image A

**Same image digest in both environments**

This is called **artifact promotion**.

The correct approach is:

1. Build the Docker image once.
2. Push it to the registry.
3. Deploy that image to QA.
4. Run tests.
5. Approve the release.
6. Deploy the exact same image digest to Production.

Do not rebuild the image separately for QA and Production.

However, environment-specific configuration, such as API URLs, should be injected at runtime or through a deliberate configuration mechanism. This is particularly important for frontend applications: Vite environment variables are normally embedded at build time.

## **8. What happens if QA deployment fails?**

The pipeline should stop before Production.

```plaintext
Build image
    |
    v
Deploy QA
    |
    v
Run smoke tests
    |
    +---- PASS ----> Production approval
    |                      |
    |                      v
    |                 Deploy Production
    |
    +---- FAIL ----> Stop deployment
                           |
                           v
                     Notify developers
```

Example smoke test:

```bash
curl --fail --retry 5 --retry-delay 3 \
  https://qa.example.com/health
```

For a React application, also test:

- Login page loads.
- Static assets return successfully.
- Login API responds.
- Authentication works.
- Dashboard loads after login.

A successful HTTP response alone does not prove the login flow works.

## **9. Important senior-level corrections**

Your original explanation is mostly correct, but these distinctions matter in interviews:

| Original statement                     | More accurate explanation                                               |
| -------------------------------------- | ----------------------------------------------------------------------- |
| Pipeline starts after PR merge         | CI normally starts on PR creation and updates; CD may start after merge |
| Release version is created before CI   | A release tag can trigger a pipeline, but isn't required                |
| Docker packages Node.js and React      | Depends on architecture; React static files can be served by Nginx      |
| Every React app needs Docker           | No. S3 + CloudFront, Vercel and Netlify can host static builds directly |
| QA and Production use the same image   | Correct when the same immutable image digest is promoted                |
| Build success means deployment success | No. Deployment health checks and smoke tests are also required          |
| Rollback means redeploy old code       | Restore the previous known-good artifact and compatible configuration   |

Also distinguish:

- **Continuous Integration:** Frequently integrate changes and automatically validate them.
- **Continuous Delivery:** Keep changes ready for release, typically with a production approval step.
- **Continuous Deployment:** Automatically release every change that passes the required checks.

## **10. Interview-ready answer**

You can use this as your final interview response:

> Let's take an example where I fix a login issue in a React application.
>
> First, I make the code changes locally, run tests, commit the changes and push them to a feature branch.
>
> I create a Pull Request. GitHub Actions automatically triggers CI to checkout the code, install dependencies using `npm ci`, run ESLint, execute unit and integration tests, and create a production build.
>
> After successful checks and code review, the PR is merged into the main branch.
>
> The release pipeline builds an immutable Docker image, tags it using the Git commit SHA, and pushes it to a container registry such as AWS ECR.
>
> The same image is deployed to QA, where we execute smoke tests and integration tests.
>
> Once QA validation and the required production approval are complete, we promote the exact same image digest to Production without rebuilding it.
>
> Finally, we monitor application logs, error rates, latency and infrastructure health. If something goes wrong, we stop the rollout and restore the previous known-good release.
>
> This approach provides consistency across environments, repeatable deployments, faster feedback and safer releases.

## **11. Senior interview follow-up questions**

1. What happens if ESLint passes but unit tests fail?
2. How do you prevent two pipelines from deploying simultaneously?
3. How do you ensure QA and Production use the exact same Docker image?
4. What is the difference between a Docker tag and image digest?
5. How do you inject environment variables into a React application?
6. What happens if deployment succeeds but the application returns HTTP 500?
7. How would you implement blue-green deployment?
8. How would you automatically roll back a failed deployment?
9. How do you secure GitHub Actions secrets?
10. How would you optimize a pipeline that takes 25 minutes?

**The most important senior-level concept:** CI/CD is not simply automating deployment. It is building a reliable path from code change to a tested, traceable, observable production release.

![alt text](image.png)

# **10 Senior CI/CD interview questions — practical answers**

Let's answer these using our React + Node.js + Docker + GitHub Actions + AWS architecture.

## **1. What happens if ESLint passes but unit tests fail?**

**Answer:** The CI pipeline fails, and deployment must not proceed.

ESLint checks code quality and common programming mistakes. Unit tests verify application behavior. Passing one doesn't guarantee the other will pass.

Example:

```yaml
- name: ESLint
  run: npm run lint

- name: Unit tests
  run: npm test -- --run

- name: Build
  run: npm run build
```

If unit tests fail:

- GitHub Actions marks the job as failed.
- The PR quality gate blocks merging if required checks are enabled.
- Deployment jobs depending on this job won't run.
- Developers investigate and fix the failing tests.

```yaml
deploy:
  needs: test
  if: github.ref == 'refs/heads/main'
```

`needs: test` ensures deployment waits for successful tests.

**Senior follow-up:** Should deployment continue if one test fails?

Generally, no. Don't make required tests optional just to get a green pipeline.

## **2. How do you prevent two pipelines from deploying simultaneously?**

**Answer:** Use GitHub Actions concurrency groups.

Imagine two developers merge changes almost simultaneously:

```plaintext
Pipeline A → Deploy version 10
Pipeline B → Deploy version 11
```

Without coordination, both deployments could interfere with each other.

Solution:

```yaml
name: Production Deployment

on:
  push:
    branches: [main]

concurrency:
  group: production-deployment
  cancel-in-progress: false

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - name: Deploy
        run: echo "Deploying application"
```

This prevents concurrent executions in the same concurrency group.

Important:

- `cancel-in-progress: false` avoids cancelling an active deployment.
- GitHub Actions concurrency allows one running and one pending run per group; it is not a guaranteed FIFO deployment queue.
- A newer pending run can replace an older pending run.
- For strict ordering or deployment coordination across different CI systems, use an external deployment lock or release orchestrator.

**Senior follow-up:** What if multiple applications deploy independently?

Use separate groups:

```yaml
concurrency:
  group: production-${{ inputs.application }}
  cancel-in-progress: false
```

## **3. How do you ensure QA and Production use the exact same Docker image?**

**Answer:** Build once and promote the immutable artifact.

Never rebuild the Docker image separately for QA and Production.

**Build Docker image once**

Commit SHA: a81c93f

**Push to ECR**

Image digest: sha256:abc123...

**QA**

Passed

Same digest

**Production**

Released

Same digest

Build:

```bash
docker build -t financial-api:a81c93f .

docker push \
  123456789012.dkr.ecr.ap-south-1.amazonaws.com/financial-api:a81c93f
```

Inspect the digest:

```bash
docker inspect \
  123456789012.dkr.ecr.ap-south-1.amazonaws.com/financial-api:a81c93f
```

In deployment configuration, use the actual registry digest:

```plaintext
123456789012.dkr.ecr.ap-south-1.amazonaws.com/financial-api@sha256:abc123...
```

Deploy that same digest to QA and Production.

**Why is this important?**

It eliminates differences caused by rebuilding with different dependencies, base images or build environments.

## **4. What is the difference between a Docker tag and image digest?**

| Docker tag                   | Image digest                               |
| ---------------------------- | ------------------------------------------ |
| Human-readable identifier    | Content-based identifier                   |
| Can be changed or reassigned | Identifies exact image content             |
| Example: `api:v1.0`          | Example: `api@sha256:abc123...`            |
| Useful for release naming    | Useful for immutable deployment references |

Example:

```bash
docker pull nginx:latest
```

The `latest` tag can point to different image versions over time.

A digest reference:

```bash
docker pull nginx@sha256:abc123...
```

Identifies the specific image manifest.

**Senior recommendation:** Use meaningful release tags for traceability, but deploy using the digest when you need exact artifact identity.

## **5. How do you inject environment variables into a React application?**

This is an important question because React frontend configuration behaves differently from Node.js backend configuration.

### **A. Vite build-time variables**

Create:

`.env.production`

```env
VITE_API_URL=https://api.example.com
```

Access it:

```javascript
const API_URL = import.meta.env.VITE_API_URL;

fetch(`${API_URL}/api/users`);
```

Build:

```bash
npm run build
```

Important: Vite replaces these variables during the build. They become part of the generated frontend files.

**Never put secrets in&#x20;**`VITE_`**&#x20;variables.** Users can inspect the generated JavaScript.

### **B. Runtime configuration**

If you want to promote exactly the same React artifact between QA and Production while changing the API URL, use runtime configuration.

Create `public/config.js`:

```javascript
window.APP_CONFIG = {
  API_URL: "https://qa-api.example.com",
};
```

Load it before your application bundle:

```html
<script src="/config.js"></script>
<script type="module" src="/src/main.jsx"></script>
```

Access:

```javascript
const API_URL = window.APP_CONFIG.API_URL;
```

At deployment time, replace `config.js` with the appropriate environment configuration.

| Environment | API URL                      |
| ----------- | ---------------------------- |
| Development | `http://localhost:3000`      |
| QA          | `https://qa-api.example.com` |
| Production  | `https://api.example.com`    |

This lets the same frontend artifact run in multiple environments.

### **C. Node.js backend environment variables**

```javascript
const port = process.env.PORT || 3000;

const databaseUrl = process.env.DATABASE_URL;
```

For AWS ECS, inject secrets using AWS Secrets Manager or Systems Manager Parameter Store.

## **6. What happens if deployment succeeds but the application returns HTTP 500?**

**Answer:** Deployment success and application health are different things.

A deployment can succeed at the infrastructure level while the application fails at runtime.

Example:

```plaintext
Docker image uploaded       SUCCESS
ECS task started            SUCCESS
Load balancer health check  SUCCESS
User requests API           HTTP 500
```

A basic `/health` endpoint might still return HTTP 200 even though a business endpoint is broken.

### **Investigation steps**

1. Check CloudWatch application logs.
2. Inspect the failed API request and stack trace.
3. Check database connectivity.
4. Check missing environment variables or secrets.
5. Check external service dependencies.
6. Compare the new release with the previous release.
7. Determine whether to roll back or apply a forward fix.

Example:

```javascript
app.use((err, req, res, next) => {
  console.error({
    message: err.message,
    path: req.path,
  });

  res.status(500).json({
    message: "Internal server error",
  });
});
```

Don't expose internal stack traces to clients.

### **Better monitoring**

Monitor:

- HTTP 5xx error rate.
- p95 and p99 latency.
- Database errors.
- Failed login attempts.
- ECS task health.

**Senior insight:** Use both infrastructure health checks and application-level smoke tests. A successful container start does not prove that the business functionality works.

## **7. How would you implement blue-green deployment?**

**Answer:** Maintain two production-capable environments and switch traffic after validating the new version.

[A Deep Dive Into Seamless Blue/Green Deployment Using AWS CodeDeploy | by Avijit Sarkar | Capital One Tech | Medium](https://images.openai.com/static-rsc-4/-L13-vLtQD_m5KURG6VSx9gqp4-qIreWOrUyz9HrErljeAh9DnpqY6CwBJaMda6Fn4HZTv61C-8cm9PuXu5gQnR_22CTpnnc0Nuo_LsPqm6CP3fsI4NqeXQiLLgnDYyTgJXylZfvA3vuabgz29wDZcdWgmX0jjU6r464_Swps3c?purpose=inline)

[medium.com](https://medium.com/capital-one-tech/seamless-blue-green-deployment-using-aws-codedeploy-4c36c0bbeef4?utm_source=chatgpt.com)

Example:

- Blue = current production version `v1`.
- Green = new version `v2`.

Workflow:

```plaintext
                 Load Balancer
                       |
                 Current traffic
                       |
                 Blue environment
                    v1.0
                       |
                 Prepare Green
                    v2.0
                       |
                 Run validation
                       |
                 Switch traffic
                       |
                 Green environment
                    v2.0
```

Implementation using AWS:

1. Create ECS service deployment configuration for blue-green deployment.
2. Configure two ALB target groups.
3. Deploy the new task set into Green.
4. Run health checks and smoke tests.
5. Shift traffic from Blue to Green.
6. Monitor errors and latency.
7. Keep Blue available during the rollback window.
8. Terminate the old task set after successful validation.

AWS CodeDeploy can manage traffic shifting for ECS blue-green deployments.

**Advantages:**

- Reduced downtime.
- Faster rollback.
- Safer releases.

**Challenges:**

- Additional infrastructure cost.
- Database compatibility.
- Session and connection handling.
- Background jobs and duplicate processing.

## **8. How would you automatically roll back a failed deployment?**

**Answer:** Use deployment health checks, CloudWatch alarms and the deployment platform's rollback capability.

Example:

```plaintext
Deploy v2
   |
   v
Run smoke tests
   |
   v
Monitor CloudWatch alarms
   |
   +---- Healthy ----> Continue rollout
   |
   +---- Unhealthy --> Stop rollout
                          |
                          v
                    Restore v1
                          |
                          v
                    Verify recovery
```

### **ECS deployment circuit breaker**

Configure ECS service deployment settings:

```json
{
  "deploymentConfiguration": {
    "deploymentCircuitBreaker": {
      "enable": true,
      "rollback": true
    },
    "maximumPercent": 200,
    "minimumHealthyPercent": 100
  }
}
```

This enables ECS to detect failed deployments and roll back to the last completed deployment when possible.

For blue-green deployments, configure CodeDeploy alarms and automatic rollback.

### **Important database consideration**

Imagine release `v2` adds a new database column.

If you roll back the application to `v1`, the old application should still work with the new database schema.

Use backward-compatible migrations:

1. Add new nullable column.
2. Deploy code that supports old and new structures.
3. Backfill existing data.
4. Move reads and writes to the new column.
5. Remove old structures only in a later release.

This is known as the **expand-and-contract migration pattern**.

## **9. How do you secure GitHub Actions secrets?**

**Answer:** Use short-lived credentials, least privilege and secure secret storage.

### **Recommended approach**

**GitHub Actions**

Workflow requests AWS access

**GitHub OIDC**

Provides identity token

**AWS IAM role**

Validates repository and environment claims

**Temporary AWS credentials**

Limited permissions and lifetime

Example GitHub Actions configuration:

```yaml
permissions:
  contents: read
  id-token: write

steps:
  - uses: actions/checkout@v4

  - name: Configure AWS credentials
    uses: aws-actions/configure-aws-credentials@v4
    with:
      role-to-assume: ${{ secrets.AWS_ROLE_ARN }}
      aws-region: ap-south-1
```

Security best practices:

- Prefer OIDC over permanent AWS access keys.
- Use GitHub environment protection for Production.
- Restrict IAM permissions.
- Never commit secrets to Git.
- Never print secrets in logs.
- Use AWS Secrets Manager for database credentials and application secrets.
- Pin third-party GitHub Actions to reviewed commit SHAs.
- Restrict workflow permissions.
- Protect sensitive deployment branches.

**Senior insight:** GitHub Secrets are not a substitute for a complete secrets-management strategy. The application should retrieve its runtime secrets through an appropriately scoped AWS role.

## **10. How would you optimize a pipeline that takes 25 minutes?**

**Answer:** Measure which stages consume the most time, then optimize parallelism, caching and unnecessary work.

Suppose the pipeline looks like this:

**Current pipeline**

Install dependencies

5 min

ESLint

3 min

Unit tests

8 min

Integration tests

5 min

Build

4 min

**Total**

# **25 min**

### **Optimization 1: Run independent jobs in parallel**

Instead of executing all checks sequentially:

```yaml
jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - run: npm ci
      - run: npm run lint

  unit-tests:
    runs-on: ubuntu-latest
    steps:
      - run: npm ci
      - run: npm test -- --run

  build:
    runs-on: ubuntu-latest
    steps:
      - run: npm ci
      - run: npm run build
```

These jobs can run concurrently.

In a real workflow, include checkout and setup-node in every job, and ensure they use the correct working directory and lockfile.

### **Optimization 2: Cache dependencies**

```yaml
- uses: actions/setup-node@v4
  with:
    node-version: 22
    cache: npm
```

This caches npm's package download cache.

Use `npm ci` for reproducible dependency installation; don't replace it with `npm install` just to improve speed.

### **Optimization 3: Run only affected projects in a monorepo**

If you have 30 React applications, don't test every application for every change.

Use:

- Nx affected commands.
- Turborepo task filtering.
- Workspace dependency graphs.
- Git path filters.

Example:

```bash
npx nx affected -t lint,test,build
```

This runs tasks for affected projects and their relevant dependencies.

### **Optimization 4: Split tests**

Run independent test groups in parallel.

```plaintext
Unit tests
  ├── Authentication tests
  ├── Dashboard tests
  ├── Components tests
  └── Utility tests
```

Avoid unnecessary duplicate setup and test data initialization.

### **Optimization 5: Avoid unnecessary Docker builds**

Build Docker images only when relevant backend files change.

Use multi-stage Docker builds, layer caching and BuildKit.

### **Optimization 6: Use quality gates intelligently**

Run cheap checks early:

```plaintext
Checkout
   |
   v
Lint + Typecheck
   |
   v
Unit tests
   |
   v
Build
   |
   v
Integration tests
   |
   v
Docker build + scan
   |
   v
Deploy
```

The best order depends on actual execution times and dependencies. The objective is to fail early without delaying independent checks unnecessarily.

### **Potential optimized pipeline**

**Illustrative target**

# **10–15 min**

Potential improvement, not a guaranteed result.

Original

**25 minutes**

Optimized target

**10–15 minutes**

Actual performance depends on runner capacity, test dependencies, cache hit rates and deployment requirements.

# **Final senior interview revision**

| Question                    | Key phrase to remember                             |
| --------------------------- | -------------------------------------------------- |
| ESLint passes, tests fail   | Fail the quality gate                              |
| Concurrent deployments      | GitHub Actions concurrency                         |
| Same QA/Production image    | Build once, promote by digest                      |
| Tag vs digest               | Mutable label vs content identity                  |
| React environment variables | Build-time vs runtime configuration                |
| Deployment returns 500      | Deployment success ≠ application health            |
| Blue-green deployment       | Two environments, switch traffic                   |
| Automatic rollback          | Health checks + alarms + rollback                  |
| Secrets security            | OIDC + least privilege + Secrets Manager           |
| 25-minute pipeline          | Parallelism + caching + affected-project detection |

## **One more senior-level point**

A senior developer should be able to explain not just how to deploy, but how to answer these three questions:

1. **What exactly did we deploy?** — Commit SHA, artifact digest and release metadata.
2. **Is the application healthy?** — Smoke tests, logs, metrics and alerts.
3. **Can we recover safely?** — Rollback strategy, compatible database migrations and previous release artifacts.

These three questions demonstrate a production-engineering mindset rather than simply knowing GitHub Actions syntax.
