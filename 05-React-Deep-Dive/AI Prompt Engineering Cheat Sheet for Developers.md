# **AI Prompt Engineering for Developers — Senior-Level Review**

Your cheat sheet is a good foundation. I'd make one important shift:

**Prompt engineering is not about writing longer prompts. It is about reducing ambiguity, controlling scope, providing evidence and defining how the result will be verified.**

For a senior React / Node.js developer, the goal isn't simply to get AI to generate code. It's to make AI produce code that fits the existing architecture, preserves behavior, handles edge cases and passes verification.

## **1. Improve the 11-element prompt framework**

Your framework is comprehensive, but not every prompt needs all 11 elements.

I recommend grouping them into six practical sections:

## **Developer Prompt Framework**

01 · Understand

**Role + Context + Goal**

What expertise is needed? What application are we working on? What outcome do we want?

02 · Provide evidence

**Input + Examples**

Source code, file structure, API contracts, logs, expected behavior and actual behavior.

03 · Control scope

**Constraints + Requirements**

What must remain unchanged? What must be implemented? Which technologies are permitted?

04 · Define delivery

**Output Format + Tone**

Code, explanation, diff, file tree, test results and documentation.

05 · Verify

**Validation**

Tests, edge cases, type checking, linting, build and acceptance criteria.

06 · Improve

**Iterate**

Review failures, address gaps and make targeted changes.

The benefit: reusable structure without making every prompt unnecessarily long.

## **2. Weak prompt vs strong prompt vs engineering-grade prompt**

Consider a React dashboard component.

### **Level 1 — Weak**

```plaintext
Optimize my React component.
```

Problems:

- No project context.
- No performance symptoms.
- No constraints.
- No expected behavior.
- No validation requirements.

### **Level 2 — Strong**

```plaintext
Act as a senior React developer.

Review this React dashboard component.

Identify unnecessary renders, expensive calculations,
unnecessary API calls and memory leaks.

Optimize it without changing existing functionality.

Use React and TypeScript.

Explain each change and provide corrected code.
```

### **Level 3 — Engineering-grade**

```plaintext
ROLE:
Act as a senior frontend architect specializing in
React, TypeScript and performance engineering.

PROJECT:
We are building a financial dashboard using:
- React
- TypeScript
- TanStack Query
- React Router

PROBLEM:
The dashboard displays 50,000 transactions.
Users report slow filtering, sorting and scrolling.

INPUT:
I will provide:
- Component source code
- API response structure
- Existing hooks
- Current performance measurements

GOAL:
Identify and resolve the actual performance bottlenecks.

CONSTRAINTS:
- Do not change API contracts.
- Do not introduce new dependencies.
- Preserve existing business logic.
- Keep existing routes and public component interfaces.
- Avoid premature memoization.

REQUIREMENTS:
- Virtualize large lists.
- Avoid unnecessary component renders.
- Optimize filtering and sorting.
- Handle rapid user interactions.
- Prevent stale API responses.
- Preserve keyboard accessibility.

VALIDATION:
- Explain the current bottlenecks.
- Provide the proposed architecture.
- Implement changes incrementally.
- Add relevant unit and integration tests.
- Compare before/after performance.
- Run available type checks, lint and build.

OUTPUT:
1. Findings
2. Root causes
3. Proposed changes
4. Code changes
5. Tests
6. Remaining risks

IMPORTANT:
Do not claim tests passed unless they were actually executed.
If information is missing, identify assumptions explicitly.
```

Notice the difference: the third prompt defines the engineering problem, not just the coding task.

## **3. Advanced techniques — what actually works?**

Some techniques in your cheat sheet need refinement.

| Technique        | Better approach                                                                                       |
| ---------------- | ----------------------------------------------------------------------------------------------------- |
| Chain of Thought | Ask for key reasoning, assumptions, trade-offs and conclusions rather than private internal reasoning |
| Self-critique    | Request a separate review against explicit acceptance criteria                                        |
| Decomposition    | Split complex work into independently verifiable tasks                                                |
| Delimiters       | Clearly separate instructions, source code, logs and expected output                                  |
| Alternatives     | Ask for alternatives when there is a genuine architectural decision                                   |
| Iteration        | Change one meaningful thing at a time and verify the result                                           |

### **A. Replace "think step by step"**

Instead of:

```plaintext
Think step by step and show your complete reasoning.
```

Use:

```plaintext
Analyze the problem carefully.

Provide:
1. Your understanding of the problem.
2. Relevant assumptions.
3. Root cause analysis.
4. Proposed solution.
5. Important trade-offs.
6. Validation strategy.

Keep the explanation concise and evidence-based.
```

This produces useful engineering explanations without requiring a long reasoning transcript.

### **B. Self-review with acceptance criteria**

After code generation:

