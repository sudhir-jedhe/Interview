# Implement Leaky Bucket Algorithm

### 277. Implement Leaky Bucket Algorithm

Queues incoming bursts and processes operations at a continuous, steady drain rate.

```javascript
class LeakyBucket {
  constructor(capacity, leakRatePerSecond) {
    this.capacity = capacity;
    this.water = 0;
    this.leakRate = leakRatePerSecond;
    this.lastLeak = Date.now();
  }

  _leak() {
    const now = Date.now();
    const elapsed = (now - this.lastLeak) / 1000;
    this.water = Math.max(0, this.water - elapsed * this.leakRate);
    this.lastLeak = now;
  }

  add(amount = 1) {
    this._leak();
    if (this.water + amount <= this.capacity) {
      this.water += amount;
      return true;
    }
    return false;
  }
}

```

---

