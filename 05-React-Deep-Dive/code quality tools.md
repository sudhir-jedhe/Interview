For React projects, I use **ESLint for code linting** and **Prettier for code formatting**.

### **1. ESLint – Code Linting**

ESLint identifies coding mistakes, potential bugs and bad coding practices.

Examples:

- Unused variables and imports.
- Missing React Hook dependencies.
- Incorrect React Hook usage.
- Undefined variables.
- Code quality issues.

Install:

```bash
npm install -D eslint @eslint/js
npm install -D eslint-plugin-react eslint-plugin-react-hooks
```

### **2. Prettier – Code Formatting**

Prettier automatically formats code to maintain consistent coding standards.

Examples:

- Indentation.
- Single or double quotes.
- Semicolons.
- Line length.
- Consistent spacing.

Install:

```bash
npm install -D prettier
```

Example configuration `.prettierrc`:

```json
{
  "singleQuote": true,
  "semi": true,
  "tabWidth": 2,
  "printWidth": 100,
  "trailingComma": "es5"
}
```

### **3. ESLint vs Prettier**

| ESLint                    | Prettier                        |
| ------------------------- | ------------------------------- |
| Finds code issues         | Formats code                    |
| Identifies potential bugs | Maintains consistent styling    |
| Checks React Hooks rules  | Handles indentation and spacing |
| Enforces coding rules     | Applies formatting rules        |

### **4. How do you integrate them into a React + Vite project?**

In `package.json`:

```json
{
  "scripts": {
    "lint": "eslint .",
    "format": "prettier --write .",
    "format:check": "prettier --check ."
  }
}
```

Run:

```bash
npm run lint
npm run format
npm run format:check
```

### **5. How do you enforce these in CI/CD?**

In a Jenkins pipeline:

```groovy
stage('Code Quality') {
    steps {
        sh 'npm ci'
        sh 'npm run lint'
        sh 'npm run format:check'
    }
}
```

If linting or formatting checks fail, the pipeline should fail before deployment.

### **6. Senior React Developer – Interview Answer**

I use ESLint for code linting and Prettier for code formatting in React applications.

ESLint helps identify potential bugs, unused variables, incorrect React Hook usage and coding-standard violations.

Prettier maintains consistent code formatting, including indentation, quotes, semicolons and line spacing.

I integrate both tools with VS Code so developers get immediate feedback while writing code.

I also configure linting and formatting checks in the Jenkins CI/CD pipeline to maintain consistent code quality across the team and prevent problematic code from being merged or deployed.

**Additional tools:** Husky and lint-staged can run ESLint and Prettier automatically on staged files before a Git commit.

Exactly! **Husky + lint-staged** help enforce code quality automatically before developers commit code to Git.

Let's understand this with your React + Vite banking dashboard.

## **1. What is Husky?**

**Husky** manages Git hooks.

A Git hook allows you to execute commands automatically when a Git event occurs.

For example:

- Before commit → run linting and formatting.
- Before push → run tests.
- On commit message → validate commit message format.

## **2. What is lint-staged?**

**lint-staged** runs configured commands only on files staged for the next Git commit.

For example, if you modify:

- `Dashboard.tsx`
- `Accounts.tsx`
- `Transactions.tsx`

It runs ESLint and Prettier on those staged files instead of checking the entire project.

## **3. Hands-on implementation**

**Step 1: Install dependencies**

```bash
npm install -D husky lint-staged
```

**Step 2: Initialize Husky**

```bash
npx husky init
```

This creates the `.husky` directory and configures Git hooks.

**Step 3: Configure lint-staged**

Add this to `package.json`:

```json
{
  "scripts": {
    "lint": "eslint .",
    "format": "prettier --write .",
    "prepare": "husky"
  },
  "lint-staged": {
    "*.{js,jsx,ts,tsx}": [
      "eslint --fix",
      "prettier --write"
    ],
    "*.{json,css,scss,md}": [
      "prettier --write"
    ]
  }
}
```

**Step 4: Configure the pre-commit hook**

Create `.husky/pre-commit`:

```bash
npx lint-staged
```

## **4. Understand the complete workflow**

**Developer modifies React components**

Dashboard.tsx, Accounts.tsx

**git add .**

Files enter Git staging area

**git commit**

