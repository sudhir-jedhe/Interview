# Render Phase vs Commit Phase

React updates happen in two major phases.

---

## Render Phase

React:

```text
Builds New Tree
Runs Diffing
Calculates Changes
Creates Effects List
```

No DOM changes yet.

Fiber may:

```text
Pause
Resume
Prioritise
```

during this phase.

---

## Commit Phase

React:

```text
Apply DOM Updates
Run Effects
Update Refs
```

This phase is synchronous and cannot be interrupted. React architecture documentation explicitly separates render work from the commit phase that applies DOM changes.

---

