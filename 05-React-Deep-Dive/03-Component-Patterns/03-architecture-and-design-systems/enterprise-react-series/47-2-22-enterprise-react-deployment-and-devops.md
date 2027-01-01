# **2.22 – Enterprise React Deployment and DevOps**

**Topics:** Production Builds, Environment Variables, Docker, CI/CD, GitHub Actions, Nginx, CDN, Monitoring, Logging, Error Tracking, and Rollback Strategies.

In an enterprise React application, development does not end when the application works locally. The application must be built, tested, deployed, monitored, secured, and recoverable when something goes wrong.

As a senior React developer, you should understand the complete deployment lifecycle and how frontend applications integrate with DevOps infrastructure.

## **1. Enterprise React Deployment Architecture**

A typical production deployment architecture looks like this:

**Developer**

Writes code and pushes changes

**Git Repository – GitHub**

Pull request, review, merge

**CI/CD – GitHub Actions**

Lint → Test → Build → Security checks

**Build Artifact / Docker Image**

Versioned production output

**Deployment Infrastructure**

Nginx / Container Platform / Cloud Hosting

**CDN + Browser**

Static assets delivered to users

**Monitoring and Observability**

Logs, metrics, errors, alerts, rollback

The main objective is to automate the deployment process and reduce manual errors.

## **2. Production Builds in React**

A production build converts development source code into optimized static assets that browsers can efficiently download and execute.

For example, in a Vite React application:

```bash
npm install
npm run build
```

Typical `package.json`:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "test": "vitest run",
    "lint": "eslint ."
  }
}
```

Run the production build:

```bash
npm run build
```

Vite generates a `dist` directory:

```text
dist/
├── index.html
└── assets/
    ├── index-a82f31.js
    ├── index-b92f12.css
    └── dashboard-c71a22.js
```

### **What happens during a production build?**

1. JavaScript and TypeScript transformation.
2. JSX transformation.
3. Code bundling.
4. Minification.
5. Dead-code elimination and tree shaking.
6. CSS processing and optimization.
7. Asset hashing for cache management.
8. Code splitting where configured.
9. Source map generation if enabled.

### **Development vs production**

| Development             | Production                |
| ----------------------- | ------------------------- |
| Fast development server | Optimized static assets   |
| Detailed errors         | Optimized error handling  |
| Source-oriented code    | Minified bundles          |
| Frequent rebuilds       | Versioned build artifacts |
| Local debugging         | Production monitoring     |
| Usually no CDN          | Often CDN-backed          |

### **Important interview question**

**Q: Why should we never deploy the development server in production?**

Because development servers prioritize developer experience rather than production performance, reliability, and security. Production should serve optimized, versioned assets through a production-grade web server or hosting platform.

## **3. Environment Variables in React**

Environment variables allow us to configure application behavior for different environments.

For example:

- Development: local API.
- Testing: test API.
- Staging: staging API.
- Production: production API.

### **Vite environment variables**

`.env.development`:

```text
VITE_API_BASE_URL=http://localhost:5000/api
VITE_APP_ENV=development
```

`.env.production`:

```text
VITE_API_BASE_URL=https://api.example.com
VITE_APP_ENV=production
```

Access them in React:

```js
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

async function getUsers() {
  const response = await fetch(`${API_BASE_URL}/users`);

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return response.json();
}
```

### **Important environment variable concepts**

| Variable           | Purpose                   |
| ------------------ | ------------------------- |
| `.env`             | Shared default values     |
| `.env.local`       | Local overrides           |
| `.env.development` | Development configuration |
| `.env.production`  | Production configuration  |
| `.env.test`        | Test configuration        |

### **Critical security point**

Frontend environment variables are not secrets.

For example:

```text
VITE_API_KEY=secret123
```

This is unsafe if the value is sensitive.

Vite replaces `import.meta.env` references during the build. Exposed values can be discovered in the generated JavaScript bundle.

**Never expose:**

- Database passwords.
- Private API keys.
- Cloud credentials.
- JWT signing secrets.
- Third-party service secrets.

Keep sensitive credentials on the backend.

### **Important deployment consideration**

A React application built with Vite generally receives environment variables at build time.

That means:

```bash
npm run build
```

creates assets containing the configured values.

If you deploy the same build artifact to staging and production, changing the server's environment variables alone will not change those already embedded values.

For runtime configuration, use a public configuration endpoint or generated configuration file.

Example `public/config.js`:

```js
window.APP_CONFIG = {
  API_BASE_URL: "https://api.example.com",
};
```

Consume it in React:

```js
const API_BASE_URL = window.APP_CONFIG.API_BASE_URL;
```

The deployment process can generate this file for each environment without rebuilding the application.

Only put public configuration in this file.

## **4. Docker for React Applications**

Docker packages an application and its runtime dependencies into a portable container image.

It helps ensure consistent behavior across development, testing, and production environments.

### **Why Docker?**

Imagine your React application works on a developer's laptop but fails on the production server due to different Node.js versions or dependencies.

Docker helps standardize the environment.

### **Multi-stage Dockerfile**

For a Vite React application:

```text
# Stage 1: Build React application
FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build