Husky triggers pre-commit hook

**lint-staged**

Runs only against staged files

**ESLint**

Find/fix code issues

**Prettier**

Format code

Success

**Git commit created**

If a check fails, the commit is blocked until the issue is fixed.

## **5. What happens if ESLint fails?**

Example:

```typescript
const userName = 'Sudhir';

const Dashboard = () => {
  return <h1>Banking Dashboard</h1>;
};
```

If ESLint reports an unused variable, the pre-commit hook fails if that rule is configured as an error.

The developer fixes the issue and commits again.

**Important:** `eslint --fix` only fixes automatically fixable issues. Some errors still require manual correction.

## **6. Husky vs lint-staged**

| Tool        | Responsibility                |
| ----------- | ----------------------------- |
| Husky       | Triggers Git hooks            |
| lint-staged | Runs commands on staged files |
| ESLint      | Checks code quality           |
| Prettier    | Formats code                  |

## **7. Senior-level interview answer**

In my React projects, I use Husky and lint-staged to automate code quality checks before Git commits.

Husky triggers the pre-commit hook, and lint-staged executes ESLint and Prettier only on the staged files.

For example, when a developer modifies Dashboard.tsx or Accounts.tsx, ESLint checks for coding issues and Prettier formats the files before the commit is created.

If any non-fixable linting issue occurs, the commit is blocked until the developer fixes it.

I also maintain linting and formatting checks in the Jenkins CI/CD pipeline because Git hooks can be bypassed using --no-verify. This ensures code quality is checked centrally as well.

**Senior interview follow-up:** What is the difference between Husky pre-commit hooks, pre-push hooks and Jenkins CI pipeline checks?

The main difference is **when the checks execute and what level of validation they perform**.

In a React banking application, I would use all three at different stages of the development workflow.

## **1. Difference between Pre-commit, Pre-push and Jenkins CI**

| Feature           | Pre-commit        | Pre-push               | Jenkins CI                          |
| ----------------- | ----------------- | ---------------------- | ----------------------------------- |
| Tool              | Husky             | Husky                  | Jenkins                             |
| Execution         | Before Git commit | Before Git push        | After code is pushed / PR triggered |
| Scope             | Staged files      | Local commit or branch | Complete project                    |
| ESLint            | Yes               | Optional               | Yes                                 |
| Prettier          | Yes               | Optional               | Yes                                 |
| Unit tests        | Optional          | Yes                    | Yes                                 |
| Integration tests | Usually no        | Optional               | Yes                                 |
| Build validation  | Usually no        | Optional               | Yes                                 |
| Deployment        | No                | No                     | Can deploy                          |
| Can be bypassed?  | Yes               | Yes                    | Controlled centrally                |

## **2. Pre-commit hook**

**Purpose:** Catch basic coding issues before creating a commit.

Example `.husky/pre-commit`:

```bash
npx lint-staged
```

`package.json`:

```json
{
  "lint-staged": {
    "*.{js,jsx,ts,tsx}": [
      "eslint --fix",
      "prettier --write"
    ]
  }
}
```

Example:

A developer modifies `Dashboard.tsx`.

When they execute:

```bash
git add .
git commit -m "Add dashboard feature"
```

Husky triggers lint-staged.

- ESLint checks the code.
- Prettier formats the code.
- If a non-fixable error occurs, commit is blocked.

## **3. Pre-push hook**

**Purpose:** Run additional checks before sending commits to the remote repository.

Example `.husky/pre-push`:

```bash
npm run test:unit
```

You can also execute:

```bash
npm run lint
npm run build
```

Example:

A developer has completed the Transactions feature.

Before pushing, the hook runs unit tests and verifies that the application builds successfully.

If tests fail, the push is blocked.

Avoid running lengthy E2E suites locally on every push unless the project needs that level of protection.

## **4. Jenkins CI pipeline**

**Purpose:** Centrally validate the code submitted to the repository.

Unlike local Git hooks, Jenkins runs on a CI server and provides consistent validation for the team.

Example Jenkins pipeline:

