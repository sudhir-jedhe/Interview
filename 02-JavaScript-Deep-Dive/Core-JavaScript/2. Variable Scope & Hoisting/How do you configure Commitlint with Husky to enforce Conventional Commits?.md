***How do you configure Commitlint with Husky to enforce Conventional Commits?.md***

Setting up **Commitlint** with **Husky** validates Git commit messages locally, ensuring they follow the [Conventional Commits](https://www.conventionalcommits.org/) specification (e.g., `feat: add user login`, `fix(api): handle timeout`).

---

### Step-by-Step Configuration

1. **Install Commitlint CLI & Conventional Config:**
Install the Commitlint CLI and the standard conventional commit rule preset as development dependencies:

```bash
npm install --save-dev @commitlint/cli @commitlint/config-conventional

```

1. **Create the Commitlint Configuration File:**
Create a `commitlint.config.mjs` (or `.commitlintrc.json`) file in the root directory:

```javascript
// commitlint.config.mjs
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // Optional custom rule overrides
    'type-enum': [
      2,
      'always',
      [
        'feat',     // New feature
        'fix',      // Bug fix
        'docs',     // Documentation changes
        'style',    // Formatting, missing semicolons, etc. (no code change)
        'refactor', // Code change that neither fixes a bug nor adds a feature
        'perf',     // Performance improvement
        'test',     // Adding or updating tests
        'build',    // Build system or external dependency updates
        'ci',       // CI configuration files and scripts
        'chore',    // Other changes that don't modify src or test files
        'revert',   // Reverting a previous commit
      ],
    ],
    'subject-case': [0], // Disable case check if you allow Jira tickets (e.g., feat: PROJ-123)
  },
};

```

1. **Add the commit-msg Hook to Husky:**
Create the `commit-msg` hook inside the `.husky/` directory:

```bash
# Husky v9+ (modern setup):
echo 'npx --no -- commitlint --edit "$1"' > .husky/commit-msg

```

*(If using Windows PowerShell or manual creation, ensure `.husky/commit-msg` contains):*

```bash
npx --no -- commitlint --edit "$1"

```

1. **Ensure Script Permissions (Linux/macOS):**
Make sure the hook script is executable:

```bash
chmod +x .husky/commit-msg

```

---

### Anatomy of a Valid Conventional Commit

Commit messages must match this pattern:

$$\text{type(optional scope): description}$$

```text
feat(auth): add OAuth2 refresh token handling
fix(ui): resolve button clipping on mobile viewport
docs: update setup instructions in README
chore(deps): bump @typescript-eslint/parser from 8.0 to 8.1

```

---

### Verification: Testing the Hook

#### 1. Test an Invalid Commit (Should Fail)

```bash
git commit -m "fixed stuff"

```

**Output:**

```text
⧗   input: fixed stuff
✖   subject may not be empty [subject-empty]
✖   type may not be empty [type-empty]

✖   found 2 errors, 0 warnings
husky - commit-msg script failed (code 1)

```

#### 2. Test a Valid Commit (Should Succeed)

```bash
git commit -m "fix(auth): correct token expiry validation"

```

**Output:**

```text
[main 4a8b1c2] fix(auth): correct token expiry validation
 1 file changed, 2 insertions(+)

```

---

### Key Commitlint Rules Reference

| Rule                    | Meaning                                         | Recommended Value                          |
| ----------------------- | ----------------------------------------------- | ------------------------------------------ |
| **`type-enum`**         | Allowed commit prefixes                         | `['feat', 'fix', 'docs', 'refactor', ...]` |
| **`type-case`**         | Case requirement for the type                   | `[2, 'always', 'lower-case']`              |
| **`type-empty`**        | Disallows committing without a type prefix      | `[2, 'never']`                             |
| **`subject-empty`**     | Requires a message description after the colon  | `[2, 'never']`                             |
| **`header-max-length`** | Enforces maximum line length for the first line | `[2, 'always', 100]`                       |

************************

# **Configure Commitlint with Husky to Enforce Conventional Commits**

**Commitlint + Husky** is a common combination in enterprise React/Node.js projects for enforcing consistent Git commit messages before commits are created.

- **Husky:** Runs Git hooks automatically.
- **Commitlint:** Validates commit messages against configured rules.
- **Conventional Commits:** Defines a standard commit message format.

For example:

```
feat(auth): add login functionality
fix(api): handle request timeout
docs: update installation guide
refactor(user): extract profile service
```

**How the validation works**

**Developer runs&#x20;**`git commit`

**Git invokes&#x20;**`commit-msg`**&#x20;hook**

**Commitlint validates the message**

**Valid**

Commit proceeds

**Invalid**

Commit is rejected

## **1. Install dependencies**

Run:

```
npm install --save-dev @commitlint/cli @commitlint/config-conventional
```

Install Husky if it is not already configured:

```
npm install --save-dev husky
```

## **2. Configure Commitlint**

Create `commitlint.config.mjs` in the project root.

```

export default {
  extends: ["@commitlint/config-conventional"],

  rules: {
    "type-enum": [
      2,
      "always",
      [
        "feat",
        "fix",
        "docs",
        "style",
        "refactor",
        "perf",
        "test",
        "build",
        "ci",
        "chore",
        "revert",
      ],
    ],

    "type-case": [2, "always", "lower-case"],
    "type-empty": [2, "never"],
    "subject-empty": [2, "never"],
    "subject-case": [0],
    "header-max-length": [2, "always", 100],
  },
};

```

### **Understanding the configuration**

| Configuration       | Purpose                                      |
| ------------------- | -------------------------------------------- |
| `extends`           | Uses standard Conventional Commit rules      |
| `type-enum`         | Restricts commit types                       |
| `type-case`         | Requires lowercase types                     |
| `type-empty`        | Requires a commit type                       |
| `subject-empty`     | Requires a description                       |
| `subject-case`      | Disables subject capitalization restrictions |
| `header-max-length` | Limits the first line to 100 characters      |

The severity values are:

- `0`: Disable rule.
- `1`: Warning.
- `2`: Error; reject the commit.

`subject-case: [0]` is useful when allowing Jira identifiers such as `PROJ-123` in commit subjects.

## **3. Configure Husky**

For a new Husky v9+ setup, initialize Husky:

```
npx husky init
```

This creates the `.husky/` directory, adds a sample hook, and adds a `prepare` script to `package.json`.

Your `package.json` should contain:

```
{
  "scripts": {
    "prepare": "husky"
  }
}
```

Now create this file:

```

.husky/commit-msg

```

Add the following command:

```
npx --no -- commitlint --edit "$1"
```

The `$1` argument is the path to the temporary commit-message file supplied by Git.

**Why use&#x20;**`--edit`**?**

Commitlint reads the actual commit message from the file created by Git, rather than validating a manually supplied string.

For Husky v9+, you do not need the older Husky v8 hook boilerplate that sources `_/husky.sh`.

## **4. Recommended project structure**

```
my-react-app/
│
├── .husky/
│   └── commit-msg
│
├── src/
│   ├── components/
│   ├── hooks/
│   └── services/
│
├── commitlint.config.mjs
├── package.json
├── package-lock.json
└── vite.config.js
```

## **5. Test Commitlint independently**

Before testing the Git hook, validate messages directly.

**Valid message:**

```
echo "feat(auth): add login functionality" | npx commitlint
```

Expected: no errors.

**Invalid message:**

```
echo "fixed some issue" | npx commitlint
```

Expected: validation errors because the type is missing.

You can also test the hook using Git:

```
git add .
git commit -m "fixed some issue"
```

Expected behavior: Git rejects the commit.

Valid example:

```
git add .
git commit -m "fix(auth): correct token expiry validation"
```

Expected behavior: Commitlint passes and Git creates the commit.

## **6. Conventional Commit message structure**

The standard format is:

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

Examples:

| Type       | Purpose                 | Example                            |
| ---------- | ----------------------- | ---------------------------------- |
| `feat`     | New feature             | `feat(auth): add login`            |
| `fix`      | Bug fix                 | `fix(api): handle timeout`         |
| `docs`     | Documentation           | `docs: update README`              |
| `style`    | Formatting only         | `style(ui): format button styles`  |
| `refactor` | Code restructuring      | `refactor(user): extract service`  |
| `perf`     | Performance improvement | `perf(table): optimize rendering`  |
| `test`     | Tests                   | `test(auth): add login tests`      |
| `build`    | Build system            | `build: update vite`               |
| `ci`       | CI configuration        | `ci: add GitHub Actions workflow`  |
| `chore`    | Maintenance             | `chore(deps): update dependencies` |
| `revert`   | Revert a commit         | `revert: undo login change`        |

### **Breaking changes**

Conventional Commits also supports breaking-change indicators:

```
feat(api)!: remove legacy authentication endpoint

BREAKING CHANGE: Clients must use the new OAuth endpoint.
```

The `!` indicates a breaking change. The `BREAKING CHANGE:` footer can provide additional migration details.

## **7. Enterprise-level: enforce Commitlint in CI/CD**

Local Git hooks can be bypassed using:

```
git -c core.hooksPath=/dev/null commit -m "invalid message"
```

or:

```
git commit --no-verify -m "invalid message"
```

Therefore, enterprise projects should validate commit messages in CI as well.

Example GitHub Actions workflow:

```

name: Commit Message Validation

on:
  pull_request:

jobs:
  commitlint:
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

      - name: Install dependencies
        run: npm ci

      - name: Validate commit messages
        run: |
          npx commitlint \
            --from "${{ github.event.pull_request.base.sha }}" \
            --to "${{ github.event.pull_request.head.sha }}" \
            --verbose

```

This validates the commits included in the pull request range. The repository's branch protection rules should require this CI check to pass before merging.

## **8. Common issues and troubleshooting**

| Problem                                 | Possible solution                                                                                        |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Commitlint does not execute             | Check `.husky/commit-msg` exists and Husky is initialized                                                |
| Hook works locally but not in CI        | Run Commitlint explicitly in CI                                                                          |
| `commitlint.config.mjs` is not detected | Check the file is in the repository root and the installed Commitlint version supports the config format |
| Valid commit is rejected                | Review custom rules, especially `type-enum` and `subject-case`                                           |
| Hook fails on Windows                   | Check shell compatibility and avoid Windows-specific quoting                                             |
| Husky hooks do not run after cloning    | Ensure dependencies are installed and the `prepare` script runs                                          |

## **9. Complete setup checklist**

**Implementation checklist**

0/8 completed

Install @commitlint/cli and @commitlint/config-conventional

Install and initialize Husky

Create commitlint.config.mjs

Create .husky/commit-msg

Add the Commitlint command to the hook

Test valid and invalid commit messages

Add Commitlint validation to CI/CD

Require the CI check before merging

## **10. Senior React developer interview answer**

**Question: How do you configure Commitlint with Husky to enforce Conventional Commits?**

> I install Commitlint CLI and the Conventional Commits configuration package as development dependencies. Then I configure the allowed commit types in `commitlint.config.mjs`.
>
> I initialize Husky and create a `commit-msg` Git hook. Inside that hook, I execute `npx --no -- commitlint --edit "$1"`, where `$1` represents the commit message file provided by Git.
>
> Whenever a developer creates a commit, Husky triggers Commitlint. If the message does not follow the configured Conventional Commit format, Git rejects the commit.
>
> For enterprise projects, I also validate commit messages in CI/CD because local Git hooks can be bypassed. This ensures consistent commit history across the development team.

**Important distinction for interviews:**

- Husky executes Git hooks.
- Commitlint validates commit messages.
- Conventional Commits defines the message convention.
- CI/CD provides centralized enforcement.

**Recommended next topic:** How to configure ESLint, Prettier, Husky, lint-staged, and Commitlint together in an enterprise React application.
