Git Hooks

## **What are Git Hooks?**

**Git Hooks are scripts that execute automatically when specific Git events occur.**

They help developers automate code-quality checks, testing, formatting and validation before committing or pushing code.

For example, in a React project, before allowing a developer to commit code, we can automatically run:

- ESLint
- Prettier
- Unit tests
- TypeScript checks

## **1. Types of Git Hooks**

Git hooks are mainly divided into two categories.

| Client-side hooks          | Server-side hooks       |
| -------------------------- | ----------------------- |
| Run on developer's machine | Run on Git server       |
| Before commit              | Before receiving a push |
| Before push                | After receiving a push  |
| Commit message validation  | Update references       |

Important client-side hooks:

| Hook                 | Purpose                       |
| -------------------- | ----------------------------- |
| `pre-commit`         | Runs before creating a commit |
| `prepare-commit-msg` | Prepares the commit message   |
| `commit-msg`         | Validates the commit message  |
| `post-commit`        | Runs after commit             |
| `pre-push`           | Runs before pushing code      |

## **2. How do you implement Git Hooks in a React project?**

A popular approach is using **Husky + lint-staged**.

Install:

```bash
npm install --save-dev husky lint-staged
```

Initialize Husky:

```bash
npx husky init
```

Configure `package.json`:

```json
{
  "scripts": {
    "lint": "eslint .",
    "test": "vitest run",
    "format": "prettier --write ."
  },
  "lint-staged": {
    "*.{js,jsx,ts,tsx}": [
      "eslint --fix",
      "prettier --write"
    ],
    "*.{scss,css,json,md}": [
      "prettier --write"
    ]
  }
}
```

Create `.husky/pre-commit`:

```bash
npx lint-staged
```

Now, whenever a developer commits code, lint-staged runs checks against staged files.

## **3. Real-world React scenario**

Suppose five developers are working on a banking dashboard.

One developer accidentally commits:

- Unused variables.
- Console statements.
- Incorrect formatting.
- ESLint errors.

Without Git Hooks, these issues may reach the shared repository.

With Husky and lint-staged:

1. Developer stages React files using `git add`.
2. Developer executes `git commit`.
3. Git triggers the `pre-commit` hook.
4. Husky runs `lint-staged`.
5. ESLint and Prettier check the staged files.
6. If checks fail, the commit is blocked until issues are fixed.

## **4. Git Hooks vs Husky vs lint-staged**

| Tool        | Responsibility                               |
| ----------- | -------------------------------------------- |
| Git Hooks   | Native Git mechanism for triggering scripts  |
| Husky       | Makes managing Git Hooks easier              |
| lint-staged | Runs configured commands on staged files     |
| ESLint      | Identifies JavaScript/TypeScript code issues |
| Prettier    | Formats code consistently                    |

## **5. Important senior-level interview questions**

1. What is the difference between `pre-commit` and `pre-push`?
2. Can Git Hooks be bypassed? How?
3. What happens if ESLint fails during a pre-commit hook?
4. Why do we use lint-staged instead of running ESLint on the entire project?
5. Are Git Hooks sufficient to guarantee code quality?
6. How do you configure commit message validation using `commit-msg`?
7. How do you ensure the same quality checks run in CI/CD?

**Important senior-level point:** Git Hooks can be bypassed using `git commit --no-verify`. Therefore, I would not depend only on local hooks. I would also configure mandatory CI/CD checks and branch protection rules.

## **Interview-ready answer**

Git Hooks are scripts that execute automatically when specific Git operations occur, such as committing or pushing code.

In my React projects, I would use Husky to manage Git Hooks and lint-staged to execute checks only on staged files.

For example, before committing code, I can run ESLint and Prettier to identify code-quality issues and maintain consistent formatting.

If any validation fails, the commit is blocked until the issue is fixed.

I would also configure CI/CD pipeline checks because local Git Hooks can be bypassed. This ensures that code quality is enforced even when changes are pushed to the shared repository.

**Next practical interview question:** How would you configure Husky to prevent a developer from committing code when ESLint, Prettier or unit tests fail?

These are important **Senior React Developer interview questions** because they test how you maintain code quality across a development team.

Let's understand each with practical examples using React, Husky, ESLint and lint-staged.

