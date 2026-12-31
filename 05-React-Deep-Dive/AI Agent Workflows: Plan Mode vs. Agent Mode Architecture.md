***AI Agent Workflows: Plan Mode vs. Agent Mode Architecture.md***

Here is a clean, structured technical reference guide capturing the core philosophy behind **Plan Mode vs. Agent Mode** in Claude Code (and AI coding agents generally), emphasizing the **"Rebuild, Don't Patch"** principle and mental model alignment.

---

# AI Agent Workflows: Plan Mode vs. Agent Mode Architecture

When interacting with autonomous AI coding CLI tools (like Claude Code), developers often fall into the **patching trap**—trying to iteratively fix flawed implementations through follow-up conversational prompts.

Understanding the underlying mental model of **Plan Mode** shifts the developer's role from a reactive debugger to an intentional architectural reviewer.

---

## 1. The Core Philosophy: "Rebuild, Don't Patch"

```text
 ❌ THE PATCHING TRAP (High Friction & Compound Context Drift)
 [ Flawed Implementation ] ──► [ Patch Prompt 1 ] ──► [ Patch Prompt 2 ] ──► Broken Foundation / Technical Debt
 
 ✅ THE ARCHITECTURAL RE-PLAN (Low Friction & Clean Context)
 [ Flawed Implementation ] ──► [ git reset --hard ] ──► [ Refine Plan ] ──► Clean Execution

```

### Why Patching Fails in Agentic AI Workflows

1. **Context Window Contamination:** Every failed attempt and patch instruction adds noise, stale assumptions, and contradictory reasoning to the LLM's context window.
2. **Compound Technical Debt:** AI agents fixing their own incomplete code tend to add workaround layers (`if` checks, defensive overrides) rather than refactoring the core implementation.
3. **Context Drift:** The further away from the original goal the conversation drifts, the higher the chance of hallucination or regression in previously working files.

---

## 2. Choosing the Right Mode: Plan Mode vs. Agent Mode

```text
                                Is the task complex or multi-file?
                                       /               \
                                 (YES)/                 \(NO)
                                     /                   \
                                    ▼                     ▼
                             PLAN MODE              AGENT MODE
                     (ReadOnly / Architectural)    (Direct Mutation)
                                    │                     │
                             Review & Refine              │
                                    │                     │
                                    ▼                     │
                              Execute Plan ◄──────────────┘

```

| Decision Variable | **Plan Mode**                                             | **Agent Mode**                                      |
| ----------------- | --------------------------------------------------------- | --------------------------------------------------- |
| **System State**  | **Read-Only / Exploratory** (No file mutations)           | **Read-Write / Direct** (Mutates file system)       |
| **Primary Goal**  | Architectural alignment, scope discovery, approach review | Rapid implementation, local fixes, repetitive edits |
| **Ideal Scope**   | Multi-file features, schema changes, refactoring          | Single-file bug fixes, quick syntax adjustments     |
| **Human Role**    | System Architect / Gatekeeper                             | Code Reviewer                                       |

---

## 3. When to Use Plan Mode

1. **Multi-System Dependencies:** Tasks touching multiple services, databases, or cross-cutting concerns (e.g., adding authentication across API routes and client UI).
2. **Ambiguous Requirements:** When there are multiple valid implementation strategies and you want to lock down the exact approach (e.g., choosing between Server Sent Events vs. WebSockets).
3. **Exploratory Refactoring:** When you need the agent to analyze an existing codebase and map out dependencies before touching any code.
4. **Architectural Review:** When you want to inspect the proposed code changes, file creations, and potential edge-case handlers before consenting to file system writes.

---

## 4. The Ideal 4-Step Plan Mode Loop

If an agent's output misses an edge case or fails architectural requirements, follow this deterministic loop:

1. **Revert Changes (`git reset --hard` / `git clean -fd`):** Completely discard the broken or half-implemented state to keep the workspace clean.
2. **Return to Plan Mode:** Switch back to planning mode to re-examine the scope.
3. **Refine the Specification:** Update the plan prompt to explicitly cover the missed edge case, constraint, or invariant.
4. **Re-execute Agent Mode:** Re-run implementation against the refined, clear specification.

---

## Summary Matrix

