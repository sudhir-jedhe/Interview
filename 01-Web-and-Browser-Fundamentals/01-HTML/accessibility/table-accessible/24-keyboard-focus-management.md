# Keyboard Focus Management

A common accessibility issue:

```text
User sorts table
↓
Focus disappears
```

Bad UX.

***

## Recommended Solution

After sort:

```jsx
useEffect(() => {
  sortButtonRef.current?.focus();
}, [
  sortColumn,
  sortDirection
]);
```

Benefits:

✅ Focus remains visible

✅ Screen readers stay in context

✅ Keyboard users don't get lost

***

## Keyboard Navigation Flow

```text
TAB
 ↓
Name Sort Button

ENTER
 ↓
Sort Table

Focus remains on
Name Sort Button

TAB
 ↓
Role Sort Button
```

***

