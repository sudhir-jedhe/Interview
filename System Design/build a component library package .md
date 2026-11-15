  To build a component library package that dozens of teams can safely consume and upgrade across major release cycles, architectural defensive design matters just as much as functional code.

The strategy below outlines the **Architecture Rules for Non-Breaking Components**, followed by a production-ready, extensible **`Button`** component (the foundational atom of any design system) featuring slot composition, strict tokenization, polymorphism, and forward compatibility.

---

### Non-Breaking Library Design Principles

1. **Composition over Prop Bloat:** Instead of adding props like `iconLeft`, `iconRight`, `isLoadingText`, and `badgeCount`, support composition (`slots` or subcomponents) so consumers compose their UI without library changes.
2. **Polymorphic Rendering via `asChild` (Radix Pattern):** Never hardcode HTML elements when consumers might need Next.js `<Link>`, React Router `<Link>`, or native `<a>`. Use an `asChild` slot delegate to avoid conflicting HTML attributes.
3. **Open for Extension, Closed for Mutation:** Always extend `React.ComponentPropsWithRef<"element">` and omit conflicting overrides via `Omit<..., ...>`.
4. **Style Encapsulation via CSS Variables / Tokens:** Avoid exporting raw Tailwind classes that conflict with consumer purge configs. Expose a deterministic semantic token contract (`--btn-bg`, `--btn-fg`, `--btn-radius`).
5. **Deprecation Pathing:** Never delete or rename props in minor/patch releases. Provide runtime warning shims (`console.warn` in non-production) and maintain backward compatibility aliases until the next major version.

---

### Production Implementation: Polymorphic `Button`

#### 1. Slot Primitive (Polymorphic Delegation)

```tsx
// src/primitives/Slot.tsx
import React, { Children, cloneElement, isValidElement, forwardRef } from "react";

interface SlotProps extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
}

export const Slot = forwardRef<HTMLElement, SlotProps>((props, forwardedRef) => {
  const { children, ...slotProps } = props;

  if (isValidElement(children)) {
    return cloneElement(children, {
      ...slotProps,
      ...children.props,
      // Merge refs safely
      ref: forwardedRef
        ? mergeRefs(forwardedRef, (children as any).ref)
        : (children as any).ref,
      // Merge classNames deterministically
      className: [slotProps.className, children.props.className]
        .filter(Boolean)
        .join(" "),
      // Merge styles
      style: {
        ...slotProps.style,
        ...children.props.style,
      },
    });
  }

  return Children.count(children) > 1 ? Children.only(null) : null;
});

Slot.displayName = "Slot";

function mergeRefs<T>(...refs: (React.Ref<T> | undefined)[]) {
  return (node: T) => {
    refs.forEach((ref) => {
      if (!ref) return;
      if (typeof ref === "function") {
        ref(node);
      } else {
        (ref as React.MutableRefObject<T | null>).current = node;
      }
    });
  };
}

```

---

#### 2. Component Core & Strict Variants

