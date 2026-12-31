# Scrolling Flow

### Without React Window

```text
100,000 DOM Nodes
      ↓
Scroll
      ↓
Browser Must Manage
100,000 Elements
```

Problems:

❌ High memory usage

❌ Expensive layout calculations

❌ Slow scrolling

❌ Increased garbage collection

---

### With React Window

```text
40 DOM Nodes
      ↓
Scroll
      ↓
Recycle Existing Rows
      ↓
Update Content
```

DOM size remains almost constant.

This dramatically reduces the work the browser performs while scrolling. React Window works by calculating which items should currently be rendered and writing only those items to the DOM. [3](https://persistentsystems.sharepoint.com/sites/MyLifeAtPersistent731/_layouts/15/Doc.aspx?sourcedoc=%7B0B096160-0A33-4D7D-941E-9BEF187903DE%7D&file=Nilesh%20Suresh%20Patil.doc&action=default&mobileredirect=true&DefaultItemOpen=1)

---