```plaintext
Review your implementation as an independent senior code reviewer.

Check for:

- Functional correctness
- Missing edge cases
- Race conditions
- Memory leaks
- Security vulnerabilities
- Accessibility issues
- Performance regressions
- TypeScript correctness
- Architecture violations
- Test coverage

For every issue, provide:
- Severity
- File and location
- Why it is a problem
- Recommended correction

Do not change the code yet.
```

Separating review from implementation helps prevent an AI from automatically approving its own output.

### **C. Decompose complex work**

For a large feature, use:

```plaintext
Do not implement the entire feature immediately.

First:
1. Inspect the existing architecture.
2. Identify affected modules.
3. List dependencies and contracts.
4. Propose implementation steps.
5. Identify risks and test requirements.

Wait for approval before implementation.

After approval, implement one logical step at a time.
Validate each step before proceeding.
```

This is particularly useful when changing shared components, authentication, payment flows or API contracts.

## **4. Prompting for different development tasks**

The best prompt depends on the task. Here are practical templates.

### **A. Generate new functionality**

```plaintext
Implement [feature] using [technology].

Before implementation:
- Inspect existing code.
- Identify reusable components.
- Follow existing architecture.
- Identify dependencies.

Requirements:
- [Requirement 1]
- [Requirement 2]
- [Requirement 3]

Constraints:
- Preserve existing functionality.
- Avoid unnecessary dependencies.
- Follow existing coding conventions.

Deliver:
- Implementation
- Tests
- Usage example
- Validation results
```

### **B. Debug an existing issue**

```plaintext
Investigate this bug.

Expected behavior:
[Expected result]

Actual behavior:
[Actual result]

Reproduction steps:
[Steps]

Error:
[Logs or stack trace]

Tasks:
1. Reproduce or trace the problem.
2. Identify the root cause.
3. Explain why it happens.
4. Suggest the smallest safe fix.
5. Add a regression test.

Do not rewrite unrelated modules.
Do not assume the first suspected cause is correct.
```

### **C. Refactor existing code**

```plaintext
Refactor the supplied code.

Objectives:
- Improve readability.
- Reduce duplication.
- Improve separation of concerns.
- Improve maintainability.

Constraints:
- Preserve existing behavior.
- Preserve public interfaces.
- Do not change API contracts.
- Avoid unnecessary abstractions.

Validation:
- Existing tests must continue passing.
- Add tests for changed behavior.
- Compare behavior before and after.
```

### **D. Architecture review**

```plaintext
Act as a senior software architect.

Review the current architecture.

Evaluate:
- Module boundaries
- Dependency direction
- Separation of concerns
- Coupling and cohesion
- Error handling
- Scalability
- Security
- Observability
- Testing strategy

Identify:
1. Critical architectural problems.
2. Maintainability risks.
3. Unnecessary complexity.
4. Recommended improvements.

Prioritize findings by severity and implementation cost.

Do not recommend microservices or microfrontends
without demonstrating a concrete need.
```

### **E. Code review**

```plaintext
Review this pull request as a senior engineer.

Focus on:
- Bugs
- Regressions
- Security
- Performance
- Concurrency
- Accessibility
- Maintainability
- Missing tests

Only report actionable findings.

For each finding provide:
- Severity
- File and line
- Problem
- Reproduction scenario
- Suggested fix

Do not report stylistic preferences as bugs.
Do not approve code without sufficient evidence.
```

### **F. Testing**

```plaintext
Create a test strategy for this feature.

Include:
- Unit tests
- Integration tests
- API contract tests
- End-to-end tests
- Negative scenarios
- Boundary conditions
- Race conditions
- Failure recovery

For each test specify:
- Given
- When
- Then
- Expected result

Prioritize tests by business risk.
```

## **5. The most important skill: Context management**

One of the biggest mistakes developers make is repeatedly pasting the same project information into every prompt.

Instead, maintain stable project instructions and provide task-specific context separately.

A practical project context document:

```plaintext
project-context.md

1. Project overview
2. Tech stack and versions
3. Folder structure
4. Architecture principles
5. Coding conventions
6. State management strategy
7. API communication strategy
8. Authentication approach
9. Error handling strategy
10. Testing strategy
11. Build and deployment commands
12. Known constraints
```

For a React + Node.js application, you might establish these conventions:

```plaintext
Frontend:
- React + TypeScript
- Feature-based folder structure
- TanStack Query for server state
- URL state for shareable filters
- Reusable accessible UI components

Backend:
- Node.js + TypeScript
- Express
- Service and repository separation
- PostgreSQL
- Request validation
- Centralized error handling

Engineering:
- Preserve API contracts
- Use explicit types
- Avoid unnecessary dependencies
- Validate user input on the backend
- Write regression tests
- Never expose secrets in logs
```

For Claude Code, Cursor, Windsurf or similar repository-aware coding agents, use their supported project-level instruction files. Keep instructions short, specific and actionable.

Do not duplicate every source file in those instructions. The repository itself is the source of truth.

## **6. AI coding workflow: Plan → Implement → Verify → Review**

This is more valuable than a single giant prompt.

## **AI-Assisted Engineering Workflow**

