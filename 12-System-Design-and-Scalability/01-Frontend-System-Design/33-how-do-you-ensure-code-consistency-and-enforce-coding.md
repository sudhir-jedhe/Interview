# Use ESLint for coding standards

In a large-scale React project, I ensure code consistency and enforce coding standards through a combination of **ESLint, Prettier, TypeScript, Git hooks, code reviews, shared component guidelines, and CI/CD quality checks**.

The goal is to make sure every developer follows the same coding practices, regardless of their experience or coding style.

## **1. Use ESLint for coding standards**

ESLint identifies coding mistakes and enforces consistent JavaScript and React practices.

Install:

```bash
npm install -D eslint eslint-plugin-react eslint-plugin-react-hooks
```

Example rules:

```javascript
// eslint.config.js

import js from "@eslint/js";
import react from "eslint-plugin-react";
import hooks from "eslint-plugin-react-hooks";

export default [
  js.configs.recommended,
  {
    plugins: {
      react,
      "react-hooks": hooks
    },
    rules: {
      "no-unused-vars": "error",
      "no-console": "warn",
      "react/jsx-key": "error",
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn"
    }
  }
];
```

**Benefits:**

- Identifies potential bugs.
- Enforces React best practices.
- Prevents unused variables.
- Ensures consistent coding patterns.

## **2. Use Prettier for code formatting**

Prettier automatically formats code according to predefined rules.

Install:

```bash
npm install -D prettier
```

Example `.prettierrc`:

```json
{
  "singleQuote": true,
  "semi": true,
  "tabWidth": 2,
  "trailingComma": "es5"
}
```

Example:

Before formatting:

```javascript
const User=({name})=>{
return <h1>{name}</h1>
}
```

After formatting:

```javascript
const User = ({ name }) => {
  return <h1>{name}</h1>;
};
```

**Benefit:** All developers follow the same formatting conventions without spending time on manual formatting.

## **3. Use TypeScript for type safety**

TypeScript helps maintain consistency in component props, API responses, function parameters, and shared interfaces.

Example:

```typescript
interface UserProps {
  name: string;
  age: number;
  isActive: boolean;
}

function UserCard({
  name,
  age,
  isActive
}: UserProps) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{age}</p>
      <p>{isActive ? 'Active' : 'Inactive'}</p>
    </div>
  );
}
```

**Benefits:**

- Reduces type-related errors.
- Establishes consistent component contracts.
- Improves maintainability.
- Makes refactoring safer.

## **4. Establish naming conventions and folder structure**

Define naming conventions across the team.

| Element           | Convention           | Example                   |
| ----------------- | -------------------- | ------------------------- |
| Components        | PascalCase           | `UserProfile.jsx`         |
| Custom hooks      | camelCase with `use` | `useUserData.js`          |
| Variables         | camelCase            | `userName`                |
| Constants         | UPPER_SNAKE_CASE     | `API_BASE_URL`            |
| CSS Modules       | Component-based      | `UserProfile.module.scss` |
| Utility functions | camelCase            | `formatCurrency.js`       |

Example folder structure:

```plaintext
src/
 ├── components/
 │    ├── Button/
 │    │    ├── Button.tsx
 │    │    ├── Button.module.scss
 │    │    └── index.ts
 │
 ├── features/
 │    ├── accounts/
 │    ├── payments/
 │    └── transactions/
 │
 ├── hooks/
 ├── services/
 ├── utils/
 ├── types/
 └── constants/
```

**Benefit:** Developers can easily understand where to find and create files.

## **5. Configure Husky and lint-staged**

Git hooks help enforce standards before code is committed.

Install:

```bash
npm install -D husky lint-staged
```

Example `package.json`:

```json
{
  "scripts": {
    "lint": "eslint .",
    "format": "prettier --write .",
    "type-check": "tsc --noEmit"
  },
  "lint-staged": {
    "*.{js,jsx,ts,tsx}": [
      "eslint --fix",
      "prettier --write"
    ],
    "*.{css,scss,json,md}": [
      "prettier --write"
    ]
  }
}
```

Configure Husky's pre-commit hook:

```bash
npx husky init
```

Then add this to `.husky/pre-commit`:

```bash
npx lint-staged
```

**Benefit:** Prevents poorly formatted or lint-failing code from being committed.

Note: Git hooks can be bypassed, so they should not replace CI checks.

## **6. Enforce code reviews through pull requests**

I would establish mandatory pull-request reviews.

Review checklist:

- Is the component reusable?
- Are React hooks used correctly?
- Are unnecessary re-renders avoided?
- Are API calls handled properly?
- Are loading and error states covered?
- Are accessibility standards followed?
- Are unit tests included?
- Are naming conventions followed?
- Is there any unnecessary code duplication?

For example, in a banking application, when reviewing a payment component, I would verify form validation, error handling, accessibility, API integration, and secure handling of sensitive data.

## **7. Enforce standards through CI/CD**

Coding standards should also be checked automatically in the CI pipeline.

Example GitHub Actions workflow:

```yaml
name: React Code Quality

on:
  pull_request:
    branches: [main]

jobs:
  quality-check:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 22

      - run: npm ci

      - run: npm run lint

      - run: npm run type-check

      - run: npm test -- --run
```

If linting, type checking, or tests fail, the pull request should not be merged.

## **8. Maintain shared documentation and component guidelines**

For a large React team, I would also maintain:

- React coding guidelines.
- Component design standards.
- API integration guidelines.
- Error-handling standards.
- Naming conventions.
- Git branching strategy.
- Reusable component documentation.
- Storybook documentation for shared UI components.

This helps new developers follow existing practices instead of implementing their own approaches.

## **9. Real-world banking application scenario**

Suppose a team of 15 React developers works on a banking application with Accounts, Payments, Investments, and Loans modules.

Without standards, developers may:

- Use different naming conventions.
- Implement API calls differently.
- Duplicate components.
- Handle errors inconsistently.
- Introduce inconsistent styling.

I would establish this workflow:

**Developer writes React code**

**ESLint + Prettier**

Check coding rules and formatting

**Husky + lint-staged**

Validate staged files before commit

**Pull request review**

Senior developer reviews architecture and quality

**CI/CD quality checks**

Lint, type check, tests and build

**Merge and deploy**

Only approved and validated changes

## **10. Interview-ready senior-level answer**

"In my React projects, I maintain code consistency through standardized development guidelines and automated quality checks.

I use ESLint to enforce coding rules, Prettier for formatting, and TypeScript to maintain type safety. I establish consistent naming conventions, folder structures, and reusable component guidelines.

I also configure Husky and lint-staged to validate code before commits. At the team level, I enforce pull-request reviews with a common checklist, and CI/CD pipelines run linting, type checking, unit tests, and production builds before merging.

For large teams, I maintain shared documentation and Storybook for reusable components.

My objective is to make coding standards part of the development workflow rather than relying only on developers to remember them."

**Senior developer tip:** Tools alone don't guarantee code quality. As a senior developer, your responsibility is to establish standards, explain why they matter, automate repetitive checks, and ensure the entire team follows the same engineering practices.
