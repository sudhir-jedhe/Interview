# Predict output of tricky async-await questions

## **40. Predict output of tricky async-await questions**

**Question 1:**

```javascript
async function test() {
  console.log("A");

  await Promise.resolve();

  console.log("B");
}

console.log("C");

test();

console.log("D");
```

Output:

```plaintext
C
A
D
B
```

Explanation:

- `C` executes synchronously.
- `test()` starts.
- `A` executes synchronously.
- `await` pauses the function continuation.
- `D` executes.
- `B` executes as a microtask.

**Question 2:**

```javascript
async function first() {
  console.log(1);

  await second();

  console.log(2);
}

async function second() {
  console.log(3);
}

console.log(4);

first();

console.log(5);
```

Output:

```plaintext
4
1
3
5
2
```

**Question 3:**

```javascript
async function test() {
  return 100;
}

console.log(test());
```

Output: A Promise that fulfills with `100`.

Every async function returns a Promise.

