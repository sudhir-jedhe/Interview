# node:child_process: Process Isolation, IPC Channels & Timeouts

### 70. `node:child_process`: Process Isolation, IPC Channels & Timeouts

**Deep Dive:**
`node:child_process` executes external binaries or scripts as separate OS processes:

* **`child_process.fork(modulePath)`:** Specialized `spawn` for Node scripts that opens a built-in **IPC (Inter-Process Communication)** channel (`child.send()` / `process.on('message')`) using serialized JSON or V8 structured clone (`serialization: 'advanced'`).
* **Untrusted Code Sandboxing:** When executing user-submitted code or external CLI tools, combine `spawn` with explicit `timeout`, `maxBuffer` guards, stripped `env` variables (never inherit `DATABASE_URL` or `JWT_SECRET` into child processes!), and OS-level cgroups/seccomp containers.

```javascript
// isolated-child-runner.mjs
import { spawn } from "node:child_process";

export function runSandboxedScript(code, timeoutMs = 2000) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ["--disallow-code-generation-from-strings", "-e", code], {
      stdio: ["ignore", "pipe", "pipe"],
      // Strip parent secrets from child environment
      env: { NODE_ENV: "sandbox", PATH: process.env.PATH },
    });

    let stdout = "";
    let stderr = "";
    const MAX_OUTPUT = 64 * 1024;

    const timer = setTimeout(() => {
      child.kill("SIGKILL");
      reject(new Error("Execution timed out"));
    }, timeoutMs);

    child.stdout.on("data", (chunk) => {
      stdout += chunk;
      if (stdout.length > MAX_OUTPUT) child.kill("SIGKILL");
    });

    child.stderr.on("data", (chunk) => {
      stderr += chunk;
      if (stderr.length > MAX_OUTPUT) child.kill("SIGKILL");
    });

    child.on("close", (code) => {
      clearTimeout(timer);
      resolve({ exitCode: code, stdout, stderr });
    });
  });
}

console.log(await runSandboxedScript("console.log(6 * 7)"));

```

---

## Part 4: Child Processes, Memory Leaks, Production Reliability, Security, Code Output & Architecture Scenarios (Questions 71–100)

