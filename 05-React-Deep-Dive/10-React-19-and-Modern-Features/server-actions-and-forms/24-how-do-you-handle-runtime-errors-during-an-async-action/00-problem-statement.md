# Problem Statement

Handling runtime errors during an **Async Action** in React 19 depends on whether the action is triggered via an **HTML `<form>**` (using `useActionState`), an **event handler** (using `useTransition`), or a **Server Component boundary**.

Here are the primary strategies to handle runtime errors cleanly:

---

