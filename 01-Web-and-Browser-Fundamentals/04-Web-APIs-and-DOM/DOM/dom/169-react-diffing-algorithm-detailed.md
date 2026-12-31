# React Diffing Algorithm (Detailed)

The core challenge:

When state changes:

```jsx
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

```jsx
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

```jsx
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

```jsx
<div />
```

After:

```jsx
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

```jsx
<div className="red" />
```

After:

```jsx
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

```jsx
<button>Click</button>
```

After:

```jsx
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

```jsx
items.map((item) => <Row />);
```

Good:

```jsx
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

