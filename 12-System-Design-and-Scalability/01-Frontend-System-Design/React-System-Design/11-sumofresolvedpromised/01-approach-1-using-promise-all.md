## Approach 1: Using `Promise.all()`

### Code

```js
async function sumResolvedPromises(promises) {
  const values = await Promise.all(promises);

  return values.reduce((sum, current) => sum + current, 0);
}
```

### Usage

```js
const promises = [
  Promise.resolve(10),
  Promise.resolve(20),
  Promise.resolve(30),
];

sumResolvedPromises(promises).then(console.log);
```

<details><summary>Show Output</summary>


```txt
60
```

---


</details>

## How It Works

### Step 1

```js
await Promise.all(promises);
```

Result:

```js
[10, 20, 30];
```

---

### Step 2

```js
reduce();
```

Calculation:

```txt
0 + 10 = 10
10 + 20 = 30
30 + 30 = 60
```

Result:

```txt
60
```

---

## Time Complexity

Let:

```txt
n = number of promises
```

```txt
Promise.all() → O(n)
Reduce        → O(n)

Total         → O(n)
```

---

