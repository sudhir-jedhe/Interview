# Reverse a String in JavaScript

### 8. Reverse a String in JavaScript

* **Built-in method:**

```javascript
const reverseString = str => [...str].reverse().join('');

```

*(Using `[...str]` properly preserves Unicode surrogate pairs like emojis).*

* **Manual two-pointer loop:**

```javascript
function reverseStringManual(str) {
  const chars = [...str];
  let left = 0;
  let right = chars.length - 1;
  while (left < right) {
    [chars[left], chars[right]] = [chars[right], chars[left]];
    left++;
    right--;
  }
  return chars.join('');
}

```

---

