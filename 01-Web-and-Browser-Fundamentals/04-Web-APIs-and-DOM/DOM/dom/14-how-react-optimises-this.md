# How React Optimises This

The React training material from your organisation's frontend masterclass explains that React creates a Virtual DOM in memory, compares the old and new Virtual DOM (diffing), and updates only the changed part of the real DOM. [3](https://gist.github.com/lukasz-zak/48486ab35f7ea4bc1ba4)

```text
State Change
      ↓
New Virtual DOM
      ↓
Diffing
      ↓
Find Changes
      ↓
Update Real DOM
      ↓
Browser Rendering Pipeline
```

This reduces unnecessary DOM updates and browser re-render work. [3](https://gist.github.com/lukasz-zak/48486ab35f7ea4bc1ba4)

---

