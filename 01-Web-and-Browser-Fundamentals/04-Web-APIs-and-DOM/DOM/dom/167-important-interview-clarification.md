# Important Interview Clarification

Many senior interviewers expect this:

> Virtual DOM is **not always faster** than direct DOM updates.

For example:

```javascript
button.textContent = "Done";
```

A direct DOM update can be faster than creating a new Virtual DOM tree.

The advantage of Virtual DOM appears when:

```text
Large Component Trees
Frequent State Changes
Complex UI Updates
```

because React can efficiently determine and batch minimal updates. [6](https://bing.com/search?q=React+Virtual+DOM+reconciliation+React+Fiber)[7](https://dev.to/ad99526/react-reconciliation-fiber-and-virtual-dom-explained-without-the-jargon-51ng)

---

