# Function to tell whether 2 is passed as a parameter

### 8. Function to tell whether 2 is passed as a parameter

```javascript
function hasTwoPassed(...args) {
  return args.includes(2);
}

// Or checking strict identity across arguments:
function containsTwo() {
  return Array.prototype.includes.call(arguments, 2);
}

```

---

