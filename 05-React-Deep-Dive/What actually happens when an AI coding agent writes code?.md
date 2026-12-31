This is essentially the **AI Coding Agent Execution Lifecycle**. The important distinction is that an AI coding agent is not simply an LLM generating code. It is an LLM operating inside an iterative system that provides repository context, tools, execution feedback and permissions.

Let's understand what happens internally, using a practical example.

# **1. Complete AI coding agent workflow**

**1. User Request**

Add pagination to the transaction dashboard.

**2. Repository Understanding**

Scan files, dependencies, architecture and conventions.

**3. Context Selection**

Retrieve relevant components, hooks, APIs and tests.

**4. Planning**

Break the task into implementation steps.

**5. Code Generation**

Create or modify the required files.

**6. Tool Execution**

Run commands, inspect files and execute builds.

**7. Testing & Verification**

Run tests, type checks and integration checks.

**8. Repair Loop**

Analyze failures → modify code → execute tests again.

**9. Pull Request**

Summarize changes, verification results and known limitations.

The repair loop can return to code generation, planning or context retrieval. It is not strictly a one-way pipeline.

# **2. What actually happens at each stage?**

Let's use this requirement:

> Implement server-side pagination for a React transaction dashboard with 50,000 records.

### **Stage 1: Repository understanding**

The agent starts by exploring the repository.

```bash
ls
find src -maxdepth 3 -type f
cat package.json
```

It identifies:

```plaintext
src/
 ├── components/
 │    └── TransactionTable.tsx
 ├── hooks/
 │    └── useTransactions.ts
 ├── services/
 │    └── transactionService.ts
 ├── types/
 │    └── transaction.ts
 └── pages/
      └── Dashboard.tsx
```

It also investigates:

- React and TypeScript versions.
- Existing API patterns.
- State management.
- Routing conventions.
- Testing frameworks.
- Project instructions such as `AGENTS.md`.

**Important:** Repository understanding does not mean reading every file. It builds an index and investigates relevant areas.

### **Stage 2: Context selection**

The agent retrieves relevant files.

For example:

| File                        | Why it matters                |
| --------------------------- | ----------------------------- |
| `TransactionTable.tsx`      | Existing table implementation |
| `useTransactions.ts`        | Data fetching                 |
| `transactionService.ts`     | API communication             |
| `transaction.ts`            | Type definitions              |
| `TransactionTable.test.tsx` | Existing test expectations    |

It may combine:

- Keyword search.
- AST and symbol references.
- Dependency graph traversal.
- Semantic/vector search.
- Direct file inspection.

The objective is to provide the LLM with enough relevant information without exhausting its context window.

### **Stage 3: Planning**

Instead of immediately writing code, the agent creates a plan.

```plaintext
Task: Implement server-side pagination

1. Inspect existing transaction API.
2. Define pagination request and response types.
3. Update transaction service.
4. Update useTransactions hook.
5. Add pagination controls.
6. Handle loading and error states.
7. Preserve sorting and filtering behavior.
8. Write unit and integration tests.
9. Run build and type checks.
```

A good plan also identifies dependencies and potential risks.

For example, changing pagination without coordinating sorting and filtering can produce incorrect results.

### **Stage 4: Code generation**

The agent modifies the necessary files.

Example API contract:

```typescript
interface PaginationParams {
  page: number;
  pageSize: number;
}

interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
```

Service:

```typescript
async function getTransactions(
  params: PaginationParams,
): Promise<PaginatedResponse<Transaction>> {
  const response = await api.get("/transactions", {
    params,
  });

  return response.data;
}
```

React hook:

```typescript
function useTransactions(page: number) {
  return useQuery({
    queryKey: ["transactions", page],
    queryFn: () =>
      getTransactions({
        page,
        pageSize: 20,
      }),
    placeholderData: (previous) => previous,
  });
}
```

The agent should also verify whether the existing API uses zero-based or one-based pages and whether its response contract matches this example.

### **Stage 5: Tool execution**

The agent interacts with the development environment.

For example:

```bash
npm install
npm run lint
npm run typecheck
npm run test
npm run build
```

The LLM does not magically execute these commands. An agent runtime provides tools to execute commands and return their output.

A simplified architecture:

**LLM / Reasoning Engine**

**Agent Runtime / Tool Executor**

File system

Terminal

Git

Browser

Test runner

Package manager

Tool results are returned to the agent as new observations.

### **Stage 6: Testing and verification**

The agent checks multiple layers.

| Verification      | What it catches                 |
| ----------------- | ------------------------------- |
| TypeScript        | Type errors                     |
| ESLint            | Code quality issues             |
| Unit tests        | Individual function behavior    |
| Component tests   | UI interactions                 |
| Integration tests | API and component integration   |
| E2E tests         | Complete user workflows         |
| Build             | Compilation and bundling issues |

