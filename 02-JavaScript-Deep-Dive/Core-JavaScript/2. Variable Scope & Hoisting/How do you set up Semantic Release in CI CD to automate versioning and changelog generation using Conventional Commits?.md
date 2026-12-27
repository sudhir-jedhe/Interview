***How do you set up Semantic Release in CI CD to automate versioning and changelog generation using Conventional Commits?.md***

**Semantic Release** fully automates the release workflow by analyzing commit messages pushed to your default branch. It determines the next **SemVer** bump (`major`, `minor`, `patch`), generates a `CHANGELOG.md`, tags the commit in Git, publishes to package registries (like npm), and creates a GitHub/GitLab release with release notes.

---

### How Semantic Release Maps Commits to SemVer

| Commit Type            | Example Commit                              | SemVer Bump | Result (from `1.0.0`) |
| ---------------------- | ------------------------------------------- | ----------- | --------------------- |
| **`fix:`**             | `fix(auth): handle expired token edge case` | **Patch**   | `1.0.1`               |
| **`feat:`**            | `feat(api): add export to CSV endpoint`     | **Minor**   | `1.1.0`               |
| **`BREAKING CHANGE:`** | `feat: drop support for Node 18`<br>        |

<br>`BREAKING CHANGE: Minimum supported Node is 20` | **Major** | `2.0.0` |
| **`docs:`, `chore:`, `refactor:`, `test:`, `ci:**` | `docs: update deployment instructions` | **No release** | *Skipped* |

---

### Step-by-Step Configuration

1. **Install Semantic Release & Standard Plugins:**
Install `semantic-release` and its standard plugin suite as development dependencies:

```bash
npm install --save-dev semantic-release @semantic-release/changelog @semantic-release/git @semantic-release/github @semantic-release/npm

```

1. **Create Configuration File (.releaserc.json):**
Create a `.releaserc.json` (or `release.config.mjs`) in the root directory:

```json
{
  "branches": ["main"],
  "plugins": [
    "@semantic-release/commit-analyzer",
    "@semantic-release/release-notes-generator",
    [
      "@semantic-release/changelog",
      {
        "changelogFile": "CHANGELOG.md"
      }
    ],
    [
      "@semantic-release/npm",
      {
        "npmPublish": true
      }
    ],
    [
      "@semantic-release/git",
      {
        "assets": ["CHANGELOG.md", "package.json", "package-lock.json"],
        "message": "chore(release): ${nextRelease.version} [skip ci]\n\n${nextRelease.notes}"
      }
    ],
    "@semantic-release/github"
  ]
}

```

1. **Set Up Repository Secrets & Tokens:**
Configure the following secrets in your CI/CD repository settings (e.g., GitHub Settings $\rightarrow$ Secrets and Variables $\rightarrow$ Actions):

* **`GITHUB_TOKEN`** (or `GH_TOKEN` / Personal Access Token): Needs `contents: write` and `issues: write` permissions.
* **`NPM_TOKEN`**: Required if publishing to npm (can set `"npmPublish": false` in the npm plugin configuration if your repository is a private application).

1. **Create the CI/CD Pipeline Workflow:**
Create `.github/workflows/release.yml` for GitHub Actions.

---

### GitHub Actions Workflow (`.github/workflows/release.yml`)

```yaml
name: Release

on:
  push:
    branches:
      - main

permissions:
  contents: write # Needed to create Git tags, commit CHANGELOG.md, and create releases
  issues: write   # Needed for comment/label generation on resolved issues
  pull-requests: write

jobs:
  release:
    name: Release & Publish
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Source Code
        uses: actions/checkout@v4
        with:
          fetch-depth: 0 # Full Git history is required for commit-analyzer to parse all tags

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: 'npm'

      - name: Install Dependencies
        run: npm ci

      - name: Run Build & Tests
        run: |
          npm run test
          npm run build --if-present

      - name: Run Semantic Release
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
          NPM_TOKEN: ${{ secrets.NPM_TOKEN }}
        run: npx semantic-release

```

---

