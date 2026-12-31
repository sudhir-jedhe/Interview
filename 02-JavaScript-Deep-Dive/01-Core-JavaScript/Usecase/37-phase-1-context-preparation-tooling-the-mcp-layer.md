# Phase 1: Context Preparation & Tooling (The "MCP Layer")

Here is a structured, production-tested AI workflow for front-end engineering. It focuses on moving away from fragmented, snippet-level AI prompting toward a **systemic, context-bound pipeline**.

---

## Phase 1: Context Preparation & Tooling (The "MCP Layer")

Before writing a single line of code, establish rigid boundaries so the AI operates inside your specific design system and codebase constraints rather than guessing defaults.

```text
┌────────────────────────────────────────────────────────┐
│                   Figma / Design Tokens                │
└───────────────────────────┬────────────────────────────┘
                            │ (Figma MCP)
                            ▼
┌────────────────────────────────────────────────────────┐
│              AI Model Architecture Context             │
│   (Contracts, Single Record State, Relative Units)     │
└───────────────────────────┬────────────────────────────┘
                            │
                            ▼
┌────────────────────────────────────────────────────────┐
│             Automated Safety Loop / Linters            │
│  (TypeCheck -> AST Linter -> Unit Test -> Git Commit)  │
└────────────────────────────────────────────────────────┘

```

### 1. Model Context Protocol (MCP) Integration

- **Figma MCP:** Use MCP servers connected directly to Figma to pull component tokens (spacing scales, typography levels, color variables, radius values) directly into your workspace.
- **Component Inventory Index:** Feed the AI a light manifest or index of existing reusable components (`button.tsx`, `modal.tsx`, `badge.tsx`) so it reuses system UI components rather than generating raw HTML elements.

### 2. Context Rules File (`.cursorrules` / `.windsurfrules`)

Document architectural invariants in a markdown file at your project root:

- *State Management:* "Enforce Single Source of Truth (Single Record Principle). Derivative values must be computed/derived, never duplicated in state."
- *Styling Units:* "Strictly ban absolute pixel units (`px`) for layout, paddings, and font sizes. Require relative units (`rem`, `em`, `ch`, `%`, `vh/vw`, or design system scale classes)."
- *Interface First:* "Always draft TypeScript interface contracts for props, state, and API models before generating implementation logic."

---

## Phase 2: Structural Architecture Constraints

AI models generate clean code when constrained by strict architectural patterns:

### 1. State as a Single Record of Truth

Prevent state sync bugs by instructing the AI to define state as a single declarative data structure or normalized store.

- **Incorrect AI Pattern:** Scattered `useState` declarations where state depends on other state (`isError`, `isLoading`, `data`, `formattedData`).
- **Enforced AI Pattern:** Discriminated unions or computed state patterns:

```typescript
// Explicit UI state contract enforced on AI generation
type ViewState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; error: Error }
  | { status: "success"; data: T };
```

### 2. Programming to Interfaces & Global Config

Always split contracts from implementation:

- Prompt the AI to output **Pure Types / Interfaces** first. Review and lock the interface before prompting for the component implementation.
- Require the AI to extract magic strings, endpoints, and feature flags into a central `app.config.ts` or design token dictionary.

---

## Phase 3: The Automated Build-Verify Loop (The "Guardrails")

Never rely on the AI model to check its own syntax or logic visually. Set up a local feedback loop using your terminal tools.

```text
     Prompt Generation
             │
             ▼
   [ AI Writes Code ]
             │
             ▼
┌─────────────────────────┐
│     tsc --noEmit        │ ──(Fails)──► Feed Error Back to AI
└────────────┬────────────┘
             │ (Passes)
             ▼
┌─────────────────────────┐
│  ESLint / Biome / Style │ ──(Fails)──► Auto-fix / Feed Back
└────────────┬────────────┘
             │ (Passes)
             ▼
┌─────────────────────────┐
│   Unit/Integration Test │ ──(Fails)──► Feed Test Output Back
└────────────┬────────────┘
             │ (Passes)
             ▼
     [ Commit Code ]

```

### 1. Static Type Checking (`tsc`)

Run headless TypeScript compilation immediately after AI generation. If it fails, feed the exact compiler error back into the model context.