# Stage 2: Serve production assets
FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

### **Understanding the Dockerfile**

| Instruction | Purpose                           |
| ----------- | --------------------------------- |
| `FROM`      | Selects base image                |
| `WORKDIR`   | Sets working directory            |
| `COPY`      | Copies files into container       |
| `RUN`       | Executes build-time commands      |
| `npm ci`    | Installs locked dependencies      |
| `EXPOSE`    | Documents intended container port |
| `CMD`       | Defines default startup command   |

### **Build and run Docker image**

```text
docker build -t react-enterprise-app .

docker run -d \
  -p 8080:80 \
  --name react-app \
  react-enterprise-app
```

Open:

```text
http://localhost:8080
```

### **Docker best practices**

1. Use multi-stage builds.
2. Use `npm ci` instead of `npm install` in reproducible CI builds.
3. Use lightweight, trusted base images.
4. Pin image versions and manage updates.
5. Add `.dockerignore`.
6. Avoid copying `.env` files containing secrets.
7. Run containers as non-root where practical.
8. Scan container images for vulnerabilities.
9. Keep images immutable and versioned.

Example `.dockerignore`:

```text
node_modules
dist
.git
.env
.env.*
coverage
```

**Senior-level point:** Docker does not automatically make an application secure or highly available. It provides packaging and runtime isolation; infrastructure orchestration and security configuration are separate concerns.

## **5. CI/CD Pipeline**

CI/CD stands for Continuous Integration and Continuous Delivery/Deployment.

### **Continuous Integration (CI)**

Whenever a developer pushes code or creates a pull request, automated checks run.

Typical steps:

1. Install dependencies.
2. Run ESLint.
3. Run unit tests.
4. Run integration tests.
5. Generate production build.
6. Run security and dependency checks.

### **Continuous Delivery**

The application is automatically prepared and validated for deployment, but production release may require manual approval.

### **Continuous Deployment**

Every change that passes the required pipeline is automatically deployed to production.

### **CI/CD flow**

**1**

**Developer pushes code**

Feature branch or pull request

**2**

**Install dependencies**

npm ci

**3**

**Quality checks**

ESLint, TypeScript, tests

**4**

**Build application**

npm run build

**5**

**Create artifact**

Versioned build or Docker image

**6**

**Deploy**

Staging or production

**7**

**Verify deployment**

Health checks and smoke tests

**8**

**Monitor**

Errors, performance, availability

### **Why CI/CD is important**

- Reduces manual deployment errors.
- Improves release frequency.
- Detects bugs early.
- Enforces consistent quality checks.
- Supports repeatable deployments.
- Makes rollback easier.

## **6. GitHub Actions for React CI/CD**

GitHub Actions automates workflows directly inside a GitHub repository.

Create:

`.github/workflows/react-ci.yml`

```yaml
name: React CI Pipeline

on:
  pull_request:
    branches: [main]
  push:
    branches: [main]

jobs:
  build-and-test:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Run lint
        run: npm run lint

      - name: Run tests
        run: npm run test

      - name: Build application
        run: npm run build
```

### **What happens here?**

| Step            | Explanation                        |
| --------------- | ---------------------------------- |
| `on`            | Defines workflow triggers          |
| `jobs`          | Defines jobs to execute            |
| `runs-on`       | Selects runner environment         |
| `checkout`      | Downloads repository code          |
| `setup-node`    | Configures Node.js                 |
| `npm ci`        | Installs exact locked dependencies |
| `npm run lint`  | Checks code quality                |
| `npm run test`  | Runs automated tests               |
| `npm run build` | Creates production output          |

