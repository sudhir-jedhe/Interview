**How does an AI agent connect to GitHub, databases, filesystems, APIs and external applications?**\
\
Imagine building an AI coding agent that can inspect your repository, retrieve database schemas, create GitHub issues and interact with external services.\
\
Instead of building a completely different integration for every AI application, you can use a standardized protocol.\
\
That's where **Model Context Protocol (MCP)** comes in. 🚀\
\
Think of MCP as a USB-C-like standard for AI integrations.\
\
🧠 **1. What is MCP?**\
An open protocol that standardizes how AI applications connect to external tools, resources and services.\
\
🏗️ **2. MCP Architecture**\
🔹 Host — The AI application or IDE.\
🔹 Client — Manages communication with an MCP server.\
🔹 Server — Exposes capabilities to the client.\
\
⚙️ **3. Three Core Server Primitives**\
🛠️ Tools — Execute operations and interact with external systems.\
📚 Resources — Provide contextual data such as files, documents and database schemas.\
📝 Prompts — Provide reusable interaction templates.\
\
🔄 **4. How MCP Works**\
• Establish a connection.\
• Initialize and negotiate capabilities.\
• Discover available tools and resources.\
• Select and invoke the appropriate capability.\
• Receive results and use them in the AI workflow.\
\
📡 **5. Communication**\
MCP uses JSON-RPC 2.0, with transports such as stdio for local integrations and Streamable HTTP for remote connections.\
\
💻 **6. Real-World Applications**\
🔹 AI coding assistants\
🔹 Database exploration\
🔹 GitHub automation\
🔹 Browser automation\
🔹 Enterprise knowledge retrieval\
🔹 DevOps workflows\
🔹 Custom AI agents\
\
🛡️ **7. Security Matters**\
Connecting AI to external systems introduces real responsibilities.\
Implement authentication, least-privilege permissions, input validation, approval gates and audit logging.\
\
MCP provides standardized connectivity, not automatic trust.\
\
🎯 **Why should developers learn MCP?**\
Knowing how to write prompts is useful. Knowing how to connect AI to real software systems is an entirely different engineering skil

Your MCP explanation is a good foundation. For a senior full-stack developer, the important next step is understanding **how MCP actually connects an AI agent to real systems, how tool execution works, and where security and control belong.**

# **MCP — Model Context Protocol: Senior Developer Deep Dive**

## **1. First, understand the architecture**

Think of an AI coding assistant connected to GitHub, PostgreSQL and a local repository.

