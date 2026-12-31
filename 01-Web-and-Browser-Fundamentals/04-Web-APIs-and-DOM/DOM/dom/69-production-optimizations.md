# Production Optimizations

## Memoization

```javascript
React.memo(Row);
```

Avoids unnecessary row rerenders.

---

## Stable Keys

```jsx
<Row key={row.id} />
```

Never:

```jsx
key = { index };
```

for dynamic data.

---

## Batch Updates

Use:

```javascript
startTransition();
```

for non-blocking updates.

---

## Avoid Layout Thrashing

Bad:

```javascript
read;
write;
read;
write;
```

Good:

```javascript
read all
↓
write all
```

---

