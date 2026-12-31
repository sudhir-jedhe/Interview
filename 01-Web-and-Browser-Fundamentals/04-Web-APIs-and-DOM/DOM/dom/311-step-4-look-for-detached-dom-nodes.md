# Step 4: Look for Detached DOM Nodes

This is usually my first suspect.

Search:

```text
Detached
```

Common findings:

```text
Detached HTMLDivElement
Detached HTMLTableElement
Detached HTMLButtonElement
```

A detached DOM node means:

```text
Removed From DOM
BUT
Still Referenced In JS
```

which is a classic memory leak pattern. [5](https://persistentsystems.sharepoint.com/sites/allcompany/Shared%20Documents/Apps/Yammer/ninad_madhav-PSL%20Format%202.pdf?web=1)

---

