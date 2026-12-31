# ARIA Example for Complex Tables

When using native tables:

tabletheadtbodytrthtd![Visualization](../../../../Assets/images/extracted/26-aria-example-for-complex-tables-19c04bba-01.png)

No extra roles required.

***

When building a custom grid:

```jsx
<div role="grid">
```

Use:

```jsx
<div role="row">
<div role="columnheader">
<div role="cell">
```

Example:

```jsx
<div role="grid">
  <div role="row">
    <div role="columnheader">
      Name
    </div>
  </div>

  <div role="row">
    <div role="cell">
      Sudhir
    </div>
  </div>
</div>
```

***

