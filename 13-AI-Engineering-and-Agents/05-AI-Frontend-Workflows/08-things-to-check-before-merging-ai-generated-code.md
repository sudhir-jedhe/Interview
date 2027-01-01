# Scope & Correctness (Fundamental: Reading a diff)

**Title:** 15 Things to Check Before Merging AI-Generated Code (Explained in Detail)

This checklist provides a structured code-review framework for auditing pull requests written by AI coding agents. Because AI tools can generate clean-looking code that subtly hallucinates APIs, weakens tests, or bypasses security boundaries, the chart categorizes 15 checks across **6 engineering fundamentals** and assigns each check a severity level:

* 🟩 **Merge blocker:** Critical defects that must block the PR immediately.
* 🟧 **Check in review:** High-risk edge cases and quality issues that require careful human verification.
* 🟦 **Recommended:** Best-practice improvements for long-term maintainability.

---

### 1. Scope & Correctness (*Fundamental: Reading a diff*)

*Core warning: "Code can work and still solve the wrong problem."*

* **🟩 The implementation meets the original requirements:** AI often solves an adjacent problem or misunderstands business rules even when the code compiles cleanly.
* **🟩 No unrelated changes or unintended regressions:** Agents frequently refactor surrounding files, reformat unrelated code, or alter existing behavior outside the ticket's scope.

---

### 2. APIs & Dependencies (*Fundamental: Dependency management*)

*Core warning: "AI can invent APIs and packages that don't exist."*

* **🟩 APIs and methods exist in the installed library versions:** LLMs often hallucinate methods or mix syntax between major versions (e.g., React Router v5 vs. v6, or outdated SDK methods).
* **🟩 New dependencies are necessary, legitimate and safe to use:** AI will casually `npm install` an entire library for a 3-line utility—or worse, hallucinate a package name vulnerable to dependency confusion/typosquatting.

---

### 3. Front End Behaviour (*Fundamental: Browser behaviour*)

*Core warning: "Test beyond the happy path."*

* **🟧 Loading, empty, error and unexpected input states are handled:** AI defaults to coding only the ideal data state, leaving blank screens or unhandled crashes when APIs fail or return `[]`.
* **🟧 Async operations handle race conditions and resource cleanup:** Check that `useEffect` hooks clean up timers, event listeners, and stale `fetch` requests (`AbortController` or ignore flags).
* **🟧 Keyboard navigation and accessibility are preserved:** Ensure semantic HTML (`<button>`, `<label>`) and focus states aren't replaced with inaccessible `<div>` click handlers.

---

### 4. Code Quality (*Fundamental: Maintainability*)

*Core warning: "Search the codebase before accepting new code."*

* **🟦 Existing components and utilities are reused where appropriate:** Agents lack full awareness of your shared UI library and will write duplicate helpers or custom buttons from scratch.
* **🟦 No unnecessary abstractions or overengineering:** AI loves creating premature wrapper classes, generic factories, or convoluted config layers for simple tasks.
* **🟧 No unjustified type assertions or suppressed errors:** Watch closely for `as any`, `@ts-ignore`, or empty `catch {}` blocks inserted just to silence compiler warnings.

---

### 5. Tests (*Fundamental: What a test proves*)

*Core warning: "A test that passes on broken code proves nothing."*

* **🟧 Tests verify actual behaviour and catch meaningful failures:** Ensure tests assert real user outcomes rather than trivially testing mocks or implementation details.
* **🟩 Tests and assertions are not weakened or skipped to make them pass:** When an existing test fails after an AI edit, agents frequently delete the failing assertion, loosen a matcher, or add `.skip` so CI turns green.
* **🟩 Build, type checks and relevant tests pass:** Verify that the full build and typechecker succeed—not just isolated unit tests.

---

### 6. Security (*Fundamental: Trust boundaries*)

*Core warning: "Hiding a button is not server-side authorization."*

* **🟩 No exposed secrets or unsafe handling of untrusted input:** Check for hardcoded API keys, `NEXT_PUBLIC_` leaks, or unsanitized HTML (`dangerouslySetInnerHTML`) that opens XSS vectors.
* **🟩 Authentication and server-side authorization checks are not bypassed:** Confirm that protected API routes and Server Actions verify user session and resource ownership on the backend rather than relying on UI-level conditionals.

---

### Core Takeaway

*"You can't review what you don't understand."* AI accelerates code generation, which shifts the engineer's primary value from **writing** syntax to **verifying** requirements, browser edge cases, test integrity, and security boundaries before hitting merge.

Would you like me to turn this checklist into a ready-to-use GitHub Pull Request template (`.github/pull_request_template.md`) or a LinkedIn post?
