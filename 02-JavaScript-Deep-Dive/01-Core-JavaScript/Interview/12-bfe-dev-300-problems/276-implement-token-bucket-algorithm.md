# Implement Token Bucket Algorithm

### 276. Implement Token Bucket Algorithm

Regenerates request tokens over time up to a maximum bucket capacity to handle burst traffic.

```javascript
class TokenBucket {
  constructor(capacity, fillRatePerSecond) {
    this.capacity = capacity;
    this.tokens = capacity;
    this.fillRate = fillRatePerSecond;
    this.lastRefill = Date.now();
  }

  _refill() {
    const now = Date.now();
    const elapsedTime = (now - this.lastRefill) / 1000;
    this.tokens = Math.min(this.capacity, this.tokens + elapsedTime * this.fillRate);
    this.lastRefill = now;
  }

  take(count = 1) {
    this._refill();
    if (this.tokens >= count) {
      this.tokens -= count;
      return true;
    }
    return false;
  }
}

```

---

