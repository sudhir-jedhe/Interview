# ARIA Roles for Complex React Tables

Normally you should use native HTML:

&lt;table&gt;&lt;thead&gt;&lt;tbody&gt;&lt;tr&gt;&lt;th&gt;&lt;td&gt;![Visualization](../../../../Assets/images/extracted/19-aria-roles-for-complex-react-tables-fcbfc44e-01.png)

because browsers provide accessibility automatically.

---

## When Using Div-Based Tables

Virtualised grids sometimes use:

```js
<div role="table">
```

### Structure

```js
<div role="table">
  <div role="rowgroup">
    <div role="row">
      <div role="columnheader">Name</div>

      <div role="columnheader">Role</div>
    </div>
  </div>

  <div role="rowgroup">
    <div role="row">
      <div role="cell">Sudhir</div>

      <div role="cell">Project Lead</div>
    </div>
  </div>
</div>
```

---

## Important ARIA Roles

### Table

```js
role = "table";
```

Represents a data table.

---

### Row Group

```js
role = "rowgroup";
```

Equivalent to:

&lt;thead&gt;&lt;tbody&gt;![Visualization](../../../../Assets/images/extracted/19-aria-roles-for-complex-react-tables-fcbfc44e-02.png)

---

### Row

```js
role = "row";
```

Equivalent to:

&lt;tr&gt;![Visualization](../../../../Assets/images/extracted/19-aria-roles-for-complex-react-tables-fcbfc44e-03.png)

---

### Column Header

```js
role = "columnheader";
```

Equivalent to:

&lt;th scope="col"&gt;![Visualization](../../../../Assets/images/extracted/19-aria-roles-for-complex-react-tables-fcbfc44e-04.png)

---

### Row Header

```js
role = "rowheader";
```

Equivalent to:

&lt;th scope="row"&gt;![Visualization](../../../../Assets/images/extracted/19-aria-roles-for-complex-react-tables-fcbfc44e-05.png)

---

### Cell

```js
role = "cell";
```

Equivalent to:

&lt;td&gt;![Visualization](../../../../Assets/images/extracted/19-aria-roles-for-complex-react-tables-fcbfc44e-06.png)

---