```groovy
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Lint') {
            steps {
                sh 'npm run lint'
            }
        }

        stage('Formatting Check') {
            steps {
                sh 'npm run format:check'
            }
        }

        stage('Unit Tests') {
            steps {
                sh 'npm run test:unit -- --run'
            }
        }

        stage('Production Build') {
            steps {
                sh 'npm run build'
            }
        }

        stage('Deploy to Staging') {
            steps {
                echo 'Deploy application to staging'
            }
        }
    }
}
```

For a mature project, I would also add:

- Integration and E2E tests using Playwright.
- SonarQube code quality analysis.
- npm dependency vulnerability scanning.
- Bundle-size regression checks.
- Deployment approval and production smoke tests.

## **5. Complete development workflow**

**Developer writes React code**

**1. Husky – Pre-commit**

ESLint + Prettier on staged files

Commit validation

**2. Husky – Pre-push**

Unit tests + optional build check

Local push validation

**GitHub / Bitbucket Pull Request**

**3. Jenkins CI**

Lint → Tests → Security scans → Build → E2E

Central validation

**Merge approval and deployment**

## **6. Important senior-level point**

What happens if a developer executes:

```bash
git commit --no-verify
```

This can bypass local pre-commit hooks.

Similarly, local hooks are not a reliable security boundary.

**My approach:**

- Use Husky for fast developer feedback.
- Use pre-push for additional local validation.
- Use Jenkins as the mandatory central quality gate.
- Configure branch protection so pull requests cannot merge without successful required CI checks.

## **7. Interview-ready answer**

I use three levels of validation in my React development workflow.

First, Husky pre-commit hooks execute ESLint and Prettier through lint-staged on modified files. This catches basic coding issues before a commit is created.

Second, I use pre-push hooks to run unit tests and optionally verify the production build before pushing code to the remote repository.

Third, Jenkins performs centralized validation after code is pushed or a pull request is created. It runs linting, formatting checks, unit tests, integration tests, security scans, production builds and E2E tests.

Finally, I configure branch protection so merging is allowed only when mandatory CI checks pass.

This gives developers quick feedback locally while ensuring consistent quality across the team.

**Remember:** Husky improves developer experience; Jenkins enforces team-wide quality standards.

# **What is SonarQube and how do you use it in a React project?**

**SonarQube** is a code quality and security analysis platform. It scans your source code and identifies bugs, code smells, security vulnerabilities and maintainability issues.

In a React + TypeScript banking application, you can use it to identify problems before code reaches production.

For example:

- Unused variables and unnecessary code.
- Duplicate code.
- Complex functions.
- Potential bugs.
- Security vulnerabilities.
- Poor test coverage.
- Maintainability problems.

**Important distinction:**

- ESLint checks coding rules and common JavaScript/React mistakes.
- Prettier formats code.
- SonarQube performs broader code quality and security analysis and tracks issues over time.

## **1. How SonarQube works**

SonarQube has two main parts:

- **SonarQube Server:** Stores analysis results and displays dashboards, issues, metrics and quality gates.
- **SonarScanner:** Runs against your project, analyses the source code and sends the results to the server.

For example, in your banking dashboard:

```plaintext
React + TypeScript source code
          |
          v
     SonarScanner
          |
          v
     SonarQube Server
          |
          v
   Code Quality Dashboard
          |
          v
 Bugs | Vulnerabilities | Code Smells
 Coverage | Duplications | Quality Gate
```

SonarQube supports React JSX, JavaScript, TypeScript and CSS/SCSS analysis.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://docs.sonarsource.com\&sz=32)

Sonar Documentation+1

## **2. Install SonarQube locally**

For learning, use Docker Desktop and a local SonarQube Community Build instance.

**Step 1: Start Docker Desktop.**

**Step 2: Run SonarQube**

```bash
docker run -d \
  --name sonarqube \
  -p 9000:9000 \
  -v sonarqube_data:/opt/sonarqube/data \
  -v sonarqube_extensions:/opt/sonarqube/extensions \
  sonarqube:community
```

This is a local learning setup, not a recommended production deployment.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://docs.sonarsource.com\&sz=32)

Sonar Documentation+1

**Step 3: Open SonarQube**

Open:

