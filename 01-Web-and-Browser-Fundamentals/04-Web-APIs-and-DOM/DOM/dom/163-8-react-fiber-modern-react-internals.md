# 8. React Fiber (Modern React Internals)

Older React:

```text
Stack Reconciler
```

performed all work synchronously.

Problem:

```text
Large Tree
↓
Long Blocking Work
↓
Frozen UI
```

---

React introduced:

```text
Fiber
```

which is the reconciliation engine responsible for scheduling and processing updates. 00-executive-summary-ReactCodeBase.pdf describes Fiber as supporting incremental rendering, prioritisation, pausing, aborting, and reusing work. What is ReactJS.docx also describes Fiber as React's reconciliation engine that enables incremental rendering. [10](https://persistentsystems.sharepoint.com/sites/extensure479/Shared%20Documents/00-executive-summary-ReactCodeBase.pdf?web=1)[2](https://persistentsystems-my.sharepoint.com/personal/harsha_bobade_persistent_com/_layouts/15/Doc.aspx?sourcedoc=%7B50675524-9F63-4DB9-89F4-9CE8E1744842%7D&file=What%20is%20ReactJS.docx&action=default&mobileredirect=true&DefaultItemOpen=1)

---