### **GitHub Actions secrets**

Production deployment credentials should be stored in GitHub Actions Secrets or an approved secret manager.

Example:

```text
- name: Deploy application
  env:
    DEPLOY_TOKEN: ${{ secrets.DEPLOY_TOKEN }}
  run: ./scripts/deploy.sh
```

Do not print secrets in logs.

**Senior-level interview question:**

What happens if unit tests pass but the production build fails?

The pipeline must fail and deployment must be blocked. A successful test run does not guarantee that the production build is valid.

## **7. Nginx in React Deployment**

Nginx is a high-performance web server and reverse proxy.

It is commonly used to serve React production assets.

### **Why do we need Nginx?**

React applications using client-side routing need special handling.

For example:

```text
/dashboard
/profile
/settings
```

When users directly open `/dashboard`, Nginx might look for a physical `/dashboard` file.

But React Router handles this route in the browser.

Therefore, Nginx should return `index.html` for application routes that do not match actual static files.

### **Example Nginx configuration**

`nginx.conf`:

```text
server {
    listen 80;

    server_name example.com;

    root /usr/share/nginx/html;

    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    location = /index.html {
        expires -1;
        add_header Cache-Control "no-cache";
    }

    location /api/ {
        proxy_pass https://api.example.com/;

        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### **Important Nginx concepts**

| Feature             | Purpose                            |
| ------------------- | ---------------------------------- |
| Static file serving | Serves JS, CSS, images             |
| Reverse proxy       | Forwards API requests              |
| Load balancing      | Distributes traffic across servers |
| Gzip                | Compresses responses               |
| Caching             | Improves response performance      |
| SSL termination     | Handles HTTPS connections          |
| SPA fallback        | Supports React Router routes       |

**Interview question: Why does refreshing a React Router page return 404?**

Because the web server tries to find a physical file for the route. Configure SPA fallback so unknown application paths return `index.html`, while preserving real static-file and API behavior.

## **8. CDN (Content Delivery Network)**

A CDN distributes static assets across geographically distributed servers.

When a user requests an asset, the CDN can serve it from a nearby edge location instead of always fetching it from the origin server.

[Cloud Networking & CDN Guide - Wasil Zafar](https://images.openai.com/static-rsc-4/VDih2gukcEsRmL--Lh_wyu4I6KJlgnVqnMxuNSqmD6AjShgHJU1N7sAj4St09XzzkaN4XDi7ywhI0RBiROacWkg7awqcbOEaJB3fDPrfGvYI3yf7GfkoA4TUKByFe-xaZ-waqEIcTVE-5M2wfxeOkwkQvh91g2lqYxxrlJqGpq4?purpose=inline)

[wasilzafar.com](https://www.wasilzafar.com/pages/series/cloud-computing/cloud-networking-cdn-guide.html?utm_source=chatgpt.com)

### **Example**

Suppose your application is hosted in Mumbai.

A user from London requests:

```text
https://example.com/assets/app.js
```

Without a CDN, the request may travel to the origin server in Mumbai.

With a CDN, the asset may be served from an edge location closer to London.

### **Benefits**

- Lower latency.
- Faster static asset delivery.
- Reduced origin server load.
- Better global scalability.
- Improved availability for cached assets.
- DDoS mitigation capabilities from suitable CDN providers.

### **CDN caching strategy**

A common enterprise caching approach:

| Resource         | Cache strategy                    |
| ---------------- | --------------------------------- |
| Hashed JS files  | Long-term immutable cache         |
| Hashed CSS files | Long-term immutable cache         |
| Images/fonts     | Long-term cache where versioned   |
| `index.html`     | Revalidate or no-cache            |
| Runtime config   | Short-lived or no-cache           |
| API responses    | Depends on data and authorization |

Example:

```text
Cache-Control: public, max-age=31536000, immutable
```

For hashed static assets.

For `index.html`:

```text
Cache-Control: no-cache
```

This allows browsers to revalidate the HTML and discover newer asset filenames.

**Important:** Do not blindly cache personalized API responses at a shared CDN. Incorrect cache configuration can expose one user's data to another.

## **9. Monitoring in React Applications**

Monitoring helps understand application health and user experience after deployment.

It answers questions such as:

- Is the application available?
- Are users experiencing slow page loads?
- Are API requests failing?
- Are JavaScript errors increasing?
- Is the latest deployment causing performance issues?

### **Types of monitoring**

| Monitoring                 | What it tracks                            |
| -------------------------- | ----------------------------------------- |
| Application monitoring     | Frontend application behavior             |
| Performance monitoring     | Page load and interaction performance     |
| Infrastructure monitoring  | CPU, memory, containers                   |
| Availability monitoring    | Uptime and endpoint health                |
| Real User Monitoring (RUM) | Actual user experience                    |
| Synthetic monitoring       | Automated tests from controlled locations |

### **Core Web Vitals monitoring**

For React applications, monitor:

- LCP – Largest Contentful Paint.
- INP – Interaction to Next Paint.
- CLS – Cumulative Layout Shift.

Current good thresholds:

| Metric | Good          |
| ------ | ------------- |
| LCP    | ≤ 2.5 seconds |
| INP    | ≤ 200 ms      |
| CLS    | ≤ 0.1         |

Use real-user monitoring to understand actual user experience across devices and network conditions.

### **Monitoring tools**

- Google Lighthouse
- Google Analytics
- Datadog
- New Relic
- Grafana
- Prometheus

## **10. Logging in React Applications**

Logging helps developers understand application behavior and investigate production problems.

Example:

```js
console.log("User loaded successfully");
console.error("API request failed");
```

However, relying only on `console.log` is not a good enterprise production logging strategy.

### **Recommended logging levels**

| Level | Purpose                               |
| ----- | ------------------------------------- |
| DEBUG | Detailed diagnostic information       |
| INFO  | Normal application events             |
| WARN  | Unexpected but recoverable situations |
| ERROR | Failed operations and exceptions      |
| FATAL | Critical application failures         |

### **Example structured log**

```js
const logEvent = {
  level: "ERROR",
  message: "Failed to load portfolio",
  timestamp: new Date().toISOString(),
  requestId: "req-12345",
  component: "PortfolioDashboard",
};

