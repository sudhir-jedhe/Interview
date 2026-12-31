## Approach 2: Ignore Failed Promises

Interview follow-up:

> Sum only resolved promises and ignore rejected ones.

---

### Using Promise.allSettled

```js
async function sumResolvedPromises(promises) {
  const results = await Promise.allSettled(promises);

  return results.reduce((sum, result) => {
    if (result.status === "fulfilled") {
      return sum + result.value;
    }

    return sum;
  }, 0);
}
```

---

### Usage 1

```js
const promises = [
  Promise.resolve(10),
  Promise.reject("Error"),
  Promise.resolve(30),
];

sumResolvedPromises(promises).then(console.log);
```

---

<details><summary>Show Output</summary>


```txt
40
```

Because:

```txt
10 + 30
```

Only fulfilled promises are used.

---


</details>