[When AI Tools Turn Against You: Operationalizing MCP Server Security with the Splunk MCP TA | Splunk](https://images.openai.com/static-rsc-4/oaHbLWjGu8DaWKsX_lKOr-wnpfA4FJjiGxK6Xk2qHPIWqWXWoM0epxnZYegCUxd5eiXcdUGir43hvVXPiQXFCLcqCOndPJU0WYOKzQy8uPzvTjQIUbDmD6UXQcHLJfnUaV-ACu7yn1fFtDx9sYEwXCFKFYcYJQu8O3XfGaQOshw?purpose=inline)

[splunk.com](https://www.splunk.com/en_us/blog/security/securing-ai-agents-model-context-protocol.html?utm_source=chatgpt.com)

There are three main components:

| Component | Responsibility                                             |
| --------- | ---------------------------------------------------------- |
| Host      | AI application, such as an IDE or desktop assistant        |
| Client    | Maintains an MCP connection and communicates with a server |
| Server    | Exposes tools, resources and prompts                       |

**Important distinction:** The AI model does not directly connect to GitHub, PostgreSQL or your filesystem. The host coordinates the model and MCP clients, and the MCP servers provide controlled access to external capabilities.

## **2. MCP's three core primitives**

| Primitive | Purpose               | Example                        |
| --------- | --------------------- | ------------------------------ |
| Tools     | Perform actions       | Create GitHub issue            |
| Resources | Provide information   | Read database schema           |
| Prompts   | Reusable instructions | Generate code review checklist |

### **Tools**

Tools are operations the model can request the host to execute through an MCP server.

Examples:

- `search_repositories`
- `create_issue`
- `get_database_schema`
- `execute_readonly_query`
- `read_file`
- `run_tests`

### **Resources**

Resources expose contextual information, generally through resource URIs.

Examples:

- `file:///project/README.md`
- `postgres://database/schema`
- `docs://architecture/system-design`

### **Prompts**

Prompts are reusable, server-provided templates that can help users initiate structured workflows.

For example:

- Review this pull request.
- Explain this database schema.
- Generate unit tests for this module.

## **3. How an AI agent actually connects to external systems**

Consider an agent that needs to inspect a React repository, understand its database and create a GitHub issue.

DeveloperAI Host / IDELanguage ModelMCP Client: GitHubMCP Client: DatabaseMCP Client: FilesystemGitHub MCP ServerDatabase MCP ServerFilesystem MCP ServerGitHub APIPostgreSQLProject Files

Imagine the developer asks:

> Inspect my React application, identify missing API validation and create a GitHub issue describing the problem.

The workflow looks like this:

1. The host connects to configured MCP servers.
2. The clients discover the capabilities exposed by those servers.
3. The host makes suitable tool definitions available to the AI model.
4. The model determines that it needs repository files and possibly database schema information.
5. The host routes the requested tool calls to the appropriate MCP clients.
6. MCP servers retrieve the requested information from their external systems.
7. Results return to the host and become context for the model.
8. The model prepares a GitHub issue.
9. The host can request user approval before executing the issue-creation operation.
10. The GitHub server calls the GitHub API and returns the result.

The model decides _what capability may help_. The host controls execution, and the MCP server performs the integration.

## **4. Practical example: One AI agent, three integrations**

| Integration | MCP tool/resource | Actual operation              |
| ----------- | ----------------- | ----------------------------- |
| GitHub      | `create_issue`    | Calls GitHub REST API         |
| PostgreSQL  | `get_schema`      | Reads database metadata       |
| Filesystem  | `read_file`       | Reads an allowed project file |

For example, a GitHub MCP server might expose:

```typescript
create_issue({
  owner: "acme",
  repo: "habitflow",
  title: "Missing API validation",
  body: "Add server-side validation...",
});
```

The server translates that structured request into a GitHub API call.

The AI application doesn't need to understand the GitHub API's authentication, HTTP headers or request implementation. It communicates through the MCP contract.

**This is the main advantage:** build an integration once, then compatible AI applications can reuse it.

## **5. What happens under the hood?**

MCP uses JSON-RPC 2.0 for its message format.

A simplified tool invocation looks like this:

```json
{
  "jsonrpc": "2.0",
  "id": 10,
  "method": "tools/call",
  "params": {
    "name": "create_issue",
    "arguments": {
      "owner": "acme",
      "repo": "habitflow",
      "title": "Missing validation"
    }
  }
}
```

A simplified result:

```json
{
  "jsonrpc": "2.0",
  "id": 10,
  "result": {
    "content": [
      {
        "type": "text",
        "text": "Issue created successfully."
      }
    ]
  }
}
```

These are illustrative messages; actual wire messages include protocol metadata and follow the negotiated protocol version.

### **Two common transports**

**STDIO — Local integration**

Local process

```plaintext

AI Host
  |
  | stdin / stdout
  |
MCP Server Process
  |
  | Local filesystem / API
  |
External System

```

- Host launches a local MCP server process.
- Messages travel over standard input/output.
- Server logs should go to stderr, not stdout.

  **Streamable HTTP — Remote integration**

Network connection

```plaintext

AI Host
  |
  | HTTP POST / optional SSE
  |
Remote MCP Server
  |
  | Authenticated API calls
  |
GitHub / Database / Services

```

- MCP server runs independently.
- Client communicates through an HTTP endpoint.
- Supports remote authentication and streaming.

**Important protocol-version clarification:** Your original explanation describes the familiar `initialize` → capability negotiation → discovery flow used by earlier MCP protocol versions. The July 28, 2026 specification changes the protocol to a stateless, per-request metadata model and removes that initialization handshake. Existing clients and servers may still use earlier versions, so always check the version they support.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://modelcontextprotocol.io&sz=32)

Model Context Protocol+2

Official documentation: [MCP architecture](https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture?utm_source=chatgpt.com) · [MCP transports](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports?utm_source=chatgpt.com).

## **6. MCP vs REST API vs SDK**

These technologies solve different problems.

| Technology | Responsibility                                                        |
| ---------- | --------------------------------------------------------------------- |
| REST API   | Allows applications to communicate over HTTP                          |
| SDK        | Provides programming interfaces for a service                         |
| MCP        | Standardizes how AI applications discover and use capabilities        |
| LLM        | Understands requests and decides what information or actions may help |
| AI Agent   | Coordinates reasoning, tools and multi-step tasks                     |

For example:

- GitHub REST API: creates issues.
- GitHub SDK: provides functions for calling GitHub.
- GitHub MCP server: exposes GitHub operations in a standard AI-compatible interface.
- AI agent: decides when creating an issue is appropriate.

MCP doesn't replace REST APIs. MCP servers commonly use REST APIs internally.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://modelcontextprotocol.io&sz=32)

Model Context Protocol+1

## **7. Security: The most important engineering responsibility**

Giving an AI agent access to a database or filesystem is powerful, but it introduces risks.

Consider these scenarios:

| Scenario                                           | Required protection                          |
| -------------------------------------------------- | -------------------------------------------- |
| AI attempts to delete database records             | Read-only permissions or explicit approval   |
| AI reads another user's files                      | Filesystem access boundaries                 |
| AI receives malicious instructions inside a README | Treat retrieved content as untrusted data    |
| AI creates an unwanted GitHub issue                | Human approval for sensitive actions         |
| MCP server receives malicious SQL                  | Parameterized queries and query restrictions |
| Remote server is accessed without authorization    | Authentication and authorization             |
| Tool returns confidential information              | Output filtering and access control          |

Additional safeguards:

1. Apply least-privilege permissions.
2. Separate read and write tools.
3. Validate every tool argument on the server.
4. Require approval for sensitive operations.
5. Keep audit logs of tool executions.
6. Never expose API keys or passwords to the model.
7. Restrict filesystem paths and database access.
8. Apply timeouts, rate limits and resource limits.
9. Validate HTTP origins and authenticate remote connections.
10. Treat tool descriptions, resource content and external responses as untrusted input.

MCP provides a communication standard, not an automatic security boundary.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://modelcontextprotocol.io&sz=32)

Model Context Protocol+1

## **8. How to build your own MCP server**

For example, imagine building a HabitFlow MCP server.

You want an AI assistant to:

- Retrieve habit information.
- Read completion statistics.
- Retrieve database schema.
- Generate progress reports.
- Create a new habit.

You could expose the following capabilities:

| Primitive | Example                     |
| --------- | --------------------------- |
| Resource  | `habitflow://schema`        |
| Resource  | `habitflow://documentation` |
| Tool      | `get_habits`                |
| Tool      | `get_habit_statistics`      |
| Tool      | `create_habit`              |
| Tool      | `generate_progress_report`  |
| Prompt    | `weekly_habit_review`       |

The server would connect to your existing backend or database.

Notice that you don't need to expose your entire database to the AI. You expose only the operations and information required.

## **9. MCP development roadmap**

For a developer learning MCP, I recommend this progression:

1. **Understand the protocol**

   Learn JSON-RPC, host/client/server architecture, transports and capability discovery.

2. **Build a local MCP server**

   Create tools for reading project information and calculating results.

3. **Connect a filesystem**

   Implement restricted file reading and repository inspection.

4. **Connect PostgreSQL**

   Expose schema retrieval and safe read-only queries.

5. **Connect GitHub**

   Implement repository search and controlled issue creation.

6. **Build an AI agent**

   Connect the MCP client to an LLM and implement tool selection, execution and result handling.

7. **Add production safeguards**

   Authentication, approvals, audit logs, validation, error handling and monitoring.

Useful official resources:

- [What is MCP?](https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro?utm_source=chatgpt.com)
- [MCP architecture](https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture?utm_source=chatgpt.com)
- [MCP tools specification](https://modelcontextprotocol.io/specification/2026-07-28/server/tools?utm_source=chatgpt.com)
- [MCP resources specification](https://modelcontextprotocol.io/specification/2026-07-28/server/resources?utm_source=chatgpt.com)
- [MCP debugging and Inspector](https://modelcontextprotocol.io/docs/2026-07-28/tools/debugging?utm_source=chatgpt.com)

## **10. Senior developer interview questions**

Test your understanding with these scenarios:

1. What happens when an MCP server becomes unavailable during tool execution?
2. How would you prevent an AI agent from executing destructive SQL queries?
3. Can multiple MCP servers be connected to one AI host?
4. How does an MCP client discover tools dynamically?
5. What is the difference between an MCP resource and a tool?
6. How would you implement approval before creating a GitHub issue?
7. How do you handle tool execution timeouts?
8. How would you prevent prompt injection through repository files?
9. How would you design an MCP server supporting 100 concurrent clients?
10. How would you debug an MCP server that works locally but fails in a remote environment?
11. How would you handle duplicate tool calls?
12. How would you version tool schemas without breaking existing clients?

## **11. Final mental model**

# **AI Agent + MCP + External Systems**

**AI Model**

Understands requests and selects capabilities

**MCP Host + Client**

Coordinates connections, permissions and tool execution

**MCP Servers**

Expose tools, resources and prompts

**GitHub**

**Database**

**Filesystem**

**The key distinction to remember:**

- Prompt engineering tells AI what you want.
- MCP gives AI a standardized way to access external capabilities.
- Agent orchestration coordinates multi-step work.
- Security controls determine what the AI is actually allowed to do.
- Verification establishes whether the task was completed correctly.

MCP is the integration layer—not the AI model, not the agent itself, and not a replacement for backend architecture.
