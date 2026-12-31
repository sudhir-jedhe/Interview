# **How to train Claude to use fewer tokens and produce better React code**

What you're describing is called **Context Engineering + Prompt Optimization + Verification**.

The objective is to configure Claude so that, during development, it:

1. Understands your React project without repeatedly reading everything.
2. Follows your coding standards.
3. Gives concise, relevant answers.
4. Changes only the necessary files.
5. Checks its own implementation.
6. Runs tests and TypeScript validation.
7. Fixes failures and validates again.
8. Reports only verified results.

You don't need to train a new AI model. You need to give Claude a well-designed set of project instructions, reusable workflows and validation rules.

I'll show you how to set this up in a React + TypeScript project.

## **1. Understand the token optimization strategy**

Think of Claude's context as a limited engineering workspace.

## **Your optimized Claude workflow**

**Project instructions**

CLAUDE.md: concise rules and architecture

**Relevant context only**

Read only files related to the current task

**Focused implementation**

Small changes, no unrelated refactoring

**Automatic validation**

Lint → TypeScript → Tests → Build

**Verified response**

Short summary, actual test results, remaining risks

The most important principle:

**Don't make Claude read more. Make it read the right information.**

## **2. Create a concise CLAUDE.md**

Avoid putting your entire development documentation into `CLAUDE.md`.

Keep it focused on rules that apply to almost every task. Put detailed instructions in separate files or reusable skills.

Example project structure:

```plaintext
financial-dashboard/
│
├── CLAUDE.md
│
├── .claude/
│   ├── rules/
│   │   ├── react.md
│   │   ├── typescript.md
│   │   ├── testing.md
│   │   └── security.md
│   │
│   └── skills/
│       ├── implement-feature/
│       │   └── SKILL.md
│       ├── code-review/
│       │   └── SKILL.md
│       └── validate/
│           └── SKILL.md
│
├── src/
├── tests/
└── package.json
```

Start with this root file:

```markdown
# CLAUDE.md

## Project

React + TypeScript + Vite.

## Commands

- Dev: npm run dev
- Build: npm run build
- Typecheck: npm run typecheck
- Lint: npm run lint
- Tests: npm run test

## Architecture

- Feature-based organization.
- API logic belongs in services.
- Server state: TanStack Query.
- Local UI state: React state.
- Use Redux only for justified shared client state.

## React rules

- Functional components and hooks.
- No direct state mutation.
- Stable keys for dynamic lists.
- Handle loading, error and empty states.
- Clean up subscriptions and event listeners.
- Prevent stale asynchronous updates.

## TypeScript rules

- Avoid any.
- Type public interfaces.
- Validate untrusted API data.
- Avoid unnecessary type assertions.

## Workflow

- Inspect relevant files before editing.
- Make the smallest complete change.
- Don't modify unrelated files.
- Add or update regression tests.
- Run applicable validation commands.
- Report actual results and unresolved issues.
- Never claim an unrun check passed.
```

Why keep it short?

Claude reads project instructions repeatedly. A large always-loaded document wastes context and can bury important rules. Anthropic recommends keeping `CLAUDE.md` under 200 lines and moving task-specific guidance into skills.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://code.claude.com&sz=32)

Claude Code Docs+1

## **3. Separate instructions by purpose**

Don't put every React rule into the root file.

Use `.claude/rules/` for relevant coding rules.

For example, create `.claude/rules/react.md`:

```markdown
---
paths:
  - "src/**/*.tsx"
  - "src/**/*.ts"
---

# React rules

- Keep components focused.
- Keep API requests outside presentation components.
- Follow Rules of Hooks.
- Avoid unnecessary effects.
- Clean up subscriptions.
- Use stable keys.
- Handle async cancellation and stale results.
- Add tests for important behavior.
```

Create `.claude/rules/testing.md`:

```markdown
---
paths:
  - "src/**/*.test.ts"
  - "src/**/*.test.tsx"
  - "tests/**/*"
---

# Testing rules

- Test observable behavior.
- Cover success and failure states.
- Cover empty and loading states.
- Test important edge cases.
- Test stale API responses.
- Avoid testing internal implementation details.
```

The `paths` frontmatter lets Claude apply these rules when working with matching files, rather than making every rule relevant to every task.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://code.claude.com&sz=32)

Claude Code Docs+1

## **4. Create reusable skills instead of repeatedly writing long prompts**

This is one of the best ways to reduce repeated prompting.

A skill is a reusable development workflow. Claude can load it when needed or you can invoke it explicitly.

Create:

```plaintext
.claude/
└── skills/
    ├── implement-feature/
    │   └── SKILL.md
    ├── validate/
    │   └── SKILL.md
    └── review/
        └── SKILL.md
```

### **Skill A: Implement a feature**

File: `.claude/skills/implement-feature/SKILL.md`

```markdown
---
name: implement-feature
description: Implement a focused React feature with tests and minimal changes.
---

# Implement Feature

1. Inspect only relevant files.
2. Identify existing patterns to reuse.
3. Confirm requirements and acceptance criteria.
4. List files to change.
5. Implement the smallest complete solution.
6. Add or update tests.
7. Run relevant checks.
8. Inspect the final diff.

Rules:

- Do not rewrite unrelated files.
- Do not add dependencies without justification.
- Do not duplicate existing utilities.
- Do not invent API contracts.
- Preserve existing behavior unless requirements say otherwise.

Final response:

- What changed.
- Files changed.
- Tests and checks actually run.
- Failures and remaining risks.
```

### **Skill B: Validate the implementation**

File: `.claude/skills/validate/SKILL.md`

