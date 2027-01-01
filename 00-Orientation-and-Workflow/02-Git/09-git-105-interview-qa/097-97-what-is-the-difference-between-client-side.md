# What is the difference between client-side and server-side hooks?

**97. What is the difference between client-side and server-side hooks?**

* **Client-side:** Runs locally on developer machines (e.g., running linters or formatters via Husky on `pre-commit`). Can be bypassed with `--no-verify`.
* **Server-side:** Runs on remote Git servers (e.g., `pre-receive`, `update`) to enforce commit message policies, branch protection rules, and block rejected pushes. Cannot be bypassed by clients.

