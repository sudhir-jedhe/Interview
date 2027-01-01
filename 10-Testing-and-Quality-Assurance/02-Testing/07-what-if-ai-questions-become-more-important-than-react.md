# How do you use AI while coding?

Here is a comprehensive, production-tested guide to answering modern **AI-in-Engineering** interview questions.

Senior engineering interviews have shifted: companies no longer just want to know if you can write code—they want to know if you are a **high-leverage developer** who uses AI to accelerate output without sacrificing code quality, security, or core architectural decisions.

---

### 1. How do you use AI while coding?

**The Core Answer:**
I treat AI as a **junior pair programmer and rapid prototyping tool**, not an autonomous software engineer. I use it to eliminate mechanical boilerplate, draft test suites, explore unfamiliar library APIs, and generate initial refactoring options. However, I maintain full ownership of the execution context, architecture, and line-by-line verification.

#### Operational Workflow

* **Boilerplate & Scaffolding:** Generating initial TypeScript interfaces, Zod validation schemas, mock datasets, or Tailwind layout structures.
* **Inline Autocomplete:** Using inline AI completion for repetitive code patterns, string transformations, or regex patterns.
* **Test Case Generation:** Feeding a pure utility function to AI and asking it to generate unit test edge cases (e.g., null states, network timeouts, boundary values).
* **Exploratory Refactoring:** Asking AI to present 2–3 alternative implementations of a complex algorithm (e.g., comparing a recursive solution against an iterative stack-based approach).

---

### 2. What AI tools do you use regularly?

**The Core Answer:**
I use a multi-tiered stack depending on the task's context window, data privacy requirements, and structural depth:

| Tool Category                      | Specific Tools                   | Primary Use Case                                                                         |
| ---------------------------------- | -------------------------------- | ---------------------------------------------------------------------------------------- |
| **IDE / Inline Assist**            | GitHub Copilot / Cursor          | Context-aware inline completions, fast boilerplate generation, multi-file edits.         |
| **Architectural / Deep Reasoning** | Claude 3.5 Sonnet / ChatGPT Plus | System design brainstorming, debugging complex state machines, analyzing stack traces.   |
| **Terminal & CLI**                 | Warp / Aider                     | Shell command generation, rapid git cherry-pick resolution, automated batch refactoring. |

---

### 3. How do you verify AI-generated code?

**The Core Answer:**
AI code is unverified code. I apply the **"Trust but Verify"** framework using static analysis, automated testing, and execution tracing.

#### Verification Pipeline

1. **Static Type Checking & Linting:** Run TypeScript in strict mode (`tsc --noEmit`) and ESLint immediately. AI frequently hallucinates non-existent API parameters or slightly inaccurate type definitions.
2. **Deterministic Unit Tests:** Never ship AI code without writing or running unit tests against it. If the AI generated both the implementation and the test, I independently write boundary test cases to prevent circular logic flaws.
3. **Security & Dependency Audit:** Verify that imported libraries actually exist (preventing **AI Package Hallucination attacks**) and ensure no hardcoded secrets, unsafe `eval()` statements, or inefficient $O(n^2)$ loops were introduced.
4. **Line-by-Line Code Review:** If I cannot explain every single line of the generated code to a peer, it does not get merged into the main branch.

---

### 4. Have you used AI for debugging?

**The Core Answer:**
Yes, AI is exceptional at **pattern matching against cryptic stack traces and root-cause analysis** across deeply nested dependencies.

#### Real-World Debugging Playbook

* **Log Analysis:** Feeding minified production stack traces or verbose browser console logs along with relevant source files to isolate race conditions or memory leak sources.
* **Hypothesis Generation:** When facing intermittent bugs (e.g., React stale closure or state hydration mismatch), I ask AI: *"Give me 4 distinct hypotheses for why this state value is evaluating to undefined on second render."*
* **Diff Isolation:** Providing git diffs that broke a staging environment and asking AI to identify subtle breaking changes in props or lifecycle handlers.

---

### 5. How do you write effective prompts?

**The Core Answer:**
Prompt engineering for developers is about **reducing ambient ambiguity** by providing strict constraints, explicit context, and desired output formats. I use the **C-R-C-O (Context, Role, Constraints, Output)** framework.

#### Prompting Framework Example