## **1. What is the difference between&#x20;**`pre-commit`**&#x20;and&#x20;**`pre-push`**?**

Both are Git client-side hooks, but they execute at different stages.

| `pre-commit`                      | `pre-push`                            |
| --------------------------------- | ------------------------------------- |
| Executes before creating a commit | Executes before pushing commits       |
| Runs frequently                   | Runs when pushing                     |
| Usually runs ESLint, Prettier     | Usually runs unit tests, build checks |
| Blocks commit if it fails         | Blocks push if it fails               |

**Example:**

`.husky/pre-commit`

```bash
npx lint-staged
```

`.husky/pre-push`

```bash
npm run test
npm run build
```

**Real-world scenario:**

A developer modifies a React component.

- During commit, ESLint checks the staged files.
- During push, unit tests and production build checks run.

This catches issues at different stages.

## **2. Can Git Hooks be bypassed? How?**

Yes. Git Hooks can be bypassed.

For example:

```bash
git commit --no-verify -m "Update dashboard"
```

This bypasses hooks such as `pre-commit` and `commit-msg`.

Similarly:

```bash
git push --no-verify
```

This bypasses the local `pre-push` hook.

**Senior-level consideration:**

I would never depend exclusively on Git Hooks for code quality.

I would enforce the same important checks in CI/CD pipelines and configure branch protection rules so developers cannot merge code without successful validation.

## **3. What happens if ESLint fails during a pre-commit hook?**

Suppose a developer writes:

```typescript
function Dashboard() {
  const userName = "Sudhir";

  return <h1>Dashboard</h1>;
}
```

If ESLint identifies `userName` as an unused variable, the pre-commit hook fails.

Execution flow:

1. Developer runs `git add`.
2. Developer executes `git commit`.
3. Git triggers the `pre-commit` hook.
4. Husky executes lint-staged.
5. ESLint reports an error and returns a non-zero exit code.
6. The commit is aborted.
7. Developer fixes the issue and retries the commit.

**Important:** The failed commit is not created. The developer's working files remain available for correction.

## **4. Why do we use lint-staged instead of running ESLint on the entire project?**

Imagine a React application with:

- 500 components.
- 100 utility files.
- 50 test files.
- Only two files modified by the developer.

Running ESLint on the entire project for every commit can be unnecessarily expensive.

With lint-staged, we run checks only on staged files.

Example:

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

Benefits:

- Faster commits.
- Reduced unnecessary processing.
- Immediate feedback.
- Consistent code formatting.

**Important:** lint-staged does not replace full-project linting. I would still run complete ESLint checks in CI/CD.

## **5. Are Git Hooks sufficient to guarantee code quality?**

No.

Git Hooks improve local development quality, but they cannot guarantee code quality because:

1. Developers can bypass local hooks.
2. Different developers might have different local configurations.
3. Local checks may not cover the entire application.
4. Integration issues may appear only after combining changes.
5. Hooks cannot replace code reviews and automated testing.

I would use multiple quality gates:

| Stage             | Validation                               |
| ----------------- | ---------------------------------------- |
| Local development | ESLint, Prettier                         |
| Pre-commit        | lint-staged                              |
| Pre-push          | Unit tests, build                        |
| Pull request      | Full linting, tests, type checking       |
| CI/CD             | Security scans, integration tests, build |
| Code review       | Architecture and business logic          |

## **6. How do you configure commit message validation using&#x20;**`commit-msg`**?**

In a team, we can enforce a standard commit message format using Husky.

For example, we can follow Conventional Commits:

```plaintext
feat: add transaction history
fix: resolve login validation issue
refactor: improve dashboard components
test: add payment form tests
docs: update API documentation
```

Install Commitlint:

```bash
npm install --save-dev @commitlint/cli @commitlint/config-conventional
```

Create `commitlint.config.js`:

```javascript
export default {
  extends: ["@commitlint/config-conventional"]
};
```

Create `.husky/commit-msg`:

```bash
npx commitlint --edit "$1"
```

Now try:

```bash
git commit -m "added dashboard"
```

Rejected

The message does not follow the configured Conventional Commits format.

Try:

```bash
git commit -m "feat: add dashboard"
```

Accepted

This helps maintain consistent commit history and makes changelog generation easier.

