This article is about **Frontend Architecture at Scale for Large Organizations**. Its main message is that when an organization has 15+ frontend developers and multiple applications, standardizing the engineering ecosystem becomes as important as building individual React applications.

For a Senior React Developer interview, I would organize the article into **8 important architecture areas**.

## **1. The eight pillars of frontend architecture**

| Area           | What it means                                   | Practical React example                        |
| -------------- | ----------------------------------------------- | ---------------------------------------------- |
| Visual code    | Consistent UI/UX across applications            | Shared design system using Storybook           |
| Code structure | Consistent folders, naming and coding standards | Standard React + TypeScript folder structure   |
| Tech stack     | Agreed technologies across teams                | React, TypeScript, Redux Toolkit, React Router |
| Tooling        | Automate development tasks                      | ESLint, Prettier, Husky, generators, Nx        |
| Production     | Monitoring and operational readiness            | Sentry, analytics, Lighthouse, feature flags   |
| Development    | Smooth developer workflow                       | CLI, CI/CD, API mocks, preview environments    |
| Modularity     | Divide applications into manageable modules     | Monorepo, micro-frontends, Module Federation   |
| Testing        | Consistent quality standards                    | Jest, React Testing Library, Playwright        |

## **2. How these pillars work together**

Consider a banking organization with three frontend applications:

- Customer Dashboard
- Payments Application
- Investment Application

