# Create a Browser History

### 59. Create a Browser History

```javascript
class BrowserHistory {
  constructor(url) {
    this.history = url !== undefined ? [url] : [];
    this.index = url !== undefined ? 0 : -1;
  }

  visit(url) {
    // Truncate forward history on new visit
    this.history = this.history.slice(0, this.index + 1);
    this.history.push(url);
    this.index++;
  }

  get current() {
    return this.history[this.index];
  }

  goBack() {
    this.index = Math.max(0, this.index - 1);
  }

  forward() {
    this.index = Math.min(this.history.length - 1, this.index + 1);
  }
}

```

---

