# Architect-Level Interview Answer

> React's Virtual DOM and list virtualization solve different problems. Virtual DOM optimizes updates by diffing old and new UI trees and applying only the necessary DOM changes. However, it still requires React to create component instances, Fiber nodes, Virtual DOM nodes, and real DOM nodes for every rendered item. If a page contains 100,000 rows, React still has to manage 100,000 elements even if updates are efficient. Libraries like React Window and AG Grid introduce virtualization, or windowing, which reduces the total number of mounted elements by rendering only the rows currently visible in the viewport. Virtual DOM makes updates cheaper, while virtualization reduces the amount of UI React must manage in the first place. For large grids, tables, dropdowns, and infinite-scroll experiences, both techniques are required for optimal performance. [1](https://persistentsystems-my.sharepoint.com/personal/bhagyashri_vikhe_persistent_com/Documents/Microsoft%20Teams%20Chat%20Files/React-PPT-v4%202.pdf?web=1)[2](https://persistentsystems-my.sharepoint.com/personal/sonali_ogale_persistent_com/Documents/Forms/DispForm.aspx?ID=29793&web=1)[3](https://blog.logrocket.com/react-virtualized-vs-react-window/)[4](https://dev.to/bnevilleoneill/windowing-wars-react-virtualized-vs-react-window-3i7j)
>
> # How React Window Improves Scrolling Performance

## The Core Problem

Consider:

```text
100,000 rows
```

Without virtualization:

```text
100,000 React Components
100,000 Virtual DOM Nodes
100,000 DOM Elements
```

Even though the user can only see:

```text
20–50 rows
```

at a time.

React's Virtual DOM helps update elements efficiently, but React still has to manage all rendered elements if they exist in the tree.

---