## **7. How do you ensure the same quality checks run in CI/CD?**

I would configure a CI pipeline to run the same checks independently of local Git Hooks.

For example, a GitHub Actions workflow:

`.github/workflows/ci.yml`

```yaml
name: React CI Pipeline

on:
  pull_request:
    branches: [main, develop]

  push:
    branches: [main, develop]

jobs:
  quality-checks:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Run ESLint
        run: npm run lint

      - name: Run TypeScript checks
        run: npx tsc --noEmit

      - name: Run unit tests
        run: npm run test -- --run

      - name: Create production build
        run: npm run build
```

### **CI/CD execution flow**

**Developer creates Pull Request**

**CI pipeline starts**

**Quality checks**

- ESLint
- TypeScript
- Unit tests
- Production build

Success

**Allow merge**

Failure

**Block merge**

I would configure branch protection rules to require successful CI checks and, where appropriate, an approved code review before merging.

## **Complete interview-ready answer**

In my React projects, I use Git Hooks to maintain code quality at the developer level.

I use Husky to configure hooks such as pre-commit, pre-push and commit-msg.

During pre-commit, I use lint-staged to run ESLint and Prettier only on staged files. During pre-push, I can run unit tests and build validation. I also use commit-msg with Commitlint to enforce Conventional Commit standards.

However, Git Hooks can be bypassed using options like --no-verify, so I don't depend only on local validation.

I configure CI/CD pipelines to run full-project ESLint, TypeScript checks, unit tests, integration tests and production builds.

Finally, I use branch protection rules to ensure that code cannot be merged into protected branches unless the required CI checks pass and the required code reviews are completed.

This gives us consistent code quality across the development team.

## **Senior-level scenario-based question**

Your React team has eight developers. One developer bypasses Git Hooks and pushes code containing ESLint errors and failing unit tests.

**How would you prevent this code from getting merged into the main branch, even if the developer bypasses all local Git Hooks?**

Think about CI/CD, branch protection, required status checks and pull request policies.

I would implement this using **two levels of protection: Husky for local validation and CI/CD with branch protection for repository-level enforcement.**

The important distinction is:

- Husky prevents developers from committing invalid code under normal circumstances.
- CI/CD prevents invalid code from being merged, even if developers bypass Husky.

Let's implement both for a React + TypeScript project with eight developers.

# **Part 1: Configure Husky to prevent invalid commits**

## **1. Install dependencies**

```bash
npm install --save-dev husky lint-staged eslint prettier
```

If using Vitest:

```bash
npm install --save-dev vitest
```

Initialize Husky:

```bash
npx husky init
```

## **2. Configure package.json**

```json
{
  "scripts": {
    "lint": "eslint .",
    "format:check": "prettier --check .",
    "format": "prettier --write .",
    "test": "vitest run",
    "build": "tsc -b && vite build"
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

## **3. Configure the pre-commit hook**

Create `.husky/pre-commit`:

```bash
npx lint-staged
```

This runs ESLint and Prettier on staged files.

If ESLint reports an error that cannot be automatically fixed, the commit is stopped.

## **4. Configure the pre-push hook**

Create `.husky/pre-push`:

```bash
npm run lint &&
npm run format:check &&
npm run test &&
npm run build
```

This performs full-project validation before pushing.

**Note:** Running all unit tests during every push can be expensive in a large application. We can run faster checks locally and enforce the complete suite in CI.

## **5. What happens when validation fails?**

**Developer runs&#x20;**`git commit`

**Husky triggers pre-commit**

**lint-staged executes ESLint and Prettier**

Pass

**Commit created**

Fail

**Commit blocked**

# **Part 2: Prevent invalid code from being merged**

Now consider your eight-developer team.

One developer executes:

```bash
git commit --no-verify -m "feat: update dashboard"
git push origin feature/dashboard
```

Husky is bypassed. The code reaches the remote feature branch.

**How do we stop it from reaching&#x20;**`main`**?**

We enforce quality checks in the CI/CD pipeline.

## **1. Configure GitHub Actions**

Create:

`.github/workflows/ci.yml`

```yaml
name: React Quality Checks

on:
  pull_request:
    branches:
      - main

  push:
    branches:
      - main

