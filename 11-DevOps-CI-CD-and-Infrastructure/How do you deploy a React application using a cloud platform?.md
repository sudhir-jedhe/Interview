How do you deploy a React application using a cloud platform?

# **How do you deploy a React application using a cloud platform?**

This is an important senior React developer interview question. You should understand how a React application moves from your local machine to a cloud-hosted production environment.

Popular cloud platforms include:

[Mitch's Portfolio](https://images.openai.com/static-rsc-4/kR0GYbQjOEjpGF49dzRf0WXLFyFUhm17eJq28D5F49J19euydxs9_UAZ9_3ZI0sqgmURhdWeUab6YVe5U1OK8pxUBWRGcGQL0rmPD5Ema7mhMyGOV2xl2e3TZ_NhBspDZ81VXaID2dkQH-WcmgLqr6Mmqy-VDnlXVx17zxjk1RE?purpose=inline)

**1. AWS**

S3, CloudFront, Amplify, EC2, ECS.

Common for enterprise banking applications.

[AWS website](https://aws.amazon.com/?utm_source=chatgpt.com)

[Top Website & Digital Marketing Company in Vadodara | Jashmainfo Soft](https://images.openai.com/static-rsc-4/xloFXOgc8mHRPPiwAGEUbUiYk311wDXYq2x-5vuzuU7yJ7LUbSuAtdX-UdYMLY3Cn4m_oHpGg-wdxPJPE-dtAgHDaUnyKCMB13k4_EbXMaO0O3L1iZOyRJthwwnokhoWxE2bw0U0VowOe1qAXKs3bvBIiKP7xiQPOytGoBME3c4?purpose=inline)

**2. Microsoft Azure**

Azure Static Web Apps, App Service, Azure DevOps.

[Azure website](https://azure.microsoft.com/?utm_source=chatgpt.com)

[Strala - Delivering Optimal Claim Outcomes](https://images.openai.com/static-rsc-4/ovECQrdMvltNejtF8HGeo7fq6TKhNdX9sjBGslc8S1Y-jxgpt6AO8Qovm61HXKFqzDeCAoyhJpoPayLSHUSWt5Eb1fsNT4JPFSLkrTE5hkzns4YQNICW_sCg4dpha7MdYvNU8W7oCNEA_0SjHlUmcF2SxCk7epHMhD_f21ZuDtw?purpose=inline)

**3. Google Cloud Platform**

Cloud Storage, Cloud CDN, Cloud Run.

[Google Cloud website](https://cloud.google.com/?utm_source=chatgpt.com)

[How to Use Vercel - Getting Started Guide (2026) | Delv](https://images.openai.com/static-rsc-4/II9DBEprjDf0_Y2RIUGxgZ4bjOULzr-2p-vKNBRgqy7HlRqGOMqEpPcOwUNksEJ5cF_VNDkA9VOZEQMGM7tEd68wU6Qq1Ie8oBMWk56TuhpHeXCmYhRbaAIW1gPry2H2caHr25d3R9XsGDeBbGjL3gVZdw_ZqTY_kipySshbK7A?purpose=inline)

**4. Vercel**

Simple React and Next.js deployment.

[Vercel website](https://vercel.com/?utm_source=chatgpt.com)

## **1. React application deployment using AWS**

Let's take a practical example: You have developed a banking dashboard using React and Vite.

Your application contains:

- Login page.
- Account dashboard.
- Transaction history.
- Investment portfolio.
- Customer profile.

For a static React SPA, one common architecture is **AWS S3 + CloudFront**.

### **Deployment architecture**

**Developer**

Pushes React code to GitHub

**CI/CD Pipeline**

GitHub Actions / Jenkins

Install → Test → Build

**Amazon S3**

Stores React production files (HTML, CSS, JS)

**Amazon CloudFront**

CDN, HTTPS and content delivery

**End User's Browser**

[https://banking.example.com](https://banking.example.com?utm_source=chatgpt.com)

The React application communicates with backend APIs separately, usually through an API gateway or load balancer.

## **2. Step-by-step deployment process**

### **Step 1: Prepare your React application**

Suppose you have created your application using Vite.

```bash
npm create vite@latest banking-dashboard -- --template react
cd banking-dashboard
npm install
```

Run the application locally:

```bash
npm run dev
```

### **Step 2: Configure environment variables**

Create an environment file:

`.env.production`

```env
VITE_API_BASE_URL=https://api.example.com
```

Use it in your React application:

```javascript
const API_URL = import.meta.env.VITE_API_BASE_URL;

export default API_URL;
```

Important: Never put API secrets, private keys or database passwords in frontend environment variables. Vite variables prefixed with `VITE_` are exposed in the client bundle.

### **Step 3: Create a production build**

Execute:

```bash
npm run build
```

Vite generates a production folder:

```plaintext
banking-dashboard/
    src/
    public/
    package.json
    vite.config.js
    dist/
       index.html
       assets/
          index-abc123.js
          index-def456.css
```

The `dist` folder contains the optimized static application files.

### **Step 4: Create an AWS S3 bucket**

1. Log in to AWS Management Console.
2. Search for S3.
3. Create a bucket with a unique name.
4. Select the appropriate AWS region.
5. Keep public access blocked.
6. Configure access for your deployment process.

Example bucket:

`banking-dashboard-production`

Upload the contents of the `dist` folder into the bucket.

For production, prefer keeping S3 private and delivering content through CloudFront using Origin Access Control (OAC).

### **Step 5: Configure CloudFront**

CloudFront is AWS's Content Delivery Network (CDN).

It helps:

- Deliver static assets faster.
- Cache JavaScript, CSS and images.
- Serve content over HTTPS.
- Distribute content through edge locations.

Configure:

- S3 as the origin.
- Origin Access Control.
- Default root object as `index.html`.
- HTTPS using an appropriate certificate.
- SPA routing fallback for client-side routes.

For a React Router SPA, configure appropriate handling so a URL like `/transactions` serves `index.html` rather than returning an S3 404.

### **Step 6: Configure a custom domain**

For example:

`https://banking.example.com`

Use:

- Amazon Route 53 for DNS, if desired.
- AWS Certificate Manager for an HTTPS certificate.
- CloudFront for distribution.

### **Step 7: Test the deployed application**

Verify:

- Login functionality.
- Dashboard loading.
- API integration.
- Browser refresh on nested routes.
- Lazy-loaded components.
- Images and static assets.
- HTTPS.
- Browser console and network errors.

## **3. How do you automate deployment using CI/CD?**

Instead of manually uploading files to S3 every time, you can automate the process using GitHub Actions.

Example:

```yaml
name: Deploy React to AWS

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest

    permissions:
      id-token: write
      contents: read

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 22

      - name: Install dependencies
        run: npm ci

      - name: Run tests
        run: npm run test -- --run

      - name: Build
        run: npm run build

      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: ${{ secrets.AWS_ROLE_ARN }}
          aws-region: ap-south-1

      - name: Deploy to S3
        run: |
          aws s3 sync dist/ s3://${{ vars.S3_BUCKET }} \
            --delete

      - name: Invalidate CloudFront
        run: |
          aws cloudfront create-invalidation \
            --distribution-id ${{ vars.CLOUDFRONT_ID }} \
            --paths "/*"
```

This example assumes AWS IAM OIDC federation, an appropriately configured role, and GitHub repository variables. The workflow should also include any required linting, build approvals and release safeguards.

**How does this work?**

1. Developer pushes code to the `main` branch.
2. GitHub Actions starts automatically.
3. Dependencies are installed.
4. Tests are executed.
5. React production build is generated.
6. AWS credentials are obtained securely.
7. Files are uploaded to S3.
8. CloudFront cache is invalidated.
9. The latest application becomes available to users.

For production, also consider versioned releases, rollback, asset caching and approval gates.

## **4. How do you manage different environments?**

In enterprise projects, you generally maintain separate deployment environments.

| Environment | Purpose                           |
| ----------- | --------------------------------- |
| Development | Developer integration and testing |
| QA          | Functional testing                |
| UAT         | Business user acceptance testing  |
| Staging     | Final production-like validation  |
| Production  | Actual customer application       |

Example:

```plaintext
React Application
       |
       v
GitHub Repository
       |
       v
CI/CD Pipeline
       |
       ├── Development
       |
       ├── QA
       |
       ├── UAT
       |
       ├── Staging
       |
       └── Production
```

Each environment should have its own configuration, API endpoints, access controls and deployment permissions.

## **5. What is your responsibility as a React developer during deployment?**

| Activity         | Responsibility                          |
| ---------------- | --------------------------------------- |
| Code preparation | Ensure production-ready code            |
| Build            | Resolve build errors                    |
| Environment      | Verify frontend configuration           |
| API integration  | Validate backend endpoints              |
| Testing          | Validate deployed features              |
| Code splitting   | Verify lazy-loaded chunks               |
| Deployment       | Coordinate with DevOps                  |
| Production       | Monitor errors and functionality        |
| Rollback         | Support restoration of previous release |

## **6. Interview-ready answer**

In my project, we use cloud platforms such as AWS or Azure for application hosting, depending on the project architecture.

For a React application, one deployment approach is to generate a production build using npm run build and host the static files on Amazon S3, with CloudFront acting as the CDN.

We use GitHub or Bitbucket for source code management and CI/CD tools such as Jenkins or GitHub Actions to automate the deployment process.

Whenever code is merged into the main branch, the pipeline installs dependencies, runs linting and automated tests, generates the production build and deploys the build artifacts to the appropriate environment.

We maintain separate environments such as Development, QA, UAT, Staging and Production.

From the React development side, I am involved in resolving build issues, configuring environment variables, validating API integrations, testing deployed functionality and supporting production releases.

I also coordinate with the DevOps team for deployment failures, cache invalidation and rollback activities.

## **7. Check your understanding**

**Cloud deployment mini quiz**

**1. Where does a Vite React production build get generated by default?**

src

build

dist

public

**2. What is the primary purpose of CloudFront?**

Database storage

Content delivery through a CDN

React state management

Backend API development

**3. Should a secret API key be stored in a VITE\_ environment variable?**

Yes

No

**4. What happens after a developer pushes code to the configured main branch?**

CI/CD pipeline can start automatically

The database is deleted

React code runs on S3 directly

Submit answers

**One question to tailor the next practical deployment exercise:** Which cloud platform do you want to learn hands-on?

AWS – S3, CloudFront and GitHub Actions

Azure – Static Web Apps and Azure DevOps

Google Cloud – Cloud Storage and Cloud CDN

Vercel – React application deployment

Continue with hands-on deployment

# **Hands-on AWS deployment: React + Vite Banking Dashboard**

We'll deploy a React + Vite banking dashboard to AWS using **Amazon S3 + CloudFront + GitHub Actions**.

This is a common architecture for production React single-page applications (SPAs).

By the end, you will understand how to:

1. Prepare a React banking dashboard for production.
2. Create an AWS account and configure permissions.
3. Create an S3 bucket for hosting build files.
4. Configure CloudFront for HTTPS and content delivery.
5. Configure environment variables.
6. Automate deployment using GitHub Actions.
7. Test the deployed application.
8. Roll back to a previous release if deployment fails.

## **1. Understand the deployment architecture**

## **Banking dashboard – AWS architecture**

**React + Vite application**

Dashboard · Accounts · Transactions · Investments · Profile

**GitHub repository**

Source code and feature branches

**GitHub Actions – CI/CD**

Install → Lint → Test → Build → Deploy

**Amazon S3 – Private bucket**

Stores production HTML, CSS and JavaScript files

**Amazon CloudFront**

HTTPS · CDN · Cache · Static content delivery

**Customer's browser**

[https://banking.example.com](https://banking.example.com?utm_source=chatgpt.com)

**Backend API – separate service**

Authentication · Accounts · Transactions · Investments

The frontend communicates with the backend API over HTTPS. S3 and CloudFront do not replace your backend.

**Why this architecture?**

- S3 stores the static production build.
- CloudFront distributes files globally.
- GitHub Actions automates deployments.
- AWS IAM provides controlled deployment permissions.
- CloudFront provides HTTPS and caching.

We will use a private S3 bucket with CloudFront Origin Access Control (OAC), rather than making the bucket publicly accessible.

## **2. Prepare your development environment**

You need:

| Requirement     | Purpose                     |
| --------------- | --------------------------- |
| Node.js and npm | Build React application     |
| VS Code         | Development                 |
| Git             | Version control             |
| GitHub account  | Source code repository      |
| AWS account     | Cloud infrastructure        |
| AWS CLI         | AWS command-line operations |

Install the tools from their official websites:

- [Node.js](https://nodejs.org/?utm_source=chatgpt.com)
- [Git](https://git-scm.com/?utm_source=chatgpt.com)
- [VS Code](https://code.visualstudio.com/?utm_source=chatgpt.com)
- [AWS Console](https://aws.amazon.com/console/?utm_source=chatgpt.com)
- [AWS CLI installation](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html?utm_source=chatgpt.com)

Check installation:

```bash
node --version
npm --version
git --version
aws --version
```

For this exercise, use Node.js 22 or another version supported by your dependencies.

## **3. Create the React banking dashboard**

Create a Vite project:

```bash
npm create vite@latest banking-dashboard -- --template react

cd banking-dashboard

npm install
```

Install React Router:

```bash
npm install react-router-dom
```

Install development dependencies:

```bash
npm install -D vitest jsdom \
  @testing-library/react \
  @testing-library/jest-dom \
  @testing-library/user-event \
  eslint prettier
```

### **Recommended project structure**

```plaintext
banking-dashboard/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   └── Loading.jsx
│   │
│   ├── features/
│   │   ├── dashboard/
│   │   │   └── Dashboard.jsx
│   │   ├── accounts/
│   │   │   └── Accounts.jsx
│   │   ├── transactions/
│   │   │   └── Transactions.jsx
│   │   ├── investments/
│   │   │   ├── Investments.jsx
│   │   │   └── InvestmentChart.jsx
│   │   └── profile/
│   │       └── Profile.jsx
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
│
├── .env.development
├── .env.production
├── package.json
└── vite.config.js
```

### **Create five lazy-loaded routes**

Your banking dashboard will contain five routes:

| Route           | Feature              |
| --------------- | -------------------- |
| `/dashboard`    | Dashboard            |
| `/accounts`     | Bank accounts        |
| `/transactions` | Transaction history  |
| `/investments`  | Investment portfolio |
| `/profile`      | Customer profile     |

In `src/App.jsx`:

```javascript
import { lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Loading from "./components/Loading";

const Dashboard = lazy(
  () => import("./features/dashboard/Dashboard")
);

const Accounts = lazy(
  () => import("./features/accounts/Accounts")
);

const Transactions = lazy(
  () => import("./features/transactions/Transactions")
);

const Investments = lazy(
  () => import("./features/investments/Investments")
);

const Profile = lazy(
  () => import("./features/profile/Profile")
);

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/accounts" element={<Accounts />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/investments" element={<Investments />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
```

For production, you should also add feature-level Error Boundaries and independent Suspense boundaries, as well as the lazy-loaded investment chart.

**Important:** This route setup is a teaching example. We'll configure CloudFront to handle React Router's client-side URLs later.

### **Create the five route components**

For example, `src/features/dashboard/Dashboard.jsx`:

```javascript
export default function Dashboard() {
  return (
    <main>
      <h1>Banking Dashboard</h1>
      <p>Welcome to your banking dashboard.</p>
    </main>
  );
}
```

Create similar components for Accounts, Transactions, Investments and Profile.

`src/components/Loading.jsx`:

```javascript
export default function Loading() {
  return <p>Loading banking module...</p>;
}
```

### **Lazy-load the investment chart independently**

Install Recharts:

```bash
npm install recharts
```

Create `src/features/investments/InvestmentChart.jsx`:

```javascript
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const data = [
  { month: "Jan", value: 10000 },
  { month: "Feb", value: 12000 },
  { month: "Mar", value: 11500 },
  { month: "Apr", value: 15000 },
  { month: "May", value: 18000 }
];

export default function InvestmentChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Line dataKey="value" />
      </LineChart>
    </ResponsiveContainer>
  );
}
```

In `Investments.jsx`:

```javascript
import { lazy, Suspense } from "react";

const InvestmentChart = lazy(
  () => import("./InvestmentChart")
);

export default function Investments() {
  return (
    <main>
      <h1>Investment Portfolio</h1>

      <Suspense fallback={<p>Loading investment chart...</p>}>
        <InvestmentChart />
      </Suspense>
    </main>
  );
}
```

Now the chart is downloaded only when the investment chart component is needed.

### **Step 4: Configure the Vite application**

In `vite.config.js`:

```javascript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/"
});
```

The `base: "/"` configuration is appropriate when serving the application from the root of the CloudFront domain.

Add scripts in `package.json`:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "vitest run",
    "lint": "eslint ."
  }
}
```

If you use a different ESLint configuration, adjust the lint script accordingly.

### **Step 5: Configure environment variables**

Create `.env.development`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Create `.env.production`:

```env
VITE_API_BASE_URL=https://api.example.com
```

Create `src/services/api.js`:

```javascript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function getAccounts() {
  const response = await fetch(
    `${API_BASE_URL}/accounts`
  );

  if (!response.ok) {
    throw new Error("Unable to fetch accounts");
  }

  return response.json();
}
```

Vite replaces these variables during the build. The production API URL is therefore part of the frontend bundle.

Do not store secrets or private credentials here.

### **Step 6: Test your application locally**

Run:

```bash
npm run dev
```

Open:

`http://localhost:5173`

Verify all five routes.

Then generate the production build:

```bash
npm run lint
npm run test
npm run build
```

Preview the production build:

```bash
npm run preview
```

Checkpoint 1

&#x20;Your React application is ready for AWS deployment when the production build completes successfully.

## **4. Create and configure AWS infrastructure**

We will use the AWS Mumbai region (`ap-south-1`) for this exercise.

AWS region selection does not automatically determine the region of every global service; CloudFront is a global service.

### **Step 7: Create an AWS account**

1. Open [AWS](https://aws.amazon.com/?utm_source=chatgpt.com).
2. Select Create an AWS Account.
3. Complete account registration and billing verification.
4. Enable multi-factor authentication (MFA).
5. Sign in to the AWS Management Console.
6. Select Mumbai (`ap-south-1`) where applicable.

**Cost warning:** S3 storage, CloudFront requests and data transfer can incur charges. Review the AWS pricing pages and configure billing alerts before deployment. Do not assume the setup is free.

### **Step 8: Create an S3 bucket**

Open AWS Console → S3 → Create bucket.

Example:

**S3 bucket configuration**

| Setting             | Value                           |
| ------------------- | ------------------------------- |
| Bucket name         | `banking-dashboard-prod-unique` |
| Region              | `ap-south-1`                    |
| Object ownership    | Bucket owner enforced           |
| Block public access | Enabled                         |
| Versioning          | Enabled                         |
| Encryption          | SSE-S3                          |

Bucket names must be globally unique. Replace the example name with one you actually create.

**Why keep the bucket private?**

Because users should access the frontend through CloudFront, not through a publicly exposed S3 bucket.

**Why enable versioning?**

It preserves previous versions of objects, providing an additional recovery mechanism.

### **Step 9: Upload the production build manually (first deployment)**

For your first deployment, you can upload the files manually.

Using AWS Console:

1. Open your S3 bucket.
2. Select Upload.
3. Open your local project's `dist` directory.
4. Upload the contents of `dist`, not the directory itself.
5. Confirm that `index.html` is at the bucket root.

Alternatively, configure AWS CLI and run:

```bash
aws configure
```

For a learning environment, you can configure a dedicated IAM user's credentials locally. For production automation, we'll use GitHub OIDC rather than permanent access keys.

Then:

```bash
aws s3 sync dist/ \
  s3://banking-dashboard-prod-unique/
```

This uploads the production files to S3.

Do not enable public access to make this work. CloudFront will access the bucket privately.

### **Step 10: Create a CloudFront distribution**

Open AWS Console → CloudFront → Create distribution.

Configure:

| Setting                | Value                                                                  |
| ---------------------- | ---------------------------------------------------------------------- |
| Origin domain          | Your S3 bucket                                                         |
| Origin access          | Origin Access Control (OAC)                                            |
| Origin access policy   | Sign requests                                                          |
| Viewer protocol policy | Redirect HTTP to HTTPS                                                 |
| Default root object    | `index.html`                                                           |
| Cache policy           | CachingOptimized for versioned assets; suitable short caching for HTML |

Create the distribution.

AWS will provide a distribution domain similar to:

```plaintext
d123456789.cloudfront.net
```

You should also configure the S3 bucket policy to allow the CloudFront distribution to read objects through its OAC. The CloudFront console can provide or help generate the required bucket policy.

### **Step 11: Configure React Router in CloudFront**

This is an important production step.

Suppose a customer opens:

```plaintext
https://d123456789.cloudfront.net/transactions
```

React Router knows what `/transactions` means, but S3 does not know about your React routes.

Without special configuration, refreshing that URL may return a 403 or 404 error.

**Recommended solution: CloudFront Function**

Create a CloudFront Function and associate it with the distribution's viewer-request event.

Example function:

```javascript
function handler(event) {
  var request = event.request;
  var uri = request.uri;

  // Rewrite SPA routes to index.html
  if (!uri.includes(".")) {
    request.uri = "/index.html";
  }

  return request;
}
```

This sends application routes to `index.html` while leaving files such as `.js`, `.css`, `.png` and `.svg` unchanged.

For applications with extensionless asset paths or special routing requirements, refine this rule accordingly.

### **Step 12: Configure CloudFront cache behavior**

A good starting strategy:

| File              | Cache strategy          |
| ----------------- | ----------------------- |
| `index.html`      | Short or no-cache       |
| Hashed JavaScript | Long cache              |
| Hashed CSS        | Long cache              |
| Images            | Long cache if versioned |

For Vite's hashed assets, long caching is safe because a content change generates a different filename.

You can configure a suitable response headers policy and cache policy in CloudFront.

## **5. Configure GitHub Actions for automatic deployment**

Now we will automate the deployment so developers do not need to upload the `dist` folder manually every time.

### **Step 13: Push your project to GitHub**

Create a repository named:

`banking-dashboard`

From your project:

```bash
git init

git add .

git commit -m "Initial banking dashboard"

git branch -M main

git remote add origin https://github.com/YOUR_USERNAME/banking-dashboard.git

git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

### **Step 14: Configure AWS IAM using GitHub OIDC**

This is an important security concept for senior developers.

You should avoid storing permanent AWS access keys in GitHub.

Instead, GitHub Actions can request temporary AWS credentials using OpenID Connect (OIDC).

**Configuration flow:**

**GitHub Actions**

Requests temporary AWS credentials

**AWS IAM OIDC provider**

Verifies GitHub identity and repository

**AWS IAM role**

Grants limited deployment permissions

**S3 + CloudFront**

Upload build and invalidate cache

#### **A. Add the GitHub OIDC identity provider**

In AWS:

1. Open IAM.
2. Select Identity providers.
3. Add provider.
4. Select OpenID Connect.
5. Provider URL:

```plaintext
https://token.actions.githubusercontent.com
```

6\. Audience:

```plaintext
sts.amazonaws.com
```

Follow AWS's console verification steps.

#### **B. Create an IAM role**

Create a role with a Web Identity trusted entity using the GitHub OIDC provider.

Example trust policy:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": {
        "Federated": "arn:aws:iam::YOUR_ACCOUNT_ID:oidc-provider/token.actions.githubusercontent.com"
      },
      "Action": "sts:AssumeRoleWithWebIdentity",
      "Condition": {
        "StringEquals": {
          "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",
          "token.actions.githubusercontent.com:sub": "repo:YOUR_USERNAME/banking-dashboard:ref:refs/heads/main"
        }
      }
    }
  ]
}
```

Replace the account ID and repository details.

This restricts role assumption to the specified repository and branch.

#### **C. Give the role limited deployment permissions**

Attach a policy similar to this, replacing the bucket and distribution identifiers:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "ListDeploymentBucket",
      "Effect": "Allow",
      "Action": [
        "s3:ListBucket"
      ],
      "Resource": "arn:aws:s3:::banking-dashboard-prod-unique"
    },
    {
      "Sid": "UploadDeploymentFiles",
      "Effect": "Allow",
      "Action": [
        "s3:PutObject"
      ],
      "Resource": "arn:aws:s3:::banking-dashboard-prod-unique/*"
    },
    {
      "Sid": "InvalidateCloudFront",
      "Effect": "Allow",
      "Action": [
        "cloudfront:CreateInvalidation"
      ],
      "Resource": "arn:aws:cloudfront::YOUR_ACCOUNT_ID:distribution/YOUR_DISTRIBUTION_ID"
    }
  ]
}
```

This example intentionally does not grant bucket deletion permissions. We'll preserve old hashed assets to reduce the chance of breaking existing browser sessions.

### **Step 15: Add GitHub repository variables**

In GitHub:

Repository → Settings → Secrets and variables → Actions → Variables.

Add:

| Variable        | Example                                                |
| --------------- | ------------------------------------------------------ |
| `AWS_ROLE_ARN`  | `arn:aws:iam::123456789012:role/GitHubReactDeployRole` |
| `AWS_REGION`    | `ap-south-1`                                           |
| `S3_BUCKET`     | `banking-dashboard-prod-unique`                        |
| `CLOUDFRONT_ID` | Your CloudFront distribution ID                        |

These are configuration values, not passwords.

The AWS role ARN can be a repository variable because the IAM trust policy restricts which repository and branch can assume it.

### **Step 16: Create the GitHub Actions workflow**

Inside your React project, create:

```plaintext
.github/
   workflows/
      deploy.yml
```

Add:

```yaml
name: Deploy Banking Dashboard

on:
  push:
    branches:
      - main

permissions:
  contents: read
  id-token: write

concurrency:
  group: banking-production
  cancel-in-progress: false

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout source code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22

      - name: Install dependencies
        run: npm ci

      - name: Run lint
        run: npm run lint

      - name: Run tests
        run: npm run test

      - name: Create production build
        run: npm run build
        env:
          VITE_API_BASE_URL: ${{ vars.VITE_API_BASE_URL }}

      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: ${{ vars.AWS_ROLE_ARN }}
          aws-region: ${{ vars.AWS_REGION }}

      - name: Upload HTML
        run: |
          aws s3 cp dist/index.html \
            s3://${{ vars.S3_BUCKET }}/index.html \
            --cache-control "no-cache, no-store, must-revalidate"

      - name: Upload versioned assets
        run: |
          aws s3 sync dist/ \
            s3://${{ vars.S3_BUCKET }}/ \
            --exclude "index.html" \
            --cache-control "public, max-age=31536000, immutable"

      - name: Invalidate CloudFront
        run: |
          aws cloudfront create-invalidation \
            --distribution-id ${{ vars.CLOUDFRONT_ID }} \
            --paths "/*"
```

Also create the `VITE_API_BASE_URL` repository variable with your actual production API endpoint.

**Why do we upload HTML separately?**

Because `index.html` should not remain cached for a long time. It references the latest hashed JavaScript and CSS files.

**Why avoid&#x20;**`--delete`**&#x20;here?**

Because a user may still have an older version of the HTML open in their browser. That version might request an older JavaScript chunk. Removing it immediately can cause a lazy-loading failure.

A separate cleanup process can remove obsolete assets after an appropriate retention period.

### **Step 17: Trigger the automated deployment**

Push your workflow and code:

```bash
git add .

git commit -m "ci: configure AWS deployment"

git push origin main
```

Go to:

GitHub → Repository → Actions.

You should see:

**GitHub Actions deployment**

1. **Checkout**

   Expected pass
2. **Install dependencies**

   Expected pass
3. **Lint and tests**

   Expected pass
4. **Production build**

   Expected pass
5. **AWS authentication**

   Expected pass
6. **S3 upload**

   Expected pass
7. **CloudFront invalidation**

   Expected pass

These are the expected workflow results, not a claim that your AWS deployment has already run.

Once the workflow succeeds and CloudFront has finished distributing the new content, open your CloudFront domain.

## **6. Test the deployed application**

This is an important step. A successful deployment does not necessarily mean the application works correctly.

### **Step 18: Functional testing**

Open your CloudFront URL:

```plaintext
https://YOUR_DISTRIBUTION.cloudfront.net
```

Test the following:

| Test                    | Expected result            |
| ----------------------- | -------------------------- |
| Open dashboard          | Dashboard loads            |
| Open accounts           | Accounts page loads        |
| Open transactions       | Transactions page loads    |
| Open investments        | Investment page loads      |
| Open profile            | Profile page loads         |
| Open investment chart   | Chart loads on demand      |
| Refresh `/transactions` | Page loads without 403/404 |
| Refresh `/investments`  | Page loads correctly       |
| API request             | Correct backend response   |
| Invalid API response    | Error state displayed      |
| HTTPS                   | Secure connection          |

### **Step 19: Check lazy loading**

Open Chrome DevTools → Network → JS.

Initially, the browser should download the application entry chunks and shared dependencies.

When you navigate to Investments, it should download the investment route chunk and chart chunk as needed.

This confirms that code splitting is working.

### **Step 20: Check performance**

Use Chrome Lighthouse:

1. Open the deployed application.
2. Open Chrome DevTools.
3. Select Lighthouse.
4. Run a performance audit.
5. Check loading, accessibility and best practices.

Also inspect:

- JavaScript bundle size.
- CloudFront cache behavior.
- API response times.
- Largest Contentful Paint.
- Interaction to Next Paint.
- Cumulative Layout Shift.

### **Step 21: Configure monitoring**

For a production application, consider:

| AWS service/tool   | Purpose                            |
| ------------------ | ---------------------------------- |
| CloudWatch         | AWS metrics and logs               |
| CloudFront metrics | Requests, errors and data transfer |
| Sentry             | Frontend exceptions                |
| CloudWatch alarms  | Notify on abnormal error rates     |
| AWS CloudTrail     | Audit AWS API activity             |

For a banking application, also ensure that sensitive customer data is not exposed in browser logs, monitoring payloads or error messages.

## **7. Rollback: What if the deployment fails?**

This is one of the most important senior developer interview topics.

Suppose your new release has a problem:

- Dashboard becomes blank.
- Login stops working.
- Investment chart fails.
- API configuration is incorrect.
- JavaScript chunks cannot load.

You need to restore the previous working release.

### **Method 1: Roll back using Git**

Suppose the deployment history looks like this:

1. **Release 1 – Stable**

   Working

   Commit: `abc123`
2. **Release 2 – New changes**

   Failed

   Commit: `def456`

If `def456` introduced the problem, revert it:

```bash
git checkout main

git pull origin main

git revert def456

git push origin main
```

GitHub Actions detects the new commit and deploys the reverted application.

After CloudFront invalidation, users receive the previous working application.

### **Method 2: Restore the previous S3 object version**

Because S3 versioning was enabled:

1. Open AWS Console.
2. Open your S3 bucket.
3. Enable Show versions.
4. Locate `index.html`.
5. Find the previous working version.
6. Restore it as the current version.
7. Invalidate CloudFront.

You can also use S3 version history to recover accidentally overwritten files.

For a complete application rollback, ensure that the restored HTML references JavaScript and CSS assets that are still available.

### **Method 3: Redeploy a previous GitHub commit**

You can also rerun a previous successful build, provided your workflow and release process support that operation.

For production, I recommend keeping a record of:

- Git commit ID.
- Build artifact.
- Deployment timestamp.
- Release version.
- Deployment status.

This makes rollback and troubleshooting easier.

### **Real-world rollback workflow**

**Production issue detected**

**Assess customer impact**

**Restore previous release**

**Invalidate CloudFront cache**

**Validate application**

Confirm customers can use the application

## **8. Important production considerations for a banking application**

Before using this architecture for a real banking application, consider these additional requirements:

| Area             | Production requirement                                                    |
| ---------------- | ------------------------------------------------------------------------- |
| Authentication   | Secure identity provider and session management                           |
| Authorization    | Backend-enforced role and permission checks                               |
| Network security | HTTPS, secure API endpoints and appropriate CORS                          |
| S3               | Private bucket and CloudFront OAC                                         |
| IAM              | Least-privilege permissions                                               |
| Deployment       | Protected main branch and required approvals                              |
| Monitoring       | Error alerts and operational dashboards                                   |
| Recovery         | Tested rollback and recovery procedures                                   |
| Secrets          | AWS Secrets Manager or other appropriate secret store for backend secrets |
| Compliance       | Organization-specific security and audit controls                         |

**Important:** A React application hosted on S3 is only the frontend. Actual banking operations, balances, transactions and authorization must be validated by secure backend services.

## **9. Complete deployment checklist**

Use this as your practical implementation checklist.

**Deployment progress**

# **0%**

0 of 23 tasks completed

**1. Local development**

Create React + Vite project

Create five banking routes

Implement lazy-loaded investment chart

Configure environment variables

Run lint, tests and production build

**2. AWS setup**

Create AWS account and enable MFA

Create private S3 bucket

Enable S3 versioning and encryption

Create CloudFront distribution

Configure Origin Access Control

Configure SPA route rewriting

**3. CI/CD**

Push code to GitHub

Configure GitHub OIDC provider

Create restricted IAM deployment role

Add GitHub repository variables

Create GitHub Actions workflow

Verify automatic deployment

**4. Testing and recovery**

Test all five routes

Test browser refresh on nested routes

Verify API connectivity

Check lazy-loaded chunks

Run Lighthouse audit

Test rollback procedure

Reset checklist

## **10. Senior React developer interview answer**

If the interviewer asks, "How do you deploy your React application on AWS?", you can explain:

In our React application, we use AWS for hosting and deployment.

For a static React application, we can use Amazon S3 to store the production build files and CloudFront as a CDN to distribute the application over HTTPS.

First, we generate the production build using npm run build. The generated dist folder contains optimized HTML, CSS and JavaScript assets.

We maintain our source code in GitHub and use GitHub Actions for CI/CD automation.

Whenever code is merged into the main branch, the pipeline checks out the code, installs dependencies, runs linting and unit tests, generates the production build and uploads the build artifacts to S3.

We use AWS IAM with GitHub OIDC for secure, temporary deployment credentials instead of storing permanent AWS access keys.

CloudFront serves the application with HTTPS and caching. We also configure SPA routing so React Router URLs work correctly when users refresh pages.

After deployment, we validate application functionality, API integration, lazy-loaded components and browser performance.

We maintain version history and a rollback process to restore the previous stable release if a deployment introduces any critical issue.

I also coordinate with DevOps for deployment failures, infrastructure configuration and production monitoring.

## **11. Your practical learning roadmap**

I recommend implementing this project in four stages rather than trying to configure everything at once.

Stage 1

**React application**

Build five routes, investment chart, reusable components, Error Boundaries and API integration.

Stage 2

**Manual AWS deployment**

Create S3, CloudFront, OAC and deploy your `dist` folder manually.

Stage 3

**Automated deployment**

Configure IAM OIDC and GitHub Actions to automate builds and deployments.

Stage 4

**Production readiness**

Implement monitoring, performance checks, cache management and rollback.

**Let's start with Stage 1.** Do you already have a React + Vite banking dashboard project, or should we build the complete project from scratch before deploying it to AWS?

# **Hands-on: Deploy a React + Vite banking dashboard to Microsoft Azure**

We'll use **Azure Static Web Apps (SWA)** to host the React frontend and **GitHub Actions** to automate build, testing and deployment.

This is a good approach for a Vite-based dashboard because Azure manages the static hosting, HTTPS, CDN distribution and GitHub deployment workflow.

## **1. Understand the deployment architecture**

**React + Vite banking dashboard**

Dashboard · Accounts · Transactions · Investments · Profile

**GitHub repository**

Source code and version control

**GitHub Actions CI/CD**

Install → Lint → Test → Build → Deploy

**Azure Static Web Apps**

Hosting · HTTPS · CDN · React SPA routing

**User's browser**

Access the deployed banking dashboard

Backend APIs are separate. They can be hosted using Azure App Service, Azure Functions or another backend platform.

## **2. Create the React + Vite project**

Make sure Node.js and Git are installed.

Run:

```bash
npm create vite@latest banking-dashboard -- --template react
cd banking-dashboard
npm install
npm install react-router-dom
npm install -D vitest jsdom @testing-library/react @testing-library/jest-dom
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown in your terminal.

### **Suggested project structure**

```plaintext
banking-dashboard/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   └── Loading.jsx
│   ├── features/
│   │   ├── dashboard/
│   │   │   └── Dashboard.jsx
│   │   ├── accounts/
│   │   │   └── Accounts.jsx
│   │   ├── transactions/
│   │   │   └── Transactions.jsx
│   │   ├── investments/
│   │   │   └── Investments.jsx
│   │   └── profile/
│   │       └── Profile.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   └── main.jsx
├── .env.development
├── .env.production
├── package.json
└── vite.config.js
```

## **3. Configure React routes**

Install React Router if you haven't already:

```bash
npm install react-router-dom
```

Create `src/App.jsx`:

```javascript
import { lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

const Dashboard = lazy(() => import("./features/dashboard/Dashboard"));
const Accounts = lazy(() => import("./features/accounts/Accounts"));
const Transactions = lazy(() => import("./features/transactions/Transactions"));
const Investments = lazy(() => import("./features/investments/Investments"));
const Profile = lazy(() => import("./features/profile/Profile"));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<p>Loading page...</p>}>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/accounts" element={<Accounts />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/investments" element={<Investments />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
```

Create a basic page component for each route. For example:

```javascript
// src/features/dashboard/Dashboard.jsx

export default function Dashboard() {
  return (
    <main>
      <h1>Banking Dashboard</h1>
      <p>Welcome to your account overview.</p>
    </main>
  );
}
```

Azure must be configured to serve `index.html` for React client-side routes. We'll handle that in Step 5.

## **4. Configure environment variables**

Create `.env.development`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Create `.env.production`:

```env
VITE_API_BASE_URL=https://api.yourbank.com
```

Use the API URL in `src/services/api.js`:

```javascript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function getAccounts() {
  const response = await fetch(`${API_BASE_URL}/accounts`);

  if (!response.ok) {
    throw new Error("Unable to fetch accounts");
  }

  return response.json();
}
```

**Important for banking applications:** Vite variables prefixed with `VITE_` are included in the browser bundle. Never store passwords, database credentials, private API keys or signing secrets in them. Store backend secrets in your backend's secure configuration.

## **5. Configure Azure SPA routing**

At the project root, create `staticwebapp.config.json`:

```json
{
  "navigationFallback": {
    "rewrite": "/index.html",
    "exclude": [
      "/assets/*",
      "/*.{css,scss,js,png,jpg,svg,ico}"
    ]
  },
  "globalHeaders": {
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "strict-origin-when-cross-origin"
  }
}
```

This makes a direct browser request to `/transactions` load the React application instead of returning a 404.

Copy the configuration into Vite's output directory by placing it in `public/`:

```plaintext
public/
  staticwebapp.config.json
```

Vite copies files from `public` to the root of `dist` during the build. Azure expects this configuration file in the deployed output.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://learn.microsoft.com\&sz=32)

Microsoft Learn+1

## **6. Create an Azure Static Web App**

[Effortless React Deployment 🚀: CI/CD with GitHub Actions & Azure Static Web Apps - Jayant Tripathy](https://images.openai.com/static-rsc-4/PRsHlkAfNm0TiCWsarFTyTBluuuwPXGLeso3aluk--zEHpwier_lgMKUvUdalKnhAGuRscbXN-_AlN0sofMH120UGYfl0Cgh2rJ-cvUkWlQ3EeOIlIq3JCsUiKfCwnJd7YURXtifRSAkDX2WaOJZjbAa4AKa3uKsI9bdrLk8VIY?purpose=inline)

[azure static web app service with terraform - Microsoft Q&A](https://images.openai.com/static-rsc-4/OXb344QuLbMaY36NekUW-LbSR9CiRsmjUB7xJz_u2y5Dkw729G_q_ZNUymbkeQJVqwqmBSKZlNnAGXRVBNkzt2swHkDZ7d17j0zMGLWkSwzWbzQKtc3FG5EsNMEkBxnDWtztkWkH1ey8FJPF_WZPNgHe2qhz00V2ZjkD3QUOtEg?purpose=inline)

[Deploy a Vue app on Azure Static Web Apps | Microsoft Learn](https://images.openai.com/static-rsc-4/NHflSzrp4YUZJoDUeQYSLVb_ZOiLbGXo9-Cg1PPzsSrHdr-CQ418bNVtJ9rsILSYMb2TfY5uVTea6SxHIJkFN2m39NYRnIQbagxeOlCcFLcXtW2vGvzNadhJdKUVeFX7bFBxpbR4LLdclVFAkmNdxmiWPlzziWVeJeusRFuvuGk?purpose=inline)

4

1. Open the [Azure Portal](https://portal.azure.com/?utm_source=chatgpt.com).
2. Sign in to your Azure account.
3. Search for **Static Web Apps**.
4. Select **Create**.
5. Configure the resource:

| Setting           | Example                    |
| ----------------- | -------------------------- |
| Subscription      | Your Azure subscription    |
| Resource Group    | `rg-banking-dashboard`     |
| Name              | `banking-dashboard-prod`   |
| Hosting plan      | Free for learning          |
| Region            | Select an available region |
| Deployment source | GitHub                     |
| Repository        | `banking-dashboard`        |
| Branch            | `main`                     |
| Build preset      | Custom                     |

For the build configuration, use:

| Setting         | Value       |
| --------------- | ----------- |
| App location    | `/`         |
| API location    | Leave empty |
| Output location | `dist`      |

1. Authorize Azure to access your GitHub repository.
2. Select **Review + Create**.
3. Select **Create**.

Azure provisions the application and creates a GitHub Actions workflow in your repository. The workflow configuration controls the app source folder and generated output folder.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://learn.microsoft.com\&sz=32)

Microsoft Learn+1

Portal labels and available plans can vary by subscription and region.

## **7. Configure GitHub CI/CD**

When you connect the repository during Azure creation, Azure normally generates a workflow under:

```plaintext
.github/
  workflows/
    azure-static-web-apps-<generated-name>.yml
```

For a Vite application, check that the configuration has the correct build paths.

A representative workflow looks like this:

```yaml

name: Deploy Banking Dashboard to Azure

on:
  push:
    branches:
      - main
  pull_request:
    types: [opened, synchronize, reopened, closed]
    branches:
      - main

permissions:
  contents: read

jobs:
  build_and_deploy:
    if: github.event_name != 'pull_request' || github.event.action != 'closed'
    runs-on: ubuntu-latest

    steps:
      - name: Checkout source
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Run tests
        run: npm run test

      - name: Build application
        run: npm run build
        env:
          VITE_API_BASE_URL: ${{ vars.VITE_API_BASE_URL }}

      - name: Deploy to Azure Static Web Apps
        uses: Azure/static-web-apps-deploy@v1
        with:
          azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
          action: upload
          app_location: /
          api_location: ""
          output_location: dist

  close_pull_request:
    if: github.event_name == 'pull_request' && github.event.action == 'closed'
    runs-on: ubuntu-latest
    steps:
      - name: Close preview environment
        uses: Azure/static-web-apps-deploy@v1
        with:
          azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
          action: close

```

**Important:** Keep the generated Azure workflow and deployment token configuration aligned with the resource Azure created. The token must be saved as a GitHub Actions secret named `AZURE_STATIC_WEB_APPS_API_TOKEN`, not committed into source code. Azure's workflow documentation explains these deployment inputs.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://learn.microsoft.com\&sz=32)

Microsoft Learn+1

### **Add GitHub variables and secrets**

In GitHub:

`Repository → Settings → Secrets and variables → Actions`

Add:

| Type     | Name                              | Example                    |
| -------- | --------------------------------- | -------------------------- |
| Variable | `VITE_API_BASE_URL`               | `https://api.yourbank.com` |
| Secret   | `AZURE_STATIC_WEB_APPS_API_TOKEN` | Token from Azure           |

Get the deployment token from your Static Web App's Azure portal overview or deployment configuration. Keep it private.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://learn.microsoft.com\&sz=32)

Microsoft Learn+1

### **Add linting and test scripts**

Make sure your `package.json` includes scripts that actually exist and work:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "vitest run"
  }
}
```

For this starter setup, add a Vitest configuration to `vite.config.js`:

```javascript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: "./src/test-setup.js"
  }
});
```

Create `src/test-setup.js`:

```javascript
import "@testing-library/jest-dom";
```

Add a test file such as `src/features/dashboard/Dashboard.test.jsx`:

```javascript
import { render, screen } from "@testing-library/react";
import Dashboard from "./Dashboard";

test("renders banking dashboard", () => {
  render(<Dashboard />);

  expect(
    screen.getByRole("heading", { name: /banking dashboard/i })
  ).toBeInTheDocument();
});
```

## **8. Deploy the application**

Push your project to GitHub:

```bash
git init
git add .
git commit -m "Initial banking dashboard"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/banking-dashboard.git
git push -u origin main
```

Now:

1. Open your GitHub repository.
2. Select the **Actions** tab.
3. Open the Azure deployment workflow.
4. Check each step.
5. Wait for the deployment job to succeed.
6. Open your Azure Static Web App URL.

Expected result

Your React application should now be accessible through an Azure-provided HTTPS URL.

## **9. Test the deployed banking dashboard**

Do not consider deployment complete just because GitHub Actions shows a green checkmark.

Test the actual Azure URL.

### **Functional testing**

| Test                    | Expected result                  |
| ----------------------- | -------------------------------- |
| Open `/dashboard`       | Dashboard loads                  |
| Open `/accounts`        | Accounts page loads              |
| Open `/transactions`    | Transactions page loads          |
| Open `/investments`     | Investment page loads            |
| Refresh `/transactions` | Page still loads                 |
| Click between routes    | Navigation works                 |
| Open browser console    | No critical JavaScript errors    |
| Check Network tab       | JS, CSS and API requests succeed |

### **Performance testing**

Use Chrome DevTools and [Google PageSpeed Insights](https://pagespeed.web.dev/?utm_source=chatgpt.com).

Check these Core Web Vitals targets:

| Metric | Good target   |
| ------ | ------------- |
| LCP    | ≤ 2.5 seconds |
| INP    | ≤ 200 ms      |
| CLS    | ≤ 0.1         |

Also test:

- Desktop, tablet and mobile layouts.
- Slow network conditions.
- API timeouts and failed API responses.
- Loading, empty and error states.
- Authentication expiry and unauthorized API responses.

### **Test the API separately**

For example, if your frontend calls:

```plaintext
https://api.yourbank.com/accounts
```

Check:

- API availability.
- Correct CORS configuration for your Azure frontend domain.
- Authentication and authorization.
- Server-side validation of all financial operations.

Never rely on hiding a React button to protect a banking operation. The backend must enforce authorization.

## **10. Configure a custom domain**

Once the default Azure URL works:

1. Open your Static Web App in Azure Portal.
2. Select **Custom domains**.
3. Add your domain, such as `banking.example.com`.
4. Follow Azure's DNS ownership verification instructions.
5. Configure the required DNS record.
6. Wait for domain validation and certificate provisioning.
7. Test HTTPS.

For a banking application, enforce HTTPS and use secure authentication and authorization. Consider Microsoft Entra ID where appropriate.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://learn.microsoft.com\&sz=32)

Microsoft Learn+1

## **11. Configure rollback**

Imagine this production incident:

**Production incident**

Example

A developer deploys a new dashboard version. The transactions page crashes because of a JavaScript error.

**Goal:** Restore the previous working application quickly.

### **Method 1: Roll back using Git**

This is the simplest and most practical approach when using GitHub Actions.

Check the recent commits:

```bash
git log --oneline -5
```

Suppose the faulty commit is:

```plaintext
a123456 Fix transactions page
```

Revert it:

```bash
git revert a123456
git push origin main
```

What happens?

1. Git creates a new commit that reverses the faulty changes.
2. The push triggers GitHub Actions.
3. CI runs tests and builds the previous working behavior.
4. Azure receives the corrected deployment.
5. Test the production URL again.

**Why use&#x20;**`git revert`**&#x20;instead of&#x20;**`git reset`**?**

`git revert` preserves the shared commit history. It is generally safer for a production branch used by multiple developers.

### **Method 2: Redeploy a previous build artifact**

For stronger release management:

1. Save every successful production build as a versioned artifact.
2. Record its commit ID and release number.
3. Keep the last few known-good artifacts.
4. If production fails, redeploy the selected known-good artifact.

You can use the Azure Static Web Apps CLI:

```bash
npm install -D @azure/static-web-apps-cli
```

After obtaining a deployment token securely:

```bash
npx swa deploy ./previous-release \
  --env production \
  --deployment-token "$SWA_CLI_DEPLOYMENT_TOKEN"
```

The `previous-release` directory must contain the already-built static application, including its required configuration file. Do not commit the deployment token.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://learn.microsoft.com\&sz=32)

Microsoft Learn+1

**Production recommendation:** Keep versioned artifacts rather than depending only on rebuilding an old commit. This makes the rollback process more predictable.

### **Method 3: Use pull-request preview environments**

A useful deployment strategy:

```plaintext
feature branch
      |
      v
Create Pull Request
      |
      v
Deploy preview environment
      |
      v
QA testing and approval
      |
      v
Merge into main
      |
      v
Production deployment
```

Azure Static Web Apps can create preview environments for pull requests when configured with its GitHub Actions integration. This helps detect problems before production.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://learn.microsoft.com\&sz=32)

Microsoft Learn+1

## **12. Monitor production**

Use the following tools:

| Azure / external tool | Purpose                                  |
| --------------------- | ---------------------------------------- |
| Azure Monitor         | Monitor Azure resources                  |
| Application Insights  | Backend request and exception monitoring |
| GitHub Actions        | CI/CD status                             |
| Browser DevTools      | Frontend errors and network failures     |
| Sentry                | Frontend JavaScript error tracking       |

For a banking application, monitor transaction API failures, authentication errors, response times and unusual error spikes. Avoid logging access tokens, passwords or sensitive customer information.

## **13. Production deployment checklist**

**Deployment progress**

# **0%**

0 of 15 completed

Create React + Vite application

Configure React Router

Configure environment variables

Add staticwebapp.config.json

Create Azure Static Web App

Connect GitHub repository

Configure GitHub Actions secret

Configure build and test steps

Deploy to Azure

Test all five routes

Test API integration and CORS

Test mobile and desktop layouts

Configure custom domain and HTTPS

Test rollback procedure

Configure monitoring and alerts

Reset checklist

## **14. Interview-ready explanation**

**Question: How do you deploy a React + Vite application using Azure?**

You can answer:

> I use Azure Static Web Apps to host React applications built with Vite. I maintain the source code in GitHub and configure GitHub Actions for CI/CD.
>
> Whenever developers push changes to the main branch, the pipeline installs dependencies, executes unit tests, builds the production bundle and deploys the generated `dist` folder to Azure Static Web Apps.
>
> I configure SPA routing using `staticwebapp.config.json`, environment variables for API endpoints, and secure deployment tokens through GitHub Secrets.
>
> Before production deployment, I use pull-request preview environments for QA. After deployment, I validate routing, API integration, browser errors and performance. If a release fails, I revert the faulty commit or redeploy a previously stored build artifact.
>
> I also monitor production errors and API performance to maintain application reliability.

## **15. Official Azure learning resources**

- [Deploy a React app on Azure Static Web Apps](https://learn.microsoft.com/en-us/azure/static-web-apps/deploy-react?utm_source=chatgpt.com)
- [Azure Static Web Apps build configuration](https://learn.microsoft.com/azure/static-web-apps/build-configuration?utm_source=chatgpt.com)
- [Azure routing and configuration](https://learn.microsoft.com/en-gb/azure/static-web-apps/configuration?utm_source=chatgpt.com)
- [Azure Static Web Apps CLI deployment](https://learn.microsoft.com/en-us/azure/static-web-apps/static-web-apps-cli-deploy?utm_source=chatgpt.com)
- [Manage deployment tokens](https://learn.microsoft.com/en-us/azure/static-web-apps/deployment-token-management?utm_source=chatgpt.com)

## **Let's start the actual hands-on deployment**

We can complete this in stages, verifying each step before moving forward.

**First, do you already have an Azure account and subscription?**

# **Hands-on: Deploy a React + Vite banking dashboard using Google Cloud Platform (GCP)**

We'll build and deploy a React + Vite application using **Google Cloud Storage, Cloud CDN and GitHub Actions**.

This approach teaches you the core GCP deployment concepts used in production: cloud projects, IAM permissions, static hosting, load balancing, CDN caching, CI/CD, monitoring and rollback.

## **1. Understand the deployment architecture**

**React + Vite banking dashboard**

Dashboard · Accounts · Transactions · Investments · Profile

**GitHub repository**

Application source code

**GitHub Actions**

Install → Test → Build → Authenticate → Deploy

**Google Cloud Storage**

Stores Vite's production files

**External Application Load Balancer + Cloud CDN**

HTTPS · Custom domain · Global caching

**User's browser**

Securely accesses the dashboard

Backend APIs are separate and can run on Cloud Run, Google Kubernetes Engine or another backend platform.

**Why this architecture?**

- Cloud Storage stores static HTML, CSS, JavaScript and image files.
- Cloud CDN caches content closer to users.
- The external Application Load Balancer provides HTTPS and routes requests to the storage backend.
- GitHub Actions automates releases.

For a simpler learning-only deployment, Firebase Hosting is another Google Cloud ecosystem option. Here we'll learn the more infrastructure-oriented GCP approach.

## **2. Create your React + Vite application**

### **Install prerequisites**

You need:

- Node.js and npm
- Git
- VS Code
- A Google Cloud account
- A GitHub account
- Google Cloud CLI (`gcloud`)

Official tools:

- [Node.js](https://nodejs.org/?utm_source=chatgpt.com)
- [Git](https://git-scm.com/?utm_source=chatgpt.com)
- [Google Cloud CLI](https://cloud.google.com/sdk/docs/install?utm_source=chatgpt.com)
- [Google Cloud Console](https://console.cloud.google.com/?utm_source=chatgpt.com)

### **Create the project**

```bash
npm create vite@latest banking-dashboard -- --template react

cd banking-dashboard

npm install

npm install react-router-dom

npm install -D vitest jsdom @testing-library/react @testing-library/jest-dom
```

Start locally:

```bash
npm run dev
```

### **Suggested folder structure**

```plaintext
banking-dashboard/
├── public/
│   └── _redirects
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   └── Loading.jsx
│   ├── features/
│   │   ├── dashboard/
│   │   ├── accounts/
│   │   ├── transactions/
│   │   ├── investments/
│   │   └── profile/
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   └── main.jsx
├── .env.development
├── .env.production
├── package.json
└── vite.config.js
```

## **3. Configure React routing**

For this Cloud Storage deployment, I'll use `HashRouter` initially. It avoids a common static-hosting problem: the server receiving a request for `/transactions` and returning 404 because that route is managed by React.

Install React Router:

```bash
npm install react-router-dom
```

Create `src/App.jsx`:

```javascript
import { lazy, Suspense } from "react";
import {
  HashRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

const Dashboard = lazy(() => import("./features/dashboard/Dashboard"));
const Accounts = lazy(() => import("./features/accounts/Accounts"));
const Transactions = lazy(() => import("./features/transactions/Transactions"));
const Investments = lazy(() => import("./features/investments/Investments"));
const Profile = lazy(() => import("./features/profile/Profile"));

export default function App() {
  return (
    <HashRouter>
      <Suspense fallback={<p>Loading page...</p>}>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/accounts" element={<Accounts />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/investments" element={<Investments />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </Suspense>
    </HashRouter>
  );
}
```

Your URLs will look like:

```plaintext
https://your-domain.com/#/dashboard
https://your-domain.com/#/accounts
https://your-domain.com/#/transactions
```

The browser does not send the part after `#` to Cloud Storage, so React handles navigation without server-side rewrite rules.

## **4. Configure environment variables**

Create `.env.development`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Create `.env.production`:

```env
VITE_API_BASE_URL=https://api.yourbank.com
```

Create `src/services/api.js`:

```javascript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function getAccounts() {
  const response = await fetch(`${API_BASE_URL}/accounts`);

  if (!response.ok) {
    throw new Error("Unable to fetch accounts");
  }

  return response.json();
}
```

Remember: `VITE_` variables are embedded in the frontend build. Do not put database passwords, private keys, access tokens or other secrets in them.

## **5. Create your Google Cloud project**

[Google Chat - Apps Documentation](https://images.openai.com/static-rsc-4/eqNC4isMOnUuHl7kf8dbNbjH1ldWq_U0Sn2v2dsdPlypSXXSham-Ks4gX7HFerLzyi79-KSHPbswtHOUFTjGi6RAhtSFY1hqDFuSW5OwzWNDvMflP5H61OZGC5I6lQvda1ZJMmUtpY86yiwqfRM8Og2J-ohqaFl1VQndi48NhTM?purpose=inline)

[apps.make.com](https://apps.make.com/google-chat?utm_source=chatgpt.com)

1. Open the [Google Cloud Console](https://console.cloud.google.com/?utm_source=chatgpt.com).
2. Sign in.
3. Open the project selector.
4. Select **New Project**.
5. Enter:

| Setting      | Example                          |
| ------------ | -------------------------------- |
| Project name | Banking Dashboard                |
| Project ID   | `banking-dashboard-prod-123`     |
| Organization | Your organization, if applicable |

1. Select **Create**.
2. Link a billing account to the project.

Project IDs must be globally unique. Use your own project ID in the commands below.

### **Install and configure Google Cloud CLI**

Follow the [Google Cloud CLI installation guide](https://cloud.google.com/sdk/docs/install?utm_source=chatgpt.com).

Then open your terminal:

```bash
gcloud init
```

Authenticate:

```bash
gcloud auth login
```

Set your project:

```bash
gcloud config set project YOUR_PROJECT_ID
```

Verify:

```bash
gcloud config get-value project
```

Enable the required APIs:

```bash
gcloud services enable \
  storage.googleapis.com \
  compute.googleapis.com \
  iam.googleapis.com \
  iamcredentials.googleapis.com \
  sts.googleapis.com
```

These APIs support Cloud Storage, load balancing and the identity federation setup used by CI/CD.

## **6. Create a Cloud Storage bucket**

[Connect Streamlit to Google Cloud Storage - Streamlit Docs](https://images.openai.com/static-rsc-4/Q0czjqzR7IEYJIP2Bc4LbqPIOMxJJWoU9B06QzvP9WWUVv9biTJkPnZhZGFnZ_ATBZW97gLJ1451ua3OPHkDN8WvB8rd-NwMlBEftqkMGH9pMdeyG98xEO9vjb6-Vl_iKp2M_dM0pFLrGwtrYjC1ovVq9ZuTiZt8WbpvTBJ-_TA?purpose=inline)

[docs.streamlit.io](https://docs.streamlit.io/develop/tutorials/databases/gcs?utm_source=chatgpt.com)

Open **Cloud Storage → Buckets → Create** in the console.

Use these example settings:

| Setting                  | Value                                            |
| ------------------------ | ------------------------------------------------ |
| Bucket name              | `banking-dashboard-prod-123`                     |
| Location type            | Region                                           |
| Region                   | `asia-south1` (Mumbai)                           |
| Storage class            | Standard                                         |
| Access control           | Uniform                                          |
| Public access prevention | Not enforced for this public static-site example |

Alternatively, use:

```bash
gcloud storage buckets create \
  gs://YOUR_BUCKET_NAME \
  --location=asia-south1 \
  --uniform-bucket-level-access
```

Enable object versioning:

```bash
gcloud storage buckets update \
  gs://YOUR_BUCKET_NAME \
  --versioning
```

Versioning retains older object versions when an object is overwritten or deleted, which can help recover previous releases. It also creates storage costs, so plan a retention policy.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://docs.cloud.google.com\&sz=32)

Google Cloud Documentation+1

### **Important security decision**

A static React application contains public browser assets. Its HTML and JavaScript are not secret.

For this beginner setup, we'll make the website objects publicly readable, while keeping deployment permissions restricted.

```bash
gcloud storage buckets add-iam-policy-binding \
  gs://YOUR_BUCKET_NAME \
  --member=allUsers \
  --role=roles/storage.objectViewer
```

This makes objects in that bucket publicly readable. Do not upload customer statements, private documents, credentials or banking records to this bucket.

For a more restrictive production design, use a private bucket behind a supported load-balancer backend-bucket configuration and configure access accordingly. Google documents both approaches.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://docs.cloud.google.com\&sz=32)

Google Cloud Documentation+1

## **7. Build and manually deploy the application**

First, create a production build:

```bash
npm run build
```

Vite generates:

```plaintext
dist/
├── index.html
├── assets/
│   ├── index-xxxxx.js
│   └── index-xxxxx.css
└── ...
```

Upload the files:

```bash
gcloud storage rsync dist gs://YOUR_BUCKET_NAME \
  --recursive
```

Configure cache headers so the HTML is revalidated, while content-hashed assets can be cached for longer:

```bash
gcloud storage objects update \
  gs://YOUR_BUCKET_NAME/index.html \
  --cache-control="no-cache,max-age=0,must-revalidate"
```

For hashed assets, you can use:

```bash
gcloud storage objects update \
  "gs://YOUR_BUCKET_NAME/assets/**" \
  --recursive \
  --cache-control="public,max-age=31536000,immutable"
```

If your installed CLI does not accept the wildcard form for that command, set the metadata through the console or use a recursive object-metadata operation supported by your CLI version.

For a quick initial test, open:

```plaintext
https://storage.googleapis.com/YOUR_BUCKET_NAME/index.html
```

This verifies that the uploaded object is readable. It is not yet your custom HTTPS domain or CDN URL.

## **8. Configure HTTPS and Cloud CDN**

Cloud Storage alone does not provide HTTPS for your custom domain. For that, we'll connect the bucket to an external Application Load Balancer and attach a Google-managed SSL certificate.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://docs.cloud.google.com\&sz=32)

Google Cloud Documentation+1

[Static website with Pulumi, YAML, MkDocs, GCP, and CI/CD :: Welcome to the World of Tomorrow  — Welcome to my blog!](https://images.openai.com/static-rsc-4/XvDwgAg-0vUNOqIs9xbu3-jyaX1HvSKJBdF29Dz6xI24sJBH5HATzv438pJdKZjTfh6LfAGk7_rxU3H22aiR-qPdgs5CQdWpboCZmE_OhFKRfw7DGpTfEQdqTcV5GKZvKZam3jEewoOvfSRWi0cjsfOBv2eSSxDJU0ZmbmVBkUc?purpose=inline)

[juliopdx.com](https://juliopdx.com/2022/11/06/static-website-with-pulumi-yaml-mkdocs-gcp-and-ci/cd/?utm_source=chatgpt.com)

### **Create the load balancer**

In Google Cloud Console:

1. Search for **Load balancing**.
2. Select **Create load balancer**.
3. Choose an Application Load Balancer.
4. Choose public-facing (external).
5. Choose global deployment.
6. Configure the backend.

### **Backend configuration**

Create a backend bucket:

| Setting              | Value                         |
| -------------------- | ----------------------------- |
| Backend bucket name  | `banking-dashboard-backend`   |
| Cloud Storage bucket | Your banking dashboard bucket |
| Cloud CDN            | Enabled                       |

### **Frontend configuration**

| Setting     | Value                          |
| ----------- | ------------------------------ |
| Protocol    | HTTPS                          |
| IP address  | Create a new static IP         |
| Port        | 443                            |
| Certificate | Google-managed SSL certificate |
| Domain      | `banking.example.com`          |

### **Routing configuration**

Set the default route to your Cloud Storage backend bucket.

Review the configuration and create the load balancer.

Google's setup guide covers the backend bucket, frontend, certificate and URL map configuration.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://docs.cloud.google.com\&sz=32)

Google Cloud Documentation+1

### **Connect your domain**

After the load balancer is created:

1. Copy its external IP address.
2. Open your domain registrar's DNS settings.
3. Add an A record:

| Type | Name      | Value                 |
| ---- | --------- | --------------------- |
| A    | `banking` | Your load balancer IP |

1. Wait for DNS propagation.
2. Wait for the Google-managed certificate to become active.
3. Open `https://banking.example.com`.

Certificate provisioning can take time. Check its status in the load balancer configuration rather than assuming HTTPS is ready immediately.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://docs.cloud.google.com\&sz=32)

Google Cloud Documentation+1

**Cost warning:** The load balancer, reserved IP address, Cloud CDN traffic and Cloud Storage usage can incur charges. Review the [Google Cloud Pricing Calculator](https://cloud.google.com/products/calculator?utm_source=chatgpt.com) before creating production resources.

## **9. Configure GitHub CI/CD with Workload Identity Federation**

Now we'll automate deployments.

The secure approach is **Workload Identity Federation (WIF)**. GitHub Actions uses an OIDC token to obtain short-lived Google Cloud credentials. This avoids storing a long-lived service-account JSON key in GitHub.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://docs.cloud.google.com\&sz=32)

Google Cloud Documentation+1

### **Step A: Create a service account**

Set these shell variables using your own values:

```bash
export PROJECT_ID="YOUR_PROJECT_ID"
export PROJECT_NUMBER="YOUR_PROJECT_NUMBER"
export BUCKET="YOUR_BUCKET_NAME"
export GITHUB_REPO="YOUR_GITHUB_USERNAME/banking-dashboard"
```

Get your project number:

```bash
gcloud projects describe "$PROJECT_ID" \
  --format="value(projectNumber)"
```

Create a deployment service account:

```bash
gcloud iam service-accounts create github-deployer \
  --display-name="GitHub Actions deployment"
```

Set the service account email:

```bash
export SA_EMAIL="github-deployer@${PROJECT_ID}.iam.gserviceaccount.com"
```

Give it access to deploy files into the bucket:

```bash
gcloud storage buckets add-iam-policy-binding \
  gs://"$BUCKET" \
  --member="serviceAccount:${SA_EMAIL}" \
  --role="roles/storage.objectAdmin"
```

This role is broad enough to upload, overwrite and manage objects in the deployment bucket. Keep it scoped to this bucket, not the entire project.

### **Step B: Create a Workload Identity Pool**

```bash
gcloud iam workload-identity-pools create github-pool \
  --location=global \
  --display-name="GitHub Actions Pool"
```

### **Step C: Create the GitHub OIDC provider**

```bash
gcloud iam workload-identity-pools providers create-oidc github-provider \
  --location=global \
  --workload-identity-pool=github-pool \
  --display-name="GitHub Provider" \
  --issuer-uri="https://token.actions.githubusercontent.com" \
  --attribute-mapping="google.subject=assertion.sub,attribute.repository=assertion.repository" \
  --attribute-condition="assertion.repository == '${GITHUB_REPO}'"
```

### **Step D: Allow your GitHub repository to use the service account**

```bash
gcloud iam service-accounts add-iam-policy-binding "$SA_EMAIL" \
  --role="roles/iam.workloadIdentityUser" \
  --member="principalSet://iam.googleapis.com/projects/${PROJECT_NUMBER}/locations/global/workloadIdentityPools/github-pool/attribute.repository/${GITHUB_REPO}"
```

Get your provider resource name:

```bash
gcloud iam workload-identity-pools providers describe github-provider \
  --location=global \
  --workload-identity-pool=github-pool \
  --format="value(name)"
```

It should resemble:

```plaintext
projects/PROJECT_NUMBER/locations/global/workloadIdentityPools/github-pool/providers/github-provider
```

Keep that full value for GitHub configuration.

## **10. Configure GitHub repository variables**

Push your application into GitHub if you haven't already:

```bash
git init
git add .
git commit -m "Initial banking dashboard"
git branch -M main

git remote add origin \
  https://github.com/YOUR_GITHUB_USERNAME/banking-dashboard.git

git push -u origin main
```

Open:

`GitHub → Repository → Settings → Secrets and variables → Actions → Variables`

Add these variables:

| Variable              | Value                           |
| --------------------- | ------------------------------- |
| `GCP_PROJECT_ID`      | Your project ID                 |
| `GCP_PROJECT_NUMBER`  | Your project number             |
| `GCP_WIF_PROVIDER`    | Full WIF provider resource name |
| `GCP_SERVICE_ACCOUNT` | Service account email           |
| `GCP_BUCKET`          | Your bucket name                |
| `VITE_API_BASE_URL`   | Production API URL              |

These are configuration values, not private credentials. The service account has permissions only because the federation trust and IAM bindings authorize it.

## **11. Create the GitHub Actions workflow**

Create:

```plaintext
.github/workflows/deploy.yml
```

Use this workflow:

```yaml

name: Deploy Banking Dashboard to GCP

on:
  push:
    branches:
      - main

permissions:
  contents: read
  id-token: write

concurrency:
  group: banking-production
  cancel-in-progress: false

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout source
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Run tests
        run: npm run test

      - name: Build application
        run: npm run build
        env:
          VITE_API_BASE_URL: ${{ vars.VITE_API_BASE_URL }}

      - name: Authenticate with Google Cloud
        uses: google-github-actions/auth@v2
        with:
          workload_identity_provider: ${{ vars.GCP_WIF_PROVIDER }}
          service_account: ${{ vars.GCP_SERVICE_ACCOUNT }}

      - name: Setup Google Cloud CLI
        uses: google-github-actions/setup-gcloud@v2
        with:
          project_id: ${{ vars.GCP_PROJECT_ID }}

      - name: Upload versioned assets
        run: |
          gcloud storage rsync dist gs://${{ vars.GCP_BUCKET }} \
            --recursive

      - name: Set HTML cache policy
        run: |
          gcloud storage objects update \
            gs://${{ vars.GCP_BUCKET }}/index.html \
            --cache-control="no-cache,max-age=0,must-revalidate"

      - name: Invalidate Cloud CDN
        run: |
          gcloud compute url-maps invalidate-cdn-cache YOUR_URL_MAP_NAME \
            --path="/*" \
            --global

```

Replace `YOUR_URL_MAP_NAME` with the URL map name created for your load balancer. You can find it in the load balancer details in Google Cloud Console.

A few important details:

- Upload the files before updating `index.html`. This prevents the new HTML from referring to assets that have not yet arrived.
- This workflow intentionally does not delete old hashed assets. That helps old browser sessions continue to load their JavaScript chunks during a release transition.
- The CDN invalidation command requires the deployment identity to have permission to invalidate the relevant URL map. Grant the narrowest suitable load-balancer permission for your setup.
- Protect your `main` branch with required reviews and passing checks.

GitHub's authentication action and Google Cloud's WIF documentation explain the OIDC setup.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://docs.cloud.google.com\&sz=32)

Google Cloud Documentation+1

## **12. Deploy your application**

Push the workflow and application code:

```bash
git add .
git commit -m "Configure GCP deployment pipeline"
git push origin main
```

Open:

`GitHub → Repository → Actions`

Your pipeline should execute these stages:

1. **Checkout**

   GitHub downloads your application source code.
2. **Install dependencies**

   `npm ci` installs dependencies from the lockfile.
3. **Test**

   Vitest executes your unit tests.
4. **Build**

   Vite generates the production `dist` directory.
5. **Authenticate**

   GitHub obtains short-lived Google Cloud credentials using WIF.
6. **Deploy**

   Files are uploaded to your Cloud Storage bucket.
7. **Invalidate CDN cache**

   Cloud CDN is asked to refresh cached content.

Expected result

Your application should be available at your configured HTTPS domain.

## **13. Test the deployed application**

Test the real production URL, not just your local development server.

### **Functional testing**

| Test                 | Expected result               |
| -------------------- | ----------------------------- |
| Open dashboard       | Dashboard renders             |
| Open accounts        | Accounts page renders         |
| Open transactions    | Transactions page renders     |
| Open investments     | Investments page renders      |
| Open profile         | Profile page renders          |
| Refresh a route      | React application still works |
| Navigate using links | No unexpected page errors     |
| Open browser console | No critical JavaScript errors |
| Inspect Network tab  | JS and CSS load successfully  |

Because we're using `HashRouter`, refreshing `/#/transactions` should work without a server-side rewrite.

### **Performance testing**

Use [PageSpeed Insights](https://pagespeed.web.dev/?utm_source=chatgpt.com) and Chrome DevTools.

Check:

| Metric | Good target   |
| ------ | ------------- |
| LCP    | ≤ 2.5 seconds |
| INP    | ≤ 200 ms      |
| CLS    | ≤ 0.1         |

Also verify:

- CDN caching of static assets.
- Lazy-loaded route chunks.
- Mobile responsiveness.
- Slow network behavior.
- API failures and loading indicators.

### **Banking security testing**

Test these scenarios:

1. Unauthenticated users cannot access protected account data.
2. Users cannot access another customer's account by changing an ID.
3. Backend APIs enforce authorization independently of React.
4. Authentication tokens are not exposed in browser logs.
5. CORS allows only the required application origins.
6. Financial transactions are validated on the backend.

The React frontend is a presentation layer, not a security boundary.

## **14. Configure rollback**

Imagine a production release introduces a bug in the transactions page.

We need to restore the previous working release.

### **Method 1: Git revert**

This is the easiest approach with the GitHub Actions pipeline.

Find the faulty commit:

```bash
git log --oneline -5
```

Revert it:

```bash
git revert <FAULTY_COMMIT_ID>
git push origin main
```

The push triggers the deployment workflow again.

The pipeline tests, builds and deploys the corrected application.

### **Method 2: Restore an earlier release artifact**

A stronger production strategy is to retain each successful build.

For example:

```plaintext
releases/
├── release-001/
├── release-002/
├── release-003/
└── release-004/
```

If release 004 has a problem, redeploy release 003:

```bash
gcloud storage rsync \
  ./releases/release-003 \
  gs://YOUR_BUCKET_NAME \
  --recursive
```

Then invalidate the CDN:

```bash
gcloud compute url-maps invalidate-cdn-cache YOUR_URL_MAP_NAME \
  --path="/*" \
  --global
```

Keep previous hashed assets available during rollback, because an already-open browser tab might still request an older JavaScript chunk.

### **Method 3: Recover individual objects using versioning**

Cloud Storage Object Versioning retains older generations of overwritten objects.

You can inspect object versions in the Google Cloud Console:

`Cloud Storage → Buckets → Your bucket → Show versions`

Find the previous `index.html` generation and restore it.

Remember to invalidate the CDN afterwards. Object versioning is a recovery mechanism, not a complete release-management strategy.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://docs.cloud.google.com\&sz=32)

Google Cloud Documentation+1

## **15. Configure production monitoring**

Use these services:

| GCP service                  | Purpose                                       |
| ---------------------------- | --------------------------------------------- |
| Cloud Monitoring             | Resource monitoring and alerts                |
| Cloud Logging                | Infrastructure and service logs               |
| Cloud CDN metrics            | Cache performance                             |
| Cloud Load Balancing metrics | Request and backend monitoring                |
| Error Reporting              | Application error monitoring where integrated |
| Sentry                       | Frontend JavaScript errors                    |

Set up alerts for:

- Increased API errors.
- High API response time.
- Unusual traffic spikes.
- Deployment failures.
- Unexpected increases in CDN or load-balancer costs.

For banking applications, never log passwords, session tokens, full card numbers or sensitive customer data.

## **16. GCP deployment checklist**

**GCP deployment progress**

# **0%**

0 of 20 completed

Install Node.js, Git and Google Cloud CLI

Create GCP project and configure billing

Enable required Google Cloud APIs

Create Cloud Storage bucket

Enable object versioning

Configure bucket access

Build and manually upload React application

Create external Application Load Balancer

Configure backend bucket and Cloud CDN

Configure custom domain and HTTPS

Create GitHub deployment service account

Configure Workload Identity Federation

Configure GitHub Actions variables

Create CI/CD workflow

Push code and deploy

Test all five React routes

Test API integration and CORS

Test performance and mobile responsiveness

Test rollback

Configure monitoring and alerts

Reset checklist

## **17. Interview-ready answer**

**Question: How do you deploy a React + Vite application using GCP?**

> I use Google Cloud Storage to host the production build generated by Vite. I configure an external Application Load Balancer with a backend bucket and Cloud CDN to serve the application over HTTPS.
>
> I maintain the source code in GitHub and use GitHub Actions for CI/CD. The pipeline installs dependencies, executes unit tests, generates the production build and authenticates to GCP through Workload Identity Federation.
>
> The pipeline uploads the build files to Cloud Storage and invalidates CDN cache when necessary.
>
> I test application routing, API integration, performance and browser errors after deployment. For rollback, I use Git revert or redeploy a previously stored production artifact. I also configure monitoring and alerts to detect production issues.

## **18. Official GCP documentation**

- [Cloud Storage static website hosting](https://docs.cloud.google.com/storage/docs/hosting-static-website?utm_source=chatgpt.com)
- [Cloud CDN with backend buckets](https://docs.cloud.google.com/cdn/docs/setting-up-cdn-with-bucket?utm_source=chatgpt.com)
- [Global external Application Load Balancer setup](https://docs.cloud.google.com/load-balancing/docs/https/setup-global-ext-https-buckets?utm_source=chatgpt.com)
- [Workload Identity Federation for CI/CD](https://docs.cloud.google.com/iam/docs/workload-identity-federation-with-deployment-pipelines?utm_source=chatgpt.com)
- [Cloud Storage Object Versioning](https://docs.cloud.google.com/storage/docs/object-versioning?hl=en\&utm_source=chatgpt.com)
- [Google Cloud Build automation](https://docs.cloud.google.com/build/docs/automate-builds?utm_source=chatgpt.com)

## **Let's do the actual deployment**

I suggest we complete this one stage at a time, checking each configuration before moving on.

**First, do you already have a Google Cloud account with billing enabled, or do we need to set that up from scratch?**