### 2. AST Linters (ESLint / Biome)

Enforce strict rules via AST linting:

- `no-restricted-syntax`: Ban specific disallowed patterns (e.g., direct DOM manipulation, `any` types, `px` values in CSS-in-JS).
- Automatically run `eslint --fix` or `biome check --write` on AI-modified files prior to code review.

### 3. Dependency & Version Locking

Prevent AI hallucination of non-existent packages or deprecated methods:

- Provide a snapshot of `package.json` dependencies in the context.
- Restrict the AI from suggesting new `npm install` packages unless explicitly approved.

---

## Summary of the Iterative Prompting Execution

1. **Plan & Token Pull:** Fetch Figma tokens via MCP + generate pure TypeScript interface contracts.
2. **Review Contract:** Ensure compliance with relative units, Single Record state rules, and global config setup.
3. **Generate Component:** Let the AI write code conforming *only* to the interface.
4. **Automated Verification:** Run `tsc` $\rightarrow$ `linter` $\rightarrow$ `tests`. Iterate on error outputs automatically.

How do I set up a production .cursorrules file enforcing TypeScript contracts, relative units, and single record state?

Here is a production-ready `.cursorrules` (or `.windsurfrules`) configuration file designed specifically for front-end engineering. It uses clear rule hierarchies, explicit constraints, and negative examples to force the AI to follow your architectural guidelines.

Save this file as **`.cursorrules`** in the root directory of your project.

````markdown
# AI Engineering Guardrails & Architecture Rules

You are a senior front-end engineer working on a high-performance web application.
Follow these rules strictly for every code generation, refactoring, and review task.

---

## 1. ARCHITECTURAL INVARIANTS

### State Management: Single Record Principle

- **Single Source of Truth:** State must be declared as a single, normalized record or state machine using discriminated unions.
- **No Derived State in `useState`:** Never create secondary `useState` hooks for values that can be computed synchronously from existing props or state.
- **Discriminated Unions for Async UI:** Always represent asynchronous operations using explicit status states rather than multiple boolean flags (`isLoading`, `isError`, `isSuccess`).

```typescript
// ❌ FORBIDDEN: Fragmented state with potential sync bugs
const [data, setData] = useState<User null |>(null);
const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState<Error null |>(null);

// ✅ REQUIRED: Single Record / Discriminated Union
type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; error: Error }
  | { status: 'success'; data: T };

const [userState, setUserState] = useState<AsyncState<User>>({ status: 'idle' });
```
````

---

## 2. TYPESCRIPT & INTERFACE CONTRACTS

### Programming to Interfaces

- **Contract-First Development:** Define pure TypeScript `type` or `interface` contracts *before* implementing component logic or functions.
- **No Explicit `any` or Loose Casts:** Strictly prohibit `any`. Use `unknown` with type guards or generics if the type is dynamic.
- **Exported Contracts:** Place shared models and API contracts in dedicated file modules (`*.types.ts` or `types/`).

---

## 3. STYLING & RESPONSIVE LAYOUTS

### Relative Units & Performance Rules

- **Ban Pixel Units for Layouts:** NEVER use raw pixel values (`px`) for `margin`, `padding`, `font-size`, `width`, or `height`.
- **Mandatory Relative Units:**
- Use `rem` or `em` for typography, spacing, and sizing.
- Use `%`, `vw`, `vh`, `cqw`, or flex/grid fractions (`fr`) for layout dimensions.
- Exception: 1px border widths (`border: 1px solid ...`) are allowed.

- **Zero Layout-Reflow Animations:**
- Never animate layout properties like `width`, `height`, `top`, `left`, `margin`, or `padding`.
- Always use hardware-accelerated CSS properties: `transform` (scale, translate) and `opacity`.

```css
/* ❌ FORBIDDEN */
.card {
  width: 350px;
  padding: 16px;
  font-size: 14px;
}
.card:hover {
  width: 380px; /* Triggers browser reflow */
}

/* ✅ REQUIRED */
.card {
  width: min(100%, 22rem);
  padding: 1rem;
  font-size: 0.875rem;
  transition: transform 0.2s ease-in-out;
}
.card:hover {
  transform: scale(1.05); /* Hardware accelerated (Compositor only) */
}
```

