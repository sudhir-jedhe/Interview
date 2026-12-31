This is a very important Node.js and frontend engineering topic. For senior interviews, don't just memorize the eight steps. Understand **how npm resolves dependencies, constructs the dependency tree, uses the lockfile, executes scripts and manages supply-chain risks.**

Let's go deeper, including practical commands, examples and interview scenarios.

# **1. What actually happens when you run&#x20;**`npm install`**?**

The process is more accurately described as dependency resolution, installation and reification.

**npm install**

**1**

**1. Configuration**

Read package.json, npm configuration and environment.

**2**

**2. Dependency resolution**

Resolve version ranges and peer dependencies.

**3**

**3. Dependency tree**

Construct an ideal dependency graph.

**4**

**4. Package retrieval**

Use npm cache or fetch package metadata and tarballs.

**5**

**5. Integrity verification**

Verify package contents against integrity metadata.

**6**

**6. Reification**

Create or update node_modules to match the resolved tree.

**7**

**7. Lifecycle scripts**

Run applicable package lifecycle scripts.

**8**

**8. Audit**

Submit dependency information for vulnerability analysis when auditing is enabled.

Note: These are conceptual stages, not a guaranteed strict execution order. npm may perform operations concurrently, and audit behavior depends on configuration.

# **2. Understanding package.json**

Example:

```json
{
  "name": "habitflow",
  "version": "1.0.0",
  "dependencies": {
    "react": "^19.0.0",
    "axios": "^1.8.0"
  },
  "devDependencies": {
    "typescript": "^5.7.0",
    "vite": "^6.0.0"
  },
  "peerDependencies": {
    "react": "^19.0.0"
  },
  "optionalDependencies": {
    "fsevents": "^2.3.3"
  },
  "engines": {
    "node": ">=20"
  },
  "overrides": {
    "some-transitive-package": "2.5.0"
  }
}
```

Understand the differences:

| Property               | Purpose                                                        |
| ---------------------- | -------------------------------------------------------------- |
| `dependencies`         | Packages needed by the application at runtime                  |
| `devDependencies`      | Development, testing and build tools                           |
| `peerDependencies`     | Compatibility requirements expected from the consuming project |
| `optionalDependencies` | Packages whose installation failure can be tolerated           |
| `engines`              | Declares compatible Node.js/npm versions                       |
| `overrides`            | Controls versions of dependencies in the resolved tree         |
| `scripts`              | Defines project commands and lifecycle hooks                   |

**Interview question: Is React a dependency or devDependency?**

For a browser application, React is normally a production dependency because the application needs React at runtime.

Vite and TypeScript are generally development dependencies because they are used to build the application.

# **3. Understanding SemVer**

SemVer stands for Semantic Versioning.

Format:

```plaintext
MAJOR.MINOR.PATCH
```

Example:

```plaintext
19.2.1
```

- 19 = Major
- 2 = Minor
- 1 = Patch

Version ranges:

| Range      | Meaning                  |
| ---------- | ------------------------ |
| `^18.2.0`  | `>=18.2.0` and `<19.0.0` |
| `~18.2.0`  | `>=18.2.0` and `<18.3.0` |
| `18.2.0`   | Exact version            |
| `>=18.2.0` | At least this version    |
| `*`        | Any version              |

Important: prerelease versions have additional SemVer rules. For example, `^18.2.0` does not ordinarily include React 19.

### **Interview scenario**

Your application uses:

```json
{
  "dependencies": {
    "react": "^19.0.0"
  }
}
```

A UI library declares:

```json
{
  "peerDependencies": {
    "react": "^18.0.0"
  }
}
```

What happens?

npm may report:

```plaintext
ERESOLVE unable to resolve dependency tree
```

Why?

The library declares a compatibility contract that does not include React 19.

Possible solutions:

1. Upgrade to a compatible library version.
2. Choose another maintained library.
3. Check whether a newer peer dependency range is supported.
4. Patch or replace the dependency if necessary.

Avoid immediately using `--force` or `--legacy-peer-deps`.

# **4. Dependency graph: Direct vs Transitive**

Suppose your application has:

```json
{
  "dependencies": {
    "axios": "^1.8.0",
    "react": "^19.0.0"
  }
}
```

Conceptual dependency graph:

**Your Application**

**React**

Direct dependency

**Scheduler**

Transitive dependency

**Axios**

Direct dependency

**follow-redirects**

Transitive dependency

Useful commands:

```bash
# Display dependency tree
npm ls

# Inspect a specific dependency
npm ls axios

# Explain why a package exists
npm explain follow-redirects

# Find dependency paths
npm ls lodash
```

**Senior-level insight:** You are responsible for the security and reliability of transitive dependencies even when you never imported them directly.

# **5. package-lock.json: Why is it important?**

Consider:

```json
{
  "dependencies": {
    "axios": "^1.8.0"
  }
}
```

The caret allows compatible minor and patch updates within the same major version.

Without a lockfile, different installations at different times may resolve different compatible versions.

The lockfile records the actual dependency resolution.

It contains information such as:

- Exact package versions.
- Resolved package locations.
- Integrity hashes.
- Dependency relationships.
- Installation metadata.

### **package.json vs package-lock.json**

| package.json                     | package-lock.json                    |
| -------------------------------- | ------------------------------------ |
| Declares dependency requirements | Records resolved dependency tree     |
| Uses version ranges              | Records exact versions               |
| Edited when dependencies change  | Updated during dependency resolution |
| Describes project intent         | Supports reproducible installation   |

### **npm install vs npm ci**

This is a very common interview question.

