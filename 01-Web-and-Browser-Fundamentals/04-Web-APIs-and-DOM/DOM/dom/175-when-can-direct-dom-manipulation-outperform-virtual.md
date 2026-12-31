# When Can Direct DOM Manipulation Outperform Virtual DOM?

This is a classic **Staff/Architect React** question.

A common misconception is:

```text
Virtual DOM = Always Faster
```

❌ False.

The Virtual DOM introduces its own costs:

```text
Create New Virtual DOM Tree
↓
Diffing
↓
Reconciliation
↓
Fiber Scheduling
↓
DOM Updates
```

For many UI applications, this trade-off is worth it because React performs minimal DOM updates and manages complexity well. However, there are scenarios where direct DOM manipulation is measurably better because the overhead of diffing and reconciliation provides little value. React's Virtual DOM works by creating a new virtual tree, comparing it with the old tree, and updating only the changed parts of the real DOM.

---

