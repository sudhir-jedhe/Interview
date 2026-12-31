# Set a prefix before everything logged

### 12. Set a prefix before everything logged

Using `Function.prototype.bind`:

```javascript
const log = console.log.bind(console, "(app)");

log("my message"); 
// Output: "(app) my message"

```

---

