# Solution 2: Windowing

Windowing is a virtualization technique.

Example viewport:

```text
Viewport Height = 600px

Row Height = 30px

Visible Rows = 20
```

Render:

```text
20 visible
+
10 above
+
10 below
```

```text
40 DOM rows
```

As the user scrolls:

```text
Rows Removed
Rows Added
```

The DOM size remains constant.

Libraries such as AG Grid and MUI Data Grid use row virtualisation/windowing approaches. [1](https://www.ag-grid.com/angular-data-grid/dom-virtualisation/)[3](https://mui.com/x/react-data-grid/virtualization/)

---