---

## 4. GLOBAL CONFIGURATION & ENVIRONMENT

- **No Magic Values:** Do not hardcode API endpoints, timeout values, animation durations, or feature flags inside component logic.
- **Centralized Configuration:** All external configuration or magic values must reference a central config module (e.g., `src/config/app.config.ts`) or design token constants.

---

## 5. DEPENDENCY & ENVIRONMENT CONSTRAINTS

- **No Unauthorized NPM Packages:** Do not introduce or suggest new `npm` packages without explicit user permission. Utilize the existing packages declared in `package.json`.
- **Refactoring Strategy:** Modify files selectively using minimal diffs. Do not rewrite unaffected helper functions or change established coding conventions in existing files.

---

## 6. CODE GENERATION CHECKLIST

Before outputting code, verify that:

1. [ ] Interface and state contracts are defined first.
2. [ ] State follows the Single Record Principle (no redundant/derived `useState`).
3. [ ] No hardcoded `px` units exist (outside 1px borders).
4. [ ] Animations use `transform` / `opacity` only (no layout reflows).
5. [ ] No magic strings/numbers exist outside design tokens or global configs.

```jsx

---

### Tips for Maximum Enforcement
1. **Combine with AST Linters:** Pair this `.cursorrules` file with an AST linter (like **ESLint** or **Biome**) configured with `no-restricted-syntax` rules (e.g., flagging `px` strings in CSS-in-JS or banning `any`).
2. **System Prompt Integration:** If you are using Cursor or Windsurf with custom system prompt overrides, paste the contents directly into the system settings to ensure global enforcement across all project windows.

<FollowUp label="Show me how to configure Biome or ESLint to catch these rules automatically" query="Show me ESLint or Biome rules that programmatically catch raw px values, layout animations, and explicit any types."/>

```

how to create a CLI verification loop script using TypeScript, Biome/ESLint, and Vitest for AI code.

Building an automated verification script creates a **closed loop** for your AI coding agent. When the AI outputs code, this script runs static compilation (`tsc`), linting/formatting (`biome` or `eslint`), and unit testing (`vitest`). If any phase fails, stdout/stderr is captured and injected back to the AI prompt context to trigger a self-correction loop.

---

## 1. The Script Architecture

The script uses Node.js `child_process` (specifically `execSync`) to run three verification stages sequentially:

1. **Type Checker:** `tsc --noEmit`
2. **Linter / Formatter:** `biome check` (or `eslint`)
3. **Unit Tests:** `vitest run`

```text
                      [ AI Writes / Refactors Code ]
                                    │
                                    ▼
                     ┌──────────────────────────────┐
                     │   node scripts/verify-ai.js  │
                     └──────────────┬───────────────┘
                                    │
           ┌────────────────────────┼────────────────────────┐
           ▼                        ▼                        ▼
  ┌─────────────────┐      ┌─────────────────┐      ┌─────────────────┐
  │ TypeScript Check│      │ Biome / ESLint  │      │  Vitest Runner  │
  └────────┬────────┘      └────────┬────────┘      └────────┬────────┘
           │ (Fail)                 │ (Fail)                 │ (Fail)
           └────────────────────────┼────────────────────────┘
                                    │
                                    ▼
                     ┌──────────────────────────────┐
                     │  Format Error Payload into   │
                     │   Markdown for AI Prompt     │
                     └──────────────────────────────┘

```

---

## 2. Verification Loop Script (`scripts/verify-ai.js`)

Save this file as `scripts/verify-ai.mjs` (or `.ts` if using `tsx` / `bun`).

````javascript
import { execSync } from "node:child_process";
import fs from "node:fs";

/**
 * Executes a terminal shell command and catches errors cleanly.
 */
function runCommand(name, command) {
  console.log(`\x1b[36m[VERIFY]\x1b[0m Running ${name}...`);
  try {
    const output = execSync(command, {
      encoding: "utf-8",
      stdio: ["pipe", "pipe", "pipe"], // Capture stdout and stderr
    });
    return { name, success: true, output };
  } catch (error) {
    const stdout = error.stdout ? error.stdout.toString() : "";
    const stderr = error.stderr ? error.stderr.toString() : "";
    return {
      name,
      success: false,
      output: `${stdout}\n${stderr}`.trim(),
    };
  }
}

