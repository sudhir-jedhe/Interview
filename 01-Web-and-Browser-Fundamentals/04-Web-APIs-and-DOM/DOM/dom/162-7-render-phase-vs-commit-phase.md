# 7. Render Phase vs Commit Phase

Modern React separates updates into two phases.

---

## Render Phase

React:

```text
Creates New Virtual DOM
Runs Diffing
Builds Work Tree
Calculates Changes
```

No actual DOM updates occur yet.

According to React Fiber descriptions, this phase can be interrupted and resumed. [9](https://www.codingfizz.in/2024/06/react-fiber.html)[10](https://persistentsystems.sharepoint.com/sites/extensure479/Shared%20Documents/00-executive-summary-ReactCodeBase.pdf?web=1)

---

## Commit Phase

React:

```text
Applies Changes
to Real DOM
```

This phase is synchronous.

React updates:

```text
DOM
Refs
Effects
```

at this stage. [9](https://www.codingfizz.in/2024/06/react-fiber.html)[10](https://persistentsystems.sharepoint.com/sites/extensure479/Shared%20Documents/00-executive-summary-ReactCodeBase.pdf?web=1)

---

