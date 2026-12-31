# How descendant CSS selectors are matched?

### 1. How descendant CSS selectors are matched?

As explained in the referenced video ([[00:00](https://www.google.com/search?q=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DEW8Bg_H_P7M%26t%3D0)]), most developers assume browsers match selectors from left to right—first finding the parent (e.g., `nav`) and then searching down the DOM tree for the descendants (e.g., `a`).

However, **browsers evaluate CSS selectors from right to left** ([[02:00](https://www.google.com/search?q=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DEW8Bg_H_P7M%26t%3D120)], [[02:36](https://www.google.com/search?q=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DEW8Bg_H_P7M%26t%3D156)]):

* **The Key Selector:** The rightmost selector in the chain (e.g., `a` in `nav a`) is called the **key selector**. The engine first locates every matching key selector element across the entire document ([[01:17](https://www.google.com/search?q=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DEW8Bg_H_P7M%26t%3D77)]).
* **Walking Up the Tree:** For each matching element, the browser walks *upward* toward the root (`<body>`, `<html>`) checking whether an ancestor satisfies the rest of the selector chain ([[01:24](https://www.google.com/search?q=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DEW8Bg_H_P7M%26t%3D84)], [[01:30](https://www.google.com/search?q=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DEW8Bg_H_P7M%26t%3D90)]).
* **Why do browsers do this?** ([[02:08](https://www.google.com/search?q=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DEW8Bg_H_P7M%26t%3D128)]) It is a major performance optimization: evaluating top-down would require the browser to retain massive subtree branches in memory and traverse down many dead-end paths ([[02:22](https://www.google.com/search?q=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DEW8Bg_H_P7M%26t%3D142)]). Walking up from a leaf node allows the engine to discard non-matching elements almost immediately as soon as an ancestor test fails ([[01:43](https://www.google.com/search?q=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DEW8Bg_H_P7M%26t%3D103)], [[01:55](https://www.google.com/search?q=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DEW8Bg_H_P7M%26t%3D115)]).

Reference: [Watch video explanation on YouTube](https://www.youtube.com/watch?v=EW8Bg_H_P7M).

---