```markdown
---
name: validate
description: Validate React and TypeScript changes and fix verified issues.
---

# Validation Workflow

Run the project's available checks:

1. TypeScript typecheck.
2. ESLint.
3. Relevant unit tests.
4. Relevant integration tests.
5. Production build.

For each failure:

- Identify the root cause.
- Fix only related code.
- Rerun the failed check.
- Rerun relevant regression tests.

After successful checks:

- Inspect git diff.
- Check for unrelated modifications.
- Check for accidental debug code.
- Report exact commands and results.

Never claim an unexecuted check passed.
```

### **Skill C: Senior code review**

File: `.claude/skills/review/SKILL.md`

```markdown
---
name: review
description: Review React changes for production risks without modifying files.
---

# Senior React Review

Review the current changes for:

1. Functional bugs.
2. Incorrect state updates.
3. Race conditions.
4. Memory leaks.
5. TypeScript errors.
6. Accessibility.
7. Security.
8. Performance.
9. Missing tests.

Prioritize findings:

P0: Critical
P1: High
P2: Medium
P3: Low

For every finding provide:

- File and location.
- Actual problem.
- Failure scenario.
- Recommended fix.

Do not modify files during review.
Do not report speculative issues as confirmed bugs.
```

Now your development prompts become much shorter:

```plaintext
/implement-feature Add transaction search with debounce.

/validate

/review
```

The skill files contain the repeatable procedures, so you don't need to paste the entire checklist every time. Skills load their full instructions when used, rather than always loading the complete body into the conversation.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://code.claude.com&sz=32)

Claude Code Docs+1

## **5. Configure Claude to give shorter answers**

You want Claude to explain only what is necessary, rather than generating a long explanation for every change.

Use this instruction in `CLAUDE.md`:

```markdown
## Response format

Default response:

- Be concise.
- Avoid repeating requirements.
- Avoid explaining obvious code.
- Show only relevant code.
- Explain important trade-offs briefly.

After implementation, report:

1. Summary.
2. Files changed.
3. Validation results.
4. Remaining issues.

Provide detailed explanations only when requested.
```

Claude Code also provides output styles, including a Concise style. You can use an output style for response length and tone, while keeping project rules in `CLAUDE.md`.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://code.claude.com&sz=32)

Claude Code Docs+1

## **6. Optimize context and token usage**

These commands are particularly useful:

| Command    | When to use                             |
| ---------- | --------------------------------------- |
| `/context` | See what is consuming context           |
| `/compact` | Summarize conversation and free context |
| `/clear`   | Start a fresh task                      |
| `/resume`  | Continue a previous session             |
| `/doctor`  | Check configuration and setup           |

Official reference: [Claude Code context management](https://code.claude.com/docs/en/how-claude-code-works?_rsc=1tg4o&utm_source=chatgpt.com).

### **Practical rules**

**Rule 1: Don't ask Claude to reread the entire project.**

Instead of:

```plaintext
Analyze my entire application before fixing this button.
```

Use:

```plaintext
Inspect the button component and its direct dependencies.
Fix the accessibility issue.
```

**Rule 2: Avoid repeating information.**

Instead of pasting your architecture in every prompt:

```plaintext
Follow CLAUDE.md and the existing project patterns.
```

**Rule 3: Start fresh for unrelated tasks.**

For example:

- Session 1: Authentication bug.
- Session 2: Transaction table.
- Session 3: Performance optimization.

Use `/clear` when you no longer need the previous conversation context.

**Rule 4: Use subagents selectively.**

If you want a security review and performance review, independent subagents can investigate separately and return summaries. This prevents all their detailed exploration from filling your main conversation. But don't spawn agents for simple tasks: their work still consumes resources.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://code.claude.com&sz=32)

Claude Code Docs+1

**Rule 5: Don't dump huge command outputs into the conversation.**

Ask Claude to inspect relevant error lines, summarize test failures, and report only actionable information.

## **7. Automate validation instead of relying only on prompts**

This is the most important part of your requirement: **optimize, recheck, validate**.

Create consistent scripts in `package.json`.

For example:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "typecheck": "tsc --noEmit",
    "lint": "eslint .",
    "test": "vitest run",
    "validate": "npm run typecheck && npm run lint && npm run test && npm run build"
  }
}
```

Make sure the corresponding tools and configurations exist in your project.

Now Claude can run:

```bash
npm run validate
```

This provides repeatable verification rather than asking Claude to guess whether the code works.

### **The validation loop**

**1. Implement**

Make a focused code change.

**2. Inspect**

Check changed files and the Git diff.

**3. Validate**

Run TypeScript, ESLint, tests and build.

**4. Fix failures**

Identify root cause and apply minimal fixes.

**5. Revalidate**

Rerun failed checks and regression tests.

**6. Report**

Show actual results and outstanding risks.

## **8. Add automatic checks with Claude Code hooks**

Instructions tell Claude what to do. Hooks let you automate certain actions when Claude reaches a lifecycle event.

For example, you can configure a `PostToolUse` hook to run formatting or lint checks after relevant file edits.

Use hooks for deterministic checks instead of repeatedly reminding Claude to perform them. Be careful not to run a complete test suite after every tiny edit; that can slow development.

Official guide: [Claude Code hooks](https://code.claude.com/docs/en/hooks?utm_source=chatgpt.com).

A useful distinction:

| Requirement                     | Best mechanism   |
| ------------------------------- | ---------------- |
| Always follow React conventions | `CLAUDE.md`      |
| Apply rules only to TSX files   | `.claude/rules/` |
| Repeat implementation workflow  | Skills           |
| Automatically run checks        | Hooks            |
| Investigate independently       | Subagents        |
| Check actual correctness        | Tests and build  |

[image](https://www.google.com/s2/favicons?domain=https://code.claude.com&sz=32)

Claude Code Docs+1

## **9. Your master development prompt**

Once you have created the files above, use this prompt for everyday React development.

```plaintext

You are the senior React engineer for this project.

Follow CLAUDE.md and applicable project rules.

TASK:
[Describe the feature or bug]

WORKFLOW:

