# Logical NOT ! and Prefix Decrement -- (10.51.48 PM.png)

### 7. Logical NOT `!` and Prefix Decrement `--` (`10.51.48 PM.png`)

```javascript
let num = 2;

let foo = !--num;
let bar = !--num;

console.log(foo);
console.log(bar);

```

* **`let foo = !--num`:**

1. `--num` decrements `num` from `2` to `1` (which is truthy).
2. `!1` evaluates to `false`.
3. `foo = false`.

* **`let bar = !--num`:**

1. `--num` decrements `num` from `1` to `0` (which is falsy).
2. `!0` evaluates to `true`.
3. `bar = true`.

* **Output:**

```text
false
true

```

---