### Plugin Execution Pipeline Explained

The order of plugins in `.releaserc.json` determines the execution lifecycle:

1. **`@semantic-release/commit-analyzer`**: Scans all commits since the last Git tag and computes the release type (`major`, `minor`, `patch`).
2. **`@semantic-release/release-notes-generator`**: Parses commit scopes, descriptions, and PR references into structured release notes.
3. **`@semantic-release/changelog`**: Prepends the generated release notes to `CHANGELOG.md`.
4. **`@semantic-release/npm`**: Updates `version` in `package.json` and publishes the package to npm.
5. **`@semantic-release/git`**: Commits the modified `CHANGELOG.md` and `package.json` back to the `main` branch with `[skip ci]` to prevent infinite CI loops.
6. **`@semantic-release/github`**: Creates a formal GitHub Release tag, uploads build assets (if configured), and leaves automated comments on PRs/Issues resolved by this release.

---

### Handling Pre-Releases & Beta Channels

To manage `beta` or `next` versions alongside `main`, configure multi-branch targets:

```json
{
  "branches": [
    "main",
    {
      "name": "beta",
      "prerelease": true
    },
    {
      "name": "next",
      "prerelease": true
    }
  ]
}

```

* Commits to `beta` will create versions like `1.1.0-beta.1`.
* Merging `beta` into `main` automatically promotes it to the official `1.1.0` release.

************************

# **Semantic Release in CI/CD: Automated Versioning and Changelog Generation**

**Semantic Release** automates software releases using Conventional Commit messages. Instead of manually updating `package.json`, choosing version numbers, writing release notes, and creating Git tags, Semantic Release analyzes commits and performs the release workflow in CI/CD.

For a React application or shared component library, this helps maintain consistent releases across development teams.

The typical workflow is:

**Developer creates Conventional Commits**

feat:, fix:, docs:, BREAKING CHANGE:

**Code is merged into the release branch**

**CI runs tests and build**

**Semantic Release analyzes commits**

**Automated release**

Version bump · Changelog · Git tag · Registry publish · GitHub Release

## **1. How Conventional Commits determine SemVer**

Semantic Release uses commit types and breaking-change indicators to determine the next version.

| Commit message                    | Release type       | Example from `1.0.0` |
| --------------------------------- | ------------------ | -------------------- |
| `fix(auth): handle expired token` | Patch              | `1.0.1`              |
| `feat(api): add CSV export`       | Minor              | `1.1.0`              |
| `feat!: remove legacy API`        | Major              | `2.0.0`              |
| `docs: update README`             | Usually no release | No change            |
| `test: add unit tests`            | Usually no release | No change            |
| `chore: update dependencies`      | Usually no release | No change            |

A breaking change can also be declared in the commit body:

```
feat(api): upgrade customer response format

BREAKING CHANGE: The customerId field is now mandatory.
```

**Important:** The mapping depends on the configured commit analyzer rules. The conventional preset normally treats `feat` as minor, `fix` as patch, and breaking changes as major. Other commit types normally do not trigger a release.

## **2. Install Semantic Release and plugins**

For a project that publishes an npm package and maintains a committed changelog:

```
npm install --save-dev \
  semantic-release \
  @semantic-release/changelog \
  @semantic-release/git \
  @semantic-release/npm \
  @semantic-release/github
```

The commit analyzer and release-notes generator are included in the Semantic Release standard plugin suite, so you do not need to install them separately.

**Plugin responsibilities:**

| Plugin                                      | Responsibility                                              |
| ------------------------------------------- | ----------------------------------------------------------- |
| `@semantic-release/commit-analyzer`         | Determines major, minor, or patch                           |
| `@semantic-release/release-notes-generator` | Generates release notes                                     |
| `@semantic-release/changelog`               | Updates `CHANGELOG.md`                                      |
| `@semantic-release/npm`                     | Updates package version and optionally publishes to npm     |
| `@semantic-release/git`                     | Commits selected release files back to Git                  |
| `@semantic-release/github`                  | Creates a GitHub Release and handles related GitHub actions |