```tsx
// src/components/Button/Button.tsx
import React, { forwardRef } from "react";
import { Slot } from "../../primitives/Slot";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonBaseProps {
  /** Visual variant according to Design Tokens */
  variant?: ButtonVariant;
  /** Size scaling applied to padding and font size */
  size?: ButtonSize;
  /** Whether the button should render full width */
  fullWidth?: boolean;
  /** Replaces native element with child element (e.g. Next.js Link) while maintaining button styling */
  asChild?: boolean;
  /** Shows a non-blocking loading state and disables user events */
  loading?: boolean;
  /**
   * @deprecated Use `loading` instead. Will be dropped in v2.0.0.
   */
  isLoading?: boolean;
}

export type ButtonProps = ButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps>;

/**
 * Standard enterprise design system Button component.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      asChild = false,
      variant = "primary",
      size = "md",
      fullWidth = false,
      loading,
      isLoading, // Deprecated alias fallback
      disabled,
      children,
      className,
      style,
      type = "button",
      ...restProps
    },
    ref
  ) => {
    // 1. Backward compatibility runtime warning for deprecated props
    const isAsync = loading ?? isLoading ?? false;
    if (process.env.NODE_ENV !== "production" && isLoading !== undefined) {
      console.warn(
        `[DesignSystem::Button]: The 'isLoading' prop is deprecated and will be removed in v2.0.0. Please use 'loading' instead.`
      );
    }

    const isEffectivelyDisabled = disabled || isAsync;

    // 2. Resolve polymorphic element root
    const Component = asChild ? Slot : "button";

    return (
      <Component
        ref={ref as any}
        type={asChild ? undefined : type}
        disabled={asChild ? undefined : isEffectivelyDisabled}
        aria-disabled={isEffectivelyDisabled ? "true" : undefined}
        aria-busy={isAsync ? "true" : undefined}
        data-variant={variant}
        data-size={size}
        data-full-width={fullWidth || undefined}
        data-loading={isAsync || undefined}
        className={["ds-button", className].filter(Boolean).join(" ")}
        style={{
          ...style,
        }}
        {...restProps}
      >
        {isAsync && (
          <span className="ds-button__spinner" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" strokeDasharray="32" strokeLinecap="round" />
            </svg>
          </span>
        )}
        <span
          className="ds-button__content"
          style={{ opacity: isAsync ? 0 : 1, display: "inline-flex", alignItems: "center" }}
        >
          {children}
        </span>
      </Component>
    );
  }
);

Button.displayName = "Button";

```

---

#### 3. Token-Based Scoped CSS (Zero Consumer Build Collisions)

Using data attributes and CSS variables guarantees zero selector clashes with consuming apps' Tailwind, Emotion, or CSS Modules setups.

```css
/* src/components/Button/Button.css */

.ds-button {
  --ds-btn-height: 40px;
  --ds-btn-px: 16px;
  --ds-btn-font-size: 14px;
  --ds-btn-radius: 6px;
  --ds-btn-bg: #2563eb;
  --ds-btn-fg: #ffffff;
  --ds-btn-border: transparent;

  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-family: inherit;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  white-space: nowrap;
  box-sizing: border-box;
  transition: background-color 150ms ease, border-color 150ms ease, opacity 150ms ease;

  height: var(--ds-btn-height);
  padding: 0 var(--ds-btn-px);
  font-size: var(--ds-btn-font-size);
  border-radius: var(--ds-btn-radius);
  background-color: var(--ds-btn-bg);
  color: var(--ds-btn-fg);
  border: 1px solid var(--ds-btn-border);
}

/* Variant mappings via Data Attributes */
.ds-button[data-variant="secondary"] {
  --ds-btn-bg: #f1f5f9;
  --ds-btn-fg: #0f172a;
  --ds-btn-border: #e2e8f0;
}
.ds-button[data-variant="outline"] {
  --ds-btn-bg: transparent;
  --ds-btn-fg: #0f172a;
  --ds-btn-border: #cbd5e1;
}
.ds-button[data-variant="ghost"] {
  --ds-btn-bg: transparent;
  --ds-btn-fg: #0f172a;
  --ds-btn-border: transparent;
}
.ds-button[data-variant="danger"] {
  --ds-btn-bg: #dc2626;
  --ds-btn-fg: #ffffff;
  --ds-btn-border: transparent;
}

/* Size modifications */
.ds-button[data-size="sm"] {
  --ds-btn-height: 32px;
  --ds-btn-px: 12px;
  --ds-btn-font-size: 12px;
}
.ds-button[data-size="lg"] {
  --ds-btn-height: 48px;
  --ds-btn-px: 24px;
  --ds-btn-font-size: 16px;
}

.ds-button[data-full-width] {
  width: 100%;
}

.ds-button:disabled,
.ds-button[aria-disabled="true"] {
  opacity: 0.6;
  cursor: not-allowed;
  pointer-events: none;
}

/* Spinner styling */
.ds-button__spinner {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.ds-button__spinner svg {
  width: 18px;
  height: 18px;
  animation: ds-spin 1s linear infinite;
}
@keyframes ds-spin {
  to { transform: rotate(360deg); }
}

```

