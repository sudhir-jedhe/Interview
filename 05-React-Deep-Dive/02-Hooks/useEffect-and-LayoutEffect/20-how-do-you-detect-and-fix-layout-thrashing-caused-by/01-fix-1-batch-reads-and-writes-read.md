# Fix 1: Batch Reads and Writes (Read-All, Then Write-All)

#### Fix 1: Batch Reads and Writes (Read-All, Then Write-All)

Separate DOM interactions into a clean **Read Phase** followed by a **Write Phase**. The browser performs only a single layout calculation.

```js
// ✅ GOOD: Read all dimensions first, then apply all style mutations
useLayoutEffect(() => {
  // Phase 1: Batch all READS
  const heights = cardsRef.current.map((card) => card.offsetWidth * 1.5);

  // Phase 2: Batch all WRITES
  cardsRef.current.forEach((card, index) => {
    card.style.height = `${heights[index]}px`;
  });
}, []);
```

---
