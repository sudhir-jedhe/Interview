### Question 32: What is the Virtual DOM in React, and how does reconciliation work?

* **Category:** Concept | **Level:** Beginner
* **Direct Answer:** The Virtual DOM refers to React's lightweight in-memory tree of React elements (the Fiber tree); **reconciliation** is the diffing process React uses to compare the new element tree with the previous tree and compute the minimal DOM mutations needed.
* **Detailed Explanation:**
* **Same Element Type (`<div>` $\rightarrow$ `<div>`):** React preserves the existing DOM node and component state, updating only changed attributes.
* **Different Element Type (`<div>` $\rightarrow$ `<section>`):** React tears down the old subtree (destroying state) and mounts a fresh one.
* **Keys in Lists:** Match sibling elements across reorderings and insertions.

* **Example:**

```jsx
// Changing `className` updates only that attribute in the real DOM
<div className={isActive ? "active" : "idle"} />

```

* **Interview Nuance:** Avoid describing the Virtual DOM as a literal copy of the browser DOM—frame it as **render element tree $\rightarrow$ reconcile identities $\rightarrow$ commit minimal host mutations**.

---

# 2. Intermediate React Interview Questions

