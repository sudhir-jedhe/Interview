# Example

Dataset:

```text
100,000 Rows
```

Visible:

```text
30 Rows
```

Without Virtualization:

```text
Rendered Rows = 100,000
```

---

With Virtualization:

```text
Visible Rows = 30

Overscan = 10

Rendered Rows ≈ 40
```

Only visible rows are mounted.

Industry explanations of react-window and react-virtualized describe virtualization/windowing as rendering only the visible portion of a list into the DOM rather than the entire dataset. [3](https://blog.logrocket.com/react-virtualized-vs-react-window/)[4](https://dev.to/bnevilleoneill/windowing-wars-react-virtualized-vs-react-window-3i7j)

---

