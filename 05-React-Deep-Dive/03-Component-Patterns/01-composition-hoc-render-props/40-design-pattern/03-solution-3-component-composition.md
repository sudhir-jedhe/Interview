# Solution 3: Component composition

### **Solution 3: Component composition**

Sometimes you don't need Context at all. Pass a component as a slot instead of passing all its data through intermediate components.

```typescript
function DashboardLayout({
  sidebar
}: {
  sidebar: React.ReactNode;
}) {
  return (
    <div className="dashboard">
      {sidebar}
    </div>
  );
}

// Usage
<DashboardLayout
  sidebar={<UserProfile />}
/>
```

**When should you use each?**

| Situation                                  | Recommended approach    |
| ------------------------------------------ | ----------------------- |
| Data needed by a few nearby components     | Props                   |
| Shared theme, user or authentication state | Context                 |
| Complex global application state           | Redux Toolkit / Zustand |
| Flexible parent-child UI structure         | Composition             |

**Interview answer:**

"I first check whether prop drilling is actually a problem. For nearby components, I use props. For shared application-level information, I use Context or a state management library. I also use component composition to avoid passing unnecessary props through intermediate components."

## **5. How do you design a reusable component library?**

I would design a component library as a collection of independent, reusable, accessible, tested and documented UI components.

For a banking application, examples include Button, Input, Dropdown, Modal, Table, DatePicker and DynamicForm.

### **Step 1: Define the architecture**

```plaintext
react-ui-library/
│
├── src/
│   ├── components/
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   ├── Button.module.css
│   │   │   ├── Button.test.tsx
│   │   │   ├── Button.stories.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── Input/
│   │   ├── Dropdown/
│   │   ├── Modal/
│   │   ├── Table/
│   │   └── DatePicker/
│   │
│   ├── hooks/
│   ├── utils/
│   ├── theme/
│   └── index.ts
│
├── .storybook/
├── package.json
├── tsconfig.json
└── vite.config.ts
```

### **Step 2: Establish common design principles**

| Principle       | Example                                 |
| --------------- | --------------------------------------- |
| Reusability     | One Button used across multiple screens |
| Configurability | Different sizes, variants and states    |
| Accessibility   | Keyboard navigation and ARIA attributes |
| Consistency     | Shared colors, spacing and typography   |
| Type safety     | TypeScript interfaces                   |
| Testability     | Unit and interaction tests              |
| Documentation   | Storybook stories and usage examples    |

### **Step 3: Build a reusable Button**

```typescript
type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "danger";
  size?: "small" | "medium" | "large";
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
};

export function Button({
  children,
  variant = "primary",
  size = "medium",
  disabled = false,
  loading = false,
  onClick
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`btn btn-${variant} btn-${size}`}
      disabled={disabled || loading}
      onClick={onClick}
      aria-busy={loading}
    >
      {loading ? "Loading..." : children}
    </button>
  );
}
```

Usage:

```typescript
<Button variant="primary">
  Transfer Money
</Button>

<Button variant="danger" size="large">
  Delete Beneficiary
</Button>
```

### **Step 4: Define quality standards**

- Unit tests using Vitest and React Testing Library.
- Accessibility checks.
- Storybook stories for component states.
- Visual regression testing using Chromatic.
- TypeScript declarations.
- Responsive design.
- Consistent design tokens.
- Clear migration and usage documentation.

**Interview answer:**

"I start by identifying common UI requirements across applications. I define design tokens, component APIs, accessibility standards and TypeScript interfaces. Then I build independent components, test them, document their states in Storybook and publish them as a versioned package. This ensures consistency and reduces duplicated UI development across teams."

## **6. How do you manage Storybook across multiple development teams?**

Imagine three teams working on the same banking platform:

- Team A: Accounts and dashboard.
- Team B: Payments and fund transfers.
- Team C: Transactions and statements.

All three teams need the same Button, Input, Modal and Table components.

I would establish a **centralized design system and shared Storybook**.

### **Recommended architecture**

**Central UI Component Library**

Button · Input · Modal · Table · Dropdown

**Shared Storybook**

Component documentation and examples

**Team A**

Accounts

**Team B**

Payments