1. Inspect only relevant files.
2. Understand existing implementation.
3. Identify the root cause or requirements.
4. Propose a minimal implementation plan.
5. Implement the smallest complete change.
6. Add or update regression tests.
7. Run applicable validation.
8. Fix failures and revalidate.
9. Inspect the final Git diff.

OPTIMIZATION RULES:

- Minimize unnecessary file reads.
- Avoid repeating project information.
- Don't rewrite unrelated code.
- Don't introduce unnecessary dependencies.
- Don't generate unnecessary documentation.
- Keep responses concise.
- Don't run duplicate checks without a reason.

VALIDATION RULES:

- TypeScript must pass.
- ESLint must pass.
- Relevant tests must pass.
- Production build must pass.
- Never claim an unexecuted check passed.
- Never hide or ignore failures.

FINAL RESPONSE:

1. What changed.
2. Files changed.
3. Validation commands and results.
4. Remaining issues.

Do not sacrifice correctness to save tokens.

```

## **10. How to measure whether your optimization is working**

Don't judge only by the number of tokens. Measure development quality too.

Track these indicators:

| Metric                   | Desired result      |
| ------------------------ | ------------------- |
| Repeated prompts         | Decrease            |
| Unnecessary files read   | Decrease            |
| Unrelated files modified | Zero                |
| TypeScript errors        | Zero                |
| Lint errors              | Zero                |
| Regression test failures | Zero                |
| Unverified claims        | Zero                |
| Unnecessary explanations | Decrease            |
| Feature correctness      | Maintain or improve |

You can also compare Claude's usage information before and after changing your instructions. Use `/context` to inspect context consumption; token usage and billed usage are not necessarily identical.

## **11. Recommended final setup**

## **Senior React Claude configuration**

**Core instructions**

Essential

- `CLAUDE.md`
- React and TypeScript rules
- Testing and security rules

**Reusable workflows**

Essential

- `/implement-feature`
- `/validate`
- `/review`

**Automation**

Next step

- Formatting hooks
- Lint checks
- Automated test execution
- CI validation

**Advanced optimization**

Optional

- Subagents
- Code intelligence
- Selective MCP integrations
- Context management

### **My recommendation: Build this configuration first**

I would implement these in this order:

1. Create a concise `CLAUDE.md`.
2. Add React-specific rules.
3. Create the three skills.
4. Configure validation scripts.
5. Add hooks for repetitive checks.
6. Measure token/context usage.
7. Refine instructions based on actual mistakes Claude makes.

**One important point:** Claude isn't being permanently fine-tuned by these files. You're configuring its working context and development workflow. The result is more consistent behavior, less repeated prompting, and better verification.

Official documentation worth keeping:

- [Claude Code extension architecture](https://code.claude.com/docs/en/features-overview?trk=public_post_comment-text&utm_source=chatgpt.com)
- [Creating Claude Code skills](https://code.claude.com/docs/en/skills?m=1&utm_source=chatgpt.com)
- [Context management](https://code.claude.com/docs/en/how-claude-code-works?_rsc=1tg4o&utm_source=chatgpt.com)
- [Hooks and automation](https://code.claude.com/docs/en/hooks?utm_source=chatgpt.com)

# **Step-by-step: Configure Claude for efficient Senior React development**

Let's implement the configuration in a real React + TypeScript project.

By the end, Claude should be able to:

- Understand your project using minimal context.
- Follow your React coding standards.
- Generate focused implementations.
- Avoid unnecessary file modifications.
- Review its own code.
- Run validation automatically.
- Fix errors and recheck.
- Return a short, accurate report.

We'll build this configuration in **10 steps**, in the order you should follow.

## **Step 1. Prepare your React project**

Open your Mac Terminal.

Create a project:

```bash
npm create vite@latest react-claude-lab -- --template react-ts

cd react-claude-lab

npm install
```

Initialize Git:

```bash
git init

git add .

git commit -m "chore: initial React project"
```

Open the project in VS Code:

```bash
code .
```

Install Claude Code using the official installation method:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

Verify:

```bash
claude --version
```

Start Claude Code:

```bash
claude
```

Sign in when prompted.

Official setup guide: [Claude Code documentation](https://code.claude.com/docs/en/overview?utm_source=chatgpt.com).

## **Step 2. Create the configuration folder**

Inside your React project, create this structure:

```plaintext
react-claude-lab/
│
├── CLAUDE.md
│
├── .claude/
│   │
│   ├── rules/
│   │   ├── react.md
│   │   ├── typescript.md
│   │   ├── api.md
│   │   ├── testing.md
│   │   └── security.md
│   │
│   └── skills/
│       │
│       ├── implement-feature/
│       │   └── SKILL.md
│       │
│       ├── validate/
│       │   └── SKILL.md
│       │
│       └── code-review/
│           └── SKILL.md
│
├── src/
├── package.json
└── tsconfig.json
```

Create the directories:

```bash
mkdir -p .claude/rules

mkdir -p .claude/skills/implement-feature

mkdir -p .claude/skills/validate

mkdir -p .claude/skills/code-review
```

Why this structure?

| File                        | Purpose                          |
| --------------------------- | -------------------------------- |
| `CLAUDE.md`                 | General project instructions     |
| `rules/react.md`            | React-specific standards         |
| `rules/typescript.md`       | TypeScript standards             |
| `rules/api.md`              | API handling standards           |
| `rules/testing.md`          | Testing standards                |
| `rules/security.md`         | Security standards               |
| `skills/implement-feature/` | Reusable implementation workflow |
| `skills/validate/`          | Reusable validation workflow     |
| `skills/code-review/`       | Reusable review workflow         |

This separation avoids loading every detailed instruction for every task.

## **Step 3. Configure the main CLAUDE.md**

Create `CLAUDE.md` in your project root.

Paste this:

```markdown
# React Project Instructions

## Project

React + TypeScript + Vite.

## Architecture