```text
[CONTEXT]: I am building a React 18 application using TypeScript, Zustand, and React Query.
[ROLE]: Act as a Principal Frontend Architect focused on web performance and memory management.
[TASK]: Refactor the attached custom hook to handle high-frequency WebSocket streams without locking the main thread.
[CONSTRAINTS]: 
- Do not use inline object definitions inside the state selector.
- Implement an in-memory batching buffer flushed via requestAnimationFrame (10 FPS).
- Include strict TypeScript types with zero 'any' declarations.
[OUTPUT]: Provide ONLY the refactored custom hook and a brief 3-bullet explanation of performance trade-offs.

```

---

### 6. What tasks should developers NOT delegate to AI?

**The Core Answer:**
AI should never be delegated tasks involving **high-level system design, security domain boundaries, domain-driven business logic, or ethical product choices.**

#### Non-Delegable Responsibilities

* **Core Business Logic & Domain Modeling:** AI does not understand your company's proprietary trade-offs, legacy database constraints, or regulatory compliance requirements.
* **Security & Auth Architecture:** Designing OAuth2 flows, RBAC permission models, or cryptographic key handling requires human accountability and auditing.
* **Performance Budgeting & Trade-offs:** Deciding whether to use Client-Side Rendering vs. Server-Side Rendering vs. Edge Streaming depends on actual user latency targets, infra costs, and SEO strategy.
* **Team Mentorship & Code Reviews:** Code reviews build team culture and shared ownership; blindly approving AI PRs destroys code quality over time.

---

### 7. Can AI improve developer productivity? How?

**The Core Answer:**
Yes, but not by writing the application for you. AI improves productivity by **reducing context-switching and shortening the feedback loop between thought and execution.**

#### Quantifiable Productivity Drivers

* **Reduced Documentation Lookup:** Instead of manually reading multi-page API documentation to find a specific array manipulation syntax, AI provides the exact snippet in seconds.
* **Automated Regression Testing:** Accelerating test creation (from 30 minutes down to 5 minutes per module) drastically improves test coverage metrics.
* **Unblocking Cognitive Stalls:** When stuck on how to structure a complex Regex or SQL join, AI provides an instant baseline, keeping the developer in a state of flow.

---

### 8. Have you built any AI-powered features?

*(Adapt this based on your project history—e.g., integrating LLM APIs, streaming text UI, RAG pipelines, or smart search).*

**The Core Answer:**
Yes. On the frontend, building AI features involves handling **asynchronous UI streams, fallback states, and latency management.**

#### Key Architectural Considerations when Building AI Features

* **Server-Sent Events (SSE) & WebSockets:** Implementing readable stream consumers (e.g., using `fetch` with `ReadableStream`) to render real-time token streaming (like ChatGPT) instead of waiting for a full HTTP response.
* **Optimistic UI & Skeleton Loading:** Managing high latency (LLM generation can take 2–5 seconds) by providing instant feedback and progressive rendering.
* **Rate Limiting & Cost Management:** Implementing client-side debouncing and token limits to prevent API overuse.
* **Handling Hallucinations in UI:** Designing fallback UI components when structured JSON outputs from LLMs fail schema validation (using libraries like Zod).

---

### 9. How do you balance AI assistance with your own engineering decisions?

**The Core Answer:**
I maintain **Architectural Sovereignty**. AI is an advisory tool that operates at the implementation layer; I operate at the system architecture, code health, and product design layer.

#### The Balance Matrix

```text
                  HIGH COGNITIVE IMPACT
                            ▲
                            │  HUMAN OWNERSHIP DOMAIN
                            │  • System Architecture
                            │  • Security & Auth
                            │  • Domain Data Modeling
                            │  • Business Trade-offs
                            │
────────────────────────────┼────────────────────────────►
                            │
                            │  AI ASSISTED DOMAIN
                            │  • Syntax & Boilerplate
                            │  • Unit Test Generation
                            │  • Regex & SQL Builders
                            │  • Log Parsing
                            │
                            ▼
                  LOW COGNITIVE IMPACT

```

* **The Developer Owns:** The "Why" and the "What" (Architecture, Security, State Flow, Data Models, Trade-offs).
* **AI Assists With:** The "How" at a micro-level (Syntax, Transformations, Test Mocks, Boilerplate).

---

### Summary Checklist for the Interview

When answering these questions in an interview, emphasize these 4 principles:

1. **Accountability:** Always state that *you* are responsible for the code merged, not the AI.
2. **Security Consciousness:** Mention that you never feed sensitive company credentials, private keys, or PII into public LLMs.
3. **Verification Mindset:** Emphasize strict typing, linting, and automated unit tests.
4. **Seniority:** Frame AI as a leverage multiplier that frees you up to focus on higher-level system architecture and product delivery.

![alt text](image-5.png)
