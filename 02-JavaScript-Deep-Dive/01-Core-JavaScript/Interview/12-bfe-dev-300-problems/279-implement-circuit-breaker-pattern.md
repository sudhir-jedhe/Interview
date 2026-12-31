# Implement Circuit Breaker Pattern

### 279. Implement Circuit Breaker Pattern

Prevents continuous cascading failures by switching between `CLOSED`, `OPEN`, and `HALF_OPEN` states.

```javascript
class CircuitBreaker {
  constructor(requestFn, { failureThreshold = 3, cooldownPeriod = 5000 } = {}) {
    this.requestFn = requestFn;
    this.failureThreshold = failureThreshold;
    this.cooldownPeriod = cooldownPeriod;

    this.state = 'CLOSED'; // 'CLOSED' | 'OPEN' | 'HALF_OPEN'
    this.failureCount = 0;
    this.nextAttempt = Date.now();
  }

  async exec(...args) {
    if (this.state === 'OPEN') {
      if (Date.now() > this.nextAttempt) {
        this.state = 'HALF_OPEN';
      } else {
        throw new Error('Circuit is open: service unavailable');
      }
    }

    try {
      const response = await this.requestFn(...args);
      this._onSuccess();
      return response;
    } catch (err) {
      this._onFailure();
      throw err;
    }
  }

  _onSuccess() {
    this.failureCount = 0;
    this.state = 'CLOSED';
  }

  _onFailure() {
    this.failureCount++;
    if (this.failureCount >= this.failureThreshold || this.state === 'HALF_OPEN') {
      this.state = 'OPEN';
      this.nextAttempt = Date.now() + this.cooldownPeriod;
    }
  }
}

```

---