| Anti-Pattern                                               | Correct Engineering Pattern                                                               |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Prompting the agent to "fix" a broken multi-file refactor. | Reverting git status, updating the plan with missing constraints, and re-running.         |
| Using Agent Mode for exploratory codebase questions.       | Using Plan Mode to analyze codebase structure without making file changes.                |
| Accepting the agent's first plan blindly.                  | Reviewing the generated plan, challenging assumptions, and tightening requirements first. |

*******************

Your guide captures an important engineering principle: **separate architectural thinking from code execution when working with AI coding agents.**

However, I would refine a few statements before using this as a senior developer or AI-assisted development reference.

The biggest correction: **Plan Mode is not necessarily read-only across every AI coding tool, and Agent Mode is not necessarily unrestricted write access.** These behaviors depend on the tool and its permission configuration.

# **1. Plan Mode vs Agent Mode**

Think of the two modes as two different stages of software development.

**Plan Mode**

Think before coding

The AI investigates the codebase, understands requirements, identifies dependencies, and proposes an implementation plan.

**Agent Mode**

Execute the plan

The AI edits files, implements functionality, runs tests, analyzes errors, and makes permitted changes.

### **Architecture comparison**

| Area                 | Plan Mode                  | Agent Mode               |
| -------------------- | -------------------------- | ------------------------ |
| Primary objective    | Understand and design      | Implement and verify     |
| Code modification    | Usually avoided            | Allowed with permissions |
| Codebase analysis    | Yes                        | Yes                      |
| File creation        | Normally no                | Yes                      |
| Testing              | May inspect existing tests | Can execute tests        |
| Human responsibility | Review architecture        | Review implementation    |
| Best suited for      | Complex changes            | Implementation and fixes |

# **2. Real-world React project example**

Imagine you are working on a banking application and receive this requirement:

**Add a secure session management feature to an existing React application.**

The feature involves:

- Login and logout.
- Access token management.
- Refresh token rotation.
- Protected routes.
- API interceptors.
- Session expiration.
- Error handling.

This is not a good task to immediately hand over for coding without architectural analysis.

## **Step 1: Plan Mode**

Ask the AI agent to inspect the existing application.

Example prompt:

```plaintext
Analyze the existing React application.

I need to implement secure session management.

Requirements:
1. Login and logout.
2. Protected routes.
3. Access token handling.
4. Refresh token handling.
5. Axios request and response interceptors.
6. Session expiration handling.
7. Error handling.

Do not modify any files.

First inspect:
- Project structure
- Existing authentication logic
- API service architecture
- Routing configuration
- State management
- Existing tests

Provide:
1. Current architecture.
2. Files that need modification.
3. New files required.
4. Proposed implementation approach.
5. Security considerations.
6. Edge cases.
7. Testing strategy.
```

Expected planning output:

```plaintext
Authentication Architecture

src/
 ├── api/
 │    └── axiosInstance.ts
 │
 ├── auth/
 │    ├── AuthProvider.tsx
 │    ├── authService.ts
 │    └── useAuth.ts
 │
 ├── routes/
 │    └── ProtectedRoute.tsx
 │
 ├── components/
 │    └── SessionExpired.tsx
 │
 └── pages/
      └── Login.tsx

Implementation sequence:

1. Implement authentication service.
2. Configure API interceptors.
3. Implement AuthProvider.
4. Implement protected routes.
5. Handle refresh token failures.
6. Add session expiration behavior.
7. Add unit and integration tests.
```

The important point is that the agent first understands your existing architecture rather than inventing a new one.

## **Step 2: Review the plan**

Before implementation, review these questions:

- Does the project already have an authentication service?
- Are we duplicating existing API clients?
- Where should authentication state live?
- How will simultaneous 401 responses be handled?
- What happens when refresh token rotation fails?
- How will logout affect protected routes?
- Are the authentication cookies configured securely?

If the plan misses something, improve the specification before coding.

## **Step 3: Agent Mode**

Once you approve the architecture, ask the agent to implement it.

Example prompt:

```plaintext
Implement the approved authentication architecture.

Requirements:

1. Follow the existing project conventions.
2. Reuse existing API utilities.
3. Do not duplicate authentication logic.
4. Implement protected routes.
5. Handle refresh token failures.
6. Prevent concurrent refresh requests from creating
   multiple refresh operations.
7. Add appropriate error handling.
8. Write unit tests.
9. Run the existing test suite.
10. Report all modified and created files.

Do not change unrelated functionality.
```

