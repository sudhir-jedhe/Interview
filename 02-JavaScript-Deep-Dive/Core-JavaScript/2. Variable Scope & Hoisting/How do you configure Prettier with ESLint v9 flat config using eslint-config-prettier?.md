***How do you configure Prettier with ESLint v9 flat config using eslint-config-prettier?.md***

To configure Prettier with ESLint v9 Flat Config, use **`eslint-config-prettier`** to turn off all ESLint formatting rules that might conflict with Prettier.

---

### 1. Install Dependencies

Install `prettier` and `eslint-config-prettier`:

```bash
npm install --save-dev prettier eslint-config-prettier

```

---

### 2. Configure `eslint.config.mjs` (or `eslint.config.js`)

In Flat Config, import `eslint-config-prettier` and place it as the **last item** in your configuration array so its overrides take precedence over preceding rule sets.

```javascript
// eslint.config.mjs
import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import eslintConfigPrettier from 'eslint-config-prettier';

export default tseslint.config(
  // 1. Global ignores
  {
    ignores: ['dist/**', 'coverage/**', 'build/**'],
  },

  // 2. Base & TypeScript Recommended Rules
  eslint.configs.recommended,
  ...tseslint.configs.recommended,

  // 3. Custom Project Rules
  {
    files: ['**/*.{ts,tsx,js,jsx}'],
    rules: {
      'no-console': 'warn',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_' },
      ],
    },
  },

  // 4. Prettier Config (MUST be at the very end to disable conflicting rules)
  eslintConfigPrettier,
);

```

---

### 3. Set Up Prettier Configuration (`.prettierrc`)

Define formatting rules in a standalone Prettier configuration file:

```json
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "all",
  "printWidth": 80,
  "tabWidth": 2
}

```

Add a `.prettierignore` file to mirror your build outputs:

```text
dist
coverage
build
node_modules

```

---

### 4. Configure `package.json` Scripts

Separate code-quality checking (ESLint) from code formatting (Prettier):

```json
{
  "scripts": {
    "lint": "eslint .",
    "lint:fix": "eslint . --fix",
    "format": "prettier --write .",
    "format:check": "prettier --check ."
  }
}

```

---

### 5. Verify Conflicts

`eslint-config-prettier` includes a CLI tool to verify that no active ESLint rules conflict with your Prettier setup:

```bash
npx eslint-config-prettier src/index.ts

```

* If configured correctly, the CLI outputs:

```text
No rules that are unnecessary or conflict with Prettier were found.

```

---

### Best Practice: Avoid `eslint-plugin-prettier`

Do **not** use `eslint-plugin-prettier` (running Prettier as an ESLint rule). Running Prettier inside ESLint slows down linting, pollutes ESLint output with stylistic red squigglies, and mixes code quality errors with formatting issues.

Let ESLint handle **code structure and quality**, and let Prettier handle **pure formatting**.

*******************

Configure Prettier with ESLint 9 Flat Config using eslint-config-prettier
Your approach is correct. The recommended enterprise setup is to keep ESLint responsible for code quality and potential bugs, while Prettier handles code formatting.

The important integration rule is:
Add eslint-config-prettier after all ESLint rule configurations so that formatting rules that conflict with Prettier are disabled.

Let's walk through a practical React + TypeScript project setup using ESLint 9 Flat Config.

1. Understand the tools
Tool Responsibility Example
ESLint Code quality and potential bugs Unused variables, undefined identifiers
Prettier Consistent formatting Quotes, indentation, semicolons
eslint-config-prettier Disables conflicting ESLint formatting rules Prevents ESLint and Prettier from disagreeing
For example:
// Before formatting
const user={name:"Sudhir",role:'Developer'}

// After Prettier
const user = { name: 'Sudhir', role: 'Developer' };

Prettier formats the code. ESLint checks whether the code follows the project's quality rules.
2. Install dependencies
For an ESLint 9 React + TypeScript project:
npm install --save-dev \
  eslint \
  @eslint/js \
  typescript-eslint \
  eslint-config-prettier \
  prettier \
  globals

If your project uses React, also install the relevant React linting packages:
npm install --save-dev \
  eslint-plugin-react \
  eslint-plugin-react-hooks \
  eslint-plugin-jsx-a11y

eslint-config-prettier is a configuration package, not an ESLint plugin. You import it directly into the flat configuration.
3. Configure ESLint 9 Flat Config
Create eslint.config.mjs in your project root.

A small improvement to your original configuration: use the /flat import path recommended by eslint-config-prettier. It adds a configuration name that improves debugging in ESLint's config inspector.

GitHub+1

// eslint.config.mjs

import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import globals from 'globals';
import eslintConfigPrettier from 'eslint-config-prettier/flat';

export default tseslint.config(
  // 1. Global ignores
  {
    ignores: [
      'dist/**',
      'build/**',
      'coverage/**',
      'node_modules/**',
    ],
  },

  // 2. JavaScript recommended rules
  js.configs.recommended,

  // 3. TypeScript recommended rules
  ...tseslint.configs.recommended,

  // 4. Project-specific configuration
  {
    files: ['**/*.{js,jsx,ts,tsx}'],

    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },

    rules: {
      'no-console': 'warn',

      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],
    },
  },

  // 5. Must come after configurations whose formatting rules
  //    should be disabled.
  eslintConfigPrettier,
);

