# **Model, MCP and Agent in Claude – Explained for a Senior React Developer**

These are three important concepts in Claude, but they solve three different problems:

- **Model:** The AI brain that understands instructions and generates answers.
- **MCP:** The connection mechanism that lets Claude access external tools and data.
- **Agent:** An AI system that uses a model, tools, instructions and context to complete multi-step tasks.

Let's understand each one using a practical React development example.

## **1. Understand the big picture**

**Developer**

"Review my React application and fix the bugs."

## **Claude Agent**

Coordinates the task

**Model**

Understands, reasons and decides what to do

**Instructions and context**

CLAUDE.md, rules and skills

**MCP and other tools**

Connects to GitHub, databases and other systems

**Result**

Code review, suggested fixes, tests and report

The model provides intelligence, MCP provides connectivity, and the agent coordinates the work.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://claude.com&sz=32)

Claude by Anthropic+2

## **2. What is a Model in Claude?**

A model is the underlying AI that processes your prompt and produces a response.

Think of it as the brain of Claude.

For example, you ask:

```plaintext
Explain why useEffect runs twice
in React StrictMode.
```

The model:

1. Reads your question.
2. Understands the React concepts involved.
3. Reasons about the behavior.
4. Generates an explanation.

### **Claude model families**

Anthropic offers different model families for different performance and cost requirements. The available models and names can change.

| Model family | General purpose                              |
| ------------ | -------------------------------------------- |
| Opus         | Complex reasoning and demanding coding tasks |
| Sonnet       | General-purpose coding and development       |
| Haiku        | Faster, lighter tasks                        |

