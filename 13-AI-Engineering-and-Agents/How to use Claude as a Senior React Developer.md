# **How to use Claude as a Senior React Developer**

The best way to use Claude is to treat it as a **junior developer, coding assistant, reviewer, and debugging partner**, while you take responsibility for architecture, technical decisions, security, and code quality.

For senior React development, I recommend learning both:

- **Claude Chat** – architecture discussions, React concepts, code reviews, debugging explanations, and technical research.
- **Claude Code** – working directly with your project repository, editing files, running tests, debugging, and refactoring.

Claude Code can inspect a repository, modify files, execute commands, and help with testing and pull requests.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://support.claude.com&sz=32)

Claude Help Center+1

[Claude Code – Official product](https://claude.com/product/claude-code?utm_source=chatgpt.com) · [Anthropic's Claude Code best practices](https://www.anthropic.com/research/claude-code-best-practices?utm_source=chatgpt.com)

## **1. Understand the senior developer workflow**

Don't simply ask Claude:

> Build me a React dashboard.

Instead, follow this workflow:

**1. Explore**

Understand existing architecture and dependencies.

**2. Plan**

Define architecture, requirements and trade-offs.

**3. Implement**

Develop small, reviewable changes.

**4. Verify**

Run tests, lint, type checks and builds.

**5. Review and deliver**

Inspect the diff, assess risks and prepare the PR.

This Explore → Plan → Code → Commit approach is also recommended in Anthropic's developer guidance.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://www.anthropic.com&sz=32)

Anthropic+1

## **2. Give Claude project-level instructions**

For Claude Code, create a `CLAUDE.md` file in your React project root.

This file gives Claude persistent project context and coding conventions.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://claude.com&sz=32)

Claude by Anthropic+1

Example:

```markdown
# CLAUDE.md

## Project overview

- React + TypeScript application
- Vite for development and builds
- React Router for routing
- Redux Toolkit for global state where appropriate
- TanStack Query for server state
- Vitest and React Testing Library for unit tests
- Playwright for end-to-end tests

## Architecture

- Organize code by business feature.
- Keep components, hooks, services and types separated.
- Keep API calls outside presentation components.
- Prefer reusable components when reuse is justified.
- Avoid unnecessary global state.
- Use lazy loading for appropriate routes and large features.

## React standards

- Use functional components and modern React hooks.
- Never mutate state directly.
- Use stable keys for dynamic lists.
- Follow Rules of Hooks.
- Handle loading, error, empty and success states.
- Clean up subscriptions, timers and event listeners.
- Prevent stale asynchronous responses.
- Consider accessibility in every interactive component.

## TypeScript standards

- Avoid `any`.
- Prefer explicit types for public APIs.
- Validate external API data at runtime.
- Use discriminated unions for complex UI states.

## Performance

- Measure before optimizing.
- Avoid unnecessary memoization.
- Use virtualization for genuinely large lists.
- Avoid unnecessary rerenders.
- Consider bundle size and route-level splitting.

## Security

- Never expose secrets in frontend code.
- Never trust client-side authorization.
- Validate external data.
- Avoid unsafe HTML insertion.
- Do not log sensitive user information.

## Required verification

After changes:

1. Run relevant tests.
2. Run TypeScript checks.
3. Run lint.
4. Run production build.
5. Report commands and actual results.
6. Explain any remaining failures.

## Development workflow

- Inspect existing code before modifying it.
- Propose a plan before large changes.
- Make small, focused changes.
- Do not modify unrelated files.
- Do not remove tests just to make a build pass.
- Explain architectural trade-offs.
- Ask before destructive or externally visible actions.
```

You can adapt these instructions to the actual dependencies and scripts in your repository. Don't tell Claude to use Redux Toolkit or TanStack Query if your project doesn't use them.

## **3. The 10 most useful Claude prompts for a senior React developer**

These are reusable prompts for day-to-day engineering.

### **Prompt 1: Understand an existing React codebase**

Use this before working on an unfamiliar application.

```plaintext

Act as a senior React architect.

Analyze this React repository.

Do not modify any files.

Explain:

1. Application architecture.
2. Folder structure.
3. Component hierarchy.
4. State management strategy.
5. API integration approach.
6. Routing architecture.
7. Authentication and authorization.
8. Error handling.
9. Performance bottlenecks.
10. Testing strategy.

Identify architectural risks and recommend improvements.

For every observation, mention the relevant file and explain why it matters.

```

### **Prompt 2: Design a feature before implementation**

```plaintext

Act as a senior React developer.

I need to implement a transaction dashboard.

Requirements:
- 50,000 transactions.
- Search, sorting and filtering.
- Server-side pagination.
- Live WebSocket updates.
- Loading, empty and error states.
- Responsive design.

Before writing code:

1. Propose the component architecture.
2. Define state ownership.
3. Design API contracts.
4. Explain caching strategy.
5. Explain virtualization.
6. Identify race conditions.
7. Consider accessibility.
8. Identify performance risks.

Compare at least two approaches and recommend one.

Do not implement anything until I approve the architecture.

```

### **Prompt 3: Implement a feature**

```plaintext

Implement the approved feature in my existing React application.

Requirements:

- Follow the current project conventions.
- Reuse existing components and utilities.
- Use TypeScript.
- Keep components maintainable.
- Handle loading, error, empty and success states.
- Handle API cancellation and stale responses.
- Include accessible interactions.
- Add unit and integration tests.

Before editing, identify the files that need to change.

After implementation:
- Run relevant tests.
- Run TypeScript checks.
- Run lint.
- Run the production build.
- Summarize changed files and verification results.

Do not claim tests passed unless you actually ran them.

```

### **Prompt 4: Debug a production issue**

```plaintext

Act as a senior React debugging engineer.

Investigate this production issue:

[Describe the issue or paste the error]

Do not immediately rewrite the component.

First:

1. Reproduce the issue if possible.
2. Identify the execution path.
3. Find the root cause.
4. Check React lifecycle and state updates.
5. Check asynchronous race conditions.
6. Check API behavior.
7. Check cleanup and memory leaks.

Then propose the smallest safe fix.

Add a regression test that fails before the fix and passes afterward.

```

### **Prompt 5: Optimize React performance**

```plaintext

Perform a senior-level performance review of this React feature.

Inspect:

1. Unnecessary rerenders.
2. Expensive computations.
3. Large list rendering.
4. Bundle size.
5. Dynamic imports.
6. Suspense boundaries.
7. API request duplication.
8. Cache invalidation.
9. WebSocket update frequency.
10. Main-thread blocking.

For every issue:
- Explain the root cause.
- Estimate its impact.
- Recommend a fix.
- Identify possible trade-offs.
- Explain how to measure improvement.

Do not add memoization without evidence.

```

### **Prompt 6: Senior-level code review**

```plaintext

Review this React pull request as a senior frontend engineer.

Review for:

- Correctness.
- React best practices.
- TypeScript safety.
- Accessibility.
- Performance.
- Security.
- API handling.
- Race conditions.
- Memory leaks.
- Test coverage.
- Maintainability.

Classify findings:

P0: Critical
P1: High
P2: Medium
P3: Low

For each finding, provide:
1. File and relevant code.
2. Why it is a problem.
3. Real-world failure scenario.
4. Recommended fix.
5. Regression test.

Do not report stylistic preferences as bugs.

```

### **Prompt 7: Refactor legacy React code**

```plaintext

Refactor this legacy React component.

Goals:
- Improve readability.
- Separate business logic from UI.
- Extract reusable hooks where justified.
- Improve TypeScript types.
- Remove duplicated logic.
- Preserve existing behavior.
- Preserve API contracts.
- Preserve accessibility.

Before refactoring:
1. Identify existing behavior.
2. Identify dependencies.
3. Identify potential regressions.
4. Propose an incremental migration plan.

Add tests to protect existing behavior.

Do not introduce unnecessary libraries.

```

### **Prompt 8: React security review**

```plaintext

Act as a frontend application security reviewer.

Review this React feature for:

1. XSS.
2. Unsafe HTML rendering.
3. Authentication mistakes.
4. Authorization assumptions.
5. Sensitive data exposure.
6. Insecure token handling.
7. Insecure API communication.
8. Dependency risks.
9. Client-side validation assumptions.
10. Untrusted URL handling.

Explain exploit conditions at a high level and recommend defensive fixes.

Remember: frontend checks are not substitutes for backend authorization.

```

### **Prompt 9: Testing strategy**

```plaintext

Design a complete testing strategy for this React feature.

Include:

- Component tests.
- Hook tests.
- API integration tests.
- State management tests.
- Accessibility tests.
- Error handling tests.
- Race condition tests.
- End-to-end tests.

Use the testing libraries already installed.

For every test, describe:
1. Scenario.
2. Expected behavior.
3. Failure condition.
4. Why the test matters.

Start with the highest-risk cases.

```

### **Prompt 10: Prepare for senior React interviews**

```plaintext

Act as a senior React interviewer.

Review this implementation and ask me scenario-based questions about:

1. Component architecture.
2. React rendering.
3. State management.
4. API integration.
5. Race conditions.
6. Performance.
7. Accessibility.
8. Security.
9. Testing.
10. Scalability.

Ask one question at a time.

Wait for my answer.

Evaluate my answer on:
- Technical correctness.
- Architectural reasoning.
- Edge cases.
- Trade-offs.
- Production experience.

Then provide a model senior-level answer.

```

## **4. Use Claude Code for actual development**

Claude Chat is useful for discussion. Claude Code is more useful when you want it to work directly inside a repository.

Official setup: [Claude Code](https://claude.com/product/claude-code?utm_source=chatgpt.com).

A typical terminal workflow:

```bash
# Open your existing React project
cd my-react-app

# Start Claude Code
claude
```

Then ask it to inspect the project:

```plaintext
Analyze this repository.

Read CLAUDE.md and inspect package.json.

Explain the architecture and available scripts.

Do not change files yet.
```

After reviewing its analysis:

```plaintext
Create an implementation plan for adding
a reusable data table with server-side pagination.

Do not write code yet.
```

Once you approve the plan:

```plaintext
Implement the approved data table.

Write tests first, then implement the feature.

Run the relevant tests and type checks.
Show me the final Git diff.
```

Claude Code supports repository exploration, implementation, testing, debugging and refactoring.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://support.claude.com&sz=32)

Claude Help Center+1

## **5. Use Claude as different engineering specialists**

You can ask Claude to review the same feature from different engineering perspectives.

**React Architect**

Component design, state ownership, routing, scalability.

**Performance Engineer**

Rerenders, profiling, virtualization, bundle optimization.

**Security Engineer**

XSS, authentication, authorization, API security.

**QA Engineer**

Unit, integration, E2E and regression testing.

**Code Reviewer**

Maintainability, correctness, edge cases and design trade-offs.

You can use separate Claude Code subagents for independent review tasks when the task benefits from parallel investigation. Keep the main implementation decisions under your control.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://claude.com&sz=32)

Claude by Anthropic+1

## **6. Practical example: Build a financial dashboard**

Here's how I would use Claude for a realistic senior React project.

[Modern Web App designs, themes, templates and downloadable graphic elements on Dribbble](https://images.openai.com/static-rsc-4/aX6W-_-T6mgvDiJiAchNPHqsX5xlLktojk90ZB4cqbMHTOTI1RO3PngVqcUgghR1v2smTtfq15QkhQbUT_DdTdzofG2bU0AKLBepTDSoszbb_unHdBtOxg5VSVGOl7GEtl8UDig6LxkMPmEY27W7Jq706NKh3xgal6y0YsHWDZg?purpose=inline)

[dribbble.com](https://dribbble.com/tags/modern-web-app?utm_source=chatgpt.com)

**Requirements:**

- 50,000 transactions.
- Search and filters.
- Sorting.
- Server-side pagination.
- Live WebSocket updates.
- Analytics charts.
- CSV export.
- Authentication.
- Responsive UI.

Instead of asking Claude to implement everything at once, break it into engineering tasks.

| Task         | What Claude should deliver               |
| ------------ | ---------------------------------------- |
| Architecture | Component tree and state ownership       |
| API design   | Endpoints, parameters and response types |
| Transactions | Paginated transaction table              |
| Performance  | Virtualization and profiling             |
| Real-time    | WebSocket update handling                |
| Analytics    | Lazy-loaded charts                       |
| Security     | Authorization and input validation       |
| Testing      | Unit and E2E coverage                    |
| Review       | Final architectural and code review      |

### **Example: WebSocket implementation prompt**

```plaintext
Implement live transaction updates in my React dashboard.

Requirements:
- WebSocket connection.
- Reconnection with exponential backoff and jitter.
- Handle duplicate events.
- Handle out-of-order events.
- Batch updates instead of rendering every message.
- Clean up subscriptions.
- Handle stale connections.
- Display connection status.
- Add tests.

Explain how you prevent an older WebSocket event
from overwriting newer transaction data.

Do not rewrite unrelated application code.
```

This is a much better task than simply saying "add WebSockets."

## **7. Important mistakes to avoid**

| Mistake                                   | Better approach                     |
| ----------------------------------------- | ----------------------------------- |
| Asking Claude to build everything at once | Break work into small features      |
| Accepting generated code blindly          | Review every meaningful diff        |
| Skipping tests                            | Require automated verification      |
| Giving vague requirements                 | Define acceptance criteria          |
| Adding libraries unnecessarily            | Reuse existing dependencies         |
| Allowing unrestricted commands            | Review permissions                  |
| Trusting generated architecture           | Evaluate trade-offs yourself        |
| Letting it rewrite unrelated files        | Keep changes scoped                 |
| Accepting invented API behavior           | Verify against actual API contracts |

Also:

- Don't paste production credentials or secrets into prompts.
- Don't allow unreviewed database migrations or destructive commands.
- Use Git branches and checkpoints.
- Never treat generated code as automatically secure.
- Verify the behavior in a real browser.

## **8. Your daily Claude workflow**

A practical routine:

1. **Understand the task**

   Ask Claude to inspect the relevant code and explain the current implementation.

2. **Discuss architecture**

   Compare alternatives and approve the design.

3. **Write tests**

   Define expected behavior and edge cases.

4. **Implement**

   Make small, focused code changes.

5. **Review**

   Ask Claude to identify defects and architectural risks.

6. **Verify**

   Run tests, lint, type checks and production build.

7. **Deliver**

   Review Git diff and prepare a meaningful commit or PR.

## **9. Official resources**

[image](https://www.google.com/s2/favicons?domain=https://claude.com&sz=32)

**Claude Code**

[Official Claude Code product and setup](https://claude.com/product/claude-code?utm_source=chatgpt.com)

[image](https://www.google.com/s2/favicons?domain=https://www.anthropic.com&sz=32)

**Anthropic developer guidance**

[Claude Code best practices](https://www.anthropic.com/research/claude-code-best-practices?utm_source=chatgpt.com)[CLAUDE.md, skills, hooks and subagents](https://claude.com/resources/articles/steering-claude-code-skills-hooks-rules-subagents-and-more?mibextid=UyTHkb&utm_source=chatgpt.com)[Common Claude Code developer use cases](https://support.claude.com/en/articles/14553517-claude-code-common-developer-use-cases?utm_source=chatgpt.com)

## **My recommendation**

Don't use Claude merely to generate React components. Use it to improve the entire engineering lifecycle: architecture, implementation, debugging, performance, security, testing and code review.

**One important rule:** You should be able to explain every architectural decision and every important piece of code that Claude produces. That is what makes you a stronger senior developer rather than simply a faster code generator.

For your next step, I recommend building a complete React + TypeScript application with Claude, using the Explore → Plan → Implement → Test → Review workflow.

# **Step-by-step: How to use Claude as a Senior React Developer**

Let's learn this practically, from setting up Claude to building, debugging, testing, and reviewing a complete React application.

We'll use one project throughout:

**Project: Financial Transaction Dashboard**

Features:

- React + TypeScript.
- Dashboard with analytics.
- 50,000 transactions.
- Search, filters and pagination.
- REST API integration.
- WebSocket live updates.
- Authentication.
- Performance optimization.
- Unit and E2E testing.

The goal is not just to get Claude to write code. The goal is to use Claude like an engineering assistant while you make the technical decisions.

## **Step 1. Understand the two ways to use Claude**

[Home](https://images.openai.com/static-rsc-4/gYlNccbPmRJKobSaMgeihIHF_fOeB3tyBQTsLPCeYIXE0NUINM4BRHgK_yhAAfTpGgshwfMsHCAgYxRBfXfM3YAY-ZZ3W5q1_Yk0I_XneYQGvrlqLyKv4Syfam4qWSbPzUNq2m_6Oom9Zdgm-sB8LrbIwCBXuxRGSA-4CZ8ElwU?purpose=inline)

**Claude Chat**

Start here

Discuss architecture, understand code, ask questions, review snippets and plan features.

[Open Claude](https://claude.ai/?utm_source=chatgpt.com)

[Claude Code in Production: 40% Productivity Increase on a Large Project - DEV Community](https://images.openai.com/static-rsc-4/2_fVAyjh2A7rIE9SxJrra2xCv4ZlpBBEPC9M4stzaB1bUAOTIGECnWZxuPRa23fPYhIVPWUS3do-g52ox0TQAMr429CjCkeQUgX_zMLlw-F0X8q0uJLyMxkzWozWi99IGc4f_p3ld6pg-HHL2mUqMtDP3nKHvvj6W4e0CiCoJTk?purpose=inline)

**Claude Code**

Work directly in your project files, edit code, run tests, and inspect Git changes.

[Claude Code documentation](https://code.claude.com/docs/en/overview?utm_source=chatgpt.com)

My suggestion: Start with Claude Chat to learn the workflow. Then use Claude Code to work on a real repository.

## **Step 2. Prepare your React project**

Open your terminal.

Create a React + TypeScript application:

```bash
npm create vite@latest financial-dashboard -- --template react-ts

cd financial-dashboard

npm install

npm run dev
```

Install commonly useful dependencies:

```bash
npm install react-router-dom
npm install @tanstack/react-query
npm install @reduxjs/toolkit react-redux
npm install zod
npm install lucide-react
```

Install development dependencies:

```bash
npm install -D vitest
npm install -D @testing-library/react
npm install -D @testing-library/jest-dom
npm install -D @testing-library/user-event
```

You now have a starter React project.

**Important:** These are possible choices, not mandatory libraries. For example, don't add Redux if local component state and server-state caching are enough.

## **Step 3. Ask Claude to understand the project**

Open Claude Chat and give it this prompt.

```plaintext

Act as a Senior React Developer.

I have an existing React + TypeScript application
created using Vite.

Analyze the project architecture.

I want you to inspect:

1. package.json
2. src folder
3. Existing components
4. Routing
5. State management
6. API integration
7. Styling approach
8. Testing setup

Explain:

- What currently exists?
- What is missing?
- Which architectural improvements are needed?
- Which dependencies are unnecessary?

Do not write or modify code yet.

Give me a structured architecture report.

```

**What should you expect?**

Claude should explain your existing code structure and identify missing pieces.

For example:

```plaintext
src/
  components/
  pages/
  hooks/
  services/
  types/
  App.tsx
  main.tsx
```

Your job is to check whether its observations match the actual repository. Don't accept assumptions about files it hasn't inspected.

## **Step 4. Ask Claude to design the architecture**

Now explain the application requirements.

```plaintext

Act as a Senior Frontend Architect.

Design a financial transaction dashboard.

Requirements:

1. Dashboard analytics.
2. 50,000 transactions.
3. Search transactions.
4. Filter by category and date.
5. Sorting.
6. Server-side pagination.
7. WebSocket live updates.
8. CSV export.
9. Authentication.
10. Responsive UI.

Technical stack:

- React
- TypeScript
- Vite
- React Router
- TanStack Query
- Redux Toolkit only where justified

Before implementation, provide:

1. Folder structure.
2. Component hierarchy.
3. State management architecture.
4. API architecture.
5. Routing design.
6. Performance strategy.
7. Error handling strategy.
8. Testing strategy.
9. Security considerations.

Compare alternatives and explain trade-offs.

Do not generate implementation code yet.

```

### **Example architecture Claude might propose**

```plaintext
src/
|
├── app/
│   ├── router.tsx
│   └── providers.tsx
|
├── features/
│   ├── dashboard/
│   ├── transactions/
│   ├── analytics/
│   └── authentication/
|
├── components/
│   ├── ui/
│   └── layout/
|
├── hooks/
├── services/
├── store/
├── types/
├── utils/
└── main.tsx
```

Review the design before asking Claude to implement it.

**Senior developer skill:** You decide the architecture. Claude helps you compare options and identify risks.

## **Step 5. Create project instructions using&#x20;**`CLAUDE.md`

This is one of the most useful practices when working with Claude Code.

Create a file named `CLAUDE.md` in your project root:

```plaintext
financial-dashboard/
│
├── CLAUDE.md
├── package.json
├── vite.config.ts
└── src/
```

Add these instructions:

```markdown
# Project Instructions

## Role

Act as a Senior React and TypeScript Engineer.

## Technology

- React
- TypeScript
- Vite
- React Router
- TanStack Query
- Redux Toolkit where justified
- Vitest
- React Testing Library

## Coding Standards

- Use functional components.
- Use custom hooks for reusable logic.
- Avoid unnecessary prop drilling.
- Avoid unnecessary global state.
- Avoid using any.
- Use strict TypeScript types.
- Keep API logic outside UI components.
- Follow React Hooks rules.

## Performance

- Avoid unnecessary rerenders.
- Use React Profiler before optimizing.
- Consider virtualization for large lists.
- Use lazy loading for appropriate routes.
- Avoid unnecessary useMemo and useCallback.

## API Handling

- Handle loading, success, error and empty states.
- Handle request cancellation.
- Prevent stale API responses.
- Handle retries carefully.
- Validate API responses.

## Security

- Never expose secrets.
- Never trust frontend authorization.
- Validate user input.
- Avoid unsafe HTML.
- Do not log sensitive data.

## Testing

- Write unit tests.
- Write integration tests.
- Write regression tests.
- Run TypeScript checks.
- Run lint.
- Run production build.

## Workflow

1. Inspect before modifying.
2. Explain the proposed approach.
3. Make focused changes.
4. Don't rewrite unrelated files.
5. Run actual verification commands.
6. Report failures honestly.
7. Explain important technical decisions.
```

Now Claude Code has persistent project-specific instructions to consult.

You can update this file whenever your project conventions change.

## **Step 6. Ask Claude to implement one feature at a time**

This is where many developers make a mistake.

Don't ask:

> Build the entire financial dashboard with all features.

That creates a large change that is difficult to review and debug.

Instead, break it into small tasks.

### **First feature: Dashboard layout**

```plaintext

Implement the dashboard layout.

Requirements:

- Sidebar navigation.
- Header.
- Breadcrumbs.
- Main content area.
- Responsive layout.
- Dark mode.
- Accessible navigation.

Create reusable components.

Use the existing project architecture.

Before editing:
1. Identify files to create or modify.
2. Explain the component hierarchy.
3. Explain state ownership.

After implementation:
1. Run the build.
2. Run tests.
3. Show changed files.

```

### **Second feature: Transaction table**

```plaintext

Implement a reusable transaction table.

Requirements:

- Display transaction ID.
- Customer name.
- Category.
- Amount.
- Date.
- Status.
- Sorting.
- Search.
- Pagination.
- Loading state.
- Error state.
- Empty state.

Use TypeScript interfaces.

Keep the table reusable.

Do not implement all 50,000 records as DOM elements.

Use server-side pagination.

Add tests for sorting, filtering and pagination.

```

### **Third feature: API integration**

```plaintext

Integrate the transaction API.

Example endpoint:

GET /api/transactions?page=1&limit=20&search=food

Requirements:

- Use TanStack Query.
- Handle loading and errors.
- Handle empty responses.
- Support cancellation when appropriate.
- Prevent stale results from appearing.
- Handle HTTP 400, 401, 403, 404 and 500.
- Validate external response data using Zod.
- Keep API logic in a service layer.

Add tests for API failures and successful responses.

```

**Your responsibility after every feature:** Run the application and verify that the feature works. Don't move to the next feature simply because Claude says implementation is complete.

## **Step 7. Use Claude to debug errors**

Suppose the transaction search has a bug:

- User searches for `react`.
- Immediately changes the search to `redux`.
- The older `react` API request finishes last.
- The UI incorrectly shows the `react` results.

This is an asynchronous race condition.

Give Claude this prompt:

```plaintext

Act as a Senior React Debugging Engineer.

I have an autocomplete search race condition.

Scenario:

1. User types "react".
2. API request A starts.
3. User changes the search to "redux".
4. API request B starts.
5. Request B finishes first.
6. Request A finishes afterward.
7. Old results overwrite the latest results.

Investigate the existing implementation.

Explain:
- Root cause.
- Why this happens.
- Whether AbortController is appropriate.
- How to handle stale responses.
- How to test this scenario.

Implement the smallest safe fix.
Add a regression test.

```

Claude should investigate the actual implementation and recommend an appropriate fix.

A typical approach uses request cancellation and a query key that includes the search term.

## **Step 8. Ask Claude to optimize performance**

Once your dashboard works, ask Claude to perform a performance audit.

```plaintext

Act as a Senior React Performance Engineer.

Review my transaction dashboard.

The application handles 50,000 transactions.

Investigate:

1. Unnecessary component rerenders.
2. Large DOM rendering.
3. Expensive filtering.
4. Sorting performance.
5. API request duplication.
6. React state updates.
7. WebSocket event frequency.
8. Bundle size.
9. Lazy loading.
10. Memory leaks.

For each issue:

- Identify the actual bottleneck.
- Explain the cause.
- Recommend a solution.
- Explain the trade-offs.
- Suggest how to measure improvement.

Use React Profiler where appropriate.

Do not add memoization without evidence.

```

Expected topics you should understand:

| Problem                     | Possible solution                             |
| --------------------------- | --------------------------------------------- |
| 50,000 DOM rows             | Virtualization                                |
| Expensive filtering         | Server-side filtering or measured memoization |
| Too many API requests       | Debouncing and caching                        |
| Duplicate requests          | Query deduplication                           |
| Large initial bundle        | Route-level code splitting                    |
| Excessive WebSocket updates | Batching                                      |
| Stale requests              | Cancellation and request identity             |

## **Step 9. Ask Claude to review your code like a senior engineer**

This is especially useful before creating a pull request.

```plaintext

Perform a strict senior-level code review.

Review the current Git diff.

Check:

1. Functional correctness.
2. React best practices.
3. TypeScript safety.
4. Performance.
5. Accessibility.
6. Security.
7. API error handling.
8. Race conditions.
9. Memory leaks.
10. Test coverage.

For every issue, report:

- Severity.
- File and location.
- Problem.
- Real-world scenario.
- Recommended fix.
- Regression test.

Do not report subjective style preferences as critical bugs.

Do not modify files during this review.

```

Ask Claude to review the changes, but independently inspect the diff and validate every important finding.

## **Step 10. Ask Claude to write tests**

For the transaction table:

```plaintext

Act as a Senior React Test Engineer.

Create tests for the transaction table.

Cover:

1. Initial loading.
2. Successful API response.
3. Empty response.
4. API failure.
5. Search.
6. Sorting.
7. Pagination.
8. Invalid API response.
9. Rapid search changes.
10. Component unmount during request.

Use the testing libraries already installed.

Use realistic mock data.

Avoid testing implementation details.

Run the tests and report the actual results.

```

Useful testing commands:

```bash
npx vitest run
npx tsc --noEmit
npm run build
```

Add linting if configured:

```bash
npm run lint
```

## **Step 11. Install and start Claude Code on your Mac**

Since you're using macOS, follow these steps.

**1. Open Terminal**

Open Spotlight with `Command + Space`, type `Terminal`, and press Enter.

**2. Install Claude Code**

Run the official installation command:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

This is Anthropic's currently documented native installation method for macOS.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://code.claude.com&sz=32)

Claude Code Docs+1

**3. Verify installation**

```bash
claude --version
```

**4. Open your React project**

```bash
cd financial-dashboard
```

**5. Start Claude Code**

```bash
claude
```

Follow the sign-in instructions. Claude Code requires an eligible Claude subscription or supported API-provider account.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://code.claude.com&sz=32)

Claude Code Docs+1

**6. Ask Claude to inspect your project**

```plaintext
Read CLAUDE.md.

Explore this React project.

Explain its architecture and available npm scripts.

Do not modify any files.

Identify the first feature that should be implemented.
```

Claude Code can inspect project files, use terminal commands, edit code, and run project checks.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://code.claude.com&sz=32)

Claude Code Docs+1

Official guide: [Claude Code installation and quickstart](https://code.claude.com/docs/en/quickstart?utm_campaignId=15542657&utm_source=chatgpt.com).

## **Step 12. Learn the important Claude Code commands**

These are useful commands to learn:

| Command            | Purpose                            |
| ------------------ | ---------------------------------- |
| `claude`           | Start a session                    |
| `claude --version` | Check installed version            |
| `claude doctor`    | Diagnose installation              |
| `/help`            | See available commands             |
| `/clear`           | Clear current conversation context |
| `/compact`         | Compact conversation context       |
| `/resume`          | Resume a previous session          |
| `/config`          | Configure preferences              |
| `/status`          | Inspect current session status     |

Available commands can vary by Claude Code version. See the [official settings and commands documentation](https://code.claude.com/docs/en/settings?_rsc=vr6dg&utm_source=chatgpt.com).

### **Important: Work safely**

Before allowing Claude to change your project:

```bash
git status
git checkout -b feature/claude-dashboard
```

Review proposed file changes and terminal commands before approving them. Avoid granting unrestricted permissions just to make development faster.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://code.claude.com&sz=32)

Claude Code Docs+1

## **Step 13. Use Git to control every change**

After Claude completes a feature:

```bash
git status

git diff

npm run build

npx tsc --noEmit

npx vitest run
```

If everything is correct:

```bash
git add .

git commit -m "feat: implement transaction dashboard"
```

This gives you a reviewable history and a way to recover from unwanted changes.

## **Step 14. Your first real development session**

Follow this exact sequence when you start Claude Code in your project.

**First-session checklist**

Recommended order

Progress

**0/11**

Create the React + TypeScript project

Create CLAUDE.md

Initialize Git and create a feature branch

Start Claude Code

Ask Claude to inspect the project

Ask Claude to propose architecture

Review and approve the plan

Implement the dashboard layout

Run tests and TypeScript checks

Inspect the Git diff

Commit the completed feature

## **Step 15. How to become better at using Claude**

Don't just ask Claude to implement features. Practice these five activities regularly:

1. **Architecture:** Ask why one design is better than another.
2. **Implementation:** Give clear requirements and acceptance criteria.
3. **Debugging:** Ask for root-cause analysis before accepting a fix.
4. **Code review:** Ask for production risks and edge cases.
5. **Interview preparation:** Ask Claude to challenge your technical decisions.

For example, after implementing the transaction table, ask:

```plaintext
Interview me about the architecture of this feature.

Ask one question at a time.

Focus on:
- Why I chose this state management approach.
- How I handle 50,000 records.
- How I prevent stale API responses.
- How I handle WebSocket updates.
- How I test performance.
- What happens when the API fails.

Evaluate my answers as a senior React interviewer.
```

**My recommendation:** Don't try to learn every Claude feature at once. First become comfortable with repository analysis, planning, implementation, testing and Git review. Then explore advanced features such as MCP, subagents, hooks and automated workflows.

The official documentation is your reference: [Claude Code overview](https://code.claude.com/docs/en/overview?_rsc=1w3nc&utm_source=chatgpt.com).
