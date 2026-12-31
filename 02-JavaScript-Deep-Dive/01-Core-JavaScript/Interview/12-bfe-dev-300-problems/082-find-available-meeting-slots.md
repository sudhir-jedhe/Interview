# Find Available Meeting Slots

### 82. Find Available Meeting Slots

Given calendars of multiple people and a meeting duration, finds all available slots where everyone is free.

```javascript
function findMeetingSlots(schedules, duration) {
  // 1. Flatten and sort all busy intervals
  const busy = schedules.flat().sort((a, b) => a[0] - b[0]);
  if (busy.length === 0) return [[0, 24]];

  // 2. Merge overlapping busy intervals
  const merged = [busy[0]];
  for (let i = 1; i < busy.length; i++) {
    const prev = merged[merged.length - 1];
    const curr = busy[i];

    if (curr[0] <= prev[1]) {
      prev[1] = Math.max(prev[1], curr[1]);
    } else {
      merged.push(curr);
    }
  }

  // 3. Find gaps between busy intervals that fit duration
  const available = [];
  let start = 0;

  for (const [busyStart, busyEnd] of merged) {
    if (busyStart - start >= duration) {
      available.push([start, busyStart]);
    }
    start = Math.max(start, busyEnd);
  }

  if (24 - start >= duration) {
    available.push([start, 24]);
  }

  return available;
}

```

---

