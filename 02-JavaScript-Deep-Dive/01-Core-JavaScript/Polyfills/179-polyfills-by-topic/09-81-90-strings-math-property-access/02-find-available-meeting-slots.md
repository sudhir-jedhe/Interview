# Find Available Meeting Slots

**82. Find Available Meeting Slots**

```javascript
function findMeetingSlots(schedules, duration) {
  const intervals = schedules.flat().sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const [start, end] of intervals) {
    if (!merged.length || merged[merged.length - 1][1] < start)
      merged.push([start, end]);
    else
      merged[merged.length - 1][1] = Math.max(
        merged[merged.length - 1][1],
        end,
      );
  }
  const slots = [];
  let cur = 0;
  for (const [start, end] of merged) {
    if (start - cur >= duration) slots.push([cur, start]);
    cur = Math.max(cur, end);
  }
  if (24 - cur >= duration) slots.push([cur, 24]);
  return slots;
}
```