console.error(logEvent);
```

In a real application, send approved structured telemetry to a centralized logging service.

### **Enterprise logging best practices**

1. Use consistent structured log formats.
2. Include correlation or request IDs.
3. Avoid logging passwords and authentication tokens.
4. Avoid sensitive personal and financial information.
5. Include environment and release version.
6. Use appropriate log levels.
7. Apply retention and access policies.
8. Avoid excessive logging that affects performance.

**Senior-level point:** Frontend logs are useful for debugging, but the backend should own authoritative audit logs for sensitive business actions such as payments, account changes, and financial transactions.

## **11. Error Tracking in React**

Error tracking helps capture production errors and understand their impact.

For example:

- JavaScript runtime exceptions.
- Failed API operations.
- React component rendering errors.
- Unhandled promise rejections.
- Browser-specific errors.

Common tools include:

- Sentry
- Datadog
- Bugsnag

### **React Error Boundary**

Error boundaries catch errors thrown during rendering and lifecycle methods of descendant components.

```js
import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError() {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error("React rendering error:", error, errorInfo);

    // Send sanitized error details to monitoring service.
  }

  render() {
    if (this.state.hasError) {
      return <h2>Something went wrong.</h2>;
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
```

Usage:

```js
<ErrorBoundary>
  <App />
</ErrorBoundary>
```

### **Important limitation**

Error boundaries do not automatically catch:

- Event handler errors.
- Errors in asynchronous callbacks.
- Errors in timers.
- Errors thrown inside the error boundary itself.
- Server-side rendering errors in the same way as client rendering errors.

Handle these separately and report unhandled promise rejections and other relevant global errors where appropriate.

### **Source maps**

Production JavaScript is often minified:

```js
function a() {
  throw new Error("Failed");
}
```

Source maps allow error tracking tools to map minified stack traces back to original source files and lines.

Best practice:

- Generate source maps where needed.
- Upload them privately to your error monitoring service.
- Avoid publicly exposing source maps if they reveal sensitive source code.
- Associate them with the exact release and build artifact.

## **12. Deployment Strategies**

Enterprise applications should use deployment strategies that minimize downtime and production risk.

### **A. Rolling deployment**

Gradually replace old application instances with new ones.

[The Two Pillars of Software Delivery: Release & Deployment Strategies](https://images.openai.com/static-rsc-4/mhlswxI0oYC83EYHaYAav9tNftsHYRXyXLGs7z38c53GOvJWcwEDPRwkI30hAKVIj8XJyGqiPY5hLicwHE-5gQYUC-t_r5D3EccDESo24hVZ6LfNQw4-imkizae33LGP1_joTlRJKUpXl_THFBFyPYyd3vYVwL3-CItsaGuNpvI?purpose=inline)

[linkedin.com](https://www.linkedin.com/pulse/two-pillars-software-delivery-release-deployment-satya--7zmhc?utm_source=chatgpt.com)

**Advantages:**

- No need to replace all instances simultaneously.
- Can maintain service availability.
- Gradual infrastructure transition.

**Disadvantages:**

- Old and new versions may run simultaneously.
- Application and API compatibility must be considered.

### **B. Blue-Green deployment**

Maintain two environments:

- Blue: Current production.
- Green: New release.

Deploy the new version to Green, validate it, and switch traffic when ready.

[5 Must-Know Deployment Strategies - by Saurabh Dashora](https://images.openai.com/static-rsc-4/li2dib3Nf-4pWrAYHf3qIhdZcEwHjPh9pYncGsv4XF-1xkSYOSt_26SNx353ZiobYS2NcxXtqieCaO7R6IdkYy1Bngrq36gjlYTxQ2KyY01ihnXm7_v3DRvVkhZOFyh-43T-DqL2RAt8HpTctOCSJaBr1uH-A2-Chx3TJ6dQz2k?purpose=inline)

[newsletter.systemdesigncodex.com](https://newsletter.systemdesigncodex.com/p/5-must-know-deployment-strategies?utm_source=chatgpt.com)

**Advantages:**

- Fast traffic switching.
- Easy application rollback.
- New version can be validated before release.

**Disadvantages:**

- Requires additional infrastructure.
- Database changes may complicate rollback.

### **C. Canary deployment**

Release the new version to a small percentage of users first.

Example:

```text
Old Version: 95% traffic
New Version: 5% traffic
```

If monitoring looks good, increase traffic gradually:

```text
10% → 25% → 50% → 100%
```

[The Two Pillars of Software Delivery: Release & Deployment Strategies](https://images.openai.com/static-rsc-4/OUtkRMsCSb5Ts0nEgGONroGAZ0VSqNmj7nretOQO4TujoAWwlNcMm57XLKF-3jfIenPFxx9uM0UgmpDMWoM79UVybcRia3EIbFN-i5mUNTB58nCUOi7IvD01RO6K-yEpf3NdGVd_qAZS7mMPxadRN2ZTDMvxwxnFuvJp57OmcjQ?purpose=inline)

[linkedin.com](https://www.linkedin.com/pulse/two-pillars-software-delivery-release-deployment-satya--7zmhc?utm_source=chatgpt.com)

**Advantages:**

- Limits initial impact.
- Detects production problems early.
- Enables gradual validation.

**Disadvantages:**

- Requires traffic routing and monitoring.
- Users may temporarily experience different versions.

### **Comparison**

| Strategy   | Main advantage               | Main challenge                    |
| ---------- | ---------------------------- | --------------------------------- |
| Rolling    | Gradual instance replacement | Version compatibility             |
| Blue-Green | Fast switching and rollback  | Infrastructure cost               |
| Canary     | Limited initial exposure     | Traffic and monitoring complexity |

## **13. Rollback Strategies**

Rollback means restoring a previously stable version when a deployment causes problems.

### **Real-world scenario**

Suppose a banking dashboard release introduces a bug:

- Portfolio API integration fails.
- Dashboard does not load.
- Users see a blank screen.
- JavaScript error rates increase.

The deployment team should:

1. Detect the issue through monitoring.
2. Identify the affected release.
3. Stop further rollout.
4. Restore the last stable frontend version.
5. Verify application health.
6. Investigate the failure.
7. Fix and redeploy.

### **Common rollback approaches**

**1. Previous build artifact**

Keep previous production builds and redeploy the last known-good artifact.

**2. Docker image rollback**

Deploy a previously tested immutable image using its exact version or digest.

**3. Blue-Green traffic switch**

Switch traffic back to the previous environment.

**4. CDN rollback**

Restore previous asset references and invalidate affected cached content where necessary.

### **Important database consideration**

Frontend rollback is usually simpler than backend/database rollback.

Suppose the latest frontend requires a new API field. If the backend has already removed an older field, reverting only the frontend may not solve the problem.

Use backward-compatible API and database migrations:

- Expand: Add new fields or tables.
- Migrate: Update application behavior and data.
- Contract: Remove old fields only after compatibility is no longer needed.

This is often called the **expand-and-contract migration strategy**.

### **Rollback vs roll-forward**

| Rollback                             | Roll-forward                           |
| ------------------------------------ | -------------------------------------- |
| Restore previous stable version      | Deploy a new fix                       |
| Useful for severe regressions        | Useful for small, quickly fixable bugs |
| Often fastest recovery               | Requires a tested new release          |
| May be complicated by schema changes | Can preserve newer architecture        |

## **14. Production Deployment Checklist**

Before deploying an enterprise React application, verify the following.

**Deployment readiness**

0/14 completed

Production build completes successfully

ESLint and TypeScript checks pass

Unit and integration tests pass

Environment configuration is correct

No secrets are exposed in frontend bundles

Docker image is versioned and scanned

Nginx SPA routing is configured

HTTPS and security headers are configured

CDN cache policies are configured correctly

Source maps are uploaded securely

Monitoring and error tracking are enabled

Smoke tests pass after deployment

Rollback artifact is available

Deployment and release version are recorded

Reset checklist

## **15. Real-World Enterprise Scenario: Deploying a Banking Dashboard**

Imagine you are a senior React developer working on a banking and wealth-management application.

The application includes:

- Customer portfolio dashboard.
- Investment summary.
- Transaction history.
- Financial planning.
- Insurance information.

Your team needs to release a new portfolio dashboard.

### **Recommended deployment workflow**

**Step 1 – Development**

Develop the feature in a dedicated Git branch.

**Step 2 – Pull request**

Create a PR and request code review.

**Step 3 – CI pipeline**

GitHub Actions runs:

```bash
npm ci
npm run lint
npm run test
npm run build
```

**Step 4 – Build artifact**

Generate the production bundle and store it with a unique release identifier.

**Step 5 – Staging deployment**

Deploy to staging and run automated smoke and E2E tests.

**Step 6 – Production deployment**

Use canary deployment to expose the new release to a small percentage of users.

**Step 7 – Monitoring**

Monitor:

- JavaScript error rate.
- API failure rate.
- LCP, INP, CLS.
- Dashboard loading time.
- Authentication failures.
- User-facing application availability.

**Step 8 – Rollback**

If the error rate increases significantly, stop rollout and restore the last stable version.

**Important:** For a banking application, frontend monitoring must not collect sensitive account details, authentication credentials, or transaction information unnecessarily.

## **16. Senior React Interview Questions and Answers**

### **Q1. What is the difference between development and production builds?**

Development builds prioritize debugging and developer experience. Production builds optimize JavaScript, CSS, assets, and loading behavior for end users.

### **Q2. Why do we use Docker for React applications?**

Docker packages the application and runtime environment into a consistent container image. This makes deployment more reproducible across environments.

### **Q3. What is the difference between CI and CD?**

CI automatically validates code changes through builds and tests. CD automates the process of preparing or releasing validated changes to environments.

### **Q4. How do you manage environment variables in React?**

Use environment-specific configuration for public values such as API base URLs. Never put private credentials in frontend environment variables because they can be exposed in the bundle.

### **Q5. What is the purpose of Nginx in React deployment?**

Nginx serves static React assets, supports SPA routing fallback, and can act as a reverse proxy for backend APIs.

### **Q6. Why do we use a CDN?**

A CDN caches and distributes static assets closer to users, improving delivery speed and reducing origin server load.

### **Q7. What is the difference between monitoring and logging?**

Monitoring tracks metrics and system health. Logging records individual events that help developers investigate application behavior and failures.

### **Q8. What is the purpose of source maps?**

Source maps map minified production code back to the original source, making production errors easier to debug.

### **Q9. What is blue-green deployment?**

Two environments are maintained. The new release is deployed and validated in the inactive environment before traffic switches to it.

### **Q10. What is canary deployment?**

A new release is initially exposed to a small percentage of traffic, then expanded if monitoring shows acceptable performance and stability.

### **Q11. How do you handle a failed production deployment?**

Stop rollout, identify the affected release, restore the previous stable version, validate application health, and investigate the root cause.

### **Q12. How do you avoid exposing secrets in React?**

Never store private secrets in frontend source code, environment variables exposed to the client, or browser storage. Keep secrets in backend services or a secure secret manager.

### **Q13. Why should **`index.html`** not have the same long-term caching policy as hashed JS files?**

Hashed JS filenames change when content changes, so they can be cached for a long time. `index.html` must be revalidated so users discover the latest asset filenames.

### **Q14. How do you deploy without downtime?**

Use suitable strategies such as rolling, blue-green, or canary deployment, combined with health checks, compatible API changes, and appropriate traffic routing.

### **Q15. What would you do if the React application works in staging but fails in production?**

I would compare environment configuration, build artifacts, API URLs, CORS and authentication behavior, browser compatibility, CDN caching, and server routing. I would then use production error tracking and logs to identify the root cause.

## **17. Two-Minute Interview Answer**

**Question: Explain how you deploy an enterprise React application.**

"In an enterprise React application, I follow an automated CI/CD deployment process.

First, developers push their changes to GitHub and create pull requests. Once the changes are reviewed, GitHub Actions triggers the CI pipeline.

The pipeline installs dependencies using npm ci, runs ESLint, TypeScript checks, unit and integration tests, and generates the optimized production build.

For containerized deployments, we use Docker multi-stage builds. The build stage generates the React production assets, and the runtime stage serves them through Nginx.

Nginx handles static file serving, React Router fallback, caching, and reverse proxy configuration. We can also use a CDN to distribute static assets globally and improve performance.

Environment-specific configuration is managed separately. I ensure that sensitive credentials are never exposed in frontend bundles.

For production releases, we can use rolling, blue-green, or canary deployment strategies depending on infrastructure requirements.

After deployment, we monitor application availability, API failures, JavaScript errors, Core Web Vitals, and user experience through monitoring and error tracking tools such as Sentry or Datadog.

Finally, we maintain versioned build artifacts and rollback procedures so that if a deployment introduces a critical issue, we can restore the last stable release quickly.

My goal is to ensure deployments are automated, reliable, secure, observable, and recoverable."

## **18. Quick Revision**

| Topic                 | Key concept                        |
| --------------------- | ---------------------------------- |
| Production build      | Optimized static assets            |
| Environment variables | Environment-specific configuration |
| Docker                | Containerized application          |
| CI                    | Automated validation               |
| CD                    | Automated delivery/deployment      |
| GitHub Actions        | Workflow automation                |
| Nginx                 | Web server and reverse proxy       |
| CDN                   | Distributed static asset delivery  |
| Monitoring            | Application health and performance |
| Logging               | Application event records          |
| Error tracking        | Production exception reporting     |
| Source maps           | Original source stack traces       |
| Blue-Green            | Switch between two environments    |
| Canary                | Gradual traffic rollout            |
| Rollback              | Restore previous stable release    |

## **19. Practical Senior Developer Exercises**

Try answering these scenarios without looking at the explanations:

1. Your React application works locally but returns 404 after refreshing `/dashboard` in production. How do you fix it?
2. Your production API URL is incorrect, but the Docker container is running. How would you investigate?
3. Users continue seeing an older version of your React application after deployment. What could be causing this?
4. Your new release increases JavaScript errors by 30%. What deployment and rollback actions would you take?
5. Your CI pipeline passes tests but fails during `npm run build`. How do you investigate?
6. A CDN caches an authenticated API response and another user receives the wrong data. How do you prevent this?
7. Your application works in staging but fails only in production due to environment configuration. How would you debug it?
8. How would you deploy a React application with zero or minimal downtime?
9. How do you manage API compatibility when deploying frontend and backend independently?
10. How would you design a production monitoring and alerting strategy for a banking dashboard?

**Recommended next topic:**

**2.23 – Enterprise React Architecture and System Design: Micro Frontends, Monorepos, Module Federation, Scalability, Design Systems, API Gateway, BFF Pattern, SSR, and Enterprise Application Architecture.**
