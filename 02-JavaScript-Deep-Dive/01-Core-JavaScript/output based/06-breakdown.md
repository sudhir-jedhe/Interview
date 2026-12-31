# Breakdown

let. r =[9,8,7,6][1,2,3]

console.log(r)

`r` is **`6`**.

### Breakdown

1. **Comma operator:**
Inside `[1, 2, 3]`, JavaScript evaluates the expressions from left to right and returns the final value: **`3`**.
2. **Property lookup:**
The statement becomes:

```javascript
r = [9, 8, 7, 6][3];

```

1. **Index position:**

* `index 0` $\rightarrow 9$
* `index 1` $\rightarrow 8$
* `index 2` $\rightarrow 7$
* `index 3` $\rightarrow \mathbf{6}$

Since index `3` exists, `r` evaluates to **`6`**.

r = [1, 2, 3, 4, 6][5, 6, 7, 8];

`r` is still **`undefined`**.

### Breakdown

1. **Comma operator inside bracket notation:**
`[5, 6, 7, 8]` evaluates all items from left to right and returns the last operand, **`8`**.
2. **Property lookup:**
The expression evaluates as:

```javascript
r = [1, 2, 3, 4, 6][8];

```

1. **Index bounds:**
The array `[1, 2, 3, 4, 6]` has a length of `5` (valid indices are `0` through `4`):

* `index 0` $\rightarrow 1$
* `index 1` $\rightarrow 2$
* `index 2` $\rightarrow 3$
* `index 3` $\rightarrow 4$
* `index 4` $\rightarrow 6$

Because index `8` is out of bounds, `r` evaluates to **`undefined`**.