- Use feature-based organization.
- Reuse existing components.
- Keep API logic in services.
- Prefer local state for local UI.
- Use existing state management patterns.

## Code quality

- Avoid any.
- Avoid duplicated code.
- Follow React Hooks rules.
- Keep functions focused.
- Avoid unnecessary abstractions.
- Preserve existing behavior.

## Performance

- Measure before optimizing.
- Avoid unnecessary rerenders.
- Use virtualization for large lists when appropriate.
- Use lazy loading for suitable routes and features.

## Security

- Never expose secrets.
- Never trust frontend authorization.
- Validate external data.
- Avoid unsafe HTML insertion.

## Workflow

1. Inspect relevant files.
2. Understand existing implementation.
3. Make minimal changes.
4. Add regression tests.
5. Run applicable checks.
6. Inspect Git diff.

## Response format

Be concise.

Report:

- Summary.
- Files changed.
- Validation results.
- Remaining issues.

Never claim a check passed unless it actually ran.
```

**Why this matters:** Claude doesn't need a 1,000-line instruction document to understand your engineering expectations.

Keep the root file short and put specialized guidance in the rules folder.

Anthropic recommends keeping project instructions focused. [Official memory and CLAUDE.md guide](https://code.claude.com/docs/en/memory?utm_source=chatgpt.com).

## **Step 4. Create React-specific coding rules**

Create `.claude/rules/react.md`.

```markdown
---
paths:
  - "src/**/*.tsx"
  - "src/**/*.ts"
---

# React Development Rules

- Use functional components.
- Follow Rules of Hooks.
- Keep components focused.
- Use custom hooks for reusable logic.
- Avoid unnecessary useEffect.
- Never mutate React state directly.
- Use stable keys for lists.
- Handle loading, error and empty states.
- Clean up event listeners and subscriptions.
- Handle stale asynchronous responses.
- Use semantic HTML.
- Support keyboard accessibility.
- Avoid unnecessary memoization.
```

Create `.claude/rules/typescript.md`:

```markdown
---
paths:
  - "src/**/*.ts"
  - "src/**/*.tsx"
---

# TypeScript Rules

- Avoid any.
- Prefer unknown for untrusted values.
- Use explicit API response types.
- Use discriminated unions for complex states.
- Avoid unnecessary type assertions.
- Validate external data at runtime.
- Prefer readonly types where appropriate.
- Keep types close to the feature that owns them.
```

Create `.claude/rules/api.md`:

```markdown
---
paths:
  - "src/services/**/*"
  - "src/features/**/*"
---

# API Rules

- Keep API requests outside presentation components.
- Handle loading, success and failure.
- Handle empty responses.
- Handle HTTP error statuses.
- Support AbortSignal where appropriate.
- Prevent stale results.
- Avoid duplicate requests.
- Validate external API responses.
- Never assume the backend response is correct.
```

Create `.claude/rules/testing.md`:

```markdown
---
paths:
  - "**/*.test.ts"
  - "**/*.test.tsx"
  - "**/*.spec.ts"
  - "**/*.spec.tsx"
---

# Testing Rules

- Test user-visible behavior.
- Cover success and failure.
- Cover loading and empty states.
- Test important edge cases.
- Test async race conditions.
- Test accessibility where relevant.
- Avoid testing implementation details.
- Never remove a test just to make it pass.
```

Create `.claude/rules/security.md`:

```markdown
---
paths:
  - "src/**/*"
---

# Security Rules

- Never expose secrets in frontend code.
- Never trust client-side authorization.
- Validate user input.
- Avoid unsafe HTML insertion.
- Do not log sensitive information.
- Validate URLs before navigation.
- Treat API responses as untrusted data.
- Backend must enforce permissions.
```

**What have we achieved?**

When Claude works on a TSX file, it can apply React and TypeScript rules. When it works on service code, it can apply API rules.

This is better than asking Claude to read every instruction for every task.

## **Step 5. Create your first reusable skill: implement-feature**

Create:

`.claude/skills/implement-feature/SKILL.md`

Paste:

```markdown
---
name: implement-feature
description: Implement a React feature using existing architecture, focused changes and tests.
---

# Implement Feature

Follow this workflow:

1. Understand the requirement.
2. Inspect relevant files only.
3. Find existing components and utilities.
4. Identify the minimum files to change.
5. Explain the implementation plan briefly.
6. Implement the feature.
7. Add or update regression tests.
8. Run relevant validation.
9. Inspect the final Git diff.

## Constraints

- Do not rewrite unrelated files.
- Do not add dependencies without justification.
- Do not invent API contracts.
- Do not duplicate existing utilities.
- Preserve existing behavior.
- Ask before destructive changes.

## Final response

Report:

- Feature implemented.
- Files modified.
- Tests executed.
- Remaining issues.
```

Now invoke it in Claude Code:

```plaintext
/implement-feature Add a reusable transaction search component.
```

Claude should follow the reusable workflow without you pasting it each time.

## **Step 6. Create the validation skill**

Create:

`.claude/skills/validate/SKILL.md`

```markdown
---
name: validate
description: Run project validation and fix related failures.
---

# Validation Workflow

Inspect package.json and identify available scripts.

Run applicable checks in this order:

1. TypeScript typecheck.
2. ESLint.
3. Relevant unit tests.
4. Integration tests if applicable.
5. Production build.

For failures:

1. Read the actual error.
2. Identify root cause.
3. Make the smallest fix.
4. Rerun the failed check.
5. Rerun affected regression tests.

After validation:

- Inspect git diff.
- Check unrelated changes.
- Check accidental debug statements.
- Report exact commands and results.

Never:

- Claim unexecuted checks passed.
- Hide failures.
- Modify unrelated files.
- Remove failing tests to obtain a passing result.
```

Invoke:

```plaintext
/validate
```

**Important:** Validation is not the same as asking Claude, "Are you sure your code is correct?" Validation means actually running the tools and inspecting their results.

## **Step 7. Create the senior code-review skill**

Create:

`.claude/skills/code-review/SKILL.md`

```markdown
---
name: code-review
description: Review React changes for production bugs and engineering risks.
---