[SonarQube local dashboard](http://localhost:9000?utm_source=chatgpt.com)

Default initial credentials:

```plaintext
Username: admin
Password: admin
```

You will be prompted to change the password.

**Step 4: Create a project**

1. Select **Create Project**.
2. Select a local project.
3. Enter project name: `banking-dashboard`.
4. Enter project key: `banking-dashboard`.
5. Create the project.
6. Generate an analysis token and keep it secure.

The token lets your scanner authenticate with the server.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://docs.sonarsource.com\&sz=32)

Sonar Documentation+1

## **3. Configure SonarQube in your Vite project**

Open your banking dashboard project terminal.

Install the scanner:

```bash
npm install -D @sonar/scan
```

The current SonarScanner for NPM requires Node.js 18.20.0 or later for JavaScript/TypeScript/CSS analysis.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://docs.sonarsource.com\&sz=32)

Sonar Documentation+1

Create a file named `sonar-project.properties` in the project root:

```properties
sonar.projectKey=banking-dashboard
sonar.projectName=Banking Dashboard

sonar.sources=src
sonar.tests=src
sonar.test.inclusions=**/*.test.ts,**/*.test.tsx,**/*.spec.ts,**/*.spec.tsx

sonar.exclusions=**/node_modules/**,**/dist/**,**/coverage/**

sonar.sourceEncoding=UTF-8

sonar.javascript.lcov.reportPaths=coverage/lcov.info
```

This tells SonarQube:

- Which source files to analyse.
- Which files are tests.
- Which generated files to ignore.
- Where to find test coverage.

## **4. Generate test coverage**

SonarQube does not generate test coverage itself. Your testing tool generates the report, and SonarQube imports it.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://docs.sonarsource.com\&sz=32)

Sonar Documentation

If you use Vitest:

Install coverage support:

```bash
npm install -D @vitest/coverage-v8
```

Run:

```bash
npx vitest run --coverage
```

Ensure your Vitest configuration generates an LCOV report:

```typescript
// vite.config.ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov'],
    },
  },
});
```

This should generate:

```plaintext
coverage/lcov.info
```

## **5. Run SonarQube analysis**

On macOS/Linux:

```bash
export SONAR_HOST_URL=http://localhost:9000
export SONAR_TOKEN=your_generated_token
```

Then execute:

```bash
npx @sonar/scan
```

You can also add a script:

```json
{
  "scripts": {
    "sonar": "sonar-scanner"
  }
}
```

For the NPM scanner, use its documented command or JavaScript API rather than assuming a globally installed `sonar-scanner` executable. The simplest approach is:

```bash
npx @sonar/scan
```

[image](https://www.google.com/s2/favicons?domain=https://docs.sonarsource.com\&sz=32)

Sonar Documentation+2

## **6. Understand the SonarQube dashboard**

After successful analysis, open your project in SonarQube.

[SonarQube - Static Tool to Analyse and Inspect Code Quality](https://images.openai.com/static-rsc-4/Zf92gbhrlok2TNAdd9P6HosYdW_8-muwcvUgXEKhMnC8MZHfZoYM2o2v9el7UQT51clpTuQpGDj1D3mj7pTHbSDt_T8cZEluu6qSCaEo3PyDO_mQKWuqUsluiwcL3hl2zFFR1JcnLaC-0qbQdrZxJNEoIkLRlBl3tx_sq5FWTag?purpose=inline)

8

You will see several important metrics:

| Metric          | Meaning                                        |
| --------------- | ---------------------------------------------- |
| Bugs            | Potential coding defects                       |
| Vulnerabilities | Security weaknesses                            |
| Code Smells     | Maintainability problems                       |
| Coverage        | Code executed by tests                         |
| Duplications    | Repeated code                                  |
| Maintainability | Estimated effort to fix maintainability issues |
| Quality Gate    | Overall pass/fail status                       |

### **Example: Issues in a banking dashboard**

Suppose SonarQube identifies:

```typescript
function AccountDetails({ account }) {
  const balance = account.balance;

  if (account.balance > 0) {
    return <div>{balance}</div>;
  }

  return <div>Zero balance</div>;
}
```

Possible improvements include:

- Add TypeScript types for account data.
- Handle missing or null account data.
- Avoid unnecessary variables.
- Add tests for zero and positive balances.

Another important example:

```typescript
<div
  dangerouslySetInnerHTML={{ __html: apiResponse.message }}
/>
```

If `apiResponse.message` contains untrusted HTML, this can introduce an XSS vulnerability. Use safe text rendering or sanitize HTML with a suitable sanitizer.

SonarQube can flag certain risky patterns, but it cannot guarantee that your application is secure.

## **7. Integrate SonarQube with Jenkins**

This is where SonarQube becomes especially useful for a senior React developer.

Your pipeline can perform:

1. Checkout source code.
2. Install dependencies.
3. Run ESLint.
4. Run unit tests and generate coverage.
5. Build the React application.
6. Execute SonarQube analysis.
7. Check the Quality Gate.
8. Allow or block merging/release.

Example Jenkins pipeline (assuming the SonarQube Jenkins plugin and server configuration are set up):

```groovy
pipeline {
    agent any

    stages {
        stage('Install') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Lint') {
            steps {
                sh 'npm run lint'
            }
        }

        stage('Unit Tests') {
            steps {
                sh 'npx vitest run --coverage'
            }
        }

        stage('Build') {
            steps {
                sh 'npm run build'
            }
        }

        stage('SonarQube Analysis') {
            steps {
                withSonarQubeEnv('SonarQube') {
                    sh 'npx @sonar/scan'
                }
            }
        }

        stage('Quality Gate') {
            steps {
                timeout(time: 5, unit: 'MINUTES') {
                    waitForQualityGate abortPipeline: true
                }
            }
        }
    }
}
```

Configure the Jenkins SonarQube server connection, credentials and webhook before using this pipeline.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://docs.sonarsource.com\&sz=32)

Sonar Documentation+1

## **8. What is a Quality Gate?**

A Quality Gate is a set of conditions used to decide whether analysed code meets your team's quality requirements.

For example, you might configure:

| Condition                       | Example team target |
| ------------------------------- | ------------------- |
| New code coverage               | At least 80%        |
| New code duplication            | Below 3%            |
| New blocker issues              | 0                   |
| New critical vulnerabilities    | 0                   |
| New critical reliability issues | 0                   |

These are illustrative targets, not universal defaults. You configure the conditions according to your project's requirements.

If the Quality Gate fails, Jenkins can stop the pipeline and prevent the change from being merged or released.

## **9. SonarQube vs ESLint vs Prettier**

| Tool        | Main responsibility                                 |
| ----------- | --------------------------------------------------- |
| ESLint      | JavaScript/React coding rules                       |
| Prettier    | Code formatting                                     |
| Husky       | Git hooks                                           |
| lint-staged | Checks staged files                                 |
| SonarQube   | Code quality, security and maintainability analysis |
| Jenkins     | Centralized CI/CD execution                         |

## **10. Senior React Developer interview answer**

I use SonarQube for static code analysis and continuous code quality monitoring in React applications.

First, I configure a SonarQube project and integrate the SonarScanner with our React + TypeScript application.

I configure the analysis scope to include source files and exclude generated files such as node_modules, dist and coverage.

I also integrate test coverage reports generated by Jest or Vitest so that SonarQube can display code coverage.

SonarQube identifies bugs, code smells, security vulnerabilities, code duplication and maintainability issues.

I integrate it with Jenkins so that every pull request or build can undergo code analysis. I configure Quality Gates to enforce minimum standards and prevent code with unacceptable quality issues from progressing.

This helps maintain code quality, security and consistency across the development team.

## **Official documentation**

- [SonarQube setup and quickstart](https://docs.sonarsource.com/sonarqube-server/quickstart-guide/quickstart-guide?utm_source=chatgpt.com)
- [Install SonarScanner for NPM](https://docs.sonarsource.com/sonarqube-server/analyzing-source-code/scanners/npm/installing?utm_source=chatgpt.com)
- [JavaScript, TypeScript and React analysis](https://docs.sonarsource.com/sonarqube-server/analyzing-source-code/languages/javascript-typescript-css?utm_source=chatgpt.com)
- [JavaScript and TypeScript test coverage](https://docs.sonarsource.com/sonarqube-server/analyzing-source-code/test-coverage/javascript-typescript-test-coverage?utm_source=chatgpt.com)

**Recommended hands-on exercise:** Take your Vite banking dashboard and intentionally introduce an unused variable, duplicated function, untested component and unsafe HTML rendering. Run SonarQube, inspect the issues, fix them, rerun the analysis and observe how the Quality Gate changes.
