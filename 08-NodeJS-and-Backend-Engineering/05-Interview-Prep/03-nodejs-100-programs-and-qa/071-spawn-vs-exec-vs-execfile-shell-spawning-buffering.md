# spawn() vs exec() vs execFile(): Shell Spawning, Buffering & Command Injection

### 71. `spawn()` vs `exec()` vs `execFile()`: Shell Spawning, Buffering & Command Injection

**Deep Dive:**
The core distinction between `child_process` methods rests on **shell invocation** and **I/O buffering**:

* **`spawn(cmd, args)`:** Executes `cmd` directly via OS `execve()` without spawning `/bin/sh` (`shell: false` by default). Arguments are passed as an array (`argv`), preventing shell metacharacter injection (`;`, `|`, `&&`, `$()`). `stdout` and `stderr` are exposed as unbuffered `Readable` streams.
* **`exec(command)`:** Spawns a shell (`/bin/sh -c` on POSIX, `cmd.exe` on Windows) and buffers the entire `stdout`/`stderr` in memory up to `maxBuffer` (default **1MB**, throwing `ERR_CHILD_PROCESS_STDIO_MAXBUFFER` if exceeded). Never interpolate untrusted input into `exec()`.
* **`execFile(file, args)`:** Executes the binary directly without a shell (like `spawn`), while buffering output and returning a `(err, stdout, stderr)` callback/promise (like `exec`).

```javascript
// safe-execfile-vs-spawn.mjs
import { execFile, spawn } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

// Safe against shell injection: userTag is passed as a literal argv[3] string
export async function getGitTagInfo(userTag) {
  const { stdout } = await execFileAsync("git", ["show", "--stat", userTag], {
    timeout: 5_000,
    maxBuffer: 512 * 1024,
  });
  return stdout;
}

// Streaming large output without memory caps
export function streamProcessLogs(command, args, writableDest) {
  const child = spawn(command, args, { stdio: ["ignore", "pipe", "pipe"] });
  child.stdout.pipe(writableDest);
  child.stderr.pipe(process.stderr);
  return new Promise((resolve, reject) => {
    child.on("error", reject);
    child.on("close", (code) =>
      code === 0 ? resolve() : reject(new Error(`Exited with code ${code}`))
    );
  });
}

```

---