---

### Consumption Matrix Across Different Teams

```tsx
// Team A: Standard form submission
<Button type="submit" variant="primary" loading={isSubmitting}>
  Save Changes
</Button>

// Team B: Next.js routing (zero duplicate anchor tags, retains button look)
import Link from "next/link";

<Button asChild variant="outline">
  <Link href="/analytics">View Analytics</Link>
</Button>

// Team C: Design Override via CSS tokens (zero stylesheet collisions)
<Button 
  variant="primary" 
  style={{ "--ds-btn-bg": "#8b5cf6", "--ds-btn-radius": "9999px" } as React.CSSProperties}
>
  Purple Pill Action
</Button>

```

---

### Non-Breaking Library Release Checklist

| Strategy                            | Rule                                                                                                                    |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| **Strict SemVer**                   | Increment **MAJOR** only for removed props or shifted token defaults. Add new variants/props strictly in **MINOR**.     |
| **Changesets / Release Automation** | Use `@changesets/cli` across PRs to force contributors to declare breaking changes explicitly before merge.             |
| **API Extractor / Type Regression** | Run `api-extractor` or `tsc --emitDeclarationOnly` in CI to detect inadvertent TypeScript signature drifts.             |
| **Dual Build Outputs**              | Compile to both `ESM` (`"module"`) and `CJS` (`"main"`) with `typesVersions` or `"exports"` mappings in `package.json`. |

### 1. `package.json` Configuration

The modern standard relies on the `exports` map, ensuring bundlers (Vite, Next.js, Webpack 5) and runtime engines (Node.js) load the correct format and corresponding TypeScript declarations without type-resolution conflicts.

```json
{
  "name": "@your-org/ui-kit",
  "version": "1.0.0",
  "description": "Enterprise-ready headless & styled React components",
  "type": "module",
  "sideEffects": [
    "**/*.css"
  ],
  "main": "./dist/index.cjs",
  "module": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.js",
      "require": "./dist/index.cjs"
    },
    "./styles.css": "./dist/index.css"
  },
  "files": [
    "dist"
  ],
  "scripts": {
    "dev": "tsup --watch",
    "build": "tsup",
    "typecheck": "tsc --noEmit",
    "clean": "rm -rf dist"
  },
  "peerDependencies": {
    "react": "^18.0.0 || ^19.0.0",
    "react-dom": "^18.0.0 || ^19.0.0"
  },
  "peerDependenciesMeta": {
    "react-dom": {
      "optional": true
    }
  },
  "devDependencies": {
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "tsup": "^8.0.0",
    "typescript": "^5.4.0"
  }
}

```

---

### 2. `tsup.config.ts` Configuration

`tsup` uses `esbuild` under the hood. The configuration outputs dual bundles (`esm` + `cjs`), extracts global/component CSS, strips external React runtimes to avoid multiple React instances, and injects `"use client"` directives for React Server Component (RSC) compatibility.

```typescript
// tsup.config.ts
import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  clean: true,
  minify: false, // Keep readable for debugging; consumer bundlers will minify
  splitting: true,
  treeshake: true,
  external: ["react", "react-dom"],
  injectStyle: false, // Emits a standalone dist/index.css rather than inlining into JS
  esbuildOptions(options) {
    options.banner = {
      // Directs Next.js App Router & React Server Components to treat this as client-side code
      js: '"use client";',
    };
  },
  outExtension({ format }) {
    return {
      js: format === "cjs" ? ".cjs" : ".js",
    };
  },
});

```

---

### 3. `tsconfig.json` Configuration