[Microfrontends & Module Federation in 2026: A Practical Playbook for Frontend Teams | by Kawaldeep Singh | Medium](https://images.openai.com/static-rsc-4/ZLhfyfnZezaWXR8YJhgBz9fQqDeJ6UmLAULQMFo4wJXd9Cmnr-ktOE-nNH_FWH8u9DOpXPcsMUx83Oo9_Ku88o5ScKsTaQDVR4aXP4CIoTZM1dPbe2kTn6pRGQNFNsGGBbqQieWfqaUZcynBTeAKFVPDvhYoqH2_iRsupAt7g7g?purpose=inline)

[kawaldeepsingh.medium.com](https://kawaldeepsingh.medium.com/microfrontends-module-federation-in-2026-a-practical-playbook-for-frontend-teams-4445c93fe61f?utm_source=chatgpt.com)

A possible architecture:

```plaintext
                 Frontend Platform
                        |
       +----------------+----------------+
       |                |                |
  Design System    Shared Tooling    Standards
       |                |                |
       +----------------+----------------+
                        |
              Frontend Applications
                        |
          +-------------+-------------+
          |             |             |
       Dashboard     Payments     Investments
          |             |             |
          +-------------+-------------+
                        |
              Shared CI/CD Pipeline
                        |
             Production Monitoring
```

The important idea is that teams can work independently while following common organizational standards.

## **3. Important concepts to understand deeply**

These are the topics I would prioritize for a senior-level interview.

| Priority | Topic                 | What you should be able to explain                             |
| -------- | --------------------- | -------------------------------------------------------------- |
| High     | Design System         | Shared components, Storybook, versioning                       |
| High     | Monorepo              | Nx, Turborepo, project dependencies, affected builds           |
| High     | Micro-frontends       | Module Federation, runtime composition, independent deployment |
| High     | Shared tooling        | ESLint, Prettier, Husky, generators                            |
| High     | CI/CD                 | Pipeline templates, branch protection, deployment              |
| High     | Testing strategy      | Unit, integration, E2E, contract testing                       |
| High     | Production monitoring | Sentry, Web Vitals, Lighthouse, analytics                      |
| Medium   | Code structure        | Folder structure, naming conventions, reusable modules         |
| Medium   | Developer experience  | CLI, local APIs, mock servers, preview environments            |
| Medium   | Dependency management | Versioning, updates, security, compatibility                   |

## **4. Senior React Developer interview questions**

Here are practical scenario-based questions derived from the article.

### **Design system**

1. Your organization has five React applications, each implementing its own Button, Modal and Table components. How would you create a centralized design system?
2. How would you publish a shared component library as an npm package?
3. How would you introduce a breaking change in a shared component without breaking existing applications?
4. How would you use Storybook to improve collaboration between frontend developers and designers?

### **Code structure and tech stack**

1. Eight development teams follow different folder structures. How would you standardize them?
2. How would you enforce TypeScript, ESLint and Prettier standards across all projects?
3. Would you force every application to use the same React version? Explain the trade-offs.
4. How would you introduce a new technology into an existing organization-wide tech stack?

### **Tooling and CI/CD**

1. How would you create a CLI that generates a React component with its test, styles and TypeScript files?
2. How would you prevent developers from bypassing local Git hooks and merging code with lint or test failures?
3. How would you design reusable CI/CD pipeline templates for multiple React applications?
4. How would you implement preview environments for every pull request?

### **Modularity and architecture**

 1. What is the difference between a monolith, monorepo and multiple repositories?
 2. When would you choose a monorepo over micro-frontends?
 3. How would you decide the boundaries between frontend applications?
 4. How would you independently deploy the Payments application without rebuilding the Dashboard?
 5. What are the disadvantages of Module Federation?

### **Testing and production**

 1. How would you define a common testing strategy for all frontend teams?
 2. How would you identify which application introduced a production JavaScript error?
 3. How would you monitor Web Vitals across multiple React applications?
 4. How would you run production smoke tests without affecting real customer transactions?

## **5. Important senior-level architectural decision**

The article describes standardization, but standardization should not mean forcing every application to be identical.

For example:

- Common React and TypeScript standards make sense.
- Shared design system makes sense.
- Shared linting and testing standards make sense.
- Forcing every application to use the same state management approach may not make sense.
- Splitting every feature into a micro-frontend is usually unnecessary.

**My recommendation:** Understand the difference between standardization and unnecessary coupling. A good frontend architecture provides common standards while allowing teams to make justified technical decisions independently.

## **6. Let's use this as a senior-level interview preparation topic**

I suggest starting with the following question because it connects design systems, npm packages, versioning, Storybook and team collaboration.

**Scenario 1:**

Your banking organization has five React applications. Each application has independently developed Button, Input, Modal, Dropdown and Table components.

The applications now have inconsistent UI designs. Whenever the design team changes a common component, developers must update five applications separately.

**How would you design and implement a centralized Design System that all five React applications can consume?**

Try answering this as a Senior React Developer. I can then evaluate your answer and ask follow-up architecture questions.

# **Senior React Developer – Frontend Architecture at Scale**

These 21 questions test whether you can design and maintain a frontend ecosystem across multiple teams, rather than simply develop individual React components.

I'll answer them from a **senior developer / frontend architect perspective**, using a banking organization with five React applications as the running example.

# **1. Design system**

## **1. Your organization has five React applications, each implementing its own Button, Modal and Table components. How would you create a centralized design system?**

<details><summary>Show Answer</summary>


I would create a centralized, reusable React component library and distribute it as an internal npm package.

**Implementation approach:**

1. Collaborate with UX/UI designers to define common design tokens: colors, typography, spacing, borders and breakpoints.
2. Identify reusable components such as Button, Input, Modal, Dropdown and Table.
3. Create a separate React + TypeScript component library.
4. Use Storybook to document components and demonstrate their variants.
5. Publish the library to a private npm registry.
6. Integrate the package into all five applications.
7. Establish versioning and a release process.

**Architecture:**

```plaintext
                 Design System
                       |
             @company/ui-components
                       |
         +-------------+-------------+
         |             |             |
      Banking       Payments      Investment
       App            App            App
         |             |             |
         +-------------+-------------+
                       |
               Shared UI Standards
```

Example:

```typescript
import { Button, Modal, Input } from "@company/ui-components";

function PaymentForm() {
  return (
    <>
      <Input label="Account Number" />
      <Button variant="primary">Submit Payment</Button>
    </>
  );
}
```

**Senior-level considerations:**

- Accessibility (keyboard navigation, ARIA).
- Responsive design.
- Tree shaking and bundle size.
- Backward compatibility.
- Semantic versioning.
- Component ownership and contribution guidelines.
- Avoid putting business-specific logic into generic UI components.

**Interview takeaway:** A design system is not just a collection of reusable components. It includes design tokens, implementation standards, documentation, accessibility and governance.


</details>

## **2. How would you publish a shared component library as an npm package?**

<details><summary>Show Answer</summary>


I would create an independent React + TypeScript package, configure its build process and publish it to a private npm registry.

**Step 1: Project structure**

```plaintext
ui-components/
├── src/
│   ├── components/
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   ├── Button.test.tsx
│   │   │   └── index.ts
│   │   └── Modal/
│   └── index.ts
├── package.json
├── tsconfig.json
└── vite.config.ts
```

**Step 2: Component implementation**

```typescript
type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  onClick?: () => void;
};

export function Button({
  children,
  variant = "primary",
  onClick
}: ButtonProps) {
  return (
    <button
      className={`button button-${variant}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
```

**Step 3: Package configuration**

```json
{
  "name": "@company/ui-components",
  "version": "1.0.0",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "files": ["dist"],
  "peerDependencies": {
    "react": "^18.0.0",
    "react-dom": "^18.0.0"
  }
}
```

React should generally be a peer dependency rather than bundled into the library, so the consuming application supplies its React runtime.

**Step 4: Build and publish**

```bash
npm run build
npm publish
```

**Step 5: Consume the package**

```bash
npm install @company/ui-components
```

**Step 6: Automate publishing**

I would configure CI/CD to:

- Run unit tests.
- Run ESLint and TypeScript checks.
- Build the library.
- Generate declarations.
- Publish the package after an approved release.

I would use semantic versioning:

| Version change | Meaning                     |
| -------------- | --------------------------- |
| 1.0.0 → 1.0.1  | Bug fix                     |
| 1.0.0 → 1.1.0  | Backward-compatible feature |
| 1.0.0 → 2.0.0  | Breaking change             |


</details>

## **3. How would you introduce a breaking change in a shared component without breaking existing applications?**

<details><summary>Show Answer</summary>


I would follow a backward-compatible migration strategy instead of immediately removing the existing API.

Suppose the existing Button supports:

```typescript
<Button type="primary">Pay Now</Button>
```

The new design system wants:

```typescript
<Button variant="primary">Pay Now</Button>
```

I would introduce the new prop while temporarily supporting the old prop.

```typescript
type ButtonProps = {
  variant?: "primary" | "secondary";
  type?: "primary" | "secondary";
  children: React.ReactNode;
};

function Button({
  variant,
  type,
  children
}: ButtonProps) {
  const resolvedVariant = variant ?? type ?? "primary";

  return (
    <button className={`button-${resolvedVariant}`}>
      {children}
    </button>
  );
}
```

**Migration strategy:**

1. Release a backward-compatible version.
2. Mark the old prop as deprecated.
3. Document the migration guide.
4. Notify all application teams.
5. Provide a codemod or migration script if many components are affected.
6. Migrate consuming applications gradually.
7. Verify adoption.
8. Remove the old prop in the next major release.

**Important:** I would not force all five applications to upgrade simultaneously. Each application should have a planned migration window.


</details>

## **4. How would you use Storybook to improve collaboration between frontend developers and designers?**

<details><summary>Show Answer</summary>


Storybook provides an isolated environment to develop, test and document UI components independently of the main application.

For example, a Button component can have multiple stories:

```typescript
export const Primary = {
  args: {
    variant: "primary",
    children: "Submit"
  }
};

export const Secondary = {
  args: {
    variant: "secondary",
    children: "Cancel"
  }
};

export const Disabled = {
  args: {
    disabled: true,
    children: "Submit"
  }
};
```

Designers can review component variants without running the entire React application.

**Benefits:**

- Visual consistency.
- Faster design reviews.
- Component-level documentation.
- Accessibility testing.
- Visual regression testing.
- Easier developer onboarding.

I would also deploy Storybook as a shared internal website so every team can access the latest component documentation.


</details>

# **2. Code structure and tech stack**

## **5. Eight development teams follow different folder structures. How would you standardize them?**

<details><summary>Show Answer</summary>


I would introduce a common project structure and publish it as an engineering standard.

For example:

```plaintext
src/
├── app/
│   ├── routes/
│   ├── providers/
│   └── store/
├── features/
│   ├── accounts/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   └── index.ts
│   └── payments/
├── shared/
│   ├── components/
│   ├── hooks/
│   ├── utils/
│   └── constants/
├── assets/
└── main.tsx
```

I would follow a feature-based structure rather than grouping every component, hook and service into large global folders.

**Implementation:**

1. Review existing project structures.
2. Identify common patterns and problems.
3. Define a standard folder structure.
4. Create a starter template for new applications.
5. Provide migration guidelines for existing applications.
6. Add ESLint rules and code generators where possible.
7. Document naming conventions and file organization.

**Senior-level point:** I would not force every application to have exactly the same structure. Small applications may need less complexity than large applications. The objective is consistency without unnecessary abstraction.


</details>

## **6. How would you enforce TypeScript, ESLint and Prettier standards across all projects?**

<details><summary>Show Answer</summary>


I would create shared configuration packages and enforce them at both developer and CI/CD levels.

For example:

```plaintext
@company/eslint-config
@company/prettier-config
@company/tsconfig
```

Each React application can extend these configurations.

**ESLint configuration:**

```javascript
import companyConfig from "@company/eslint-config";

export default [
  ...companyConfig
];
```

**Prettier configuration:**

```json
{
  "singleQuote": true,
  "semi": true,
  "trailingComma": "all",
  "printWidth": 100
}
```

**TypeScript configuration:**

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noUnusedLocals": true
  }
}
```

**Enforcement strategy:**

- Use Husky and lint-staged for local Git hooks.
- Run ESLint and Prettier checks in CI.
- Run `tsc --noEmit` for type checking.
- Configure branch protection and required status checks.
- Require successful CI before merging.

Example CI commands:

```bash
npx eslint src/
npx prettier --check .
npx tsc --noEmit
npm test -- --run
npm run build
```

**Important:** Git hooks improve developer experience, but they are not a security boundary. Developers can bypass local hooks. CI checks and branch protection enforce the merge policy.


</details>

## **7. Would you force every application to use the same React version? Explain the trade-offs.**

<details><summary>Show Answer</summary>


I would prefer a standardized React version across applications, but I would not force an immediate upgrade without checking compatibility.

**Advantages:**

- Consistent development experience.
- Easier knowledge sharing.
- Fewer dependency compatibility issues.
- Simpler shared component development.
- Easier maintenance and security updates.

**Disadvantages:**

- Legacy applications may require extensive migration.
- Third-party dependencies may not support the target version.
- Upgrades can introduce regressions.
- Independent teams may have different release schedules.

For example, suppose three applications use React 18 and two applications use React 17.

I would:

1. Define the organization's supported React versions.
2. Audit dependencies and compatibility.
3. Create an upgrade plan.
4. Migrate applications incrementally.
5. Run integration, regression and performance tests.
6. Remove unsupported versions according to a communicated deadline.

For Module Federation, I would be particularly careful about React sharing. If applications share React as a singleton, incompatible versions can create runtime problems. The shared dependency configuration must be compatible.

**My approach:** Standardize the supported version range, provide an upgrade path and allow documented exceptions when necessary.


</details>

## **8. How would you introduce a new technology into an existing organization-wide tech stack?**

<details><summary>Show Answer</summary>


I would follow an evaluation and controlled adoption process rather than introducing a new technology directly into all projects.

Suppose the organization currently uses Redux Toolkit, but a team proposes TanStack Query for server-state management.

My approach would be:

1. Identify the existing problem.
2. Evaluate whether the new technology solves it.
3. Compare alternatives, maintenance costs and learning curves.
4. Build a proof of concept.
5. Measure performance and developer productivity.
6. Conduct a security and architecture review.
7. Pilot it in one application.
8. Document standards and migration guidelines.
9. Gradually adopt it in other applications if the pilot succeeds.

**Evaluation criteria:**

- Business and technical benefits.
- Performance.
- Security.
- Community and long-term support.
- Compatibility with existing architecture.
- Training and migration costs.
- Operational complexity.

I would document the decision using an Architecture Decision Record (ADR), including why the technology was selected and what alternatives were rejected.


</details>

# **3. Tooling and CI/CD**

## **9. How would you create a CLI that generates a React component with its test, styles and TypeScript files?**

<details><summary>Show Answer</summary>


I would create an internal CLI tool using Node.js and a package such as `commander` or `yargs`.

The purpose is to ensure developers generate components using the organization's standard structure.

For example:

```bash
company-cli generate component Button
```

Expected output:

```plaintext
Button/
├── Button.tsx
├── Button.test.tsx
├── Button.module.css
├── Button.types.ts
└── index.ts
```

**Implementation example:**

```javascript
import { Command } from "commander";
import fs from "node:fs";
import path from "node:path";

const program = new Command();

program
  .command("generate component <name>")
  .action((name) => {
    const directory = path.join(
      process.cwd(),
      "src",
      "components",
      name
    );

    fs.mkdirSync(directory, { recursive: true });

    fs.writeFileSync(
      path.join(directory, `${name}.tsx`),
      `type ${name}Props = {
  children?: React.ReactNode;
};

export function ${name}({ children }: ${name}Props) {
  return <div>{children}</div>;
}
`
    );

    fs.writeFileSync(
      path.join(directory, `${name}.test.tsx`),
      `import { render, screen } from "@testing-library/react";
import { ${name} } from "./${name}";

describe("${name}", () => {
  it("renders successfully", () => {
    render(<${name}>Hello</${name}>);
    expect(screen.getByText("Hello")).toBeInTheDocument();
  });
});
`
    );

    fs.writeFileSync(
      path.join(directory, `${name}.module.css`),
      `/* ${name} styles */`
    );

    fs.writeFileSync(
      path.join(directory, "index.ts"),
      `export { ${name} } from "./${name}";`
    );
  });

program.parse();
```

This is a simplified example; production tooling should validate names, prevent accidental overwrites and use maintained templates.

**Benefits:**

- Consistent component structure.
- Less repetitive work.
- Standardized testing files.
- Faster onboarding.
- Reduced human errors.


</details>

## **10. How would you prevent developers from bypassing local Git hooks and merging code with lint or test failures?**

<details><summary>Show Answer</summary>


I would not depend only on Husky because local Git hooks can be bypassed using commands such as:

```bash
git commit --no-verify
```

Instead, I would enforce quality checks in CI/CD and protect the main branch.

**Architecture:**

```plaintext
Developer
   |
   v
Local Git Hooks
   |
   v
Pull Request
   |
   v
CI Pipeline
   |
   +-- ESLint
   +-- Prettier
   +-- TypeScript
   +-- Unit Tests
   +-- Integration Tests
   +-- Build
   |
   v
Required Status Checks
   |
   v
Merge Allowed / Blocked
```

**GitHub branch protection:**

- Require pull requests.
- Require successful CI checks.
- Require code reviews.
- Restrict direct pushes.
- Require the branch to be up to date, where appropriate.

Even if someone bypasses Husky, they cannot merge code unless the required CI checks pass.


</details>

## **11. How would you design reusable CI/CD pipeline templates for multiple React applications?**

<details><summary>Show Answer</summary>


I would create reusable pipeline templates containing common stages, while allowing each application to provide its own configuration.

For example, the organization has Dashboard, Payments and Investments applications.

All three need:

- Dependency installation.
- Linting.
- Type checking.
- Unit tests.
- Build.
- Security scanning.
- Deployment.

Instead of duplicating the pipeline in every repository, I would create shared pipeline templates.

**Example pipeline:**

```plaintext
                 Pull Request
                       |
                 Install Dependencies
                       |
                  Code Quality
                       |
                 TypeScript Check
                       |
                   Unit Tests
                       |
                 Integration Tests
                       |
                  Build Artifact
                       |
                 Security Scanning
                       |
                  Deploy Staging
                       |
                 Smoke Testing
                       |
                  Production
```

Each project provides configuration:

```json
{
  "application": "payments",
  "buildCommand": "npm run build",
  "testCommand": "npm test",
  "outputDirectory": "dist"
}
```

**Senior-level considerations:**

- Reusable pipeline templates.
- Dependency and build caching.
- Parallel execution.
- Affected-project testing in monorepos.
- Environment-specific variables and secrets.
- Artifact versioning.
- Deployment approvals.
- Rollback support.
- Pipeline execution time and failure monitoring.

I would keep common pipeline logic centrally maintained, but allow application teams to configure application-specific steps.


</details>

## **12. How would you implement preview environments for every pull request?**

<details><summary>Show Answer</summary>


I would configure the CI/CD pipeline to automatically deploy every pull request to a temporary environment and generate a unique URL.

For example:

```plaintext
Pull Request #101
https://pr-101.preview.company.com

Pull Request #102
https://pr-102.preview.company.com
```

**Workflow:**

1. Developer creates a pull request.
2. CI installs dependencies and runs tests.
3. Application is built.
4. Docker image or static build artifact is generated.
5. Deployment pipeline creates a temporary environment.
6. A unique URL is generated.
7. The URL is added as a pull request comment.
8. Developers, designers and testers validate the changes.
9. When the pull request closes, the environment is automatically deleted.

**Architecture:**

```plaintext
                 Pull Request
                       |
                       v
                    CI Build
                       |
                       v
                 Create Artifact
                       |
                       v
               Deploy Preview App
                       |
                       v
              Unique Preview URL
                       |
             +---------+---------+
             |         |         |
          Developer Designer   QA
             |         |         |
             +---------+---------+
                       |
                  PR Merged
                       |
                       v
                Cleanup Preview
```

For a banking application, I would use synthetic or masked test data, isolated test services and restricted access. Preview environments must never expose production customer information.


</details>

# **4. Modularity and architecture**

## **13. What is the difference between a monolith, monorepo and multiple repositories?**

<details><summary>Show Answer</summary>


These terms describe different architectural and repository decisions.

| Approach              | Meaning                                                            | Example                                                             |
| --------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------- |
| Monolith              | One application containing multiple features                       | One React application containing Accounts, Payments and Investments |
| Monorepo              | Multiple applications or packages maintained in one Git repository | Dashboard, Payments and UI library in one repository                |
| Multiple repositories | Each application or package has its own Git repository             | Separate repositories for Dashboard, Payments and Investments       |

**Monolith example:**

```plaintext
banking-app/
└── src/
    ├── accounts/
    ├── payments/
    └── investments/
```

**Monorepo example:**

```plaintext
banking-platform/
├── apps/
│   ├── dashboard/
│   ├── payments/
│   └── investments/
├── packages/
│   ├── ui-components/
│   ├── shared-utils/
│   └── eslint-config/
└── package.json
```

**Multiple repositories:**

```plaintext
GitHub
├── banking-dashboard
├── banking-payments
├── banking-investments
└── ui-components
```

**Important distinction:**

A monorepo does not automatically mean a monolith. A monorepo can contain multiple independently buildable and deployable applications.


</details>

## **14. When would you choose a monorepo over micro-frontends?**

<details><summary>Show Answer</summary>


I would choose a monorepo when multiple teams need to maintain related applications and shared packages, but independent runtime deployment is not a strict requirement.

For example, if Dashboard, Payments and Investments share:

- UI components.
- TypeScript types.
- Utility functions.
- API clients.
- ESLint configurations.

A monorepo using Nx or Turborepo can manage these dependencies efficiently.

**Monorepo benefits:**

- Easier code sharing.
- Centralized dependency management.
- Consistent tooling.
- Easier refactoring across applications.
- Shared CI/CD configuration.
- Affected-project builds and tests.

**Micro-frontend benefits:**

- Independent application deployment.
- Independent team ownership.
- Runtime composition.
- Potentially different technology stacks.
- Reduced need to coordinate every release.

**Comparison:**

| Requirement                | Monorepo                       | Micro-frontends                    |
| -------------------------- | ------------------------------ | ---------------------------------- |
| Shared code                | Excellent                      | Requires explicit sharing strategy |
| Independent deployment     | Possible, with pipeline design | A core design goal                 |
| Runtime composition        | Not inherent                   | Yes, depending on approach         |
| Independent team ownership | Possible                       | Strong support                     |
| Operational complexity     | Moderate                       | Often higher                       |
| Technology flexibility     | Usually standardized           | Can support different stacks       |

My preference would be to start with a modular React application or monorepo. I would introduce micro-frontends only when independent deployment and team autonomy justify the extra complexity.

**Senior-level point:** These are not mutually exclusive. You can build micro-frontends inside a monorepo.


</details>

## **15. How would you decide the boundaries between frontend applications?**

<details><summary>Show Answer</summary>


I would divide the frontend based on business capabilities and team ownership rather than splitting it into individual components.

For a banking application, possible boundaries are:

```plaintext
Banking Platform
       |
       +-- Customer Dashboard
       |
       +-- Accounts
       |
       +-- Payments
       |
       +-- Investments
       |
       +-- Cards
```

I would evaluate each boundary using these factors:

1. Business functionality: Does the module represent an independent business capability?
2. Team ownership: Can one team own development, testing and deployment?
3. Release independence: Does the feature need to be released separately?
4. Data ownership: Does it have clearly defined APIs and data responsibilities?
5. Dependencies: How tightly coupled is it to other modules?
6. User experience: Can it integrate smoothly into the overall application?

**Example:**

Payments could be a separate frontend application if it has its own team, release cycle, workflows and testing requirements.

However, splitting Payment Button, Payment Form and Payment History into separate micro-frontends would introduce unnecessary complexity.

I would also define clear integration contracts between modules and keep authorization and business validation on the backend.


</details>

## **16. How would you independently deploy the Payments application without rebuilding the Dashboard?**

<details><summary>Show Answer</summary>


I would use runtime composition through Module Federation or another independently deployable frontend integration strategy.

For example:

- Dashboard is the host application.
- Payments is a remote application.
- Dashboard loads the Payments remote at runtime.

**Architecture:**

```plaintext
                  Browser
                     |
                     v
               Dashboard Shell
                     |
             Runtime Remote Load
                     |
                     v
               Payments Remote
                     |
                     v
              Payments CDN
```

The Dashboard can load the remote through a configured entry point.

Simplified Webpack Module Federation configuration:

**Payments remote:**

```javascript
new ModuleFederationPlugin({
  name: "payments",
  filename: "remoteEntry.js",
  exposes: {
    "./PaymentsApp": "./src/App"
  },
  shared: ["react", "react-dom"]
});
```

**Dashboard host:**

```javascript
new ModuleFederationPlugin({
  name: "dashboard",
  remotes: {
    payments:
      "payments@https://cdn.company.com/payments/remoteEntry.js"
  },
  shared: ["react", "react-dom"]
});
```

**Dashboard integration:**

```typescript
const PaymentsApp = React.lazy(
  () => import("payments/PaymentsApp")
);

function App() {
  return (
    <React.Suspense fallback={<div>Loading Payments...</div>}>
      <PaymentsApp />
    </React.Suspense>
  );
}
```

**Independent deployment process:**

1. Payments team develops and tests its application.
2. Payments pipeline builds the remote.
3. Versioned JS and CSS assets are uploaded to the CDN.
4. The remote entry point is published.
5. Dashboard loads the remote at runtime.
6. The Payments team can release compatible updates without rebuilding Dashboard.

For stronger deployment control, I would use a runtime manifest to select the remote version.

For example:

```json
{
  "payments": "https://cdn.company.com/payments/v2/remoteEntry.js"
}
```

The host must have a dynamic remote loader configured to consume this manifest. A JSON manifest alone does not automatically configure Module Federation.

**Important production considerations:**

- Shared React version compatibility.
- Remote loading failures.
- Error boundaries.
- Versioned immutable assets.
- Rollback to the previous remote.
- Authentication and authorization.
- Contract testing.


</details>

## **17. What are the disadvantages of Module Federation?**

<details><summary>Show Answer</summary>


Module Federation supports independent deployment, but it introduces additional runtime and operational complexity.

I would explain the disadvantages as follows:

| Disadvantage            | Explanation                                                             |
| ----------------------- | ----------------------------------------------------------------------- |
| Runtime failures        | Remote entry or JavaScript chunks may become unavailable                |
| Version conflicts       | Shared dependencies may have incompatible versions                      |
| Performance overhead    | Additional network requests and remote initialization                   |
| Debugging complexity    | Errors can originate from host or remote applications                   |
| Deployment complexity   | Requires version management and rollback strategy                       |
| Shared state complexity | Cross-remote communication needs clear contracts                        |
| Testing complexity      | Host and remote combinations need integration testing                   |
| Security concerns       | Loading remote code means trusting its deployment and delivery pipeline |

**Example scenario:**

Suppose Dashboard uses React 18 and Payments uses an incompatible React version.

If React is configured as a shared singleton, the runtime may encounter version incompatibility or initialization issues.

I would:

- Define supported React versions.
- Configure shared dependency requirements.
- Test host/remote compatibility.
- Avoid unnecessary shared dependencies.
- Isolate incompatible applications when necessary.

**My conclusion:** Module Federation is useful when independent deployments provide genuine business value. I would not introduce it just to share a few React components.


</details>

# **5. Testing and production**

## **18. How would you define a common testing strategy for all frontend teams?**

<details><summary>Show Answer</summary>


I would establish a testing pyramid and publish common testing guidelines across the organization.

For React applications, I would define these testing levels:


</details>

## **E2E**

Critical user journeys

## **Integration**

Components + APIs + state

## **Unit tests**

Functions, hooks, components

Testing pyramid – generally more unit tests and fewer expensive end-to-end tests.

**Testing tools:**

| Testing level     | Suggested tool                  | Example                    |
| ----------------- | ------------------------------- | -------------------------- |
| Unit              | Jest / Vitest                   | Utility functions, hooks   |
| Component         | React Testing Library           | Button, Modal, Forms       |
| Integration       | React Testing Library + MSW     | API integration and state  |
| E2E               | Playwright / Cypress            | Login and payment journeys |
| Visual regression | Storybook + visual testing tool | UI consistency             |
| Performance       | Lighthouse                      | Page performance           |

**Banking example:**

For a payment feature:

- Unit test: Validate payment amount.
- Component test: Verify validation messages.
- Integration test: Verify API response handling.
- E2E test: Complete a payment using a controlled test account.

I would also define:

- Test naming conventions.
- Mocking guidelines.
- Minimum quality gates.
- CI execution standards.
- Test data management.
- Flaky-test monitoring.
- Accessibility testing.

I would measure test effectiveness through defect escape rates and critical business-flow coverage, not just code coverage percentages.

## **19. How would you identify which application introduced a production JavaScript error?**

<details><summary>Show Answer</summary>


I would implement centralized error monitoring using a tool such as Sentry.

Every application should send errors to a common monitoring platform with application and release metadata.

For example:

```typescript
Sentry.init({
  dsn: process.env.REACT_APP_SENTRY_DSN,
  environment: process.env.NODE_ENV,
  release: "payments@2.1.0"
});
```

For Module Federation, I would capture additional metadata:

```typescript
{
  application: "payments",
  remoteVersion: "2.1.0",
  shellVersion: "1.8.0",
  route: "/payments/transfer",
  environment: "production"
}
```

**How I would investigate:**

1. Open the error monitoring dashboard.
2. Identify the error message and stack trace.
3. Check the affected application and release version.
4. Inspect the route and browser information.
5. Use source maps to identify the original TypeScript or JSX source.
6. Check whether the error started after a particular deployment.
7. Identify the responsible release.
8. Fix the issue or roll back the affected application.

**Example:**

Suppose users report an error when opening Payments.

Monitoring shows:

```plaintext
Application: payments
Release: 2.1.0
Route: /payments/transfer
Error: Cannot read properties of undefined
```

I can trace the error to the Payments release instead of investigating the entire banking platform.

**Important:** Source maps should be uploaded securely to the monitoring platform and should not unnecessarily expose source code publicly.


</details>

## **20. How would you monitor Web Vitals across multiple React applications?**

<details><summary>Show Answer</summary>


I would implement Real User Monitoring (RUM) across all applications using the `web-vitals` library and a centralized analytics platform.

The three Core Web Vitals are:

| Metric | Measures                   | Good threshold |
| ------ | -------------------------- | -------------- |
| LCP    | Loading performance        | ≤ 2.5 seconds  |
| INP    | Interaction responsiveness | ≤ 200 ms       |
| CLS    | Visual stability           | ≤ 0.1          |

These thresholds are assessed at the 75th percentile of real-user measurements.

**Implementation example:**

```bash
npm install web-vitals
```

```typescript
import {
  onLCP,
  onINP,
  onCLS
} from "web-vitals";

function sendMetric(metric: any) {
  fetch("/api/analytics/web-vitals", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name: metric.name,
      value: metric.value,
      rating: metric.rating,
      application: "payments",
      release: "2.1.0"
    }),
    keepalive: true
  });
}

onLCP(sendMetric);
onINP(sendMetric);
onCLS(sendMetric);
```

This is a simplified example. In production, I would use proper TypeScript metric types, reliable batching or telemetry delivery, and avoid collecting sensitive user data.

**How I would analyze the results:**

For example:

- Dashboard LCP is good.
- Payments LCP is poor.
- Investments INP is poor.
- All applications have acceptable CLS.

I would investigate each application separately.

I would also segment metrics by:

- Application and route.
- Release version.
- Browser and device.
- Network conditions.
- Geography, where appropriate and privacy compliant.

**Senior-level point:** I would measure both initial application loading and route-level experience. Lazy loading may improve initial loading but make a remote route slower. Both need to be measured.


</details>

## **21. How would you run production smoke tests without affecting real customer transactions?**

<details><summary>Show Answer</summary>


I would implement production smoke tests using dedicated test accounts, synthetic data and safe read-only operations wherever possible.

For a banking application, I would divide production smoke tests into two categories.

**A. Read-only smoke tests**

These can validate production functionality without changing customer data:

- Login using an approved synthetic test account.
- Dashboard loading.
- Account summary retrieval.
- Transaction history retrieval.
- Navigation between pages.
- API health checks.

**B. Controlled transaction tests**

If a payment workflow must be validated, I would use a dedicated production test account and an approved transaction process.

Controls would include:

1. Dedicated test account with limited permissions.
2. Synthetic beneficiary and test data.
3. Very small, approved transaction amounts if actual transactions are required.
4. Idempotency keys to prevent duplicate operations.
5. Transaction reconciliation and cleanup procedures.
6. Alerts and audit logging.
7. Explicit approval from the business and operations teams.

I would never run automated smoke tests against real customer accounts or create uncontrolled financial transactions.

**Example test architecture:**

```plaintext
              Production Deployment
                       |
                       v
                 Smoke Test Suite
                       |
             +---------+---------+
             |                   |
         Read-only           Controlled
           Tests            Test Workflow
             |                   |
             v                   v
       Verify APIs          Test Account
       Verify UI            Approved Flow
             |                   |
             +---------+---------+
                       |
                       v
                 Test Results
                       |
               Pass / Fail Alert
```

I would also use feature flags and deployment health checks. If critical smoke tests fail, the deployment pipeline should stop further rollout or trigger the predefined rollback process.


</details>

# **6. What interviewers expect from a senior developer**

For these 21 questions, interviewers generally look for five things:

| Skill                 | What you should demonstrate                      |
| --------------------- | ------------------------------------------------ |
| Architecture thinking | You can design reusable and scalable systems     |
| Standardization       | You can establish common engineering practices   |
| Developer experience  | You can improve productivity across teams        |
| Operational thinking  | You consider deployment, monitoring and rollback |
| Trade-off analysis    | You understand when not to introduce complexity  |

## **7. Five questions I would prepare especially well**

If your interview preparation time is limited, prioritize these:

1. **Design System:** How do you create and maintain a shared component library across multiple React applications?
2. **Monorepo vs Micro-frontends:** When would you choose each architecture?
3. **CI/CD:** How do you enforce code quality across eight development teams?
4. **Module Federation:** How do you independently deploy and manage remote applications?
5. **Production Monitoring:** How do you identify application errors and monitor Web Vitals?

**My suggestion:** Practise answering each question in this sequence: architecture decision → implementation → tools → challenges → trade-offs. That demonstrates senior-level thinking rather than simply listing technologies.

We can also conduct a mock senior frontend architecture interview, one question at a time, with follow-up questions and feedback on your answers.

# **Top 5 Senior React Developer Architecture Questions – Interview Answers**

These five questions are important because they test your ability to make architecture decisions across multiple React applications and development teams.

I'll use a banking platform with Dashboard, Accounts, Payments and Investments applications as the example.

# **1. Design System: How do you create and maintain a shared component library across multiple React applications?**

High priority

**Interview-ready answer:**

I would create a centralized design system using React, TypeScript and Storybook, and publish reusable components through an internal npm package.

My approach would be:

1. **Design tokens:** Collaborate with designers to define colors, typography, spacing, breakpoints and themes.
2. **Reusable components:** Identify common components such as Button, Input, Modal, Dropdown and Table.
3. **Component library:** Develop a separate React + TypeScript package.
4. **Documentation:** Use Storybook to demonstrate component variants and usage.
5. **Publishing:** Publish the library to a private npm registry.
6. **Integration:** All React applications consume the same package.
7. **Version management:** Follow semantic versioning and backward-compatible releases.
8. **Governance:** Establish contribution guidelines, code reviews, testing and accessibility standards.

**Architecture:**

[How to Structure a Design System Monorepo - 2.2 | newline](https://images.openai.com/static-rsc-4/JziVIIy5XP7DfzG-K10XUwAWFgN8TPqgrfQ9-QfqP1kV_jdBwIW0XksHy_ILE_3RB70DBy7KN3L15vrUU1_aZs651Ir6-GWIUT2o0syWwSMEJKd0arQMalOjKMaf0-fQ3FMZMDo5I7Fyz-SC8xhP15S3kgkxRETLjT-GIX7qo_4?purpose=inline)

[newline.co](https://www.newline.co/courses/build-a-complete-company-design-system/how-to-structure-a-design-system-monorepo?utm_source=chatgpt.com)

**Example:**

```typescript
import { Button, Input, Modal } from "@company/ui";

function PaymentForm() {
  return (
    <>
      <Input label="Account Number" />
      <Button variant="primary">
        Submit Payment
      </Button>
    </>
  );
}
```

**How would you maintain it?**

- Unit tests using Jest and React Testing Library.
- Visual regression testing.
- Accessibility validation.
- Semantic versioning.
- Automated npm publishing through CI/CD.
- Deprecation and migration guidelines.
- Compatibility checks for consuming applications.

**Senior-level follow-up: What if a Button component API changes?**

I would introduce the new API while maintaining backward compatibility, deprecate the old prop, provide a migration guide and remove the old API only in a planned major release.

**Key point:** A design system is not just a component library. It includes design tokens, documentation, accessibility, governance and version management.

# **2. Monorepo vs Micro-frontends: When would you choose each architecture?**

High priority

**Interview-ready answer:**

I would choose the architecture based on team ownership, application complexity, release independence and operational requirements.

A monorepo is a repository management strategy, whereas micro-frontends are an application architecture approach. They can also be used together.

**Monorepo architecture:**

Multiple applications and shared packages exist in one repository.

```plaintext
banking-platform/
│
├── apps/
│   ├── dashboard/
│   ├── payments/
│   └── investments/
│
├── packages/
│   ├── ui-components/
│   ├── shared-utils/
│   └── api-client/
│
└── package.json
```

Tools: Nx, Turborepo.

**Micro-frontend architecture:**

An application is divided into independently developed and potentially independently deployed frontend modules.

```plaintext
             Banking Shell
                  |
       +----------+----------+
       |          |          |
   Accounts    Payments   Investments
    Remote      Remote      Remote
       |          |          |
       +----------+----------+
                  |
             Backend APIs
```

**Comparison:**

| Criteria            | Monorepo                             | Micro-frontends                      |
| ------------------- | ------------------------------------ | ------------------------------------ |
| Code sharing        | Easy                                 | Requires integration strategy        |
| Repository          | Single                               | Can be multiple                      |
| Deployment          | Can be independent                   | Designed for independent deployment  |
| Team ownership      | Shared repository                    | Strong feature ownership             |
| Runtime composition | Not inherent                         | Supported                            |
| Complexity          | Moderate                             | Higher                               |
| Best suited for     | Related applications and shared code | Independent teams and release cycles |

**When would I choose a monorepo?**

Suppose five teams maintain related React applications and share UI components, TypeScript types and utilities.

I would choose Nx or Turborepo because it provides shared tooling, dependency management, affected-project builds and easier refactoring.

**When would I choose micro-frontends?**

Suppose Payments and Investments have separate teams, release cycles and deployment requirements.

I would consider Module Federation so Payments can deploy independently without rebuilding the entire Dashboard.

**My architectural preference:** Start with a modular React application or monorepo. Introduce micro-frontends only when the benefits of independent deployment and team autonomy justify the additional complexity.

# **3. CI/CD: How do you enforce code quality across eight development teams?**

High priority

**Interview-ready answer:**

I would establish centralized code quality standards and enforce them through reusable CI/CD pipelines.

I would not depend only on local Git hooks because developers can bypass them.

**Step 1: Standardize configurations**

Create shared packages:

```plaintext
@company/eslint-config
@company/prettier-config
@company/tsconfig
```

All eight teams consume these configurations.

**Step 2: Local developer checks**

Use:

- Husky for Git hooks.
- lint-staged for checking staged files.
- ESLint for code quality.
- Prettier for formatting.
- TypeScript for type safety.

**Step 3: CI/CD pipeline**

**Developer creates Pull Request**

**Install dependencies**

ESLint

Prettier

TypeScript

Unit Tests

Integration Tests

Security Scan

**Required status checks**

Pass

**Merge allowed**

Example commands:

```bash
npx eslint src/
npx prettier --check .
npx tsc --noEmit
npm test -- --run
npm run build
```

**Step 4: Branch protection**

Configure GitHub or Bitbucket:

- Require pull requests.
- Require successful CI checks.
- Require code reviews.
- Restrict direct pushes.
- Prevent merging when required checks fail.

**Step 5: Reusable pipeline templates**

Instead of maintaining eight separate pipeline implementations, create reusable pipeline templates with common stages and project-specific configuration.

**Senior-level follow-up: What if a developer bypasses Husky?**

It doesn't matter because CI runs the checks independently. Branch protection blocks the merge when required checks fail.

**Key point:** Local hooks provide early feedback; CI/CD and branch protection enforce organizational standards.

# **4. Module Federation: How do you independently deploy and manage remote applications?**

High priority

**Interview-ready answer:**

I would use Webpack 5 Module Federation to allow independently built React applications to expose and consume modules at runtime.

For example:

- Dashboard is the host application.
- Payments is a remote application.
- Accounts is another remote application.

**Architecture:**

[Webpack Module Federation: Clearly Explained With a Simple Example | by Lovepreet Singh | Frontend For Everyone | Medium](https://images.openai.com/static-rsc-4/YlFqlQkHU28Sit7DqegEIP62eOJW5cHbNlo5Uvg8jQbKcNTSbaxtZquRXaM52hfac-fri-zT2FUtt5bq8-KHInFiGXYb1bC1Hr623bf672510Tn4sKNOLkFMoCQ4wQhomElPYBwZQdTqxIVvQ9CsgMF-t8nu8hACcqggaTKrTsA?purpose=inline)

[medium.com](https://medium.com/frontend-for-everyone/module-federation-clearly-explained-with-a-simple-example-5aa761bfef8c?utm_source=chatgpt.com)

**Step 1: Configure Payments as a remote**

```javascript
new ModuleFederationPlugin({
  name: "payments",
  filename: "remoteEntry.js",

  exposes: {
    "./PaymentsApp": "./src/App"
  },

  shared: {
    react: {
      singleton: true,
      requiredVersion: "^18.0.0"
    },
    "react-dom": {
      singleton: true,
      requiredVersion: "^18.0.0"
    }
  }
});
```

**Step 2: Configure Dashboard as host**

```javascript
new ModuleFederationPlugin({
  name: "dashboard",

  remotes: {
    payments:
      "payments@https://cdn.company.com/payments/remoteEntry.js"
  },

  shared: {
    react: {
      singleton: true,
      requiredVersion: "^18.0.0"
    },
    "react-dom": {
      singleton: true,
      requiredVersion: "^18.0.0"
    }
  }
});
```

**Step 3: Load remote application**

```typescript
const PaymentsApp = React.lazy(
  () => import("payments/PaymentsApp")
);

function App() {
  return (
    <React.Suspense fallback={<div>Loading Payments...</div>}>
      <PaymentsApp />
    </React.Suspense>
  );
}
```

**How does independent deployment work?**

1. Payments team develops and tests its application.
2. Its CI pipeline builds the remote application.
3. Assets are uploaded to a CDN using versioned paths.
4. The remote entry point is published.
5. Dashboard loads the remote at runtime.
6. Payments can release compatible changes without rebuilding Dashboard.

For stronger control, I would use a runtime manifest to select the remote version.

Example:

```json
{
  "payments": "https://cdn.company.com/payments/v2/remoteEntry.js"
}
```

A dynamic remote loader must be implemented to consume this manifest.

**How would you handle failures?**

- React Suspense for loading states.
- Error Boundaries for rendering and lazy-import errors.
- Bounded retries and timeouts for remote loading.
- Monitoring for remote loading failures.
- Versioned immutable assets.
- Rollback to the previous stable remote.

**Important:** I would define clear contracts between host and remote applications, manage shared dependencies carefully and avoid sharing unnecessary global state.

# **5. Production Monitoring: How do you identify application errors and monitor Web Vitals?**

High priority

**Interview-ready answer:**

I would implement centralized production monitoring using Sentry for JavaScript errors and Real User Monitoring for Core Web Vitals.

### **A. Error monitoring**

Every application should report errors with useful metadata.

Example:

```typescript
Sentry.init({
  dsn: process.env.REACT_APP_SENTRY_DSN,
  environment: "production",
  release: "payments@2.1.0"
});
```

For multiple applications, I would capture:

```typescript
{
  application: "payments",
  release: "2.1.0",
  shellVersion: "1.8.0",
  route: "/payments/transfer",
  environment: "production"
}
```

**How would I investigate an error?**

1. Open Sentry.
2. Identify the error message.
3. Check the affected application and release.
4. Inspect the stack trace.
5. Use source maps to identify the original source file.
6. Correlate the error with the deployment timeline.
7. Fix or roll back the affected release.

### **B. Core Web Vitals monitoring**

The three important Core Web Vitals are:

| Metric | Meaning                    | Good threshold |
| ------ | -------------------------- | -------------- |
| LCP    | Loading performance        | ≤ 2.5 sec      |
| INP    | Interaction responsiveness | ≤ 200 ms       |
| CLS    | Visual stability           | ≤ 0.1          |

These are assessed at the 75th percentile of real-user measurements.

**Implementation using web-vitals:**

```bash
npm install web-vitals
```

```typescript
import {
  onLCP,
  onINP,
  onCLS
} from "web-vitals";

function sendMetric(metric: any) {
  fetch("/api/analytics/web-vitals", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name: metric.name,
      value: metric.value,
      rating: metric.rating,
      application: "payments",
      release: "2.1.0"
    }),
    keepalive: true
  });
}

onLCP(sendMetric);
onINP(sendMetric);
onCLS(sendMetric);
```

In production, I would also handle telemetry batching, failures and privacy requirements.

### **C. How would I improve performance?**

| Problem      | Possible improvement                                      |
| ------------ | --------------------------------------------------------- |
| Poor LCP     | Optimize critical resources and reduce initial JavaScript |
| Poor INP     | Reduce long tasks and unnecessary re-renders              |
| High CLS     | Reserve space for images and remote components            |
| Large bundle | Lazy loading, tree shaking and code splitting             |
| Slow API     | Caching, pagination and backend optimization              |

**Tools I would use:**

- Sentry – error monitoring.
- Lighthouse – performance audits.
- Chrome DevTools – Network Waterfall.
- React Profiler – component rendering.
- `web-vitals` – real-user performance measurements.

**Senior-level point:** I would monitor performance by application, route, release version, device and browser. I would compare production metrics before and after deployments rather than relying only on Lighthouse scores.

# **Final interview revision sheet**

| Question                    | Must-mention concepts                                                  |
| --------------------------- | ---------------------------------------------------------------------- |
| Design System               | React + TypeScript, Storybook, npm, design tokens, semantic versioning |
| Monorepo vs Micro-frontends | Nx, Turborepo, independent deployment, team ownership                  |
| CI/CD                       | ESLint, Prettier, Husky, automated tests, branch protection            |
| Module Federation           | Host, remote, remoteEntry, shared dependencies, runtime loading        |
| Production Monitoring       | Sentry, source maps, LCP, INP, CLS, RUM                                |

## **Test your senior-level understanding**

Let's check whether you can apply these concepts to a real-world architecture decision.

**Architecture knowledge check**

0/5 answered

**1. Five React applications share components but do not need independent deployment. What would you initially prefer?**

Module Federation

Monorepo with shared UI package

Five separate design systems

**2. A developer bypasses Husky and commits failing code. What actually prevents the merge?**

Prettier

Husky

Required CI checks and branch protection

**3. A Payments remote fails to load. What should happen?**

The entire Dashboard crashes

Only the Payments area shows a fallback/error state

The browser automatically retries forever

**4. Which metric measures visual stability?**

LCP

INP

CLS

**5. You need to change a shared Button API without immediately breaking five applications. What is the best approach?**

Immediately remove the old prop

Support both APIs temporarily and deprecate the old one

Force all applications to upgrade on the same day

Submit answers