**Team C**

Statements

### **My management approach**

1. **Central ownership:** Assign a design-system team to own shared components.
2. **Contribution guidelines:** Document naming conventions, folder structure, props and testing standards.
3. **Story organization:** Group stories by component category.
4. **Design consistency:** Use shared design tokens from Figma.
5. **Version control:** Release approved component changes through semantic versioning.
6. **Code reviews:** Require reviews from component owners for shared-library changes.
7. **Documentation:** Maintain examples, usage guidelines and migration notes.
8. **Team communication:** Announce breaking changes and new releases.

Example Storybook organization:

```plaintext
Components/
  Button/
  Input/
  Dropdown/
  Modal/
  Table/

Forms/
  TextField/
  DateRangePicker/
  DynamicForm/

Navigation/
  Tabs/
  Sidebar/
  Breadcrumbs/

Data Display/
  AccountCard/
  TransactionTable/
```

**Senior-level point:** I would avoid allowing each team to independently fork shared components. That creates inconsistent behavior, duplicated maintenance and visual differences.

## **7. How do you integrate Storybook with CI/CD?**

The objective is to automatically build and validate Storybook whenever developers raise a pull request or merge code.

### **CI/CD workflow**

1. **Developer creates a PR**

   Updates a shared Button or Input component.
2. **Install dependencies**

   `npm ci`
3. **Run automated tests**

   Vitest, React Testing Library and linting.
4. **Build Storybook**

   `npm run build-storybook`
5. **Visual validation**

   Run Chromatic against the new stories.
6. **Publish preview**

   Make the Storybook preview available for reviewers.
7. **Merge and release**

   Publish the approved component package and documentation.

### **Example GitHub Actions workflow**

```yaml
name: UI Library CI

on:
  pull_request:
  push:
    branches:
      - main

jobs:
  test-and-build:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Run tests
        run: npm run test -- --run

      - name: Run lint
        run: npm run lint

      - name: Build Storybook
        run: npm run build-storybook
```

You can add Chromatic as another step:

```yaml
      - name: Publish Storybook to Chromatic
        uses: chromaui/action@latest
        with:
          projectToken: ${{ secrets.CHROMATIC_PROJECT_TOKEN }}
```

For production workflows, pin third-party GitHub Actions to reviewed commit SHAs, and configure appropriate secrets and permissions.

**What does this achieve?**

- Detects broken components early.
- Ensures stories compile.
- Gives reviewers a live UI preview.
- Helps catch unexpected visual changes.
- Prevents broken component-library releases.

## **8. How do you perform visual regression testing using Chromatic?**

Visual regression testing compares screenshots of a component before and after a code change.

For example, a developer changes the Button CSS. It might unintentionally change the appearance of buttons on other screens.

Chromatic helps identify those differences.

### **Example workflow**