Ensure your TypeScript settings match modern bundler resolution requirements so that declarations emit accurately without resolving to external node internals.

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["DOM", "DOM.Iterable", "ESNext"],
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "jsx": "react-jsx",
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "isolatedModules": true,
    "resolveJsonModule": true
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist", "**/*.test.tsx", "**/*.stories.tsx"]
}

```

---

### 4. Source Entry Setup

Organize entry points in `src/index.ts` to export components and side-effect styles cleanly:

```typescript
// src/index.ts

// Components & Primitives
export * from "./components/Button/Button";
export * from "./components/Select/Select";
export * from "./primitives/Slot";

// Type definitions
export type { ButtonProps, ButtonVariant, ButtonSize } from "./components/Button/Button";
export type { SelectProps, SelectOption, SelectValue } from "./components/Select/Select";

// Component styles
import "./components/Button/Button.css";

```

---

### Key Verification Checks

1. **Verify exports contract:** Run `npx @arethetypeswrong/cli --pack .` in your package folder after running `npm run build`. This flags missing `types` conditions or broken ESM/CJS interop before publishing.
2. **Prevent dual React instantiation:** Ensure `react` and `react-dom` are exclusively in `peerDependencies` and `devDependencies`, and listed in `external: ["react", "react-dom"]` in `tsup.config.ts`.
3. **Tree-shaking test:** Run `npx publint` to verify that `package.json` fields adhere to current packaging standards across different module resolution engines.

Show how to configure Changesets and GitHub Actions for continuous automated publishing to npm with provenance.

### 1. Initialize Changesets

First, install the Changesets CLI in your repository:

```bash
npm install -D @changesets/cli
npx changeset init

```

This generates a `.changeset/` folder containing `config.json`. Configure it to enforce public access and link commits:

```json
// .changeset/config.json
{
  "$schema": "https://unpkg.com/@changesets/config@3.0.0/schema.json",
  "changelog": "@changesets/cli/changelog",
  "commit": false,
  "fixed": [],
  "linked": [],
  "access": "public",
  "baseBranch": "main",
  "updateInternalDependencies": "patch",
  "ignore": []
}

```

---

### 2. Update `package.json`

Add the changeset release scripts and configure the package for provenance generation:

```json
{
  "name": "@your-org/ui-kit",
  "version": "1.0.0",
  "publishConfig": {
    "access": "public",
    "provenance": true
  },
  "repository": {
    "type": "git",
    "url": "https://github.com/your-org/ui-kit.git"
  },
  "scripts": {
    "build": "tsup",
    "change": "changeset",
    "version-packages": "changeset version",
    "release": "changeset publish"
  }
}

```

*Setting `"provenance": true` inside `publishConfig` and declaring the `repository` field are required for npm to verify build signatures back to your GitHub workflow.*

---

### 3. Configure the GitHub Actions Release Workflow

Create `.github/workflows/release.yml`. This workflow manages two states:

1. When changesets exist on `main`, it automatically opens (or updates) a **"Version Packages"** pull request.
2. When that PR is merged, it compiles your package and publishes it directly to npm with cryptographic provenance.

```yaml
# .github/workflows/release.yml
name: Release

on:
  push:
    branches:
      - main

concurrency: ${{ github.workflow }}-${{ github.ref }}

permissions:
  contents: write      # Required to push git tags & commits
  pull-requests: write # Required to create & update the "Version Packages" PR
  id-token: write      # Required for npm provenance attestations

jobs:
  release:
    name: Release / Version PR
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Repository
        uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          registry-url: 'https://registry.npmjs.org'

      - name: Install Dependencies
        run: npm ci

      - name: Build Library
        run: npm run build

      - name: Create Version PR or Publish to npm
        uses: changesets/action@v1
        with:
          version: npm run version-packages
          publish: npm run release
          title: "chore: version packages"
          commit: "chore: version packages"
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
          NPM_TOKEN: ${{ secrets.NPM_TOKEN }}
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}

