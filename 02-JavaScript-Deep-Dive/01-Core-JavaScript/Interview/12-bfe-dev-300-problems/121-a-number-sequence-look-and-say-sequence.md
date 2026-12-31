# A Number Sequence (Look-and-Say Sequence)

### 121. A Number Sequence (Look-and-Say Sequence)

Generates the $n$-th term in the "Look-and-Say" sequence starting from `"1"`.

```javascript
function getNthNum(n) {
  let current = '1';

  for (let step = 1; step < n; step++) {
    let next = '';
    let count = 1;

    for (let i = 0; i < current.length; i++) {
      if (current[i] === current[i + 1]) {
        count++;
      } else {
        next += `${count}${current[i]}`;
        count = 1;
      }
    }
    current = next;
  }

  return current;
}

```

---