For pagination, important scenarios include:

- First and last page.
- Empty results.
- API failure.
- Changing page while a request is pending.
- Changing filters and resetting the page.
- Rapid page navigation.
- Incorrect or outdated API responses.

### **Stage 7: Repair loop**

Suppose the test fails:

```plaintext
FAIL TransactionTable.test.tsx

Expected:
Showing 1-20 of 100

Received:
Showing 1-20 of 0
```

The agent must investigate:

1. Read the failing test.
2. Inspect the API response.
3. Check the pagination calculation.
4. Identify the incorrect assumption.
5. Modify the implementation.
6. Run the test again.

This is the most important part of agentic development.

The agent observes the result of its actions and uses that feedback to decide its next action.

### **Stage 8: Pull request**

Once verification succeeds, the agent can prepare a PR containing:

```plaintext
Title:
Add server-side transaction pagination

Changes:
- Added pagination request/response types.
- Updated transaction API service.
- Added pagination support to useTransactions.
- Added pagination controls.
- Handled loading and empty states.

Verification:
- TypeScript: Passed
- ESLint: Passed
- Unit tests: Passed
- Production build: Passed

Known limitations:
- API performance has not been benchmarked at production scale.
```

Passing tests should not be represented as proof that the implementation is completely correct.

# **3. The actual architecture behind a coding agent**

There are several distinct components working together.

| Component           | Responsibility                            |
| ------------------- | ----------------------------------------- |
| LLM                 | Reasoning, planning and code generation   |
| Context engine      | Retrieves relevant repository information |
| Agent runtime       | Maintains the execution loop              |
| Tool executor       | Runs commands and accesses files          |
| Memory              | Preserves useful information across tasks |
| Verification engine | Executes tests and quality checks         |
| Permission system   | Controls what actions are allowed         |

A useful distinction:

- **LLM:** Decides what should happen next.
- **Agent runtime:** Manages the execution cycle.
- **Tools:** Perform operations.
- **Environment:** Contains the actual code and resources.
- **Verification:** Checks the results.

# **4. Important senior-level engineering scenarios**

These are the problems that separate a basic coding agent from a production-grade coding agent.

| Scenario                                   | Expected engineering solution                      |
| ------------------------------------------ | -------------------------------------------------- |
| Agent edits the wrong file                 | Symbol-aware retrieval and file ownership          |
| Two agents modify the same file            | Git worktrees and conflict management              |
| Tests pass but behavior is incorrect       | Integration, E2E and human verification            |
| Agent enters an infinite repair loop       | Retry limits and execution budgets                 |
| Command deletes important files            | Permission boundaries and approval gates           |
| Context becomes outdated                   | Incremental indexing and fresh file inspection     |
| API contract changes during implementation | Contract versioning and dependency revalidation    |
| Agent exposes secrets                      | Secret filtering and restricted environment access |
| Build succeeds but performance degrades    | Profiling and performance budgets                  |
| Agent claims success without running tests | Evidence-based completion reporting                |

# **5. How this connects to the concepts you've been exploring**

These concepts fit together into one larger architecture:

| Previously explored concept | Role in coding agents                              |
| --------------------------- | -------------------------------------------------- |
| AST parsing                 | Understand code structure                          |
| Symbol graph                | Find definitions and references                    |
| Semantic search             | Retrieve conceptually relevant code                |
| RAG                         | Supply relevant repository context                 |
| MCP                         | Standardize access to external tools and resources |
| Agent Skills                | Define reusable capabilities                       |
| Agent Memory                | Preserve useful project knowledge                  |
| Git Worktrees               | Isolate parallel development                       |
| Multi-agent orchestration   | Delegate specialized tasks                         |
| CI/CD                       | Independently verify changes                       |

## **6. A practical project to build**

Recommended advanced project

**AI Software Engineering Agent**

Build a system with these modules:

```plaintext
ai-engineering-agent/
├── repository-indexer/
├── ast-parser/
├── symbol-graph/
├── semantic-retrieval/
├── context-manager/
├── planning-engine/
├── agent-runtime/
├── tool-executor/
├── memory-manager/
├── verification-engine/
├── git-integration/
└── approval-manager/
```

Suggested implementation phases:

1. Build a repository scanner and file retriever.
2. Add AST parsing and symbol references.
3. Add context selection and task planning.
4. Integrate an LLM with a tool-calling loop.
5. Add terminal and filesystem tools with restricted permissions.
6. Add automated testing and repair loops.
7. Add Git branch and pull-request integration.
8. Add multi-agent execution using separate worktrees.

**The central takeaway:** An AI coding agent is best understood as a feedback-driven software automation system, with an LLM as its reasoning component—not simply a code generator.