## **Step 4: Review and verify**

The agent's work is not complete just because it generated code.

Verify:

- Build succeeds.
- TypeScript compilation succeeds.
- Tests pass.
- No unrelated files changed.
- Authentication flows work.
- Security assumptions match backend behavior.
- No secrets or credentials were introduced.

# **3. Rebuild vs Patch — an important correction**

Your original note says:

> Rebuild, Don't Patch.

This is useful as a warning against repeatedly adding workarounds, but it should not become an absolute engineering rule.

There are three possible approaches:

**A. Small correction — Patch**

Appropriate

A button has an incorrect label or a missing dependency causes a small bug.

Fix the affected code and add a regression test.

**B. Architectural issue — Refactor**

Recommended

Authentication logic is duplicated across several components.

Refactor into a shared authentication service.

**C. Fundamentally flawed implementation — Re-plan**

Reconsider design

The implementation uses an incorrect state model or incompatible architecture.

Revisit requirements, redesign the approach, and implement the corrected architecture.

**Senior engineering principle:** Rebuild when the foundation is wrong. Refactor when the architecture needs improvement. Patch when the defect is isolated.

# **4. Is&#x20;**`git reset --hard`**&#x20;always the right solution?**

No. This is another important correction.

Your original workflow suggests:

```bash
git reset --hard
git clean -fd
```

These commands can permanently discard uncommitted work and remove untracked files.

A safer workflow is:

**Step 1 — Inspect changes**

```bash
git status
git diff
git diff --staged
```

**Step 2 — Preserve useful work**

```bash
git stash push -u -m "Backup before AI refactor"
```

**Step 3 — Restore the appropriate files**

If you only want to undo changes in specific files:

```bash
git restore src/auth/AuthProvider.tsx
```

For staged changes:

```bash
git restore --staged src/auth/AuthProvider.tsx
```

Use `git reset --hard` or `git clean -fd` only when you have verified exactly what will be discarded.

# **5. A better AI coding workflow**

This is the workflow I would recommend for larger React projects.

**1. Requirement Analysis**

Understand business requirements and acceptance criteria.

**2. Plan Mode**

Inspect architecture, dependencies, and implementation strategy.

**3. Human Review**

Approve or refine the proposed design.

**4. Agent Mode**

Implement the approved plan.

**5. Automated Testing**

Run lint, type checks, unit tests, and integration tests.

**6. Human Code Review**

Check correctness, security, maintainability, and regressions.

**7. Commit and Merge**

# **6. Senior developer interview questions**

**Interview practice**

6 of 6 answers revealed

**Q1. Why should you use Plan Mode before implementing a multi-file React feature?**

To understand existing architecture, identify dependencies, establish scope, and prevent unnecessary or conflicting changes.

Hide answer

**Q2. Should every coding task start in Plan Mode?**

No. Small, well-defined changes can go directly to implementation.

Hide answer

**Q3. Does Plan Mode guarantee that no files will be modified?**

No universal guarantee. It depends on the specific tool and its permissions.

Hide answer

**Q4. When should you rebuild instead of patching?**

When the underlying architecture or state model is fundamentally incorrect and local fixes would add more complexity.

Hide answer

**Q5. Why is git reset --hard risky?**

It discards uncommitted tracked-file changes. Combined with git clean -fd, it can also remove untracked files.

Hide answer

**Q6. Who is responsible for reviewing AI-generated code?**

The developer. AI-generated code still needs human review, testing, security checks, and verification against requirements.

Hide answer

## **7. Interview-ready answer**

> I use Plan Mode for complex or multi-file tasks to understand the existing architecture, identify dependencies, and define an implementation strategy before making changes.
>
> After reviewing and approving the plan, I use Agent Mode to implement the solution, run tests, and verify the changes.
>
> If the implementation has a small isolated defect, I patch it. If the underlying architecture is flawed, I revisit the plan rather than continuously adding workarounds.
>
> I also use Git checkpoints and review all AI-generated changes before merging.

**Final takeaway:** AI agents should accelerate engineering work, not replace architectural judgment. The developer remains responsible for the design, security, and correctness of the final implementation.
