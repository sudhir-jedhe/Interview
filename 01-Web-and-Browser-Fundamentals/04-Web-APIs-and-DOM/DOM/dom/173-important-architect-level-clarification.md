# Important Architect-Level Clarification

A common misconception:

```text
Virtual DOM is always faster
```

❌ Not always.

For a tiny update:

```javascript
button.textContent = "Done";
```

direct DOM can be faster because there is no reconciliation overhead.

The advantage appears when:

```text
Large Component Trees
Frequent State Updates
Complex UI
Real-Time Dashboards
Enterprise Applications
```

where React can calculate and batch minimal changes rather than having developers manually manage DOM updates.

---