Why must eslintConfigPrettier be last?
ESLint Flat Config uses a cascading configuration model. When multiple matching configuration objects define the same rule, the later configuration takes precedence.

For example, imagine an earlier configuration enables:
rules: {
  semi: ['error', 'never'],
  quotes: ['error', 'double'],
}

But Prettier is configured to use semicolons and single quotes.

If those ESLint formatting rules remain enabled, ESLint and Prettier can disagree.

Adding eslintConfigPrettier at the end disables the conflicting rules.
Configuration execution order

1. JavaScript recommended

   Base JavaScript quality rules.
2. TypeScript recommended

   TypeScript-specific quality rules.
3. Custom project rules

   Your team's additional conventions.
4. eslint-config-prettier

   Disables conflicting formatting rules.

Important: eslint-config-prettier only disables conflicting rules. It does not run Prettier or automatically format files.

GitHub+1

1. Configure Prettier
Create .prettierrc.json in the root directory.
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "all",
  "printWidth": 80,
  "tabWidth": 2,
  "useTabs": false,
  "bracketSpacing": true,
  "arrowParens": "always",
  "endOfLine": "lf"
}

Create .prettierignore:
node_modules
dist
build
coverage
package-lock.json

These settings ensure developers get consistent formatting regardless of their editor. Prettier recommends keeping a project-level configuration and installing its version locally.

Prettier+1

1. Configure package.json scripts
Add these scripts:
{
  "scripts": {
    "lint": "eslint .",
    "lint:fix": "eslint . --fix",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "quality:check": "npm run lint && npm run format:check"
  }
}

Command Purpose
npm run lint Detect code-quality issues
npm run lint:fix Automatically fix supported ESLint issues
npm run format Format project files
npm run format:check Verify formatting without modifying files
npm run quality:check Run both quality checks
6. Verify that ESLint and Prettier do not conflict
Run:
npx eslint-config-prettier src/index.ts

Expected output when no conflicting rules are detected:
No rules that are unnecessary or conflict with Prettier were found.

This helper checks the ESLint configuration for a particular file. You can run it against representative JavaScript and TypeScript files as well.

GitHub+1

Then test formatting:
npm run format:check

Test linting:
npm run lint

1. Should you use eslint-plugin-prettier?
There are two different integration approaches.
Approach How it works Recommendation
eslint-config-prettier Disables conflicting ESLint rules Recommended
eslint-plugin-prettier Runs Prettier as an ESLint rule Optional
For most enterprise React applications, I recommend keeping the tools separate:
ESLint
  └── Code quality
      ├── Unused variables
      ├── Potential bugs
      ├── React Hooks rules
      └── TypeScript rules

Prettier
  └── Formatting
      ├── Indentation
      ├── Quotes
      ├── Semicolons
      └── Line wrapping

This separation makes it easier to troubleshoot formatting and code-quality failures independently.

GitHub+1

1. Enterprise CI/CD integration
In a GitHub Actions pipeline, run both checks before deployment.
name: React Quality Checks

on:
  pull_request:
  push:
    branches:
      - main

jobs:
  quality:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repository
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

      - name: Prettier check
        run: npm run format:check

      - name: Build application
        run: npm run build

This ensures incorrectly formatted or lint-failing code does not pass the quality pipeline.
9. Common mistakes to avoid
Mistake Why it is a problem Solution
Putting Prettier config before ESLint rules Later rules can re-enable formatting conflicts Put it last
Expecting eslint-config-prettier to format files It only disables rules Run prettier --write
Using different formatting configurations across developers Creates inconsistent code changes Commit .prettierrc.json
Running only ESLint Formatting problems may remain undetected Run both checks
Assuming ESLint validates TypeScript types Standard linting does not necessarily perform type checking Add tsc --noEmit when required
10. Senior React interview questions

1. What is the difference between ESLint and Prettier?
2. Why should eslint-config-prettier be placed last in Flat Config?
3. Does eslint-config-prettier automatically format JavaScript files?
4. What is the difference between eslint-config-prettier and eslint-plugin-prettier?
5. How do you configure ESLint 9 with TypeScript?
6. How do you prevent ESLint and Prettier from reporting conflicting rules?
7. How do you enforce formatting in a CI/CD pipeline?
8. How would you configure Prettier and ESLint in a monorepo?
9. How do you run formatting only on staged files?
10. How do you ensure developers use the same formatting rules across a team?
Interview-ready answer
In an enterprise React application, I use ESLint for code quality and Prettier for consistent formatting.

I install eslint-config-prettier and integrate it into ESLint 9 Flat Config. I import it using eslint-config-prettier/flat and place it after all other configurations so that conflicting formatting rules are disabled.

I maintain a separate Prettier configuration file for indentation, quotes, semicolons, and trailing commas.

I create separate npm scripts for linting, formatting, and checking formatting. Finally, I integrate both ESLint and Prettier checks into the CI/CD pipeline so that code quality and formatting are enforced consistently across the development team.

My recommendation: Combine this setup with Husky and lint-staged so that developers receive feedback before committing, while CI independently validates every pull request.

Official references:
* eslint-config-prettier documentation
* ESLint Flat Config documentation
* Prettier installation and integration
* typescript-eslint setup