1. **Understand**

   Inspect requirements, existing files, dependencies and architecture.

   Deliverable: Problem analysis

2. **Plan**

   Identify affected files, implementation steps, risks and acceptance criteria.

   Deliverable: Implementation plan

3. **Implement**

   Make small, focused changes while preserving existing behavior.

   Deliverable: Code changes

4. **Verify**

   Run tests, lint, type checking, build and relevant integration checks.

   Deliverable: Verification evidence

5. **Review**

   Inspect the diff, edge cases, regressions, security and architecture.

   Deliverable: Review findings

6. **Finalize**

   Document changes, test outcomes, limitations and outstanding risks.

   Deliverable: Release-ready change

## **7. How to reduce AI token usage without reducing quality**

This is especially important when working on large repositories.

| Inefficient approach                      | Better approach                                    |
| ----------------------------------------- | -------------------------------------------------- |
| Paste the entire repository               | Ask the agent to inspect relevant files            |
| Repeat project instructions               | Store stable instructions in project configuration |
| Ask for complete code every time          | Request focused diffs                              |
| Ask multiple unrelated tasks together     | Split tasks into logical units                     |
| Ask for explanations of unchanged code    | Explain only modified sections                     |
| Re-run every test after every tiny change | Run targeted tests, then broader checks            |
| Ask AI to rewrite everything              | Request minimal changes                            |
| Keep repeating the same context           | Reference existing files and decisions             |

### **Token-efficient developer prompt**

```plaintext
Task:
Fix the stale API response issue in the user search feature.

Instructions:
1. Inspect the relevant component and API hook.
2. Identify the root cause.
3. Make the smallest safe change.
4. Preserve existing interfaces.
5. Add a regression test.
6. Run relevant tests and type checking.

Output:
- Root cause (brief)
- Files changed
- Important changes
- Test results
- Remaining risks

Do not reproduce unchanged source code.
Do not modify unrelated files.
Do not claim a command passed unless it was executed.
```

## **8. Build a reusable master prompt**

Here is a template you can reuse for most development tasks.

# Senior Developer AI Instructions

## Role

Act as a senior full-stack engineer and software architect.

## Project Context

- Project: [Project name]
- Frontend: [React / Next.js / Angular]
- Backend: [Node.js / Java / .NET]
- Language: TypeScript
- Architecture: [Feature-based / layered / other]
- Testing: [Jest / Vitest / Playwright]

Inspect the repository before making assumptions.

## Engineering Principles

1. Follow existing architecture and conventions.
2. Prefer simple, maintainable solutions.
3. Follow SOLID principles where appropriate.
4. Keep dependencies flowing in the intended direction.
5. Avoid unnecessary abstractions and dependencies.
6. Preserve existing functionality and public contracts.
7. Handle errors, edge cases and concurrency.
8. Consider security, accessibility and performance.

## Execution Workflow

### Phase 1: Understand

- Inspect relevant files.
- Understand existing behavior.
- Identify dependencies and constraints.
- Clarify missing requirements.

### Phase 2: Plan

- Identify root cause or implementation approach.
- List affected files.
- Define acceptance criteria.
- Identify risks and test cases.

### Phase 3: Implement

- Make focused changes.
- Follow existing coding conventions.
- Avoid unrelated modifications.
- Add appropriate tests.

### Phase 4: Verify

Run available:

- Unit tests
- Integration tests
- Type checking
- ESLint
- Production build

Inspect the resulting Git diff.

### Phase 5: Review

Check:

- Functional correctness
- Edge cases
- Race conditions
- Security
- Performance
- Accessibility
- Maintainability
- Regression risks

## Output Format

1. Problem understanding
2. Root cause or proposed approach
3. Files changed
4. Implementation summary
5. Tests executed and actual results
6. Remaining risks and limitations

## Strict Rules

- Never invent repository files or APIs.
- Never claim tests passed without execution evidence.
- Never silently change public contracts.
- Never hide implementation failures.
- Distinguish verified facts from assumptions.
- Ask before making significant architectural changes.
- Prefer minimal, targeted changes over unnecessary rewrites.

## **9. Measure AI output quality, not just response quality**

A response can look impressive but still produce defective code.

Use these evaluation dimensions:

| Dimension       | What to evaluate                       |
| --------------- | -------------------------------------- |
| Correctness     | Does it solve the actual requirement?  |
| Completeness    | Are all acceptance criteria covered?   |
| Maintainability | Does it fit the existing architecture? |
| Reliability     | Are failures and edge cases handled?   |
| Security        | Are security boundaries preserved?     |
| Performance     | Does it introduce unnecessary work?    |
| Testability     | Can the behavior be verified?          |
| Efficiency      | Did it change only what was necessary? |

One important distinction:

**AI self-review is not independent verification.**

Prefer actual test execution, static analysis, type checking, browser testing, Git diff inspection and human review for critical changes.

## **10. My recommended developer mindset**

Move through these stages:

