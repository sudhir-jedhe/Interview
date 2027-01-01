# React Diffing Algorithm (Detailed)

The core challenge:

When state changes:

```js
setCount(count + 1);
```

React must determine:

```text
What actually changed?
```

without rebuilding the entire UI.

---

## Step 1: Create New Virtual DOM Tree

### Before

```js
<button>Click</button>
```

Virtual DOM:

```javascript
{
  type: "button",
  children: ["Click"]
}
```

---

### After

```js
<button>Submit</button>
```

New Virtual DOM:

```javascript
{
  type: "button",
  children: ["Submit"]
}
```

---

## Step 2: Compare Trees

This is called:

```text
Diffing
```

React compares:

```text
Old Tree
vs
New Tree
```

Internal React training material describes this process as comparing the old and new Virtual DOM and updating only the changed parts.

---

## Diffing Rule #1

### Different Element Types

Before:

```js
<div />
```

After:

```js
<span />
```

React assumes:

```text
Entire Subtree Changed
```

and performs:

```text
Unmount Old Tree
Create New Tree
```

---

## Diffing Rule #2

### Same Element Type

Before:

```js
<div className="red" />
```

After:

```js
<div className="blue" />
```

React updates:

```text
className only
```

instead of recreating the entire node.

---

## Diffing Rule #3

### Text Node Changes

Before:

```js
<button>Click</button>
```

After:

```js
<button>Submit</button>
```

React updates:

```javascript
button.textContent = "Submit";
```

Only the text changes.

---

## Diffing Rule #4

### Lists Use Keys

Bad:

```js
items.map((item) => <Row />);
```

Good:

```js
items.map((item) => <Row key={item.id} />);
```

Keys allow React to identify:

```text
Added Items
Removed Items
Moved Items
```

efficiently. React reconciliation guidance explicitly notes that keys help React track additions, removals, and movement in lists.

---

## Time Complexity

Naive tree diffing:

```text
O(n³)
```

React's heuristics:

```text
O(n)
```

because React assumes:

1. Different element types create different trees.
2. Keys identify stable children.

These assumptions make reconciliation practical for large applications.

---
