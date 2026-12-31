# Method on Date instance to get the next day

### 6. Method on Date instance to get the next day

To add a method available across all instances, extend `Date.prototype`:

```javascript
Date.prototype.getNextDay = function() {
  const next = new Date(this.getTime());
  next.setDate(next.getDate() + 1);
  return next;
};

// Usage:
const today = new Date();
const tomorrow = today.getNextDay();

```

*Note: Using `.setDate(.getDate() + 1)` safely handles month boundaries, leap years, and year rollovers automatically.*

---

