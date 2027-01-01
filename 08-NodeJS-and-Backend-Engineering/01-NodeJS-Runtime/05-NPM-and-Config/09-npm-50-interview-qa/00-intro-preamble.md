# dependencies vs devDependencies vs peerDependencies

Top npm interview questions categorized by core concepts, dependency types, versioning rules, and build pipeline commands.

---

### 1. `dependencies` vs `devDependencies` vs `peerDependencies`

| Dependency Type            | Flag                     | Purpose & Environment                                                                                                                                |
| -------------------------- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`dependencies`**         | `--save` / `-S`          | Packages required for the application to run in **production** (e.g., `react`, `express`, `lodash`).                                                 |
| **`devDependencies`**      | `--save-dev` / `-D`      | Packages needed only during **local development and build/testing** (e.g., `typescript`, `eslint`, `jest`, `vite`).                                  |
| **`peerDependencies`**     | Manually declared        | Specifies that a package requires a specific host package version to function without bundling it directly (common in plugins, component libraries). |
| **`optionalDependencies`** | `--save-optional` / `-O` | Packages that won't fail the build if installation fails (useful for platform-specific native addons).                                               |

---

### 2. `npm install` vs `npm ci`

```bash
# npm install (Development)
npm install

# npm ci (Continuous Integration / Production Pipelines)
npm ci

```

* **`npm install`**: Reads `package.json`, updates `package-lock.json` if ranges allow higher versions, and installs dependencies.
* **`npm ci` (Clean Install)**:
* Strictly requires an existing `package-lock.json` matching `package.json`.
* Deletes `node_modules` before installing.
* Never modifies `package-lock.json` or `package.json`.
* Runs faster and guarantees deterministic, reproducible builds across CI/CD environments.

---

### 3. Purpose of `package-lock.json`

* **Deterministic Dependency Tree**: Locks exact versions, transitive child dependencies, and integrity hashes (`sha512` hashes).
* **Prevents "Works on My Machine"**: Ensures every team member and deployment server resolves identical dependency snapshots regardless of semver update windows.

---

### 4. Semantic Versioning (SemVer) Prefixes

Given package version `1.2.3` (`MAJOR.MINOR.PATCH`):

* **Tilde (`~1.2.3`)**: Accepts **patch** updates only $\to$ `~1.2.3` matches `>= 1.2.3 < 1.3.0`.
* **Caret (`^1.2.3`)**: Accepts **minor and patch** updates without breaking changes $\to$ `^1.2.3` matches `>= 1.2.3 < 2.0.0`.
* **Exact (`1.2.3`)**: Installs only version `1.2.3`.
* **Asterisk (`*`)**: Accepts any version (including major breaking changes).

---

### 5. `npx` vs `npm`

* **`npm`**: Package manager used to install, uninstall, publish, and manage dependencies locally or globally.
* **`npx` (Node Package Execute)**: CLI tool bundled with npm (v5.2+) to execute npm binaries directly without installing them globally:

```bash
# Executes create-react-app without global npm install
npx create-react-app my-app

```

---

### 6. Managing Vulnerabilities & Auditing

* **`npm audit`**: Scans the project dependency tree for known security vulnerabilities.
* **`npm audit fix`**: Automatically updates vulnerable transitive dependencies to compatible semver versions.
* **`npm audit fix --force`**: Upgrades top-level packages to newer major versions that fix vulnerabilities (can introduce breaking changes).

---

### 7. Global vs Local Packages

* **Local installation (`npm i <pkg>`)**: Installs under `./node_modules` of the current project directory. Accessible via local scripts inside `package.json`.
* **Global installation (`npm i -g <pkg>`)**: Installs to system-wide directories, making executable binaries accessible globally via system terminal commands (e.g., `nodemon`, `pm2`).

---

### 8. Common NPM CLI Commands Quick Reference

* **`npm outdated`**: Checks registry to see if any installed packages are outdated.
* **`npm link`**: Symlinks a local package folder to test local libraries across projects without publishing.
* **`npm prune`**: Removes packages in `node_modules` that are not listed in `package.json`.
* **`npm cache clean --force`**: Purges the global npm download cache.

A comprehensive compilation of 50 in-depth **npm (Node Package Manager)** interview questions and answers, organized by domain.

---

### Core Architecture & Fundamentals