## **From Prompt Engineering to AI Engineering**

**Level 1 — Prompting**

Tell AI what you want.

**Level 2 — Context Engineering**

Give AI the right project context, files and constraints.

**Level 3 — Workflow Engineering**

Divide work into planning, implementation, testing and review.

**Level 4 — Verification Engineering**

Prove that the implementation works and hasn't broken existing functionality.

**Level 5 — AI-Assisted Engineering**

Build repeatable workflows, project instructions, reusable agents and automated quality gates.

**My biggest recommendation:** Don't train an AI merely to generate code in your preferred style. Establish a repeatable engineering process in which it must understand the existing system, make minimal changes, verify its work and report honestly what it could not verify.

That is the difference between using AI as a code generator and using AI as an engineering assistant.

To build a **complete, production-style Habit Tracker application using AI**, use the following master prompt with ChatGPT, Claude Code, Cursor or Windsurf.

I've designed it as a senior-level full-stack project using React, TypeScript and Node.js, with advanced functionality, database persistence, analytics, reminders, testing and production considerations.

# **Complete Habit Tracker — AI Development Master Prompt**

**Project specification**

Full-stack application

# **HabitFlow**

Build better routines. Track consistency. Understand progress.

[Habit Tracker](https://images.openai.com/static-rsc-4/0qA0rLvPtq-l0qe850LvxFnDzgLJirl4Knh85PGacX-9217a67quWQ0BfvSRdXmykwkNUPMMiIsa3gVUAe5Lf7eMzJRAVrpDd8mgRSpj0QdaHJFQXboHy3QbAh9aosJu3aAtaShv-tlIaP9UUvUhOrA5FTkUHag6kaXh6NhOSgw?purpose=inline)

[HabitBe - Habit Tracker App for iPhone, iPad & Mac | Build Better Routines](https://images.openai.com/static-rsc-4/-sVekQudk-T4dDBF8fJwkvo5V0hnR2omq0vKqO9rHSxFQ4kthZcBenma40vg_1x3RAW7MGiET27OrEQfKwZpvCxWBET6y1sjA0RKpEQUCovNS0hgvQu89mS4iA1QE1N75wwbsdqAdyyNZOWae1RLx7KEyyEb1YCoDAhlppD_amU?purpose=inline)

[StellarHabit](https://images.openai.com/static-rsc-4/Q0n_mCxbCYwk2ubtXRPPAoESwODcCSRS7OjHvWbqY3WO8-qUzl2BNdXPcI68cThKKw-AwPokbA1mWLwI7syuAcI_yQyrqSHPfJf_9S-gdB-kbe5MGC_9pal5UN1ju4pHGxHx67hGBCssxiqFrZYtuSRSUK2rpKVALYhejVs3TGg?purpose=inline)

[Ritmo - Daily routine and goal tracker by Dylan Hidaytama I for Orenji Studio on Dribbble](https://images.openai.com/static-rsc-4/Fk8ZtpOPVAcyTjAZk-1SKMjMxYp3h2vJ2jXzwdvH5RRtDZ5KRWDSVOn3rXBaKFM3G8lzYDIcoOZGof1P0FPF5lxFkvCL1QgItL-d4Eb4v3j12wCVFOsUDeZboef5SkW2U3EZiVkgsn00ry_Q84QrkT8HMs6fkdot3iLDNDzZprQ?purpose=inline)

16

Frontend

**React + TypeScript**

Backend

**Node.js + Express**

Database

**PostgreSQL**

Styling

**Tailwind CSS**

Data fetching

**TanStack Query**

Testing

**Vitest + Playwright**

## **1. Master prompt — copy and use**

# PROJECT: HabitFlow — Complete Habit Tracker Application

## ROLE

Act as a Senior Full-Stack Engineer, Software Architect, UI/UX Designer, Database Architect and QA Engineer.

Build a complete, production-oriented Habit Tracker application.

Do not create a simple CRUD demo. Build a polished, scalable application with realistic business logic, reusable components, reliable state management, persistent storage, analytics and comprehensive testing.

Think like an engineer responsible for delivering a real product.

---

# 1. TECHNOLOGY STACK

## Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- TanStack Query
- Zustand for appropriate client-side state
- React Hook Form
- Zod
- Recharts for analytics
- Lucide React icons

## Backend

- Node.js
- Express
- TypeScript
- REST API
- PostgreSQL
- Prisma ORM
- Zod request validation
- JWT-based authentication with secure refresh-token handling

## Testing

- Vitest
- React Testing Library
- Supertest
- Playwright

## Development

- Docker
- Docker Compose
- ESLint
- Prettier
- Environment variables
- Git-based version control

Use stable compatible dependency versions and document the versions selected.

---

# 2. PRODUCT OBJECTIVE

Create a Habit Tracker that allows users to:

1. Create and manage habits.
2. Track daily completion.
3. Build consistent routines.
4. Track progress over time.
5. Monitor streaks.
6. Analyze performance.
7. Set personal goals.
8. Organize habits into categories.
9. Receive reminders.
10. Review historical activity.
11. Understand missed and completed habits.
12. Customize their experience.

The application must support desktop, tablet and mobile layouts.

---

# 3. APPLICATION MODULES

Implement the following modules.

## A. Authentication

- Registration
- Login
- Logout
- Refresh-token rotation
- Forgot password
- Reset password
- Email verification
- Session management
- Protected routes
- Profile management

Security:

- Hash passwords.
- Store refresh tokens securely.
- Use HttpOnly, Secure and appropriate SameSite cookies.
- Validate permissions on the backend.
- Rate-limit sensitive authentication endpoints.
- Never store secrets in frontend code.

## B. Dashboard

Create a modern dashboard containing:

- Welcome section
- Today's date
- Daily completion percentage
- Total active habits
- Completed habits
- Pending habits
- Current streak overview
- Weekly completion chart
- Monthly activity heatmap
- Recent activity
- Upcoming reminders
- Habit category distribution
- Quick-add habit action

Dashboard widgets should support loading, empty, error and success states.

## C. Habit Management

Create, view, update, archive and delete habits.

Habit properties:

- ID
- Name
- Description
- Category
- Icon
- Color
- Start date
- End date (optional)
- Frequency
- Reminder time
- Target
- Unit
- Priority
- Status
- Created date
- Updated date

Habit types:

1. Binary habit: Complete / Not completed.
2. Count habit: Track numerical progress.
3. Duration habit: Track minutes or hours.
4. Milestone habit: Complete predefined milestones.

Examples:

- Read 20 pages.
- Practice coding for 45 minutes.
- Write in a journal.
- Complete a morning routine.
- Practice a musical instrument.

## D. Habit Scheduling

Support:

- Every day
- Selected weekdays
- Specific days per week
- Custom recurring schedules
- Start and end dates
- Pause and resume
- Skip a scheduled occurrence
- One-time habits
- Habit-specific reminders

Handle timezone and date boundaries correctly.

Do not treat an unscheduled day as a missed habit.

## E. Daily Habit Tracking

Allow users to:

- Mark habits complete.
- Undo completion.
- Update numerical progress.
- Record duration.
- Add notes.
- Skip an occurrence.
- View completion history.
- Edit an eligible past entry.
- View completion timestamps.

Prevent duplicate completion records for the same habit occurrence.

Support partial progress for count and duration habits.

## F. Streak Management

Calculate:

- Current streak
- Longest streak
- Weekly streak
- Monthly consistency
- Completion percentage
- Total completed occurrences
- Missed scheduled occurrences

Define streak behavior explicitly.

A streak must be based on scheduled occurrences rather than blindly counting calendar days.

For example, a habit scheduled Monday, Wednesday and Friday should not lose its streak on Tuesday.

Handle timezone, schedule changes, paused habits and historical corrections.

## G. Calendar View

Implement:

- Monthly calendar
- Weekly calendar
- Daily view
- Completion indicators
- Habit-specific filtering
- Historical activity
- Date navigation
- Today shortcut

Allow users to select a date and inspect scheduled and completed habits.

## H. Analytics

Provide:

- Daily completion trends
- Weekly performance
- Monthly performance
- Category-wise performance
- Habit-wise completion rates
- Streak history
- Best-performing habits
- Least-consistent habits
- Completion heatmap
- Custom date-range reports

Provide meaningful empty states when insufficient history exists.

All analytics must use actual persisted tracking records.

## I. Categories

Default categories:

- Personal Development
- Learning
- Productivity
- Health and Wellness
- Creativity
- Relationships
- Other

Allow users to create, edit and delete custom categories.

Prevent deletion of categories that are still referenced unless a safe reassignment is provided.

## J. Reminders and Notifications

Implement:

- Habit-specific reminders
- Reminder preferences
- In-app notifications
- Notification history
- Mark as read
- Snooze
- Disable reminders
- Daily reminder settings

Design a backend reminder scheduler.

Avoid duplicate reminder delivery.

Clearly distinguish scheduled reminders from successfully delivered notifications.

## K. Goals and Achievements

Implement:

- Weekly goals
- Monthly goals
- Habit milestones
- Achievement history
- Consistency milestones
- Personal progress summaries

Avoid rewarding users for unhealthy or excessive behavior.

Allow users to disable achievement notifications.

## L. Search and Filtering

Support:

- Search by habit name
- Filter by category
- Filter by status
- Filter by frequency
- Sort by creation date
- Sort by priority
- Sort by completion percentage

Support pagination where datasets become large.

## M. Settings

Provide:

- User profile
- Theme selection
- Light and dark mode
- Timezone
- Week start preference
- Date format
- Notification preferences
- Reminder settings
- Data export
- Account deletion

---

# 4. UI/UX REQUIREMENTS

Build a polished SaaS-style interface.

Layout:

- Responsive sidebar
- Top navigation
- Breadcrumbs
- Main content area
- Notification panel
- User profile menu

Pages:

- Login
- Registration
- Dashboard
- Habits
- Create habit
- Edit habit
- Habit details
- Calendar
- Analytics
- Goals
- Notifications
- Settings
- Profile
- Not found

Design requirements:

- Consistent spacing system.
- Reusable design tokens.
- Accessible colors and contrast.
- Responsive layouts.
- Keyboard accessibility.
- Visible focus states.
- Semantic HTML.
- Loading skeletons.
- Empty states.
- Error states.
- Confirmation dialogs.
- Toast notifications.
- Form validation.
- Smooth but restrained animations.

Avoid excessive decoration and unnecessary animations.

Use reusable components instead of duplicating page-level UI.

---

# 5. ARCHITECTURE REQUIREMENTS

Use feature-based frontend architecture.

Example:

frontend/src/\
app/\
router/\
providers/\
layouts/

features/\
authentication/\
dashboard/\
habits/\
tracking/\
calendar/\
analytics/\
categories/\
reminders/\
goals/\
notifications/\
settings/

shared/\
components/\
hooks/\
utils/\
types/\
constants/

services/\
api/\
query/

Backend:

backend/src/\
modules/\
authentication/\
users/\
habits/\
tracking/\
schedules/\
analytics/\
categories/\
reminders/\
goals/\
notifications/

common/\
middleware/\
errors/\
validation/\
utils/

config/\
database/\
jobs/\
app.ts\
server.ts

Each module should have clear responsibilities.

Separate:

- Routes
- Controllers
- Services
- Repositories
- Schemas
- Types

Do not put business logic inside React components or Express route handlers.

Use dependency injection where it improves testability.

Avoid unnecessary abstraction.

---

# 6. DATABASE DESIGN

Design a normalized PostgreSQL schema.

Include tables for:

- users
- sessions
- habits
- categories
- habit_schedules
- habit_tracking_entries
- reminders
- notifications
- goals
- achievements
- user_preferences

Requirements:

- Primary keys
- Foreign keys
- Unique constraints
- Indexes
- Created and updated timestamps
- Appropriate deletion behavior
- User-level data isolation

Important constraints:

- Prevent duplicate tracking entries for a habit occurrence.
- Ensure users can access only their own data.
- Preserve historical records when a habit is archived.
- Support safe transaction handling.
- Use database constraints for important invariants.

Provide an ER diagram and Prisma schema.

---

# 7. REST API DESIGN

Implement REST endpoints for:

Authentication:

- POST /api/auth/register
- POST /api/auth/login
- POST /api/auth/refresh
- POST /api/auth/logout
- POST /api/auth/forgot-password
- POST /api/auth/reset-password

Habits:

- GET /api/habits
- POST /api/habits
- GET /api/habits/:id
- PATCH /api/habits/:id
- DELETE /api/habits/:id

Tracking:

- GET /api/tracking
- POST /api/tracking
- PATCH /api/tracking/:id
- DELETE /api/tracking/:id

Calendar:

- GET /api/calendar
- GET /api/calendar/:date

Analytics:

- GET /api/analytics/overview
- GET /api/analytics/weekly
- GET /api/analytics/monthly
- GET /api/analytics/habits/:id

Categories:

- GET /api/categories
- POST /api/categories
- PATCH /api/categories/:id
- DELETE /api/categories/:id

Goals:

- GET /api/goals
- POST /api/goals
- PATCH /api/goals/:id

Notifications:

- GET /api/notifications
- PATCH /api/notifications/:id/read

Use:

- Consistent response structures.
- Request validation.
- Centralized error handling.
- Correct HTTP status codes.
- Pagination.
- Authorization checks.
- API documentation.

---

# 8. BUSINESS LOGIC AND EDGE CASES

This section is mandatory.

Handle:

1. User changes timezone.
2. User changes a habit's schedule.
3. User edits a historical tracking record.
4. User completes the same habit multiple times.
5. User archives a habit with historical data.
6. User pauses and resumes a habit.
7. User skips a scheduled occurrence.
8. User changes a daily target.
9. User misses a scheduled occurrence.
10. User switches between day and week views.
11. Two requests attempt to complete the same occurrence.
12. A reminder job executes twice.
13. The application receives a network failure.
14. An API response arrives after the user changes the selected date.
15. A user deletes an account.
16. A habit starts in one timezone and the user travels.
17. Weekly and monthly calculations cross year boundaries.
18. A recurring schedule changes after historical completion.
19. The browser reloads during tracking.
20. Analytics are requested for dates with no records.

Define and test the business rules rather than assuming behavior.

Use transactions and database constraints where appropriate.

---

# 9. PERFORMANCE REQUIREMENTS

- Lazy-load route-level pages.
- Split large dashboard widgets.
- Use appropriate query caching.
- Avoid duplicate API requests.
- Paginate historical records.
- Index frequently queried database columns.
- Avoid unnecessary React renders.
- Avoid recalculating analytics on every render.
- Optimize charts and calendar rendering.
- Use debouncing for search.
- Cancel obsolete requests.
- Handle stale responses.
- Avoid memory leaks.
- Implement appropriate cache invalidation.

Do not introduce optimization without a measurable reason.

---

# 10. SECURITY REQUIREMENTS

- Secure authentication.
- Password hashing.
- Refresh-token rotation.
- CSRF protection where cookie authentication requires it.
- Strict CORS configuration.
- Server-side authorization.
- Input validation.
- SQL injection prevention.
- Rate limiting.
- Secure headers.
- Safe error responses.
- Secrets stored in environment variables.
- User data isolation.
- Account deletion and data export.
- Audit important security-sensitive operations.

Never trust frontend validation as the only security boundary.

---

# 11. TESTING REQUIREMENTS

Create tests for:

Frontend:

- Habit creation form
- Habit editing
- Completion tracking
- Undo completion
- Calendar navigation
- Filtering
- Dashboard widgets
- Error and loading states

Backend:

- Authentication
- Authorization
- Habit CRUD
- Schedule calculations
- Streak calculations
- Duplicate tracking prevention
- Timezone behavior
- Analytics
- Reminder deduplication

Integration:

- Create habit → track habit → view dashboard.
- Create recurring schedule → complete occurrences → calculate streak.
- Change timezone → inspect calendar.
- Archive habit → verify historical records.
- Refresh token → access protected API.

End-to-end:

- Registration → login → create habit → track progress → view analytics.
- Edit habit schedule → verify future occurrences.
- Logout → verify protected pages cannot be accessed.

Include negative and boundary tests.

---

# 12. DEPLOYMENT

Provide:

- Dockerfiles
- Docker Compose
- PostgreSQL setup
- Database migrations
- Seed data
- Environment variable examples
- Production build
- Health-check endpoints
- Logging
- Graceful shutdown
- Deployment documentation

Never commit real secrets.

---

# 13. DEVELOPMENT EXECUTION STRATEGY

Do not attempt to generate the entire application in one response.

Build incrementally.

PHASE 1: Product requirements, architecture, database schema and UI design.

PHASE 2: Project setup, configuration and shared components.

PHASE 3: Authentication and user management.

PHASE 4: Habit CRUD and categories.

PHASE 5: Scheduling and daily tracking.

PHASE 6: Streak calculations and calendar.

PHASE 7: Dashboard and analytics.

PHASE 8: Reminders and notifications.

PHASE 9: Goals and achievements.

PHASE 10: Security, performance and accessibility.

PHASE 11: Automated testing and bug fixing.

PHASE 12: Docker, deployment and documentation.

For each phase:

1. Inspect existing code.
2. Explain the implementation plan.
3. List files to create or modify.
4. Implement the phase.
5. Run relevant tests.
6. Run type checking and linting.
7. Review the Git diff.
8. Fix identified issues.
9. Report completed work and remaining issues.

Do not silently skip requirements.

Do not claim something is implemented if it is only a placeholder.

Do not claim tests passed unless they were actually executed.

Do not proceed to the next phase if critical issues remain unresolved.

---

# 14. DEFINITION OF DONE

The application is complete when:

- All specified modules are implemented.
- Data persists across reloads.
- Authentication and authorization work.
- Users cannot access other users' data.
- Habit schedules behave correctly.
- Streak calculations pass edge-case tests.
- Analytics use actual persisted records.
- Reminders avoid duplicate delivery.
- Mobile and desktop layouts work.
- Accessibility requirements are met.
- Tests pass.
- Type checking passes.
- Production build succeeds.
- Deployment instructions are documented.

Start with PHASE 1.

First deliver the product architecture, page map, database ER diagram, business rules and development plan.

Do not generate the entire codebase immediately.

## **2. Expected application screens**

These are the main UI areas the AI should implement.

[StellarHabit](https://images.openai.com/static-rsc-4/Q0n_mCxbCYwk2ubtXRPPAoESwODcCSRS7OjHvWbqY3WO8-qUzl2BNdXPcI68cThKKw-AwPokbA1mWLwI7syuAcI_yQyrqSHPfJf_9S-gdB-kbe5MGC_9pal5UN1ju4pHGxHx67hGBCssxiqFrZYtuSRSUK2rpKVALYhejVs3TGg?purpose=inline)

**1. Dashboard**

Today's habits, completion progress, streaks, charts and quick actions.

[Home | Habitap](https://images.openai.com/static-rsc-4/h6QJokGcUP1_8xRnfwb5xE2E1BZzXEC2kS8ClJPAKos8DyFP0TGFVJ0gVX-SbehJ6WwpaVqyJBfe2DM4Sh6LxZbTII5CAQw1m3TheLLZvtGIHh5iDPBurMVfPTvGx8OmFEgt3yOomLqj14WO3qh2ij7B_gx8XkZTvgzyswrE12Y?purpose=inline)

**2. Habit management**

Create habits, categories, targets, frequency and reminders.

[Habitflow | Private Habit & Mood Tracker](https://images.openai.com/static-rsc-4/7QduOs56gybAVamv1ZcVkVmgeTU-6dl7USI4l3AKv8f3z-k2YNphOso8gfX-11QVUm36oYE9FpWwsFNp9Ge1yOQEC2e1E1QUP_AZxRbUmT6Bxnk9QRnpgyU-GBzNsZxXnjAcomAz7FJpQUURlpmcteUuo7ZKON8MkAzjuXnu4Oo?purpose=inline)

**3. Calendar**

Monthly history, weekly planning and daily completion.

[Best Apps for Habit Tracking in 2026: Top 5 Picks Compared | Buildin](https://images.openai.com/static-rsc-4/Sc6QKTjjQWZgCTejg01idgtxftNMx2MWpG2I-fDEV90p9twg3_fXWlca8EoI6rCjxgIdzREXLewFCYDg2UBPdjWk-WnlIlNA52_rIIJe0Vx2sB6foRcVyu6hZ_GwhIywsbdOJE2708E841D_qZcX7XHpKJtJ9qLnRuNGY286-IE?purpose=inline)

**4. Analytics**

Completion trends, consistency, streaks and category performance.

[Attain: Streaks & Badges — Ma'ayan Castel](https://images.openai.com/static-rsc-4/sOETrCR7Sa8V4p4r81KAgQzUTLI4L2WOnWVPXdo6kXTPuqdX4UA6jlcDR3qeUk1rx0vPqetlxv_1Kv63D2fnUG3TlQSbTASJmxHEPRb1JjMoPo4j2NZCHjCRM2a4DLQoN8L2HqQbdLI9Md921y6VDwp3IfGwvsIMzxwVoj6AH64?purpose=inline)

**5. Goals and achievements**

Weekly goals, milestones and progress history.

## **3. Recommended database relationship design**

The most important relationship is between habits, schedules and tracking records.

USERSuuididPKstringemailstringpassword_hashstringtimezoneHABITSuuididPKuuiduser_idFKuuidcategory_idFKstringnamestringhabit_typestringstatusdatestart_dateCATEGORIESuuididPKuuiduser_idFKstringnameGOALSuuididPKuuiduser_idFKstringtitledatetarget_dateNOTIFICATIONSuuididPKuuiduser_idFKstringtypebooleanis_readSESSIONSuuididPKuuiduser_idFKdatetimeexpires_atHABIT_SCHEDULESuuididPKuuidhabit_idFKstringfrequencyjsonschedule_configTRACKING_ENTRIESuuididPKuuidhabit_idFKdateoccurrence_datedecimalprogress_valuestringstatusREMINDERSuuididPKuuidhabit_idFKstringreminder_timebooleanenabledownscreatessetsreceiveshascategorizesfollowsrecordshastracks

One important database decision: a habit's schedule and its historical completion records should be separate. Changing tomorrow's schedule must not rewrite yesterday's tracking history.

## **4. Development sequence**

I recommend building this as a real engineering project rather than asking AI to generate 50 files at once.

| Phase | Deliverable                            | Priority |
| ----- | -------------------------------------- | -------- |
| 1     | Requirements + architecture + ERD      | Critical |
| 2     | React UI foundation                    | High     |
| 3     | Backend + database + authentication    | Critical |
| 4     | Habit CRUD + categories                | Critical |
| 5     | Scheduling + tracking                  | Critical |
| 6     | Streaks + calendar                     | Critical |
| 7     | Dashboard + analytics                  | High     |
| 8     | Reminders + notifications              | High     |
| 9     | Goals + achievements                   | Medium   |
| 10    | Security + accessibility + performance | Critical |
| 11    | Testing + deployment                   | Critical |

## **5. Additional senior-level challenges**

Once the core application works, ask the AI to implement these advanced scenarios:

1. **Offline tracking:** Record habit completion while offline and synchronize when connectivity returns.
2. **Conflict resolution:** Handle the same habit being updated on two devices.
3. **Timezone travel:** Preserve historical dates when a user changes timezone.
4. **Recurring schedule versioning:** Keep historical schedules so old completion records remain meaningful.
5. **Reminder reliability:** Prevent duplicate notifications when background jobs retry.
6. **Analytics performance:** Generate monthly summaries without loading every tracking record.
7. **Multi-device synchronization:** Keep dashboard and calendar data consistent across sessions.
8. **Data export:** Export habits, schedules and tracking history as CSV or JSON.
9. **Account deletion:** Delete or anonymize related records according to the application's retention policy.
10. **Feature flags:** Gradually release advanced analytics and reminder features.

**My recommendation:** Start with Phase 1, then implement authentication, habit management and tracking before analytics. The hardest parts of this application are not the UI or CRUD operations—they are recurring schedules, timezone correctness, historical data integrity and streak calculations. Those deserve explicit business rules and automated tests.
