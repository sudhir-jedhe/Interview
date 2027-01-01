# Project Architecture Overview

### Project Architecture Overview

A documentation learning platform like the PrepHub layout shown in the screenshot requires a 3-pane responsive layout:

1. **Collapsible Sidebar Navigation**: Categorized nested routes (e.g., *Front End* $\rightarrow$ *React & State* $\rightarrow$ *React 19 & Patterns*), route search, and auth status.
2. **Main Reader View**: Dynamic page routing driven by URL slugs, breadcrumbs, reading time indicators, and markdown/component rendering.
3. **Table of Contents (On this page)**: Active heading observation synced with window scroll and URL fragment anchors.

---