# Senior React Code Review

Review current changes without editing files.

Check:

1. Functional correctness.
2. React rendering and state updates.
3. Async race conditions.
4. Memory leaks.
5. TypeScript safety.
6. API error handling.
7. Accessibility.
8. Security.
9. Performance.
10. Test coverage.

Classify findings:

P0: Critical
P1: High
P2: Medium
P3: Low

For each finding report:

- File and location.
- Actual problem.
- Real-world failure scenario.
- Recommended fix.
- Suggested regression test.

Do not report speculative issues as confirmed bugs.
Do not modify files during review.

Keep the final report concise.
```

Invoke:

```plaintext
/code-review
```

You now have three useful workflows:

| Skill                | Responsibility  |
| -------------------- | --------------- |
| `/implement-feature` | Build           |
| `/validate`          | Test and verify |
| `/code-review`       | Find risks      |

Official documentation: [Claude Code skills](https://code.claude.com/docs/en/skills?utm_source=chatgpt.com) and [Claude Code project rules](https://code.claude.com/docs/en/memory?utm_source=chatgpt.com).

## **Step 8. Configure project validation commands**

Now make your validation process repeatable.

First inspect your existing scripts:

```bash
cat package.json
```

If you haven't installed testing tools yet, install them:

```bash
npm install -D vitest jsdom
npm install -D @testing-library/react
npm install -D @testing-library/jest-dom
npm install -D @testing-library/user-event
```

Add or adapt these scripts in `package.json`:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "typecheck": "tsc -b --pretty false",
    "test": "vitest run",
    "validate": "npm run typecheck && npm run lint && npm run test && npm run build"
  }
}
```

Preserve any existing scripts and configurations. The commands above assume ESLint and Vitest are configured.

Now test:

```bash
npm run validate
```

This is your repeatable quality gate.

Note: The first validation may uncover existing problems in the starter project. Fix configuration issues before treating this as your baseline.

## **Step 9. Configure Claude to use less context**

This step is particularly important.

### **A. Give Claude focused tasks**

Avoid:

```plaintext
Analyze my complete React project,
optimize everything and fix all bugs.
```

Use:

```plaintext
Inspect the transaction search feature only.

Fix the stale API response issue.

Follow project rules.

Add a regression test.

Do not modify unrelated files.
```

### **B. Use context commands**

Inside Claude Code:

```plaintext
/context
```

Inspect what is consuming the context.

When the conversation becomes large:

```plaintext
/compact
```

When starting an unrelated feature:

```plaintext
/clear
```

Use `/resume` when you need to continue an earlier session.

### **C. Avoid unnecessary file reads**

Give Claude this instruction:

```plaintext
Inspect only files directly related to this task.

Follow existing project patterns.

Do not scan the complete repository unless
the task requires broader investigation.
```

### **D. Avoid repeated explanations**

Once your project rules are in place, don't repeat them in every request.

Instead of writing 30 lines of coding standards, say:

```plaintext
Follow CLAUDE.md and applicable rules.
Use the implement-feature workflow.
```

### **E. Don't use subagents for simple changes**

Use independent agents when parallel investigation is valuable, such as separate security and performance reviews.

For a small button fix, one Claude session is usually sufficient.