jobs:
  quality-checks:
    name: React Quality Checks
    runs-on: ubuntu-latest

    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: ESLint
        run: npm run lint

      - name: Prettier
        run: npm run format:check

      - name: TypeScript
        run: npx tsc --noEmit

      - name: Unit Tests
        run: npm run test

      - name: Production Build
        run: npm run build
```

The pipeline runs automatically when a pull request targets `main`.

If any command returns a non-zero exit code, the job fails.

## **2. Configure branch protection rules**

This is the most important step.

In GitHub:

1. Open the repository.
2. Go to **Settings → Rules → Rulesets** (or Branches, depending on repository configuration).
3. Create a ruleset targeting `main`.
4. Enable the following protections.

**Recommended main branch protection**

- **Require a pull request before merging**

  Enable

  Developers cannot directly merge their changes without a PR.
-
- **Require status checks to pass**

  Enable

  Require the `React Quality Checks` CI job to pass.
-
- **Require code reviews**

  Enable

  Require at least one approval from another developer.
-
- **Require conversation resolution**

  Enable

  All PR review conversations must be resolved.
-
- **Restrict direct pushes**

  Enable

  Prevent developers from bypassing the PR process.

Also ensure that administrators and repository maintainers cannot casually bypass these protections. Configure bypass permissions carefully.

## **3. What happens in your eight-developer team?**

Suppose Developer 3 bypasses Husky and pushes code with ESLint errors and failing unit tests.

**Developer 3 pushes invalid code**

Feature branch: feature/dashboard

**Creates Pull Request to main**

**GitHub Actions CI pipeline executes**

ESLint, Prettier, TypeScript, tests and build

Failed

**ESLint and unit tests**

Required status checks have failed.

**Merge blocked**

Developer must fix the issues and push new changes.

Even though the developer bypassed local Git Hooks, GitHub does not allow the PR to merge while required checks are failing.

After fixing the issues, the developer pushes again. CI runs again, and merging becomes possible only when all required conditions are satisfied.

## **4. How I would organize responsibilities across eight developers**

| Responsibility                  | Process                                           |
| ------------------------------- | ------------------------------------------------- |
| All 8 developers                | Husky, ESLint, Prettier                           |
| All 8 developers                | Create feature branches and PRs                   |
| Reviewer                        | Review code and approve PR                        |
| CI/CD                           | Run automated quality checks                      |
| Tech lead / authorized reviewer | Verify architecture and critical changes          |
| Repository rules                | Enforce required checks and prevent direct merges |

## **5. Important senior-level considerations**

- **Do not rely on local hooks alone:** They can be bypassed.
- **Do not rely on CI alone for code quality:** Code review and architectural standards still matter.
- **Use the same commands locally and in CI:** This reduces differences between developer environments and pipelines.
- **Protect the main branch:** Required status checks must be configured correctly.
- **Keep dependencies consistent:** Use `npm ci` and commit the lockfile.
- **Avoid running destructive automated fixes in CI:** Run formatting checks there rather than silently modifying source files.

# **Interview-ready answer**

I would implement a two-level code-quality enforcement mechanism.

At the local development level, I would use Husky with lint-staged. The pre-commit hook would run ESLint and Prettier on staged files. I could also configure a pre-push hook to run unit tests and build validation.

However, local Git Hooks can be bypassed using --no-verify.

To handle that, I would configure a CI/CD pipeline using GitHub Actions, Jenkins or another CI tool. Whenever a developer creates a pull request targeting the main branch, the pipeline would run full-project ESLint, Prettier checks, TypeScript validation, unit tests and production build validation.

Next, I would configure branch protection rules to require successful CI status checks, pull request approvals and code review before merging. I would also restrict direct pushes to the main branch.

Therefore, even if one of the eight developers bypasses local Git Hooks and pushes invalid code, the CI pipeline will fail and the branch protection rules will prevent that code from being merged into main.

This ensures consistent code quality across the development team.

## **Test your understanding**

**Scenario:** ESLint, Prettier and unit tests pass, but the production build fails because of a TypeScript compilation error.

Can the developer merge the PR if all other checks are successful?

A. Yes, because ESLint and unit tests passed.

B. No, because the production build is a required check and failed.

C. Yes, if the developer has eight years of experience.

D. Yes, because TypeScript errors are only warnings.

Submit answer
