# What is the difference between npm, Yarn, and pnpm?

**50. What is the difference between npm, Yarn, and pnpm?**

* **npm**: Uses flattened `node_modules` with hoisting.
* **Yarn (Classic / Berry)**: Introduces Zero-installs and Plug'n'Play (`.pnp.cjs`) to eliminate `node_modules`.
* **pnpm**: Uses a content-addressable global hard-link store with isolated symlinked `node_modules`, preventing phantom dependencies and saving disk space.

A comprehensive, deep-dive technical breakdown of the most critical **npm concepts, mechanisms, and internal architectures** frequently evaluated in Senior and Lead Frontend/Node.js interviews.

---

### 1. `node_modules` Resolution & Hoisting

npm uses **hoisting** to flatten the dependency tree and prevent duplicate packages:

* **Internal Mechanism:** When Package A requires `lodash@4` and Package B requires `lodash@4`, npm hoists `lodash` to the root `./node_modules/lodash`. Both packages resolve it up the directory tree via Node's module resolution algorithm.
* **The "Phantom Dependency" Problem:** Because dependencies are hoisted to the root `node_modules`, your application code can `import` a package that is **not** declared in your `package.json` simply because a sub-dependency installed it. If that sub-dependency removes it in a future update, your build will break.
* **Version Collisions:** If Package A requires `lodash@4` and Package B requires `lodash@3`, one is hoisted to the root and the conflicting version is nested inside `./node_modules/PackageB/node_modules/lodash`.

```text
node_modules/
├── lodash/ (v4.17.21 - Hoisted)
├── package-a/
└── package-b/
    └── node_modules/
        └── lodash/ (v3.10.1 - Nested due to conflict)

```

---

### 2. Lockfile Deep Dive: `lockfileVersion` Formats

The `package-lock.json` file contains exact metadata, resolved URLs, and cryptographic signatures:

* **`lockfileVersion: 1` (npm v5 & v6):** Basic flat dependency tree without complete hoisting descriptors.
* **`lockfileVersion: 2` (npm v7 & v8):** Backwards-compatible with v1, introduces the `packages` map containing full disk paths (`node_modules/react`) and workspaces support.
* **`lockfileVersion: 3` (npm v9+):** Drops legacy v1 metadata entirely, relying solely on the hidden `packages` object for faster installations and reduced file sizes.

**Integrity Verification:**

```json
"node_modules/axios": {
  "version": "1.6.8",
  "resolved": "https://registry.npmjs.org/axios/-/axios-1.6.8.tgz",
  "integrity": "sha512-v/ZLmJAKUvDoSmBUBi/BKroBp30RNbnyNa4JZPhCi3R2Gw/da3NI32cx11XMKZK2WbVcJ3LFD6PN0lDJEbG7ZQ=="
}

```

* The `integrity` field uses a Subresource Integrity (SRI) base64 hash (`sha512`). If the package binary is altered on the registry or proxy, npm rejects the download.

---

### 3. Comprehensive SemVer Specification (RFC 3986)

Semantic Versioning uses the format: `MAJOR.MINOR.PATCH-PRERELEASE+BUILD`

```text
       1   .   2   .   3   -   beta.1  +  20260824
       ┬       ┬       ┬         ┬          ┬
     MAJOR   MINOR   PATCH   PRERELEASE   BUILD METADATA

```

| Operator           | Syntax Example  | Resolved Version Range                                          |
| ------------------ | --------------- | --------------------------------------------------------------- |
| **Exact**          | `1.2.3`         | Matches `1.2.3` only                                            |
| **Caret (`^`)**    | `^1.2.3`        | `>=1.2.3 <2.0.0` (Allows backwards-compatible Minor/Patch)      |
| **Tilde (`~`)**    | `~1.2.3`        | `>=1.2.3 <1.3.0` (Allows Patch only)                            |
| **Pre-1.0 Caret**  | `^0.2.3`        | `>=0.2.3 <0.3.0` (In `0.x`, Minor can contain breaking changes) |
| **Pre-0.1 Caret**  | `^0.0.3`        | `0.0.3` only (In `0.0.x`, Patch can contain breaking changes)   |
| **Hyphen Range**   | `1.0.0 - 2.1.0` | `>=1.0.0 <=2.1.0`                                               |
| **Wildcard (`*`)** | `1.x` or `*`    | Any matching version                                            |

---

### 4. Enterprise Private Registry Setup (`.npmrc`)

Enterprise pipelines enforce custom package routing and authentication scopes via `.npmrc`:

```ini
# Route all @myorg scoped packages to private GitHub Packages registry
@myorg:registry=https://npm.pkg.github.com

# Route standard open-source packages to Artifactory/Nexus mirror
registry=https://artifactory.internal.company.com/artifactory/api/npm/npm-virtual/

# Always require 2FA and strict SSL verification
strict-ssl=true
always-auth=true

# Inject pipeline environment secret tokens
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}

```

---

### 5. Dual-Module Publishing (`CommonJS` + `ESM`)

Modern npm libraries must support both `require()` (CJS) and `import` (ESM) using conditional exports in `package.json`:

```json
{
  "name": "my-library",
  "version": "1.0.0",
  "type": "module",
  "main": "./dist/index.cjs",
  "module": "./dist/index.mjs",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.mjs",
      "require": "./dist/index.cjs"
    },
    "./subpath": {
      "types": "./dist/subpath.d.ts",
      "import": "./dist/subpath.mjs",
      "require": "./dist/subpath.cjs"
    }
  },
  "files": [
    "dist",
    "README.md"
  ]
}

```

* **`"exports"` encapsulation:** Files not declared inside `"exports"` cannot be accessed by consumers, preventing unauthorized imports of internal files (`import helper from 'my-library/dist/internal/helper.js'` will throw an error).

---

### 6. Package Manager Architecture: `npm` vs `yarn` vs `pnpm`

```text
npm (Hoisted)         Yarn PnP (No node_modules)      pnpm (Content-Addressable)
 node_modules/         .pnp.cjs (Lookup Table)        .pnpm/ (Global Hard-link Store)
 ├── pkg-a/            (Resolves in-memory,            ├── pkg-a@1.0.0 (Hard link)
 └── pkg-b/             no disk generation)           node_modules/
                                                      └── pkg-a -> symlink to .pnpm

```

* **npm (v7+):** Uses hoisted tree layout. Slower disk I/O on large multi-app repos; vulnerable to phantom dependencies.
* **Yarn Plug'n'Play (PnP):** Generates `.pnp.cjs` mapping table instead of writing millions of files into `node_modules`, achieving zero-install cold boots.
* **pnpm (Performant npm):** Uses a single global storage folder (`~/.pnpm-store`). Local `node_modules` contain only symlinks pointing to hard-links in the store, guaranteeing:
* Zero disk space duplication across projects.
* Strict isolation: only explicitly declared dependencies appear in `./node_modules`.

---

### 7. Dependency Overrides & Patching Transitive Bugs

When a deeply nested sub-dependency has a critical security vulnerability and the parent maintainer has not published a fix, use `overrides`:

```json
{
  "dependencies": {
    "react-scripts": "5.0.1"
  },
  "overrides": {
    "nth-check": "^2.1.1",
    "react-scripts": {
      "typescript": "^5.0.0"
    }
  }
}

```

* Forces npm to ignore the version declared by `react-scripts` and install `nth-check@^2.1.1` across every branch of the dependency graph.

Introduction to packages and modules
About the public npm registry
About packages and modules
About scopes
About public packages
About private packages
npm package scope, access level, and visibility
Contributing packages to the registry
Creating a package.json file
Creating Node.js modules
About package README files
Creating and publishing unscoped public packages
Creating and publishing scoped public packages
Creating and publishing private packages
Package name guidelines
Specifying dependencies and devDependencies in a package.json file
About semantic versioning
Adding dist-tags to packages
Updating and managing your published packages
Changing package visibility
Adding collaborators to private packages owned by a user account
Updating your published package version number
Deprecating and undeprecating packages or package versions
Transferring a package from a user account to another user account
Unpublishing packages from the registry
Getting packages from the registry
Searching for and choosing packages to download
Downloading and installing packages locally
Downloading and installing packages globally
Resolving EACCES permissions errors when installing packages globally
Updating packages downloaded from the registry
Using npm packages in your projects
Using deprecated packages
Uninstalling packages and dependencies
Securing your code
About audit reports
Auditing package dependencies for security vulnerabilities
Generating provenance statements

## Packages, Modules, Scopes, and Visibility

**Packages vs. Modules**

* **Package:** A directory containing a valid `package.json` file and the code described by it. When published to npm, it is packaged as a gzipped tarball (`.tgz`).
* **Module:** Any file or directory within `node_modules` that can be loaded using Node.js's `require()` or `import`. To be a module, it must expose entry points (via `main`, `exports`, or `index.js`).
* *Relationship:* Almost all npm packages are modules, but not all modules are packages (e.g., built-in Node modules like `fs` or `path`).

**The Public npm Registry**

* A centralized database of JavaScript software, metadata, and dependencies.
* Accessible via the npm CLI, npm website, and the REST API (`[https://registry.npmjs.org](https://registry.npmjs.org)`).

**Package Scopes, Access Levels, and Visibility**

* **Unscoped Packages:** Named directly (e.g., `lodash`). They reside in the global namespace and are always **public**.
* **Scoped Packages:** Prefixed with a user or organization name (e.g., `@my-org/core`, `@username/utils`).
* **Visibility Matrix:**

| Package Type       | Default Access Level | Access Flag on Publish            | Paid Account Required? |
| ------------------ | -------------------- | --------------------------------- | ---------------------- |
| **Unscoped**       | Public               | `npm publish`                     | No                     |
| **Scoped Public**  | Private (by default) | `npm publish --access public`     | No                     |
| **Scoped Private** | Private              | `npm publish --access restricted` | Yes (npm Pro / Teams)  |

---

## Authoring, Building, and Publishing Packages

**Package Name Guidelines**

