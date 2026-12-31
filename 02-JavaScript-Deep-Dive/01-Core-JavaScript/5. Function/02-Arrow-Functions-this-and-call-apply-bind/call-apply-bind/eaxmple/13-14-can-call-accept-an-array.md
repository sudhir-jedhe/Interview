# 14. Can `call()` accept an array?

Yes, but only as a **single argument**.

```javascript
function show(...args) {
    console.log(args);
}

show.call(null, [1, 2, 3]);
```

Output:

```text
[[1, 2, 3]]
```

To pass array elements as separate arguments:

```javascript
show.call(null, ...[1, 2, 3]);
```

Output:

```text
[1, 2, 3]
```

---

