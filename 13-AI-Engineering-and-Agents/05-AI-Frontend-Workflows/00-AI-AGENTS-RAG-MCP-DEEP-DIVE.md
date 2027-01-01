# AI Engineering, Agents, RAG & MCP — Deep-Dive Interview Guide

> **Track 13 Flagship Guide** · Closes the #1 fastest-growing senior engineering interview topic (2026–2027).  
> **Back to Module:** [README.md](README.md) · **Track Cheat Sheet:** [../00-CHEAT-SHEET.md](../00-CHEAT-SHEET.md)

---

## 1. Modern AI Application Stack

```text
User Prompt / Event
  └── Orchestrator / Agent Loop (Plan -> Tool Call -> Observe -> Verify)
        ├── System Prompt + Rules (`AGENTS.md` / `CLAUDE.md` / `.cursor/rules`)
        ├── Context Retrieval (RAG: Chunk -> Embed -> Vector Search -> Rerank)
        ├── Tool Layer (MCP: Model Context Protocol servers & typed JSON schemas)
        ├── Model API (Streaming SSE tokens, structured JSON outputs, tool calls)
        └── Guardrails & Evals (Schema validation, PII redaction, regression evals)
```

---

## 2. RAG (Retrieval-Augmented Generation) vs. Fine-Tuning vs. Long Context

| Approach | Best For | Update Cost | Hallucination Control |
| :--- | :--- | :--- | :--- |
| **Prompt + Long Context** | Small/medium docs (< 100k tokens), one-off analysis | Instant | Good (direct grounding) |
| **RAG** | Large, frequently changing knowledge bases, citations | **Low** (re-index docs only) | **Best** (verifiable source chunks!) |
| **Fine-Tuning** | Teaching consistent style, format, tone, or narrow domain task | High (training runs + evals) | Weak for live facts (static weights) |

### Production RAG Pipeline Steps
1. **Ingestion & Chunking:** Split by semantic boundaries (headings/paragraphs, e.g., 300–600 tokens with 10–15% overlap — never mid-sentence!).
2. **Embedding:** Generate dense vectors (plus **BM25 keyword index** for **hybrid search** — crucial for exact IDs, error codes, and function names!).
3. **Retrieval & Reranking:** Fetch top-20 via hybrid search, rerank down to top-5 with a cross-encoder reranker so prompt context stays sharp.
4. **Grounded Generation:** Instruct the model to answer *only* from retrieved chunks and cite chunk IDs; return `"I don't know"` when confidence is low.
5. **Evaluation (RAG Triad):** Measure **Context Relevance**, **Groundedness (Faithfulness)**, and **Answer Relevance** on a golden test set before shipping prompt/chunk changes.

---

## 3. MCP (Model Context Protocol) — Standardized Tool Layer

Before MCP, every AI app wrote custom brittle adapters for Slack, GitHub, Postgres, and Jira. **MCP** defines a single open client-server protocol over `stdio` or HTTP+SSE exposing 3 primitives:

- **Tools:** Executable actions with strict JSON Schema input/output (`search_issues`, `run_sql_readonly`).
- **Resources:** Read-only contextual data (`file://...`, `db://schema`).
- **Prompts:** Reusable parameterized workflow templates.

### Security Rules for MCP & Tool-Calling Agents
- Apply **least privilege** (read-only DB roles, scoped OAuth tokens, no blanket shell access in production).
- Validate **every** LLM-generated tool argument with Zod/JSON Schema before executing.
- Require **human-in-the-loop confirmation** for irreversible side effects (delete, refund, send email, deploy, push).
- Defend against **indirect prompt injection** (untrusted web pages / emails / GitHub issues attempting to override system instructions!).

---

## 4. Agentic Loop Pattern (Node.js / TypeScript)

```ts
interface ToolResult {
  ok: boolean;
  output: string;
}

export async function runAgentLoop(goal: string, maxSteps = 8) {
  const messages: Array<{ role: string; content: string }> = [
    { role: "system", content: "Plan step-by-step, use tools precisely, verify results." },
    { role: "user", content: goal },
  ];

  for (let step = 0; step < maxSteps; step++) {
    const reply = await callModelWithTools(messages); // structured response
    if (!reply.toolCall) return reply.finalAnswer;

    // Validate untrusted model args before execution!
    const safeArgs = validateToolArgs(reply.toolCall.name, reply.toolCall.args);
    const result: ToolResult = await executeTool(reply.toolCall.name, safeArgs);

    messages.push({ role: "assistant", content: JSON.stringify(reply.toolCall) });
    messages.push({ role: "tool", content: JSON.stringify(result) });
  }
  throw new Error("Agent reached maxSteps without completing goal");
}
```

---

## 5. Streaming AI Responses in React / Frontend (SSE)

Why **SSE (Server-Sent Events)** beats waiting for a full response or using WebSockets for AI chat:
- LLM generation takes 5–30 seconds — streaming token-by-token cuts perceived **TTFT (Time To First Token)** from 15s → < 500ms.
- **SSE** runs over standard HTTP (`fetch` + `ReadableStream` or `EventSource`), supports CDN/proxies, and works cleanly for one-way server→client streams.
- Always wire an **`AbortController`** to a **"Stop Generating"** button so users can cancel expensive token generation mid-stream.

---

## 6. High-Frequency Senior AI Interview Q&A

1. **Why use Hybrid Search (BM25 + Vectors) instead of vector similarity alone?**
   > **Answer:** Vector embeddings capture semantic meaning well but often miss exact acronyms, error codes (`ERR_CONN_REFUSED`), SKUs, and API names. Combining BM25 lexical matching with dense vectors (via Reciprocal Rank Fusion) dramatically improves recall.

2. **How do you prevent an autonomous coding agent from silently breaking your repo?**
   > **Answer:** Constrain scope via repo rules (`AGENTS.md`), run deterministic verification gates after edits (TypeScript check, lint, unit/E2E tests), cap step budgets, and require human review of the final diff before merge.

3. **How do you debug hallucinations in a RAG chatbot?**
   > **Answer:** Split the problem in two: inspect **retrieval** first (did the right chunk actually appear in top-K? — fix chunking/hybrid search/reranking). If the chunk *was* retrieved and the model still lied, tighten **generation grounding** (temperature 0, explicit citation instructions, faithfulness evals).

4. **How do you control LLM latency and cost in production?**
   > **Answer:** Route simple tasks to smaller/faster models, cache repeated prompts & prefix contexts (prompt caching), truncate stale chat history via summarization, stream tokens immediately, and set hard token/step budgets per request.
