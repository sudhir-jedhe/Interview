# How Would You Architect DOM Updates for Accessibility-First Applications?

This is a **Principal Frontend Architect** question.

Most teams optimise DOM updates for:

```text
Performance
```

An accessibility-first team optimises for:

```text
Performance
+
Screen Readers
+
Keyboard Users
+
Focus Management
+
Assistive Technologies
```

The key principle:

> Every DOM update must be evaluated not only for visual impact, but also for its effect on the accessibility tree, focus state, keyboard navigation, and screen reader announcements.

Accessibility guidance consistently emphasises keyboard focus handling, ARIA usage, semantic HTML, and proper announcements for dynamic content. [1](https://persistentsystems.sharepoint.com/sites/EIS-SE-UserExperience/_layouts/15/Doc.aspx?sourcedoc=%7B687A718E-18F6-4990-AA50-928DC8ED9989%7D&file=Addendum%206_Comprehensive%20accessibility%20framework.pptx&action=edit&mobileredirect=true&DefaultItemOpen=1)[2](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/HLS-SLF%20AI-interview%20reports/Myriad/AI_Inteview_Evaluation_Mahesh%20Ganjare_00003252.pdf?web=1)[3](https://persistentsystems.sharepoint.com/sites/EIS-SE-UserExperience/_layouts/15/Doc.aspx?sourcedoc=%7BC897A911-8DD2-4F21-87E3-9429781FBF0D%7D&file=Inkling_Persistent_Proposal_Nov2022_Final.pptx&action=edit&mobileredirect=true&DefaultItemOpen=1)

---

