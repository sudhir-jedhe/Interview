# How React Window Works

React Window implements:

```text
Windowing (List Virtualization)
```

Instead of rendering all rows:

```text
100,000 rows
```

it renders only:

```text
Visible Rows
+
Small Overscan Buffer
```

For example:

```text
Total Rows: 100,000

Visible Rows: 25

Overscan: 10
```

Only:

```text
~35 Rows
```

exist in the DOM.

Industry guidance describes react-window as rendering only the visible portion of a list into the DOM while the remaining items are not mounted. [3](https://persistentsystems.sharepoint.com/sites/MyLifeAtPersistent731/_layouts/15/Doc.aspx?sourcedoc=%7B0B096160-0A33-4D7D-941E-9BEF187903DE%7D&file=Nilesh%20Suresh%20Patil.doc&action=default&mobileredirect=true&DefaultItemOpen=1)

---