[Как на самом деле тестировать UI  — читайте на UPROCK](https://images.openai.com/static-rsc-4/M1Td6AYDxjH2lp6wy0BTlNx_R42PpxydJv6fzUapQ8ELQyS8MXTvRSUN5723qW1jhipNi5C2nM4Vgg38DdNhxqIQkJfp77awdfhiVyYC-srG4DnPWQB5Ze4MJO7Unyy4-eaRyWG7DByXJdgutrE0JbcG9yc00wS-8e3wTy_n6sY?purpose=inline)

**Baseline**

Previously approved Button design.

[shovemedia - Jon Williams - portfolio](https://images.openai.com/static-rsc-4/wSvk3j95IxBpJ-eYmtT5LDg-NMvfuJdnePOBvh3pqbOpkK-HXqXzkUZwNTuMw4qRUWqILYdwYwUnleaX9j7R_MP9zMNf9A3mEGqdwlduhXStSnOzZ_DMwGIWcKICPlsukvlJovXdgabVvqmsmSZCLvM2Nl0JIviFli5ykqiV5R8?purpose=inline)

**New version**

Updated Button appearance.

### **Step-by-step**

1. Create a Storybook story for each important component state.
2. Push code and create a pull request.
3. Chromatic captures screenshots of the stories.
4. It compares new screenshots against the previously accepted baseline.
5. It highlights visual differences.
6. Review the changes and decide whether they are intentional.
7. Approve intentional changes or fix unexpected changes.
8. Merge after required checks pass.

Example stories:

```typescript
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  component: Button,
  title: "Components/Button"
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    variant: "primary",
    children: "Transfer Money"
  }
};

export const Disabled: Story = {
  args: {
    disabled: true,
    children: "Transfer Money"
  }
};

export const Loading: Story = {
  args: {
    loading: true,
    children: "Transfer Money"
  }
};
```

### **What should you test?**

| Component | Visual states                                |
| --------- | -------------------------------------------- |
| Button    | Primary, secondary, hover, disabled, loading |
| Input     | Default, focus, error, disabled              |
| Dropdown  | Open, closed, selected, disabled             |
| Modal     | Open, close, responsive                      |
| Table     | Empty, populated, loading, pagination        |

**Important interview point:** Chromatic is useful for visual regression, but it does not replace functional testing, accessibility testing or real-browser testing. Dynamic content, fonts, animations and inconsistent test data should be controlled to avoid noisy screenshot differences.

## **9. How do you version and publish a shared React component library?**

Suppose three applications consume the same UI library:

- Banking dashboard
- Insurance portal
- Wealth management portal

If we change the Button component, all three applications may be affected. Therefore, versioning and release management are important.

### **Step 1: Follow Semantic Versioning**

Semantic Versioning follows:

`MAJOR.MINOR.PATCH`

| Version change | Meaning                         | Example       |
| -------------- | ------------------------------- | ------------- |
| Major          | Breaking changes                | 1.0.0 → 2.0.0 |
| Minor          | New backward-compatible feature | 1.0.0 → 1.1.0 |
| Patch          | Backward-compatible bug fix     | 1.0.0 → 1.0.1 |

Examples:

- Adding a new `DatePicker` component → Minor release.
- Fixing Button alignment → Patch release.
- Removing a required prop or changing an existing API incompatibly → Major release.

### **Step 2: Configure package.json**

```json
{
  "name": "@company/ui-library",
  "version": "1.0.0",
  "main": "./dist/index.js",
  "module": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "files": ["dist"],
  "peerDependencies": {
    "react": "^18.0.0 || ^19.0.0",
    "react-dom": "^18.0.0 || ^19.0.0"
  }
}
```

Use a build tool such as Vite library mode or tsup to generate distributable JavaScript and TypeScript declarations. Configure React as an external dependency rather than bundling another copy of React.

### **Step 3: Export components**

```typescript
// src/index.ts

export { Button } from "./components/Button";
export { Input } from "./components/Input";
export { Modal } from "./components/Modal";
export { Dropdown } from "./components/Dropdown";
export { Table } from "./components/Table";
```

### **Step 4: Build and publish**

For a private npm-compatible registry:

```bash
npm run build
npm test
npm publish
```

For a scoped private npm package, configure the registry and authentication appropriately. For example:

```bash
npm publish --access restricted
```

### **Step 5: Consume the library**

In the banking dashboard:

```bash
npm install @company/ui-library
```

```typescript
import {
  Button,
  Input,
  Modal
} from "@company/ui-library";

function FundTransfer() {
  return (
    <>
      <Input placeholder="Enter amount" />
      <Button>Continue</Button>
    </>
  );
}
```

### **Step 6: Automate releases**

I would use a tool such as **Changesets** to manage release notes and version updates.

Typical release process:

```plaintext
Developer PR
    ↓
Unit tests + Storybook build
    ↓
Visual regression checks
    ↓
Code review
    ↓
Changeset added
    ↓
Version updated
    ↓
Package published
    ↓
Consumer applications upgrade
```

**Senior-level interview answer:**

"I use semantic versioning to manage shared component-library releases. I treat breaking API changes as major releases, new backward-compatible features as minor releases and bug fixes as patch releases. I publish the package to a private registry, maintain changelogs and use CI/CD to automate testing, building and publishing. Consumer applications can then upgrade versions in a controlled manner."

## **10. How do you ensure a reusable component does not become too complex?**

This is an important senior developer question.

A common mistake is trying to build one component that supports every possible requirement.

For example, a Button component might start with:

```typescript
<Button
  variant="primary"
  size="large"
  loading
  disabled
  icon="download"
  tooltip="Download statement"
  permission="ADMIN"
  analyticsEvent="download"
  confirmationRequired
  confirmationMessage="Are you sure?"
/>
```

Now the Button is handling too many responsibilities.

### **How I would prevent this**

**1. Follow Single Responsibility Principle**

A Button should handle button-related UI and interaction, not API calls, permissions, analytics and business workflows.

**2. Keep props meaningful**

Expose only properties that genuinely help configure the component.

**3. Use composition**

Instead of adding many special-purpose props, allow consumers to compose elements.

```typescript
<Button>
  <DownloadIcon />
  Download Statement
</Button>
```

**4. Separate business logic from UI**

```typescript
function DownloadStatement() {
  const handleDownload = async () => {
    // API call and download logic
  };

  return (
    <Button onClick={handleDownload}>
      Download Statement
    </Button>
  );
}
```

**5. Avoid unnecessary abstractions**

Do not create a generic component for every small piece of UI. Abstract when you have a genuine reuse requirement or a clear shared contract.

**6. Use TypeScript**

Use discriminated unions to prevent invalid combinations of props.

```typescript
type ButtonProps =
  | {
      variant: "link";
      href: string;
      onClick?: never;
    }
  | {
      variant: "button";
      onClick: () => void;
      href?: never;
    };
```

**7. Review component APIs regularly**

Check whether:

- Too many props exist.
- Props frequently conflict.
- The component has many conditional branches.
- Different consumers need completely different behavior.
- Changes frequently break existing consumers.

If the component becomes difficult to maintain, split it into smaller components.

**Interview answer:**

"I follow the Single Responsibility Principle and keep component APIs simple. I avoid adding business logic into reusable UI components. I use composition, TypeScript and clear prop contracts to provide flexibility. If a component starts supporting unrelated responsibilities or too many conditional behaviors, I split it into smaller components."

## **Senior React developer: Quick revision sheet**

| Question                    | Key concept to remember                            |
| --------------------------- | -------------------------------------------------- |
| HOC vs Custom Hook          | Component enhancement vs logic reuse               |
| Render Props vs Composition | Function-based rendering vs combining components   |
| Compound Components         | Parent-managed shared state                        |
| Prevent prop drilling       | Props, Context, state management, composition      |
| Component library           | Reusability, accessibility, testing, documentation |
| Storybook teams             | Centralized design system and contribution rules   |
| Storybook CI/CD             | Automated tests and Storybook build                |
| Chromatic                   | Screenshot comparison and visual approval          |
| Version and publish         | Semantic versioning and package registry           |
| Avoid complexity            | Single responsibility and composition              |

## **Practice: Senior-level interview scenarios**

Try answering these without looking at the explanations.

**Interview practice**

5/5 reviewed

**1. Your Button component has 25 props and is becoming difficult to maintain. What would you do?**

**EXPECTED ANSWER**

Audit the props, separate unrelated responsibilities, use composition, split specialized components and retain a stable public API.

Hide answer

**2. Team A changes the shared Input CSS, and Team B's application breaks. How would you prevent this?**

**EXPECTED ANSWER**

Use visual regression tests, component ownership, versioned releases, consumer testing and a controlled review process.

Hide answer

**3. A developer publishes a new component-library version that breaks three applications. What is your approach?**

**EXPECTED ANSWER**

Identify the breaking change, communicate impact, roll back or pin the previous version, publish a fix or migration guide and add regression coverage.

Hide answer

**4. A shared Storybook has hundreds of stories. How would you keep it manageable?**

**EXPECTED ANSWER**

Use categories, naming conventions, ownership, reusable story helpers, tags, documentation and regular cleanup.

Hide answer

**5. Two teams request different behaviors from the same Modal. How would you design it?**

**EXPECTED ANSWER**

Identify common modal behavior, expose a small set of stable props and composition slots, and keep truly different workflows in separate wrappers.

Hide answer

**My recommendation:** For a senior React interview, focus especially on questions 5–10. They test whether you can move beyond writing reusable components and actually establish a maintainable design system used by multiple development teams.
