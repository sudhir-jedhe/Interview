# Problem Analysis

Naively rendering:

```text
50,000 Rows
×
20 Columns
=
1,000,000 Cells
```

would create hundreds of thousands (or millions) of DOM nodes.

Issues:

❌ Long initial load time

❌ Huge memory consumption

❌ Slow scrolling

❌ Expensive reflows/repaints

❌ Browser may become unresponsive

Modern grid solutions avoid rendering all rows and instead render only what the user can see. Virtualization and DOM virtualisation techniques are specifically designed for large datasets. [1](https://www.ag-grid.com/angular-data-grid/dom-virtualisation/)[2](https://ej2.syncfusion.com/angular/documentation/grid/scrolling/virtual-scrolling)

---

# High-Level Architecture

```text
API
 ↓
Server Pagination
 ↓
Grid Store
 ↓
Virtualization Layer
 ↓
Visible Rows Only
 ↓
DOM
```

---

