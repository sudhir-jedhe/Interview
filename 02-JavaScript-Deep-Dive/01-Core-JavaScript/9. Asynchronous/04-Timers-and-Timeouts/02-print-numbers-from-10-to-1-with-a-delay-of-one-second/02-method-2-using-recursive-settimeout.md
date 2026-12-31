# Method 2: Using Recursive setTimeout

### Method 2: Using Recursive `setTimeout`

```javascript
function printCountdown(num) {
  if (num < 1) return;

  setTimeout(() => {
    console.log(num);
    printCountdown(num - 1);
  }, 1000);
}

printCountdown(10);

```

---

