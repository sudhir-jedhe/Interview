# 7. Accessibility-First Virtualisation

Large grids often use:

```text
React Window
AG Grid
```

Problem:

```text
Rows disappear
from DOM
```

Screen readers may become confused.

---

## Architect Solution

Expose:

```text
aria-rowcount
aria-rowindex
aria-setsize
aria-posinset
```

and preserve keyboard navigation.

Large, virtualized interfaces must keep accessibility metadata synchronized with visible content. Accessibility governance documents emphasise handling keyboard focus and ARIA correctly during UI updates. [1](https://persistentsystems.sharepoint.com/sites/EIS-SE-UserExperience/_layouts/15/Doc.aspx?sourcedoc=%7B687A718E-18F6-4990-AA50-928DC8ED9989%7D&file=Addendum%206_Comprehensive%20accessibility%20framework.pptx&action=edit&mobileredirect=true&DefaultItemOpen=1)[3](https://persistentsystems.sharepoint.com/sites/EIS-SE-UserExperience/_layouts/15/Doc.aspx?sourcedoc=%7BC897A911-8DD2-4F21-87E3-9429781FBF0D%7D&file=Inkling_Persistent_Proposal_Nov2022_Final.pptx&action=edit&mobileredirect=true&DefaultItemOpen=1)

---