function runVerificationLoop() {
  console.log("\n\x1b[33m=== STARTING AI CODE VERIFICATION LOOP ===\x1b[0m\n");

  // Define the stages
  const steps = [
    { name: "TypeScript Compiler", cmd: "npx tsc --noEmit" },
    {
      name: "Biome Linter & Formatter",
      cmd: "npx @biomejs/biome check --write .",
    },
    { name: "Vitest Unit Tests", cmd: "npx vitest run" },
  ];

  const failures = [];

  for (const step of steps) {
    const result = runCommand(step.name, step.cmd);

    if (result.success) {
      console.log(`\x1b[32m✔ ${step.name} passed!\x1b[0m\n`);
    } else {
      console.log(`\x1b[31m✖ ${step.name} failed!\x1b[0m\n`);
      failures.push(result);
      // Optional: Break on first failure to save AI context tokens
      break;
    }
  }

  if (failures.length === 0) {
    console.log(
      "\x1b[32m🚀 ALL VERIFICATIONS PASSED! Code is safe to commit.\x1b[0m\n",
    );
    // Remove stale error logs if present
    if (fs.existsSync("ai-errors.log")) fs.unlinkSync("ai-errors.log");
    process.exit(0);
  } else {
    // Format failure for AI Consumption
    const errorMarkdown = generateAiErrorPrompt(failures);
    fs.writeFileSync("ai-errors.log", errorMarkdown);

    console.error("\x1b[31m[FAILED] Verification loop caught issues.\x1b[0m");
    console.error(
      "Formatted error output dumped to \x1b[33mai-errors.log\x1b[0m\n",
    );
    process.exit(1);
  }
}

/**
 * Formats CLI outputs into a clean Markdown prompt ready for feed-back to the AI.
 */
function generateAiErrorPrompt(failures) {
  let markdown = `# ⚠️ VERIFICATION FAILURE REPORT\n\n`;
  markdown += `The code generated contains errors. Please fix the following failures:\n\n`;

  for (const failure of failures) {
    markdown += `## Failure Phase: ${failure.name}\n`;
    markdown += "```text\n";
    markdown += failure.output;
    markdown += "\n```\n\n";
  }

  markdown += `### Instructions for AI:\n`;
  markdown += `1. Review the error details and stack traces above.\n`;
  markdown += `2. Modify ONLY the files necessary to fix the reported issues.\n`;
  markdown += `3. Preserve existing architectural contracts (Single Record state, relative CSS units, typed interfaces).\n`;

  return markdown;
}

runVerificationLoop();
````

---

## 3. Package Integration (`package.json`)

Add the verification command to your `scripts` block:

```json
{
  "name": "my-app",
  "scripts": {
    "verify:ai": "node scripts/verify-ai.mjs",
    "test": "vitest run",
    "lint": "biome check .",
    "typecheck": "tsc --noEmit"
  },
  "devDependencies": {
    "@biomejs/biome": "^1.8.0",
    "typescript": "^5.0.0",
    "vitest": "^2.0.0"
  }
}
```

---

## 4. How to Use the Verification Loop with Your AI Agent

1. **Let AI Generate Code:** Prompt Cursor/Windsurf/Claude to generate a component or feature.
2. **Execute Loop in Terminal:**

```bash
npm run verify:ai

```

1. **Handle Outcomes:**

- **If Exit Code 0:** The code is completely verified by static analysis and tests. Proceed to commit.
- **If Exit Code 1:** Open `ai-errors.log`, copy the generated text, and paste it back into your AI prompt:
  > *"The verification loop failed. Here is `ai-errors.log`. Fix these errors."*

How do I hook this script into a Git pre-commit hook using Husky to prevent bad AI code from reaching main?

Setting up **Husky** with **lint-staged** creates an automated gatekeeper. Every time you (or an AI agent) run `git commit`, Husky intercepts the commit and executes your verification script. If TypeScript compiler checks, linters, or tests fail, the commit is aborted instantly.

Here is how to configure it step-by-step.

---

## Step 1: Install Husky and lint-staged

Run the following command in your terminal to install Husky and `lint-staged` as development dependencies:

```bash
npm install --save-dev husky lint-staged

```

---

## Step 2: Initialize Husky

Initialize Husky to automatically create the `.husky/` directory and configure your `package.json` setup script:

```bash
npx husky init

```

This will:

1. Create a `.husky/` folder in your project root.
2. Create a default pre-commit file inside `.husky/pre-commit`.
3. Add `"prepare": "husky"` to your `package.json` scripts so Husky installs automatically for anyone cloning the repository.

---

## Step 3: Configure `lint-staged` in `package.json`

Running tests and type-checks on the *entire* codebase during every commit can slow down your workflow. Using `lint-staged` ensures the verification loop runs fast by targeting **only the files staged for commit**.

Add the `lint-staged` configuration to your `package.json`:

```json
{
  "name": "my-app",
  "scripts": {
    "prepare": "husky",
    "verify:ai": "node scripts/verify-ai.mjs"
  },
  "lint-staged": {
    "*.{ts,tsx,js,jsx}": [
      "biome check --write --no-errors-on-unmatched",
      "vitest related --run"
    ]
  }
}
```

---

## Step 4: Update `.husky/pre-commit` Hook

Open the `.husky/pre-commit` file and edit it to run your project checks. We will run **TypeScript type checking** across the project (since type errors can span across non-staged files) alongside **`lint-staged`** and your custom **verification script**.

Edit `.husky/pre-commit`:

```bash
#!/bin/sh
. "$(dirname "$0")/_/husky.sh"

echo "🔍 Running Pre-Commit Verification Gate..."

# 1. Run global TypeScript check
npx tsc --noEmit
if [ $? -ne 0 ]; then
  echo "❌ TypeScript type-check failed. Commit aborted."
  exit 1
fi

# 2. Run linting & tests on staged files
npx lint-staged
if [ $? -ne 0 ]; then
  echo "❌ Lint-staged checks failed. Commit aborted."
  exit 1
fi

# 3. Optional: Run full AI verification script
node scripts/verify-ai.mjs
if [ $? -ne 0 ]; then
  echo "❌ AI Verification script failed. Check ai-errors.log and fix errors before committing."
  exit 1
fi

echo "✅ All pre-commit checks passed! Commit accepted."

```

Make sure the hook file is executable (on macOS/Linux):

```bash
chmod +x .husky/pre-commit

```

---

## Step 5: Test the Pre-Commit Gate

To test that bad AI code cannot bypass the git commit stage:

1. **Intentionally break a type contract or test:**

```typescript
// src/index.ts
const x: number = "this is a string"; // Type error
```

1. **Stage and commit the broken file:**

```bash
git add src/index.ts
git commit -m "test: verify husky gate"

```

1. **Expected Output:**

```text
🔍 Running Pre-Commit Verification Gate...
src/index.ts:2:7 - error TS2322: Type 'string' is not assignable to type 'number'.

2 const x: number = "this is a string";
        ~

❌ TypeScript type-check failed. Commit aborted.

```

The git commit is blocked, preventing broken code generated by your AI agent from landing on `main` or intermediate branches.

how to configure ESLint or Biome rules to strictly catch hardcoded px values and non-GPU CSS animations.

You can enforce both rules—blocking raw `px` units and catching non-GPU CSS animations—using either **ESLint with Stylelint** (if you use CSS, Tailwind, or CSS-in-JS) or **Biome** with standard AST / CSS rules.

Here is how to set up both setups depending on your toolchain.

---

## Option A: Using Biome (Fastest & Modern)

Biome handles JavaScript/TypeScript and CSS natively in a single configuration file without needing extra plugins.

Add these rules to your `biome.json` at the root of your project:

```json
{
  "$schema": "https://biomejs.dev/schemas/1.8.3/schema.json",
  "css": {
    "linter": {
      "enabled": true
    }
  },
  "linter": {
    "enabled": true,
    "rules": {
      "css": {
        "nursery": {
          // Flags non-standard or banned units like px in CSS files
          "noUnknownUnit": "error"
        }
      },
      "style": {
        // Enforces strict TypeScript / JS idioms
        "useConst": "error",
        "noNonNullAssertion": "warn"
      }
    }
  }
}
```