Check the current [Claude model documentation](https://platform.claude.com/docs/en/home?utm_source=chatgpt.com) for available models and their capabilities.

### **Which model should you use for React development?**

| Development task        | Suggested model tier |
| ----------------------- | -------------------- |
| Simple JSX changes      | Haiku                |
| Basic React components  | Sonnet               |
| API integration         | Sonnet               |
| Complex architecture    | Opus                 |
| Difficult debugging     | Opus                 |
| Large-scale code review | Opus                 |
| Simple test generation  | Haiku or Sonnet      |

These are starting recommendations, not fixed rules. Test the available models against your actual codebase.

**Example:**

```plaintext
Task: Create a reusable React Button.

Use a faster model for this straightforward task.
```

For a more complicated task:

```plaintext
Task: Debug a race condition involving
React state, WebSockets and API requests.

Investigate the root cause and compare
possible architectural solutions.
```

A stronger reasoning model may be more useful here.

## **3. What is MCP in Claude?**

MCP stands for **Model Context Protocol**.

It is an open standard that allows AI applications such as Claude to connect with external tools and data sources.

Imagine Claude is reviewing your React application.

Without an appropriate integration, you might need to manually provide:

- GitHub pull request details.
- Database schema.
- Project documentation.
- Issue tracker information.

With MCP, Claude can connect to supported systems and access the tools and information they expose, subject to permissions.

### **MCP architecture**

**Claude**

MCP client

**MCP Protocol**

Standardized communication

**GitHub MCP**

Repository and PR information

**Database MCP**

Schema and permitted queries

**Slack MCP**

Messages and discussions

**Documentation MCP**

Technical documentation

### **How does MCP work?**

Suppose you ask:

```plaintext
Check the latest GitHub pull request.

Review the React code and identify:
- Bugs
- Missing tests
- Performance issues
```

The flow is:

1. Claude understands your request.
2. It identifies that GitHub access is needed.
3. It selects an available MCP tool.
4. The MCP server receives the request.
5. The server accesses GitHub according to its permissions.
6. The result is returned to Claude.
7. Claude analyzes the result and prepares a review.

MCP servers can expose three main capabilities:

| MCP capability | Purpose                           |
| -------------- | --------------------------------- |
| Tools          | Perform actions or operations     |
| Resources      | Provide contextual data           |
| Prompts        | Provide reusable prompt templates |

Official reference: [Model Context Protocol documentation](https://modelcontextprotocol.io/?utm_source=chatgpt.com).&#x20;

[image](https://www.google.com/s2/favicons?domain=https://claude.com&sz=32)

Claude by Anthropic+1

## **4. What is an Agent in Claude?**

An Agent is an AI system that can work toward a goal through multiple steps, using a model, instructions, tools and context.

A normal chatbot typically answers a question.

An agent can:

1. Understand a task.
2. Plan the work.
3. Select tools.
4. Execute operations.
5. Inspect results.
6. Adjust its approach.
7. Complete the task.

### **Example: React code review agent**

You give Claude this instruction:

```plaintext
Review my React transaction dashboard.

Find:
1. Unnecessary rerenders.
2. API race conditions.
3. TypeScript errors.
4. Missing test cases.
5. Accessibility problems.

Suggest fixes and validate them.
```

An agentic workflow might look like this:

**Task received**

Review the React dashboard.

**Planning**

Identify relevant files and review requirements.

**Tool selection**

Use repository search, file reading and test commands.

**Execution**

Inspect components and run checks.

**Observation**

Inspect test failures and discovered problems.

**Final report**

Findings, recommended fixes and actual validation results.

The important difference is that the agent can continue through multiple tool interactions instead of stopping after one answer.

Anthropic describes agents as systems that plan, make decisions and use tools across multiple steps.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://assets.claude.com&sz=32)

assets.claude.com+1

## **5. What are Subagents?**

Subagents are specialized agents that a main Claude agent can delegate independent tasks to.

Imagine you are reviewing a large React application.

Instead of having one agent investigate everything, you can delegate:

**Main React Agent**

Coordinates the code review.

**Performance Agent**

Checks rerenders and bundle size.

**Security Agent**

Checks security risks.

**Testing Agent**

Identifies missing tests.

**Architecture Agent**

Reviews component structure.

**Main Agent Report**

Combines findings and identifies priorities.

Each subagent can have:

- Its own context window.
- Its own instructions.
- Specific tool permissions.
- A specialized responsibility.
- A selected model.

This is particularly useful for parallel code reviews and large codebases. However, subagents consume additional usage, so don't use them for every small task.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://code.claude.com&sz=32)

Claude Code Docs+1

## **6. Model vs MCP vs Agent vs Subagent**

This is the most important comparison.

| Concept   | What it does                  | React example                 |
| --------- | ----------------------------- | ----------------------------- |
| Model     | Provides AI intelligence      | Understands React code        |
| MCP       | Connects external systems     | Reads GitHub PR               |
| Agent     | Coordinates multi-step work   | Reviews and tests application |
| Subagent  | Handles specialized tasks     | Performance review            |
| Skill     | Supplies reusable expertise   | React code-review procedure   |
| CLAUDE.md | Supplies project instructions | Coding standards              |

Remember:

- Model = Brain.
- MCP = Connection.
- Agent = Worker/coordinator.
- Subagent = Specialist.
- Skill = Knowledge and procedure.
- CLAUDE.md = Project instructions.

## **7. How these work together in a real React project**

Suppose you want to review a pull request.

You ask:

```plaintext
Review PR #125 in my React application.

Check architecture, performance,
security and testing.

Identify critical problems first.
Do not modify files.
```

Here's how the concepts fit together:

| Step | Component | Responsibility               |
| ---- | --------- | ---------------------------- |
| 1    | Model     | Understands the request      |
| 2    | Agent     | Plans the review             |
| 3    | MCP       | Retrieves PR information     |
| 4    | Subagents | Review separate concerns     |
| 5    | Skills    | Apply review procedures      |
| 6    | Model     | Analyzes findings            |
| 7    | Agent     | Produces consolidated report |

The final report might look like:

```plaintext
PR #125 Review

Critical:
- None identified.

High:
- Missing authorization check in API flow.

Medium:
- Search requests can return stale results.
- Large transaction list needs virtualization review.

Low:
- Duplicate component styling.

Recommended actions:
1. Correct authorization.
2. Add race-condition regression test.
3. Measure list rendering performance.
```

This is an example of the architecture, not a claim about a real pull request.

## **8. How to create your own React subagents in Claude Code**

Claude Code supports custom subagents defined as Markdown files.

Create:

```plaintext
.claude/
└── agents/
    ├── react-reviewer.md
    ├── performance-reviewer.md
    └── test-reviewer.md
```

Example: `.claude/agents/react-reviewer.md`

```markdown
---
name: react-reviewer
description: Reviews React components for correctness, maintainability and accessibility.
tools: Read, Grep, Glob
---

You are a senior React code reviewer.

Review:

- React hooks.
- Component architecture.
- State management.
- Accessibility.
- TypeScript safety.
- Async race conditions.

Do not modify files.

Return only actionable findings with:

- Severity.
- File location.
- Problem.
- Recommended fix.
- Suggested regression test.
```

The restricted tool list makes this a read-only reviewer rather than an agent that can directly edit your source files.

You can create a performance reviewer in a similar way.

Invoke a custom subagent by asking Claude Code to use the `react-reviewer` subagent for your review. Claude can also delegate automatically when the task and agent description match.

Official guide: [Create custom Claude Code subagents](https://code.claude.com/docs/en/sub-agents?search=debug&utm_source=chatgpt.com).

## **9. When should you use each one?**

| Situation                             | What to use                |
| ------------------------------------- | -------------------------- |
| Explain React hooks                   | Model                      |
| Analyze a component                   | Model or Claude Code agent |
| Access GitHub pull requests           | MCP                        |
| Access external project documentation | MCP                        |
| Implement a complete feature          | Agent                      |
| Review security independently         | Subagent                   |
| Reuse testing instructions            | Skill                      |
| Define coding conventions             | CLAUDE.md                  |

## **10. Test your understanding**

**Knowledge check**

0/5 answered

**1. Which component provides AI intelligence?**

MCP

Model

Subagent

**2. Which protocol connects Claude to external systems?**

MCP

React Router

CLAUDE.md

**3. Which component coordinates multi-step work?**

Model only

Agent

CSS

**4. You want an independent security review. What is useful?**

Subagent

CSS module

useMemo

**5. Where should reusable React review procedures live?**

MCP server

Skill

Database index

Check answers

**My recommendation:** For your React development workflow, start with one strong model, Claude Code, a small number of MCP integrations, and three focused subagents: React Reviewer, Performance Reviewer and Testing Reviewer. Add complexity only when it solves a real problem.