* Must be URL-safe: entirely lowercase, no leading dots/underscores, no spaces.
* Cannot match existing public package names or core Node.js modules.
* Avoid names that trigger trademark violations or typosquatting flags.

**Creating `package.json` and Entry Points**

* Run `npm init` (interactive) or `npm init -y` (defaults).
* Essential root fields:

```json
{
  "name": "@my-org/math-utils",
  "version": "1.0.0",
  "description": "Fast arithmetic helpers",
  "main": "./dist/index.cjs",
  "module": "./dist/index.mjs",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.mjs",
      "require": "./dist/index.cjs"
    }
  },
  "files": ["dist", "README.md"],
  "publishConfig": {
    "access": "public"
  }
}

```

**Package Documentation (`README.md`)**

* Stored in the root directory.
* Automatically rendered on the package's npm registry landing page to document installation, API interfaces, code examples, and licenses.

**Publishing Workflows**

* **Unscoped Public:**

```bash
npm login
npm publish

```

* **Scoped Public:**

```bash
npm publish --access public

```

* **Scoped Private:**

```bash
npm publish --access restricted

```

---

## Package Lifecycle, Maintenance, and Collaboration

**Updating Versions and SemVer**

* SemVer Format: `MAJOR.MINOR.PATCH`
* `npm version patch`: `1.0.0 -> 1.0.1` (Backwards-compatible bug fixes)
* `npm version minor`: `1.0.0 -> 1.1.0` (Backwards-compatible features)
* `npm version major`: `1.0.0 -> 2.0.0` (Breaking API changes)

* Automatically updates `package.json`, commits the change, and creates a git tag.

**Adding Distribution Tags (`dist-tags`)**

* Tags act as aliases for version numbers:

```bash
# Publish a pre-release under beta tag
npm publish --tag beta

# Add or reassign a tag manually
npm dist-tag add @my-org/math-utils@1.2.0-rc.1 next

# List existing tags
npm dist-tag ls @my-org/math-utils

```

**Collaborator Management & Visibility**

* Add a maintainer:

```bash
npm owner add <username> <package-name>

```

* Change visibility from private to public:

```bash
npm access public <package-name>

```

* Change visibility from public to private:

```bash
npm access restricted <package-name>

```

* Transfer package ownership:

```bash
npm owner add <new-owner> <package-name>
npm owner rm <old-owner> <package-name>

```

**Deprecation and Unpublishing Policies**

* **Deprecating (Recommended):** Displays a warning during installation without breaking existing downstream builds:

```bash
# Deprecate specific version
npm deprecate my-pkg@1.0.0 "Vulnerable version, please update to 1.0.1"

# Undeprecate
npm deprecate my-pkg@1.0.0 ""

```

* **Unpublishing Policy:**
* Allowed only within **72 hours** of publishing if no other registry packages depend on it.
* Once unpublished, that exact version string cannot be republished.

```bash
npm unpublish my-pkg@1.0.0 --force

```

---

## Consuming, Installing, and Managing Dependencies

**Local vs. Global Installation**

* **Local:** Installed under `./node_modules` and recorded in `package.json`:

```bash
# Production runtime dependency
npm install <pkg>

# Development-only dependency
npm install -D <pkg>

```

* **Global:** Installed system-wide for CLI binaries:

```bash
npm install -g <pkg>

```

**Resolving `EACCES` Global Permission Errors**
Do not use `sudo npm install -g`. Instead, reconfigure npm's global prefix to a user-owned directory:

```bash
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
export PATH=~/.npm-global/bin:$PATH
source ~/.bashrc # or ~/.zshrc

```

**Updating and Uninstalling**

```bash
# Check for outdated packages against SemVer rules
npm outdated

# Update dependencies to their latest allowed SemVer version
npm update

# Uninstall local dependency and remove from package.json
npm uninstall <pkg>

# Remove unreferenced node_modules
npm prune

```

---

## Security, Audits, and Supply Chain Provenance

**Audit Reports & Vulnerability Remediation**

* `npm audit`: Scans your dependency tree against the GitHub Advisory Database.
* Output includes severity ratings (Low, Moderate, High, Critical), vulnerable dependency paths, and CVE identifiers.
* Automated fixes:

```bash
# Fixes compatible SemVer ranges
npm audit fix

# Forces major version upgrades across breaking changes
npm audit fix --force

```

**Supply Chain Provenance Statements**

* **What It Is:** Cryptographically signs and verifies that the package published to npm was built directly from a specific public source repository and commit SHA using a trusted CI runner (e.g., GitHub Actions).
* **Generating Provenance:**
Requires publishing inside a supported CI pipeline (like GitHub Actions) with `id-token: write` permissions:

```yaml
name: Publish Package
on:
  release:
    types: [published]
jobs:
  publish:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      id-token: write # Mandatory for OIDC provenance token
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          registry-url: 'https://registry.npmjs.org'
      - run: npm ci
      - run: npm publish --provenance --access public
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}

```

* The npm registry attaches a **"Provenance"** badge with a verifiable Sigstore ledger entry linking the npm artifact directly to the exact source commit and build run.
