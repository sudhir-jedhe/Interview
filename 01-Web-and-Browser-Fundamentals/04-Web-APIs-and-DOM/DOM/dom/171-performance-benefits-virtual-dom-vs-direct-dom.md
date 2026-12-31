# Performance Benefits: Virtual DOM vs Direct DOM

---

## Direct DOM Approach

```javascript
el.innerHTML = ...
```

or

```javascript
appendChild();
removeChild();
replaceChild();
```

Every update may trigger:

```text
Style Recalculation
↓
Layout
↓
Paint
↓
Composite
```

These operations are expensive.

---

## Virtual DOM Approach

```text
State Change
↓
Create New VDOM
↓
Diff Old vs New
↓
Minimal Patch
↓
Update Real DOM
```

Only necessary updates are performed.

---

## Example

### Without Diffing

```text
10,000 Cell Grid

1 Cell Changes

Re-render Everything
```

---

### With Diffing

```text
10,000 Cell Grid

1 Cell Changes

Update 1 Cell Only
```

---