```

---

### 4. Setup Secrets & Permissions in GitHub

1. **Create an npm Automation Token:**

* Log into [npmjs.com](https://www.npmjs.com/) $\rightarrow$ **Access Tokens** $\rightarrow$ **Generate New Token**.
* Select **Automation** (or Granular Access Token with Read and Write permissions for your target package).

1. **Add to GitHub Repository Secrets:**

* Go to **Settings** $\rightarrow$ **Secrets and variables** $\rightarrow$ **Actions**.
* Create a new repository secret named `NPM_TOKEN` and paste your npm token.

1. **Allow GitHub Actions to Create PRs:**

* Navigate to **Settings** $\rightarrow$ **Actions** $\rightarrow$ **General**.
* Under **Workflow permissions**, select **"Read and write permissions"** and check **"Allow GitHub Actions to create and approve pull requests"**.

---

### 5. Daily Development Flow

1. Developers make changes on a feature branch.
2. Run `npx changeset` locally, pick `major`, `minor`, or `patch`, and type a changelog summary.
3. Commit the generated markdown file inside `.changeset/` along with the code and open a PR.
4. When the PR merges into `main`, the `release.yml` workflow generates a tracking PR titled `chore: version packages`.
5. Once you are ready to cut the release, merge that Version PR. The action runs `npm run release`, generates provenance metadata via Sigstore, publishes to npm, and tags the git commit.  

How do I verify the npm provenance attestation using the npm CLI and Sigstore?

### 1. Native Verification with the npm CLI

The npm CLI provides a built-in command to verify the registry signatures and cryptographic attestations for every installed dependency in your dependency tree.

Run inside your project directory:

```bash
npm audit signatures

```

* **Pass Output:**

```text
audited 284 packages in 1s
284 packages have verified registry signatures
1 package has verified provenance attestation
0 packages have invalid signatures
0 packages are missing signatures

```

* If a package's cryptographic envelope has been tampered with or does not match the package tarball hash, the command exits with a non-zero exit code and flags the compromised dependency.

---

### 2. Inspecting the Raw Attestation with `npm view`

To check the signed in-toto SLSA attestation predicate directly from the npm registry without installing the package:

```bash
npm view @your-org/ui-kit@1.0.0 dist.attestations

```

To extract and format the decoded SLSA provenance JSON (showing the exact GitHub Actions runner environment, git commit SHA, and workflow file):

```bash
npm view @your-org/ui-kit@1.0.0 dist.attestations --json | jq -r '.attestations[0].bundle.dsseEnvelope.payload' | base64 -d | jq .