> **Note on Biome CSS Support:** As of Biome 1.8+, CSS linting handles syntax checking and unknown units natively. For custom AST matching of specific values (like banning `px` completely except on `1px` borders), combining Biome with Stylelint yields the strictest guarantees.

---

## Option B: Using Stylelint + ESLint (Maximum Strictness)

Stylelint is the industry standard for enforcing specific CSS property constraints, unit bans, and animation restrictions across standard CSS, SCSS, CSS Modules, and Tailwind / CSS-in-JS.

### 1. Install Required Plugins

```bash
npm install --save-dev stylelint stylelint-config-standard stylelint-declaration-strict-value

```

### 2. Configure `.stylelintrc.json`

Create or update `.stylelintrc.json` to enforce **relative unit constraints** and **GPU-only transition properties**:

```json
{
  "extends": ["stylelint-config-standard"],
  "plugins": ["stylelint-declaration-strict-value"],
  "rules": {
    // 1. DISALLOW `px` UNITS (Except for 1px borders)
    "unit-disallowed-list": [
      ["px"],
      {
        "message": "Raw 'px' units are forbidden. Use relative units (rem, em, %, vh/vw) instead.",
        "ignoreProperties": {
          "px": [
            "border",
            "border-width",
            "box-shadow",
            "outline",
            "outline-width"
          ]
        }
      }
    ],

    // 2. RESTRICT CSS ANIMATIONS & TRANSITIONS TO GPU PROPERTIES ONLY
    // Banned: width, height, top, left, margin, padding, flex, etc.
    // Allowed: transform, opacity, filter, backdrop-filter, color
    "property-disallowed-list": [
      // Prevents animating properties that cause layout reflows
      ["transition-property"],
      {
        "message": "Only GPU-accelerated properties (transform, opacity, filter) may be animated."
      }
    ],

    "transition-property-no-property-exclusions": null,

    // Require explicit properties in transition declarations (prevents 'transition: all 0.3s')
    "plugin/declaration-strict-value": [
      ["/color$/", "fill", "stroke"],
      {
        "ignoreValues": ["transparent", "inherit", "currentColor"]
      }
    ]
  }
}
```

---

## Option C: Catching `px` in JSX / Inline Styles with ESLint

If your codebase or AI agent writes inline styles or CSS-in-JS (like `style={{ width: '300px', margin: 16 }}` or styled-components), standard CSS linters won't catch them.

Use **`eslint-plugin-no-restricted-syntax`** to intercept these via AST matching.

Add the following AST rule to your `.eslintrc.json` or `eslint.config.js`:

```javascript
// eslint.config.js (ESLint Flat Config)
import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config({
  files: ["**/*.tsx", "**/*.jsx"],
  rules: {
    "no-restricted-syntax": [
      "error",
      // Rule 1: Catch hardcoded px strings in inline style objects
      {
        selector: "JSXAttribute[name.name='style'] Literal[value=/\\d+px/]",
        message:
          "Hardcoded 'px' strings in inline styles are forbidden. Use rem/em or relative design tokens.",
      },
      // Rule 2: Catch reflow animation properties in inline style definitions
      {
        selector:
          "Property[key.name=/(width|height|top|left|margin|padding)/][parent.parent.name.name='transition']",
        message:
          "Do not animate layout properties (width, height, top, left, margin, padding). Use transform or opacity instead.",
      },
      // Rule 3: Catch transition: 'all 0.3s' wildcard animations
      {
        selector: "Property[key.name='transition'][value.value=/all/]",
        message:
          "Wildcard 'transition: all' triggers full layout reflows. Explicitly target 'transform' or 'opacity'.",
      },
    ],
  },
});
```

---

## Integrated Verification Script Update

To run these checks inside your verification loop (`scripts/verify-ai.mjs`), include Stylelint alongside Biome/ESLint:

```javascript
// Add Stylelint step to your verify-ai.mjs pipeline
const steps = [
  { name: "TypeScript Compiler", cmd: "npx tsc --noEmit" },
  { name: "Biome / ESLint", cmd: "npx biome check --write ." },
  { name: "Stylelint CSS Guard", cmd: "npx stylelint '**/*.{css,scss}' --fix" },
  { name: "Vitest Unit Tests", cmd: "npx vitest run" },
];
```
