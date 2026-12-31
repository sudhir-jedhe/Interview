This is a powerful extension of the AI engineering team concept from your previous example.

The important distinction is that **Git worktrees provide workspace isolation, not complete agent isolation or automatic collaboration**.

You can run four AI coding agents against one Git repository, each with its own working directory and branch, while an orchestrator manages dependencies and integration.

Let's examine how to implement this reliably.

# **1. Architecture: Four agents, one repository**

**Orchestrator Agent**

Task decomposition · Dependencies · Integration · Progress

Agent A

**Frontend**

React UI

feat/ui

Agent B

**Backend**

Node.js APIs

feat/api

Agent C

**Testing**

Unit / Integration

feat/tests

Agent D

**Refactoring**

Code quality

refactor/core

**Integration Branch**

Merge · Regression tests · Human approval

# **2. What exactly does Git worktree do?**

Normally, a Git repository has one working directory.

If you switch branches, the working directory changes.

Git worktrees let you create multiple working directories attached to the same repository.

Each worktree can check out a different branch.

[How Git worktrees work | Daniel Zuloaga](https://images.openai.com/static-rsc-4/ZO3mqqkcKuA-kXW4PbCydAqLr-F8EVZG9migl2bcpcFMkCSTmubmlNF7ku7CKWAoNHFo2Puv7z3nNnkB3kjSvkNHpY-iCvIcc32oUhd0gCtyNGzxHj_c_oGczO1RlYr7B6x7GL6J8ox9RQ8ZRs8BKsgUaaKmH7P7C_HNekx6RMc?purpose=inline)

[zulo.dev](https://www.zulo.dev/blog/how-git-worktrees-work?utm_source=chatgpt.com)

Example:

```bash
# Main repository
cd habitflow

# Create isolated working directories
git worktree add ../habitflow-ui -b feat/ui
git worktree add ../habitflow-api -b feat/api
git worktree add ../habitflow-tests -b feat/tests
git worktree add ../habitflow-refactor -b refactor/core

# Inspect worktrees
git worktree list
```

Result:

```plaintext
habitflow/
  main branch

habitflow-ui/
  feat/ui

habitflow-api/
  feat/api

habitflow-tests/
  feat/tests

habitflow-refactor/
  refactor/core
```

All worktrees share the same underlying Git repository and object database, but have separate working directories and indexes.

**Important:** They do not share the same working files. One agent's uncommitted changes are not automatically visible to another agent.

# **3. Run the agents in parallel**

Each agent receives its own workspace and instructions.

| Agent    | Assigned responsibility        | Files it owns                      |
| -------- | ------------------------------ | ---------------------------------- |
| UI       | Habit dashboard and components | `frontend/src/features/dashboard/` |
| API      | Habit endpoints                | `backend/src/modules/habits/`      |
| Tests    | API and UI tests               | `tests/`                           |
| Refactor | Shared utilities               | `shared/utils/`                    |

Example terminal commands:

```bash
# Terminal 1
cd ../habitflow-ui
npm install
# Start frontend agent

# Terminal 2
cd ../habitflow-api
npm install
# Start backend agent

# Terminal 3
cd ../habitflow-tests
npm install
# Start testing agent

# Terminal 4
cd ../habitflow-refactor
npm install
# Start refactoring agent
```

The commands above prepare the workspaces; the actual agent processes depend on the AI coding tool you use.

# **4. The biggest challenge: Shared contracts**

Consider the Habit Tracker application.

The frontend agent needs this API:

```typescript
interface Habit {
  id: string;
  name: string;
  completed: boolean;
}
```

But the backend agent independently implements:

```typescript
interface Habit {
  id: string;
  title: string;
  status: "ACTIVE" | "COMPLETED";
}
```

Both agents may finish successfully, but the application breaks when integrated.

The solution is to establish shared contracts before parallel implementation.

For example:

```typescript
// shared/contracts/habit.ts

export interface Habit {
  id: string;
  name: string;
  status: "ACTIVE" | "COMPLETED";
  target: number;
  progress: number;
}
```

Then:

- Frontend agent consumes the contract.
- Backend agent implements the contract.
- Testing agent writes contract-based tests.
- Refactoring agent must preserve the contract.

For production APIs, also validate actual runtime payloads using Zod or generated OpenAPI clients. TypeScript interfaces alone do not validate network responses.

# **5. Orchestrator: The most important part**

The orchestrator should not simply tell four agents to work simultaneously.

It must understand dependencies.

Example task graph:

Analyze RequirementsDefine API ContractsFrontend AgentBackend AgentTesting AgentIntegrationContract Test ExecutionRefactoring AgentQuality GatesFix and RevalidateHuman ApprovalFailPass

Notice that the testing agent can begin with contract tests before the implementation is finished.

However, testing implementation details that have not stabilized can cause unnecessary rework.

A good orchestrator manages:

1. Task ownership.
2. File ownership.
3. Shared contract versions.
4. Dependencies.
5. Agent completion status.
6. Branch and commit tracking.
7. Conflict detection.
8. Integration order.
9. Test execution.
10. Human approval.

# **6. Git merge and integration**

Once agents finish their assignments, integrate their branches.

Start by checking the branches:

```bash
git worktree list

git log --oneline --all --graph
```

Then merge completed work into an integration branch:

```bash
git switch main

git switch -c integration/habit-feature

git merge feat/ui
git merge feat/api
git merge feat/tests
git merge refactor/core
```

If there are conflicts:

```bash
git status

# Resolve conflicts in affected files

git add .
git commit
```

Finally:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

For a production team, prefer reviewed pull requests and controlled integration rather than automatically merging every agent branch.

# **7. Common problems and solutions**

| Problem                                  | Solution                                  |
| ---------------------------------------- | ----------------------------------------- |
| Two agents edit the same file            | Explicit file ownership                   |
| API contract mismatch                    | Shared versioned contracts                |
| Agent commits incomplete code            | Completion criteria and CI                |
| Tests depend on unfinished features      | Contract-first test development           |
| Refactoring breaks UI                    | Regression tests                          |
| Merge conflicts                          | Smaller branches and frequent integration |
| Agent overwrites another agent's changes | Separate worktrees                        |
| Agent installs incompatible dependencies | Shared dependency policy                  |
| Database migrations conflict             | One migration owner                       |
| Agents run out of context                | Targeted repository retrieval             |

## **Important worktree limitations**

- A branch can only be checked out in one worktree at a time.
- Worktrees share Git metadata and objects, not independent repository histories.
- Each worktree may need its own dependency installation and build output.
- Shared external resources such as a development database, ports, caches and test accounts can still conflict.
- Concurrent changes to `package.json`, lockfiles and shared configuration need coordination.
- Worktrees do not isolate permissions, secrets, network access or external side effects.

# **8. A practical orchestrator prompt**

Use this as the initial instruction for your orchestrator.

# ROLE: Multi-Agent Software Engineering Orchestrator

You coordinate multiple AI coding agents working on one Git repository using isolated Git worktrees.

## OBJECTIVE

Deliver a complete feature through parallel implementation while protecting repository integrity.

## AGENTS

1. Frontend Agent
   - Owns assigned React components and frontend features.
2. Backend Agent
   - Owns assigned Node.js APIs and business logic.
3. Testing Agent
   - Owns assigned unit, integration and E2E tests.
4. Refactoring Agent
   - Owns assigned shared utilities and architectural improvements.

## RULES

1. Inspect the repository before assigning tasks.
2. Create an explicit implementation plan.
3. Define shared interfaces and API contracts first.
4. Assign each agent a separate Git worktree and branch.
5. Define file ownership for every task.
6. Do not assign overlapping file modifications without coordination.
7. Identify task dependencies.
8. Run independent tasks in parallel.
9. Do not let agents directly modify the main branch.
10. Require each agent to commit its completed work.
11. Require test results and a summary of modified files.
12. Integrate changes through a controlled integration branch.
13. Resolve merge conflicts carefully.
14. Run regression tests after integration.
15. Never claim successful validation without actual execution.
16. Require human approval before production deployment.

## AGENT COMPLETION REPORT

Each agent must report:

- Assigned task
- Files created or modified
- Implementation summary
- Branch name
- Commit SHA
- Tests executed
- Test results
- Known issues
- Dependencies on other agents

## ORCHESTRATOR COMPLETION REPORT

Report:

- Tasks completed
- Tasks remaining
- Branches integrated
- Merge conflicts
- Test results
- Security findings
- Architectural concerns
- Outstanding risks
- Human approval requirements

Begin by inspecting the repository and producing the task dependency graph. Do not modify files until ownership and contracts are defined.

# **9. Advanced: How to prevent agents from stepping on each other's changes**

A more mature approach uses four layers of protection.

**Layer 1 — Git isolation**

Separate worktree and branch for each agent.

**Layer 2 — Ownership**

Assign file and module ownership; use coordination or locks for exceptional shared-file modifications.

**Layer 3 — Automated verification**

Linting, type checks, contract tests, regression tests and security scans.

**Layer 4 — Human control**

Review important changes, resolve architectural disagreements and approve deployment.

# **10. When should you use parallel agents?**

| Task                                       | Recommended approach            |
| ------------------------------------------ | ------------------------------- |
| Frontend and backend with stable contracts | Parallel                        |
| Independent test generation                | Parallel                        |
| Separate documentation modules             | Parallel                        |
| Multiple agents modifying one component    | Usually sequential              |
| Database schema redesign                   | One owner, reviewed by others   |
| Shared authentication refactor             | Coordinated, usually sequential |
| Independent feature modules                | Parallel                        |
| Production deployment                      | Controlled single workflow      |

**My recommendation:** Start with two agents, not four. Use one for frontend and another for backend, establish shared API contracts, and validate the integration process. Then introduce testing and refactoring agents.

The biggest performance gain comes from parallelizing independent work, not maximizing the number of agents.

**The engineering principle:**

One repository + isolated worktrees + explicit ownership + shared contracts + orchestrated integration + automated verification = scalable parallel AI development.
