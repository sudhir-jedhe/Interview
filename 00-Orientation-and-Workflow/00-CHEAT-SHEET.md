# Orientation, Git & Engineering Workflow — Quick Cheat Sheet

> **Back to Track:** [README.md](README.md) · **Searchable Index:** [INDEX.md](INDEX.md) · **Start Lesson 1 →** [01-Action-Plan/](01-Action-Plan/README.md)

---

## 1. Everyday Git Cheat Sheet

| Goal | Command | Safety Note |
| :--- | :--- | :--- |
| Undo last commit (keep changes staged) | `git reset --soft HEAD~1` | Safe on local branch |
| Undo last commit (discard working changes) | `git reset --hard HEAD~1` | Destructive — double-check `git status` |
| Undo a pushed commit safely | `git revert <sha>` | Creates a new inverse commit |
| Cherry-pick a single commit | `git cherry-pick <sha>` | Watch for duplicate commits on rebase |
| Interactive rebase (squash/reword) | `git rebase -i HEAD~N` | Never rebase shared branches |
| Find commit that introduced a bug | `git bisect start / bad / good` | Binary search in $O(\log n)$ commits |
| Stash untracked + tracked changes | `git stash push -u -m "wip"` | Pop with `git stash pop` |

---

## 2. Build Tools & Monorepos at a Glance

| Tool | Primary Role | Key Strength |
| :--- | :--- | :--- |
| **Vite** | Dev server + bundler | Native ESM HMR in dev, Rollup for prod builds |
| **Webpack** | Module bundler | Mature loader/plugin ecosystem, Module Federation |
| **esbuild / SWC** | Transpiler / bundler | Go/Rust speed (10x–100x faster than Babel) |
| **Turborepo / Nx** | Monorepo orchestrator | Content-addressed caching & affected-only CI |
| **pnpm** | Package manager | Strict symlinks + deduplicated global store |

---

## 3. High-Signal PR Review Checklist

```text
Correctness  → Edge cases, error states, race conditions, null safety?
Scope        → Small, focused diff? No unrelated refactors?
Tests        → Unit/integration/E2E coverage for changed behavior?
Security     → Authz, input validation, XSS/injection, secret leaks?
Performance  → Unnecessary renders, N+1 queries, bundle bloat?
Readability  → Clear names, minimal comments explaining "why", docs updated?
```

---

## 4. Self-Check Quiz (Try Before Expanding!)

### Q1. You accidentally committed on `main` (not pushed yet). How do you move the commit to a new branch without losing work?
<details><summary>Show Answer</summary>

```bash
git branch feat/my-change
git reset --hard origin/main
git switch feat/my-change
```
Your commit now lives safely on `feat/my-change`, and local `main` matches `origin/main`.
</details>

### Q2. `git merge` vs. `git rebase` — when should you avoid `rebase`?
<details><summary>Show Answer</summary>

Never rebase commits that are already pushed to a **shared branch** others have based work on, because rebase rewrites commit SHAs and forces everyone else to deal with diverged history.
</details>

### Q3. Why is Vite faster than Webpack in development mode?
<details><summary>Show Answer</summary>

Webpack bundles the entire dependency graph before serving. Vite serves source files over **native ES Modules (ESM)** on demand and pre-bundles dependencies once using **esbuild** (Go).
</details>
