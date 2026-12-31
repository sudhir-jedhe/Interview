# AI Engineering, Prompting & Agent Workflows — Quick Cheat Sheet

> **Back to Track:** [README.md](README.md) · **Searchable Index:** [INDEX.md](INDEX.md) · **Start Lesson 1 →** [01-Prompt-Engineering/](01-Prompt-Engineering/README.md)

---

## 1. The 4S Prompting Framework

| S | Question It Answers | Example |
| :--- | :--- | :--- |
| **Scene** | What role & context? | "You are a senior React engineer reviewing a checkout flow..." |
| **Scope** | Exact files, constraints, what NOT to touch? | "Edit only `Cart.tsx`; keep existing API contracts." |
| **Steps** | How to approach & verify? | "1. Diagnose bug 2. Fix minimally 3. Run unit tests." |
| **Standard** | What does "done" & output format look like? | "Concise diff + test output, 0 lint errors." |

---

## 2. AI Coding Agent Loop

```text
Context (Rules / Repo Map / Specs)
  └── Plan (Small, verifiable milestones)
        └── Execute (Scoped tool calls / edits)
              └── Verify (Tests, lint, build, visual check)
                    └── Review (Human checks diff, security, edge cases)
```

---

## 3. High-Leverage Rules & Context Hygiene

- Keep persistent instructions (`AGENTS.md`, `.cursor/rules`, `CLAUDE.md`) **short, specific, and testable**.
- Specify **commands to verify** (build, test, typecheck) so agents self-correct before finishing.
- Give exact **file paths & error logs** instead of vague descriptions ("it's broken").
- Treat LLM outputs as **untrusted drafts** for auth, crypto, SQL, and destructive scripts—always verify.

---

## 4. Self-Check Quiz (Try Before Expanding!)

### Q1. Why does decomposing a big task into spec → plan → verified slices dramatically improve agent quality?
<details><summary>Show Answer</summary>

Long open-ended edits compound small assumptions and overflow focused context. Specifying interfaces first and verifying each small slice catches mistakes immediately.
</details>

### Q2. What belongs in a project rules file vs. a one-off prompt?
<details><summary>Show Answer</summary>

Put **durable repo conventions** (architecture, test commands, naming, forbidden patterns) in rules files. Put **task-specific goals, bug logs, and acceptance criteria** in the prompt.
</details>

### Q3. What is **RAG** (Retrieval-Augmented Generation) vs. fine-tuning?
<details><summary>Show Answer</summary>

**RAG** fetches up-to-date external facts at query time into the prompt context (cheap to update, auditable citations). **Fine-tuning** alters model weights to teach style/format/domain behavior.
</details>
