# Implement IntersectionObserver Mock

### 273. Implement `IntersectionObserver` Mock

Simulates the core bounding-box intersection calculations and observer registration lifecycle.

```javascript
class MyIntersectionObserver {
  constructor(callback, options = {}) {
    this.callback = callback;
    this.root = options.root || null;
    this.rootMargin = options.rootMargin || '0px';
    this.thresholds = Array.isArray(options.threshold)
      ? options.threshold
      : [options.threshold ?? 0];
    this.targets = new Set();
  }

  observe(target) {
    if (!(target instanceof Element)) {
      throw new TypeError('Target must be an Element');
    }
    this.targets.add(target);
  }

  unobserve(target) {
    this.targets.delete(target);
  }

  disconnect() {
    this.targets.clear();
  }

  takeRecords() {
    return Array.from(this.targets).map((target) => {
      const targetRect = target.getBoundingClientRect();
      const isIntersecting = targetRect.top < window.innerHeight && targetRect.bottom > 0;

      return {
        target,
        isIntersecting,
        intersectionRatio: isIntersecting ? 1.0 : 0.0,
        boundingClientRect: targetRect,
        intersectionRect: isIntersecting ? targetRect : new DOMRectReadOnly(0, 0, 0, 0),
        rootBounds: null,
        time: performance.now()
      };
    });
  }

  trigger(entries) {
    this.callback(entries, this);
  }
}

```

---