| `npm install`                               | `npm ci`                                |
| ------------------------------------------- | --------------------------------------- |
| Installs or updates dependencies            | Installs from lockfile                  |
| May update package-lock.json                | Does not update lockfile                |
| Suitable for local development              | Suitable for clean CI installations     |
| Can reconcile manifest and lockfile changes | Fails if manifest and lockfile disagree |
| May preserve existing installed packages    | Removes existing `node_modules` first   |

Recommended CI command:

```bash
npm ci
npm run lint
npm run typecheck
npm test
npm run build
```

**Important:** If your project requires dependency-resolution flags such as `--legacy-peer-deps`, CI must use consistent configuration. Commit the appropriate project `.npmrc` where necessary.

# **6. How npm deduplication works**

Imagine:

```plaintext
Your Application
├── package-a
│   └── lodash@4
└── package-b
    └── lodash@4
```

Both packages need compatible lodash versions.

npm can hoist a shared compatible copy:

```plaintext
node_modules/
├── lodash@4
├── package-a
└── package-b
```

But suppose:

```plaintext
package-a → lodash@4
package-b → lodash@3
```

The structure might become:

```plaintext
node_modules/
├── lodash@4
├── package-a
└── package-b/
    └── node_modules/
        └── lodash@3
```

Why?

Because both packages require different versions.

Useful commands:

```bash
npm dedupe
npm ls lodash
```

Remember that deduplication is constrained by version requirements and dependency placement. It does not mean npm can always install just one copy of a package.

# **7. Lifecycle scripts: A major supply-chain security risk**

One of the most overlooked aspects of `npm install` is package lifecycle scripts.

A package may define:

```json
{
  "scripts": {
    "preinstall": "node setup.js",
    "install": "node install.js",
    "postinstall": "node configure.js"
  }
}
```

These scripts can execute during installation.

That means installing a package can execute code on your development machine or CI runner.

Potential risks:

- Reading environment variables.
- Accessing files.
- Modifying project files.
- Downloading additional resources.
- Executing unexpected commands.

### **How can you reduce the risk?**

```bash
npm ci --ignore-scripts
```

However, this may break packages that legitimately require install scripts, such as packages with native components.

Use it only when compatible with your dependencies, and selectively allow required scripts through a controlled process.

Additional practices:

- Review unfamiliar packages before installation.
- Use trusted registries.
- Keep lockfiles under version control.
- Restrict CI permissions.
- Avoid exposing deployment secrets during dependency installation.
- Use dependency provenance and supply-chain scanning where available.

# **8. npm audit: Understanding vulnerability reports**

Run:

```bash
npm audit
```

Example:

```plaintext
found 5 vulnerabilities

1 low
2 moderate
1 high
1 critical
```

This does not automatically mean all five vulnerabilities are exploitable in your application.

You need to investigate:

1. Which package is vulnerable?
2. Is it direct or transitive?
3. Which versions are affected?
4. Is the vulnerable code reachable?
5. Is the vulnerable functionality exposed?
6. Is a patched version available?

Useful commands:

```bash
npm audit
npm audit --json
npm audit fix
npm audit fix --dry-run
```

For a transitive dependency:

```bash
npm explain vulnerable-package
```

Avoid treating this as a solution:

```bash
npm install --force
```

It can override protections and produce an incompatible dependency tree.

# **9. Senior-level npm scenario-based interview questions**

Here are 15 scenarios worth practicing.

**Interview practice**

0/15 answers revealed

1\. npm install works locally but fails in CI. How do you debug it?

2\. A package works on your machine but fails after npm ci. Why?

3\. Two packages require different React versions. How do you resolve the conflict?

4\. Why should package-lock.json be committed?

5\. A critical vulnerability exists in a transitive dependency. What do you do?

6\. What is the difference between npm install and npm ci?

7\. Why does npm install execute code?

8\. What happens if package.json and package-lock.json disagree?

9\. Why does npm install sometimes create nested node_modules?

10\. A developer uses --legacy-peer-deps to fix installation. Is that safe?

11\. How do you investigate a dependency installed unexpectedly?

12\. Why can two developers install different packages despite using the same package.json?

13\. How do you reduce dependency supply-chain risk?

14\. A package works in development but fails in production. What do you inspect?

15\. Can npm dedupe break an application?

# **10. Practical commands every senior developer should know**

| Command                     | Purpose                                  |
| --------------------------- | ---------------------------------------- |
| `npm install`               | Install dependencies                     |
| `npm ci`                    | Clean lockfile-based installation        |
| `npm ls`                    | Inspect dependency tree                  |
| `npm explain package`       | Explain why package is installed         |
| `npm outdated`              | Find outdated dependencies               |
| `npm audit`                 | Check known vulnerabilities              |
| `npm audit fix`             | Apply compatible vulnerability fixes     |
| `npm dedupe`                | Optimize compatible dependency placement |
| `npm cache verify`          | Verify npm cache                         |
| `npm config list`           | Inspect npm configuration                |
| `npm view package versions` | Inspect published package versions       |
| `npm pkg get scripts`       | Inspect project scripts                  |

## **11. What I would implement in a production React + Node.js project**

A dependency installation and verification pipeline:

```yaml
name: Dependency Verification

on:
  pull_request:
  push:
    branches: [main]

jobs:
  verify:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - run: npm ci

      - run: npm audit --audit-level=high

      - run: npm run lint

      - run: npm run typecheck

      - run: npm test

      - run: npm run build
```

This is a starting example. In a real repository, pin GitHub Actions to reviewed full commit SHAs, configure supported Node versions, and decide whether audit findings should block every pull request or follow a documented severity and exception policy.

**The biggest takeaway:**

`package.json` describes what your application wants.

`package-lock.json` records how npm resolved those requirements.

`node_modules` contains the installed dependency tree.

And npm's lifecycle scripts mean your dependency installation process is also part of your application's security boundary.

Understanding all four is essential for senior frontend and Node.js engineering.