Official guide: [Claude Code cost and usage optimization](https://code.claude.com/docs/en/costs?utm_source=chatgpt.com).

## **Step 10. Add a strict optimization and validation prompt**

This is the reusable prompt I recommend for everyday development.

Save it somewhere convenient, or use it as your standard task template.

```plaintext

Act as a Senior React Engineer.

Follow CLAUDE.md and applicable project rules.

TASK:
[Describe the exact task]

WORKFLOW:

1. Inspect relevant files only.
2. Understand the existing implementation.
3. Identify root cause or requirements.
4. Make the smallest complete change.
5. Add or update regression tests.
6. Run applicable validation.
7. Fix failures.
8. Re-run failed checks.
9. Inspect the final Git diff.

TOKEN OPTIMIZATION:

- Do not repeat project instructions.
- Avoid unnecessary file reads.
- Avoid unrelated refactoring.
- Avoid unnecessary explanations.
- Do not generate duplicate documentation.
- Use existing utilities and dependencies.
- Keep the response concise.

QUALITY REQUIREMENTS:

- Preserve existing behavior.
- No unnecessary any types.
- Handle important edge cases.
- No unhandled asynchronous failures.
- No unnecessary React rerenders.
- No unsafe HTML.
- No unrelated file modifications.

VALIDATION:

- TypeScript.
- ESLint.
- Relevant tests.
- Production build.

Do not claim success without actual command results.

FINAL RESPONSE:

1. Summary.
2. Files changed.
3. Validation results.
4. Remaining risks.

```

## **Step 11. Test the complete workflow with a real React feature**

Now let's check whether your configuration works.

Use this example task:

```plaintext
/implement-feature

Create a reusable SearchInput component.

Requirements:
- Controlled input.
- Debounced callback.
- Configurable delay.
- Clear button.
- Accessible label.
- TypeScript.
- Cleanup pending timer on unmount.
- Add unit tests.

Keep the implementation minimal.
```

After implementation, run:

```plaintext
/validate
```

Then:

```plaintext
/code-review
```

Finally, inspect:

```bash
git status
git diff
```

### **Expected final report from Claude**

Claude should return something similar to this:

**Implementation report**

Example format only — not actual test results

**Implemented**

- Reusable SearchInput component.
- Debounced callback.
- Timer cleanup.
- Accessible clear button.

**Files changed**

- `SearchInput.tsx`
- `SearchInput.test.tsx`

**Validation**

- TypeScript: result
- ESLint: result
- Unit tests: result
- Production build: result

**Remaining issues**

\- Any unresolved failures or risks.

## **Step 12. Measure whether token usage is improving**

After using this configuration on 5–10 development tasks, compare:

| Measurement                  | Before | After  |
| ---------------------------- | ------ | ------ |
| Repeated instructions        | Record | Record |
| Unnecessary file exploration | Record | Record |
| Unrelated changes            | Record | Record |
| Validation failures          | Record | Record |
| Manual corrections           | Record | Record |
| Token usage                  | Record | Record |

Don't optimize for the lowest token count alone. A slightly longer interaction that catches a production bug is better than a cheap but incorrect implementation.

Also remember:

- `/compact` summarizes context; it doesn't refund tokens already used.
- Skills reduce repeated prompting, but their instructions still consume tokens when loaded.
- Hooks can automate checks, but running expensive checks after every edit can increase cost and development time.
- Automated tests verify behavior only to the extent that the tests cover it.

## **Your final configuration checklist**

**Claude optimization setup**

# **0%**

React project created and committed to Git

CLAUDE.md created

React and TypeScript rules configured

API, security and testing rules configured

implement-feature skill created

validate skill created

code-review skill created

TypeScript, lint, test and build commands working

Context management understood

Complete feature implemented and reviewed

**My recommendation:** First complete Steps 1–8 and get validation working. Then add context optimization and optional hooks. Don't automate a broken workflow.

The result should be a Claude setup that behaves consistently like a disciplined React engineering assistant: **inspect → implement → optimize → test → recheck → report.**

# **Step-by-step: Configure Claude for efficient Senior React development**

Let's implement the configuration in a real React + TypeScript project.

By the end, Claude should be able to:

- Understand your project using minimal context.
- Follow your React coding standards.
- Generate focused implementations.
- Avoid unnecessary file modifications.
- Review its own code.
- Run validation automatically.
- Fix errors and recheck.
- Return a short, accurate report.

We'll build this configuration in **10 steps**, in the order you should follow.

## **Step 1. Prepare your React project**

Open your Mac Terminal.

Create a project:

```bash
npm create vite@latest react-claude-lab -- --template react-ts

cd react-claude-lab

npm install
```

Initialize Git:

```bash
git init

git add .

git commit -m "chore: initial React project"
```

Open the project in VS Code:

```bash
code .
```

Install Claude Code using the official installation method:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

Verify:

```bash
claude --version
```

Start Claude Code:

```bash
claude
```

Sign in when prompted.

Official setup guide: [Claude Code documentation](https://code.claude.com/docs/en/overview?utm_source=chatgpt.com).

## **Step 2. Create the configuration folder**

Inside your React project, create this structure:

```plaintext
react-claude-lab/
│
├── CLAUDE.md
│
├── .claude/
│   │
│   ├── rules/
│   │   ├── react.md
│   │   ├── typescript.md
│   │   ├── api.md
│   │   ├── testing.md
│   │   └── security.md
│   │
│   └── skills/
│       │
│       ├── implement-feature/
│       │   └── SKILL.md
│       │
│       ├── validate/
│       │   └── SKILL.md
│       │
│       └── code-review/
│           └── SKILL.md
│
├── src/
├── package.json
└── tsconfig.json
```

Create the directories:

```bash
mkdir -p .claude/rules

mkdir -p .claude/skills/implement-feature

mkdir -p .claude/skills/validate

mkdir -p .claude/skills/code-review
```

Why this structure?

| File                        | Purpose                          |
| --------------------------- | -------------------------------- |
| `CLAUDE.md`                 | General project instructions     |
| `rules/react.md`            | React-specific standards         |
| `rules/typescript.md`       | TypeScript standards             |
| `rules/api.md`              | API handling standards           |
| `rules/testing.md`          | Testing standards                |
| `rules/security.md`         | Security standards               |
| `skills/implement-feature/` | Reusable implementation workflow |
| `skills/validate/`          | Reusable validation workflow     |
| `skills/code-review/`       | Reusable review workflow         |

This separation avoids loading every detailed instruction for every task.

## **Step 3. Configure the main CLAUDE.md**

Create `CLAUDE.md` in your project root.

Paste this:

```markdown
# React Project Instructions

## Project

React + TypeScript + Vite.

## Architecture

- Use feature-based organization.
- Reuse existing components.
- Keep API logic in services.
- Prefer local state for local UI.
- Use existing state management patterns.

## Code quality

- Avoid any.
- Avoid duplicated code.
- Follow React Hooks rules.
- Keep functions focused.
- Avoid unnecessary abstractions.
- Preserve existing behavior.

## Performance

- Measure before optimizing.
- Avoid unnecessary rerenders.
- Use virtualization for large lists when appropriate.
- Use lazy loading for suitable routes and features.

## Security

- Never expose secrets.
- Never trust frontend authorization.
- Validate external data.
- Avoid unsafe HTML insertion.

## Workflow

1. Inspect relevant files.
2. Understand existing implementation.
3. Make minimal changes.
4. Add regression tests.
5. Run applicable checks.
6. Inspect Git diff.

## Response format

Be concise.

Report:

- Summary.
- Files changed.
- Validation results.
- Remaining issues.

Never claim a check passed unless it actually ran.
```

**Why this matters:** Claude doesn't need a 1,000-line instruction document to understand your engineering expectations.

Keep the root file short and put specialized guidance in the rules folder.

Anthropic recommends keeping project instructions focused. [Official memory and CLAUDE.md guide](https://code.claude.com/docs/en/memory?utm_source=chatgpt.com).

## **Step 4. Create React-specific coding rules**

Create `.claude/rules/react.md`.

```markdown
---
paths:
  - "src/**/*.tsx"
  - "src/**/*.ts"
---

# React Development Rules

- Use functional components.
- Follow Rules of Hooks.
- Keep components focused.
- Use custom hooks for reusable logic.
- Avoid unnecessary useEffect.
- Never mutate React state directly.
- Use stable keys for lists.
- Handle loading, error and empty states.
- Clean up event listeners and subscriptions.
- Handle stale asynchronous responses.
- Use semantic HTML.
- Support keyboard accessibility.
- Avoid unnecessary memoization.
```

Create `.claude/rules/typescript.md`:

```markdown
---
paths:
  - "src/**/*.ts"
  - "src/**/*.tsx"
---

# TypeScript Rules

- Avoid any.
- Prefer unknown for untrusted values.
- Use explicit API response types.
- Use discriminated unions for complex states.
- Avoid unnecessary type assertions.
- Validate external data at runtime.
- Prefer readonly types where appropriate.
- Keep types close to the feature that owns them.
```

Create `.claude/rules/api.md`:

```markdown
---
paths:
  - "src/services/**/*"
  - "src/features/**/*"
---

# API Rules

- Keep API requests outside presentation components.
- Handle loading, success and failure.
- Handle empty responses.
- Handle HTTP error statuses.
- Support AbortSignal where appropriate.
- Prevent stale results.
- Avoid duplicate requests.
- Validate external API responses.
- Never assume the backend response is correct.
```

Create `.claude/rules/testing.md`:

```markdown
---
paths:
  - "**/*.test.ts"
  - "**/*.test.tsx"
  - "**/*.spec.ts"
  - "**/*.spec.tsx"
---

# Testing Rules

- Test user-visible behavior.
- Cover success and failure.
- Cover loading and empty states.
- Test important edge cases.
- Test async race conditions.
- Test accessibility where relevant.
- Avoid testing implementation details.
- Never remove a test just to make it pass.
```

Create `.claude/rules/security.md`:

```markdown
---
paths:
  - "src/**/*"
---

# Security Rules

- Never expose secrets in frontend code.
- Never trust client-side authorization.
- Validate user input.
- Avoid unsafe HTML insertion.
- Do not log sensitive information.
- Validate URLs before navigation.
- Treat API responses as untrusted data.
- Backend must enforce permissions.
```

**What have we achieved?**

When Claude works on a TSX file, it can apply React and TypeScript rules. When it works on service code, it can apply API rules.

This is better than asking Claude to read every instruction for every task.

## **Step 5. Create your first reusable skill: implement-feature**

Create:

`.claude/skills/implement-feature/SKILL.md`

Paste:

```markdown
---
name: implement-feature
description: Implement a React feature using existing architecture, focused changes and tests.
---

# Implement Feature

Follow this workflow:

1. Understand the requirement.
2. Inspect relevant files only.
3. Find existing components and utilities.
4. Identify the minimum files to change.
5. Explain the implementation plan briefly.
6. Implement the feature.
7. Add or update regression tests.
8. Run relevant validation.
9. Inspect the final Git diff.

## Constraints

- Do not rewrite unrelated files.
- Do not add dependencies without justification.
- Do not invent API contracts.
- Do not duplicate existing utilities.
- Preserve existing behavior.
- Ask before destructive changes.

## Final response

Report:

- Feature implemented.
- Files modified.
- Tests executed.
- Remaining issues.
```

Now invoke it in Claude Code:

```plaintext
/implement-feature Add a reusable transaction search component.
```

Claude should follow the reusable workflow without you pasting it each time.

## **Step 6. Create the validation skill**

Create:

`.claude/skills/validate/SKILL.md`

```markdown
---
name: validate
description: Run project validation and fix related failures.
---

# Validation Workflow

Inspect package.json and identify available scripts.

Run applicable checks in this order:

1. TypeScript typecheck.
2. ESLint.
3. Relevant unit tests.
4. Integration tests if applicable.
5. Production build.

For failures:

1. Read the actual error.
2. Identify root cause.
3. Make the smallest fix.
4. Rerun the failed check.
5. Rerun affected regression tests.

After validation:

- Inspect git diff.
- Check unrelated changes.
- Check accidental debug statements.
- Report exact commands and results.

Never:

- Claim unexecuted checks passed.
- Hide failures.
- Modify unrelated files.
- Remove failing tests to obtain a passing result.
```

Invoke:

```plaintext
/validate
```

**Important:** Validation is not the same as asking Claude, "Are you sure your code is correct?" Validation means actually running the tools and inspecting their results.

## **Step 7. Create the senior code-review skill**

Create:

`.claude/skills/code-review/SKILL.md`

```markdown
---
name: code-review
description: Review React changes for production bugs and engineering risks.
---

# Senior React Code Review

Review current changes without editing files.

Check:

1. Functional correctness.
2. React rendering and state updates.
3. Async race conditions.
4. Memory leaks.
5. TypeScript safety.
6. API error handling.
7. Accessibility.
8. Security.
9. Performance.
10. Test coverage.

Classify findings:

P0: Critical
P1: High
P2: Medium
P3: Low

For each finding report:

- File and location.
- Actual problem.
- Real-world failure scenario.
- Recommended fix.
- Suggested regression test.

Do not report speculative issues as confirmed bugs.
Do not modify files during review.

Keep the final report concise.
```

Invoke:

```plaintext
/code-review
```

You now have three useful workflows:

| Skill                | Responsibility  |
| -------------------- | --------------- |
| `/implement-feature` | Build           |
| `/validate`          | Test and verify |
| `/code-review`       | Find risks      |

Official documentation: [Claude Code skills](https://code.claude.com/docs/en/skills?utm_source=chatgpt.com) and [Claude Code project rules](https://code.claude.com/docs/en/memory?utm_source=chatgpt.com).

## **Step 8. Configure project validation commands**

Now make your validation process repeatable.

First inspect your existing scripts:

```bash
cat package.json
```

If you haven't installed testing tools yet, install them:

```bash
npm install -D vitest jsdom
npm install -D @testing-library/react
npm install -D @testing-library/jest-dom
npm install -D @testing-library/user-event
```

Add or adapt these scripts in `package.json`:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "typecheck": "tsc -b --pretty false",
    "test": "vitest run",
    "validate": "npm run typecheck && npm run lint && npm run test && npm run build"
  }
}
```

Preserve any existing scripts and configurations. The commands above assume ESLint and Vitest are configured.

Now test:

```bash
npm run validate
```

This is your repeatable quality gate.

Note: The first validation may uncover existing problems in the starter project. Fix configuration issues before treating this as your baseline.

## **Step 9. Configure Claude to use less context**

This step is particularly important.

### **A. Give Claude focused tasks**

Avoid:

```plaintext
Analyze my complete React project,
optimize everything and fix all bugs.
```

Use:

```plaintext
Inspect the transaction search feature only.

Fix the stale API response issue.

Follow project rules.

Add a regression test.

Do not modify unrelated files.
```

### **B. Use context commands**

Inside Claude Code:

```plaintext
/context
```

Inspect what is consuming the context.

When the conversation becomes large:

```plaintext
/compact
```

When starting an unrelated feature:

```plaintext
/clear
```

Use `/resume` when you need to continue an earlier session.

### **C. Avoid unnecessary file reads**

Give Claude this instruction:

```plaintext
Inspect only files directly related to this task.

Follow existing project patterns.

Do not scan the complete repository unless
the task requires broader investigation.
```

### **D. Avoid repeated explanations**

Once your project rules are in place, don't repeat them in every request.

Instead of writing 30 lines of coding standards, say:

```plaintext
Follow CLAUDE.md and applicable rules.
Use the implement-feature workflow.
```

### **E. Don't use subagents for simple changes**

Use independent agents when parallel investigation is valuable, such as separate security and performance reviews.

For a small button fix, one Claude session is usually sufficient.

Official guide: [Claude Code cost and usage optimization](https://code.claude.com/docs/en/costs?utm_source=chatgpt.com).

## **Step 10. Add a strict optimization and validation prompt**

This is the reusable prompt I recommend for everyday development.

Save it somewhere convenient, or use it as your standard task template.

```plaintext

Act as a Senior React Engineer.

Follow CLAUDE.md and applicable project rules.

TASK:
[Describe the exact task]

WORKFLOW:

1. Inspect relevant files only.
2. Understand the existing implementation.
3. Identify root cause or requirements.
4. Make the smallest complete change.
5. Add or update regression tests.
6. Run applicable validation.
7. Fix failures.
8. Re-run failed checks.
9. Inspect the final Git diff.

TOKEN OPTIMIZATION:

- Do not repeat project instructions.
- Avoid unnecessary file reads.
- Avoid unrelated refactoring.
- Avoid unnecessary explanations.
- Do not generate duplicate documentation.
- Use existing utilities and dependencies.
- Keep the response concise.

QUALITY REQUIREMENTS:

- Preserve existing behavior.
- No unnecessary any types.
- Handle important edge cases.
- No unhandled asynchronous failures.
- No unnecessary React rerenders.
- No unsafe HTML.
- No unrelated file modifications.

VALIDATION:

- TypeScript.
- ESLint.
- Relevant tests.
- Production build.

Do not claim success without actual command results.

FINAL RESPONSE:

1. Summary.
2. Files changed.
3. Validation results.
4. Remaining risks.

```

## **Step 11. Test the complete workflow with a real React feature**

Now let's check whether your configuration works.

Use this example task:

```plaintext
/implement-feature

Create a reusable SearchInput component.

Requirements:
- Controlled input.
- Debounced callback.
- Configurable delay.
- Clear button.
- Accessible label.
- TypeScript.
- Cleanup pending timer on unmount.
- Add unit tests.

Keep the implementation minimal.
```

After implementation, run:

```plaintext
/validate
```

Then:

```plaintext
/code-review
```

Finally, inspect:

```bash
git status
git diff
```

### **Expected final report from Claude**

Claude should return something similar to this:

**Implementation report**

Example format only — not actual test results

**Implemented**

- Reusable SearchInput component.
- Debounced callback.
- Timer cleanup.
- Accessible clear button.

**Files changed**

- `SearchInput.tsx`
- `SearchInput.test.tsx`

**Validation**

- TypeScript: result
- ESLint: result
- Unit tests: result
- Production build: result

**Remaining issues**

\- Any unresolved failures or risks.

## **Step 12. Measure whether token usage is improving**

After using this configuration on 5–10 development tasks, compare:

| Measurement                  | Before | After  |
| ---------------------------- | ------ | ------ |
| Repeated instructions        | Record | Record |
| Unnecessary file exploration | Record | Record |
| Unrelated changes            | Record | Record |
| Validation failures          | Record | Record |
| Manual corrections           | Record | Record |
| Token usage                  | Record | Record |

Don't optimize for the lowest token count alone. A slightly longer interaction that catches a production bug is better than a cheap but incorrect implementation.

Also remember:

- `/compact` summarizes context; it doesn't refund tokens already used.
- Skills reduce repeated prompting, but their instructions still consume tokens when loaded.
- Hooks can automate checks, but running expensive checks after every edit can increase cost and development time.
- Automated tests verify behavior only to the extent that the tests cover it.

## **Your final configuration checklist**

**Claude optimization setup**

# **0%**

React project created and committed to Git

CLAUDE.md created

React and TypeScript rules configured

API, security and testing rules configured

implement-feature skill created

validate skill created

code-review skill created

TypeScript, lint, test and build commands working

Context management understood

Complete feature implemented and reviewed

**My recommendation:** First complete Steps 1–8 and get validation working. Then add context optimization and optional hooks. Don't automate a broken workflow.

The result should be a Claude setup that behaves consistently like a disciplined React engineering assistant: **inspect → implement → optimize → test → recheck → report.**