```

This returns the in-toto predicate containing:

* **`builder.id`**: The hosted runner URL (e.g., `[https://github.com/actions/runner](https://github.com/actions/runner)`).
* **`invocation.configSource.uri`**: The repository git URL and path to the workflow (e.g., `.github/workflows/release.yml`).
* **`invocation.configSource.digest.sha1`**: The exact git commit hash that triggered the build.
* **`subject`**: The SHA-512 digest of the published `.tgz` tarball.

---

### 3. Verifying using the GitHub CLI (`gh attestation`)

Because npm provenance is powered by GitHub Actions' OIDC issuer and Sigstore, you can cryptographically verify downloaded package tarballs using GitHub's native attestation verifier:

1. **Download the package tarball:**

```bash
npm pack @your-org/ui-kit@1.0.0

```

1. **Verify against the owning GitHub organization/repository:**

```bash
gh attestation verify ui-kit-1.0.0.tgz --owner your-org

```

* Output confirms the Fulcio certificate authority issued the signing certificate to your repository's workflow and that the signature was timestamped in the Rekor transparency log.

---

### 4. Independent Verification via the Sigstore Rekor Log

Every npm provenance attestation entry is anchored to the immutable **Rekor** public transparency log. You can verify it independently without relying on the npm client.

1. **Compute the SHA-256 hash of the package tarball:**

```bash
sha256sum ui-kit-1.0.0.tgz

```

1. **Search the Rekor log using `rekor-cli`:**

```bash
rekor-cli search --sha <SHA256_HASH_FROM_ABOVE>

```

1. **Or inspect via the web UI:**
Navigate to [search.sigstore.dev](https://search.sigstore.dev) and paste the SHA-256 hash to inspect the inclusion proof, the Fulcio X.509 certificate, and the entry's log index.

How do I configure npm to strictly require provenance attestations during npm install or CI builds?

The standard `npm install` and `npm ci` commands do not currently feature a native `--require-provenance` flag that halts execution out-of-the-box. Because npm treats signature verification as a validation audit layer rather than a hard install blocker, enforcing provenance requires chaining verification steps or employing policy-enforcement wrappers.

---

### Method 1: The Native Verification Gate (`audit signatures`)

The simplest and officially supported pipeline enforcement mechanism runs `npm audit signatures` immediately after installation.

#### In CI/CD (GitHub Actions)

Add a verification gate directly after `npm ci`:

```yaml
steps:
  - uses: actions/checkout@v4
  - uses: actions/setup-node@v4
    with:
      node-version: 20

  - name: Install dependencies
    run: npm ci

  - name: Verify signatures & attestations
    run: npm audit signatures

```

*Note: `npm audit signatures` will exit with code `1` if any installed package has an invalid or tampered signature, but it passes if a package merely lacks provenance. If you must strictly require that specific internal or first-party dependencies possess provenance, use Method 2.*

---

### Method 2: Custom Script to Enforce Provenance on Target Packages

If you want your CI build to fail when critical packages lack signed provenance attestations, inspect the package metadata using `npm view`:

#### Step 1: Create a Verification Script (`verify-provenance.mjs`)

```javascript
import { execSync } from 'node:child_process';
import packageJson from './package.json' assert { type: 'json' };

// Specify scopes or exact packages that MUST have provenance
const ENFORCE_PATTERNS = ['@my-org/', 'some-critical-lib'];

const allDeps = {
  ...packageJson.dependencies,
  ...packageJson.devDependencies,
};

let missingCount = 0;

for (const [pkg, version] of Object.entries(allDeps)) {
  const shouldEnforce = ENFORCE_PATTERNS.some((pattern) => pkg.startsWith(pattern));
  if (!shouldEnforce) continue;

  try {
    const rawOutput = execSync(`npm view ${pkg}@${version} dist.attestations --json`, {
      encoding: 'utf-8',
      stdio: ['pipe', 'pipe', 'ignore'],
    }).trim();

    const data = JSON.parse(rawOutput || '{}');
    if (!data.attestations || data.attestations.length === 0) {
      console.error(`❌ Missing provenance: ${pkg}@${version}`);
      missingCount++;
    } else {
      console.log(`✅ Verified provenance: ${pkg}@${version}`);
    }
  } catch {
    console.error(`❌ Failed to verify provenance for ${pkg}@${version}`);
    missingCount++;
  }
}

if (missingCount > 0) {
  console.error(`\nBuild failed: ${missingCount} package(s) missing provenance.`);
  process.exit(1);
}

```

#### Step 2: Add to `package.json`

```json
{
  "scripts": {
    "postinstall": "node verify-provenance.mjs"
  }
}

```

---

### Method 3: Enterprise Policy Enforcement via SLSA / Sigstore (Scorecard / Witness)

For strict organizational zero-trust enforcement:

* **OpenSSF Scorecard / SLSA Verifier:** You can use tools like `slsa-verifier` in CI to confirm that incoming assets directly match specific build repositories before deployment.
* **Socket.dev / Snyk:** Third-party package firewalls can be configured to block PRs from merging if new dependencies added to `package.json` lack verified publisher provenance or have mismatched commit hashes.