Sources:&#x20;

[image](https://www.google.com/s2/favicons?domain=https://semantic-release.gitbook.io\&sz=32)

semantic-release+2

## **3. Configure Semantic Release**

Create `.releaserc.json` in the project root.

Here is a configuration similar to yours, with an important distinction: publishing to npm is appropriate for a reusable package, but usually unnecessary for a private React application.

```
{
  "branches": ["main"],
  "plugins": [
    "@semantic-release/commit-analyzer",
    "@semantic-release/release-notes-generator",
    [
      "@semantic-release/changelog",
      {
        "changelogFile": "CHANGELOG.md"
      }
    ],
    [
      "@semantic-release/npm",
      {
        "npmPublish": true
      }
    ],
    [
      "@semantic-release/git",
      {
        "assets": [
          "CHANGELOG.md",
          "package.json",
          "package-lock.json"
        ],
        "message": "chore(release): ${nextRelease.version} [skip ci]\n\n${nextRelease.notes}"
      }
    ],
    "@semantic-release/github"
  ]
}
```

### **Important configuration decisions**

* `branches`: specifies which branches can produce releases.
* `changelogFile`: specifies where generated release notes are written.
* `npmPublish: true`: publishes the package to npm. Set it to `false` if you want version updates without npm publishing.
* `assets`: specifies which modified files the Git plugin should commit.
* `[skip ci]`: helps prevent a release commit from triggering another ordinary CI run.

**Enterprise recommendation:** You do not necessarily need `@semantic-release/git`. Semantic Release can create Git tags and GitHub releases without committing generated files back to the branch. The Git plugin adds complexity around branch permissions, branch protection, and CI triggers. Use it only if your team specifically wants `CHANGELOG.md` or `package.json` committed to Git.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://github.com\&sz=32)

GitHub+1

For a private React application, a simpler configuration might omit `@semantic-release/npm` and `@semantic-release/git`, retaining GitHub releases and generated release notes.

## **4. Configure GitHub Actions secrets and permissions**

For GitHub Actions, Semantic Release needs permission to create Git tags and GitHub releases.

Typical permissions:

| Permission             | Purpose                                      |
| ---------------------- | -------------------------------------------- |
| `contents: write`      | Create tags and GitHub releases              |
| `issues: write`        | Comment on issues                            |
| `pull-requests: write` | Comment on pull requests                     |
| `id-token: write`      | Authenticate to npm using trusted publishing |

For npm publishing, there are two approaches:

1. **Trusted publishing (recommended):** Configure npm's trusted publisher for your GitHub repository and workflow. It uses OIDC, avoiding a long-lived npm token.
2. **NPM_TOKEN:** Store an npm automation token as a GitHub Actions secret and expose it to the release job.

GitHub Actions provides a `GITHUB_TOKEN` secret for GitHub operations, but you must explicitly pass it into the workflow's environment.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://github.com\&sz=32)

GitHub+2

## **5. Create the GitHub Actions workflow**

Create `.github/workflows/release.yml`.

This example separates verification from release publishing. The release job runs only after tests and the production build succeed.

```
name: Verify and Release

on:
  push:
    branches:
      - main

permissions:
  contents: read

jobs:
  verify:
    name: Verify application
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Run tests
        run: npm test

      - name: Build application
        run: npm run build

  release:
    name: Semantic Release
    runs-on: ubuntu-latest
    needs: verify

    permissions:
      contents: write
      issues: write
      pull-requests: write
      id-token: write

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Run Semantic Release
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
        run: npx semantic-release
```

This example assumes npm trusted publishing is configured. For token-based npm publishing, add:

```
env:
  GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
  NPM_TOKEN: ${{ secrets.NPM_TOKEN }}
```

A few important details:

* `fetch-depth: 0` retrieves the full Git history and tags needed to identify commits since the previous release.
* `needs: verify` prevents releases when verification fails.
* `contents: write` allows GitHub releases and tag operations.
* `id-token: write` enables npm trusted publishing; it is not needed when using only `NPM_TOKEN`.
* Do not configure `registry-url` in `actions/setup-node` for the Semantic Release npm publishing workflow; it can conflict with npm authentication.

These details follow the current Semantic Release GitHub Actions guidance.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://github.com\&sz=32)

GitHub+1

## **6. Understand the Semantic Release plugin lifecycle**

One important correction to the simplified execution sequence: plugins do not simply run from top to bottom once. Semantic Release executes lifecycle steps, and invokes the plugins that implement each step in their configured order.

| Lifecycle step     | What happens                                           |
| ------------------ | ------------------------------------------------------ |
| `verifyConditions` | Checks repository and publishing credentials           |
| `analyzeCommits`   | Determines the release type                            |
| `verifyRelease`    | Validates the proposed release                         |
| `generateNotes`    | Generates release notes                                |
| `prepare`          | Updates package version and changelog                  |
| `publish`          | Publishes npm package and/or GitHub release            |
| `success`          | Performs post-release actions, such as GitHub comments |
| `fail`             | Handles release failures                               |

For example:

1. The commit analyzer determines that a minor release is required.
2. The release-notes generator prepares notes for the new version.
3. The changelog plugin updates `CHANGELOG.md`.
4. The npm plugin updates the package version and prepares the package.
5. The Git plugin commits configured release files, if enabled.
6. The npm plugin publishes the package.
7. The GitHub plugin publishes the GitHub release.

The exact order is determined by lifecycle step first, then plugin order within that step.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://semantic-release.gitbook.io\&sz=32)

semantic-release+1

## **7. Handle beta and next release channels**

Semantic Release supports multiple release branches.

For example:

```
{
  "branches": [
    "main",
    {
      "name": "beta",
      "prerelease": true
    },
    {
      "name": "next",
      "prerelease": true
    }
  ]
}
```

The resulting versions may look like:

| Branch | Example version | Purpose              |
| ------ | --------------- | -------------------- |
| `main` | `1.0.0`         | Stable production    |
| `beta` | `1.1.0-beta.1`  | Beta testing         |
| `next` | `1.1.0-next.1`  | Next release channel |

When changes from a prerelease branch are integrated into `main`, Semantic Release calculates the stable version based on the release history and commits on the release branch. It is not guaranteed to promote a particular prerelease number unchanged.

You can also configure maintenance branches such as `1.x` to publish patch updates for an older supported release line.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://semantic-release.gitbook.io\&sz=32)

semantic-release+1

## **8. Test Semantic Release before enabling production releases**

Before enabling automatic publishing, test your configuration.

Run:

```
npx semantic-release --dry-run
```

Dry-run mode allows you to inspect the calculated version and generated release notes without publishing a release.

Example commit history:

```
feat(auth): implement OAuth login
fix(api): handle expired API response
docs: update installation guide
```

Suppose the last release was `1.0.0`.

Semantic Release identifies:

* `feat`: minor release.
* `fix`: patch-level change, included in the same release.
* `docs`: no release impact by default.

EXPECTED RELEASE

# **1.1.0**

Previous version: 1.0.0

**Generated changelog example**

```
# 1.1.0

### Features
- Implement OAuth login

### Bug Fixes
- Handle expired API response
```

## **9. Common enterprise-level mistakes**

| Mistake                                   | Recommended solution                                                             |
| ----------------------------------------- | -------------------------------------------------------------------------------- |
| Shallow Git checkout                      | Use `fetch-depth: 0`                                                             |
| Inconsistent commit messages              | Enforce Conventional Commits with Commitlint and Husky                           |
| Tests run after publishing                | Run verification before the release job                                          |
| Missing GitHub permissions                | Configure least-privilege job permissions                                        |
| Missing npm authentication                | Configure trusted publishing or `NPM_TOKEN`                                      |
| Release commits trigger CI repeatedly     | Avoid unnecessary Git release commits; use `[skip ci]` when appropriate          |
| Incorrect release branch                  | Configure `branches` explicitly                                                  |
| Multiple pipelines publish simultaneously | Use workflow concurrency and protect release branches                            |
| GitHub token cannot push release commits  | Use an appropriately authorized GitHub App token or another supported credential |

**A particularly important point:** If you use `@semantic-release/git` to push commits back to `main`, consider GitHub branch protection and authentication carefully. The default `GITHUB_TOKEN` also does not trigger most new workflow runs for its own push events. A GitHub App token may be appropriate when you intentionally need those events to trigger other workflows.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://github.com\&sz=32)

GitHub+1

## **10. Practical React enterprise scenario**

Imagine your organization maintains a reusable React component library used by several banking applications.

The team develops components such as:

* `AccountSummary`
* `TransactionTable`
* `CustomerProfile`
* `PaymentForm`

Developers merge changes into `main` using Conventional Commits.

Example:

```
feat(account): add account summary component
fix(table): resolve transaction sorting issue
feat(payment)!: change payment form API
```

Semantic Release automatically:

1. Analyzes the merged commits.
2. Identifies a breaking change.
3. Calculates the next major version.
4. Updates the package version.
5. Generates the changelog.
6. Publishes the React component library to npm.
7. Creates a Git tag and GitHub Release.

The consuming applications can then upgrade to the new library version.

This removes manual version management and makes releases consistent across teams.

## **11. Senior React developer interview questions**

**1. What is Semantic Release?**

Semantic Release is an automated release-management tool that analyzes Conventional Commits, calculates the next semantic version, generates release notes, creates Git tags, and publishes releases through CI/CD.

**2. What is the difference between Semantic Release and Commitlint?**

| Commitlint                      | Semantic Release                          |
| ------------------------------- | ----------------------------------------- |
| Validates commit messages       | Analyzes commit messages                  |
| Runs during commit creation     | Runs during the release pipeline          |
| Enforces commit conventions     | Determines version and publishes releases |
| Prevents invalid commit formats | Automates release management              |

**3. Does every commit trigger a new release?**

No. Only commits that match configured release rules trigger a release. For example, `feat` normally triggers a minor release and `fix` a patch release.

**4. What happens when a breaking change is introduced?**

Semantic Release detects the breaking-change indicator and normally creates a major version release.

**5. Why do we need&#x20;**`fetch-depth: 0`**?**

Because Semantic Release needs Git history and previous release tags to analyze commits since the last release.

**6. Can Semantic Release publish beta versions?**

Yes. Configure prerelease branches such as `beta` and `next`.

**7. Can we use Semantic Release without npm publishing?**

Yes. You can omit the npm plugin for a private application and use GitHub releases and tags instead.

**8. What happens if tests fail?**

When verification and release are separate jobs and the release job depends on verification, the release job will not run.

**9. Do we need to update&#x20;**`package.json`**&#x20;manually?**

No. The npm plugin can update the package version automatically during the release process.

**10. How would you prevent accidental production releases?**

Protect the release branch, require pull-request reviews and successful checks, enforce commit conventions, and restrict who can merge into the release branch.

## **12. Interview-ready answer**

> In our enterprise React projects, I would configure Semantic Release with Conventional Commits to automate versioning and release management.
>
> First, I would enforce commit-message standards using Commitlint and Husky. Then I would configure Semantic Release with the commit analyzer, release-notes generator, and the required publishing plugins.
>
> In GitHub Actions, I would create a pipeline that checks out the full Git history, installs dependencies, runs linting, tests and production builds, and executes Semantic Release only after successful verification.
>
> Semantic Release analyzes commits and automatically determines whether the next version should be major, minor, or patch. It generates the changelog, creates Git tags, and publishes the package or GitHub release.
>
> I would also configure beta release branches, secure publishing credentials, and branch protection to ensure reliable and controlled releases.

**Remember this distinction for interviews:** Commitlint validates commit messages; Semantic Release uses those messages to decide and execute releases.

For your next DevOps interview topic, a useful continuation is **GitHub Actions CI/CD: reusable workflows, workflow artifacts, caching, environments, deployment approvals, and rollback strategies**.
