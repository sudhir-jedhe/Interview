# What Virtual DOM Does NOT Solve

Imagine:

```text
100,000 rows
```

React still creates:

```text
100,000 React Components
100,000 Virtual DOM Nodes
100,000 Real DOM Nodes
```

Even if nothing changes.

Virtual DOM helps update them efficiently.

But it does NOT eliminate them.

---

