# Option 2: Using .then() to handle the resolved value

#### Option 2: Using `.then()` to handle the resolved value

```js
async function fetchData() { return 1; }
fetchData().then(result => console.log(result));  // Logs: 1
```

### Key Takeaways

- **Async functions** always return a `Promise`, regardless of whether a value is explicitly returned.
- When you call an `async` function, the `Promise` is in a **pending** state at the time you log it.
- To log the resolved value (`1` in your case), you can either use `await` or `.then()`.

### Explanation

In the code snippet you provided:

```js
function fetchData() {}  // First definition, gets overwritten
console.log(fetchData());  // Logs undefined
```

Here’s what's happening:

1. **Function Declaration (`function fetchData() {}`)**:
   - You declare a function `fetchData()` with no implementation (i.e., it doesn't return anything).
   - **Function declarations are hoisted** in JavaScript. This means that the entire function declaration (`fetchData()`) is moved to the top of the scope during the compilation phase, and you can call `fetchData()` before its definition in the code.

2. **Overwriting the function**:
   - In the second line of your code, you immediately redefine the `fetchData()` function, but since there is no new definition (you just define it as an empty function again), the function doesn't change anything in this case.
   - The function is overwritten, and after the second declaration, `fetchData()` remains an empty function.

3. **`console.log(fetchData())`**:
   - When you call `console.log(fetchData())`, you are invoking the function `fetchData()`.
   - Since the function is defined as `function fetchData() {}`, it doesn't have a `return` statement, so it returns `undefined` by default.
   - Hence, `console.log(fetchData())` will log `undefined` because the function `fetchData()` doesn't return anything.

### Example Breakdown

```js
function fetchData() {}  // Declaration of fetchData (hoisted)
console.log(fetchData());  // Logs: undefined because fetchData() does not return anything

// Later in the code (no effect here, the function is already declared)
function fetchData() {}  // Function redefinition (same as the first)
```

### Key Concepts

1. **Hoisting**:
   - **Function declarations** are hoisted in JavaScript. This means that they are moved to the top of their scope before the code is executed, so you can call them even before they are written in the code.
   - This is why `console.log(fetchData())` works even though `fetchData()` appears to be called before its definition.

2. **No Return Value**:
   - Since `fetchData()` does not have a `return` statement, it implicitly returns `undefined`.

### Final Answer

- The output of `console.log(fetchData())` will be `undefined`, because `fetchData()` is an empty function that doesn't return anything.

In your code:

```javascript
async function getLion() {
  return "🦁"; // Returning the lion emoji
}

const lion = getLion();  
console.log(lion === "🦁");
```

### Issue

The function `getLion()` is **asynchronous**, meaning it returns a `Promise`, not the value `"🦁"` directly. So, when you assign `const lion = getLion();`, the value of `lion` is actually a **Promise** that will resolve to `"🦁"`, not the string `"🦁"` itself.

### Why `lion === "🦁"` will be `false`

Since `lion` is a `Promise` and `"🦁"` is a string, the comparison will always be `false` because a `Promise` and a string are not equal.

<details><summary>Show Solution</summary>


To get the value from the `Promise`, you need to either:

1. Use `await` inside an `async` function.
2. Use `.then()` to handle the resolved value.

Here are the two solutions:


</details>

### Solution 1: Using `await` inside an `async` function

```javascript
async function getLion() {
  return "🦁"; // Returning the lion emoji
}

async function checkLion() {
  const lion = await getLion();  // Wait for the promise to resolve
  console.log(lion === "🦁");    // Now, it compares the resolved value
}

checkLion();  // Call the async function
```

### Explanation

- `await getLion()` ensures that the resolved value of the promise (which is `"🦁"`) is assigned to `lion`, so you can compare it directly with the string `"🦁"`.
- The comparison `lion === "🦁"` will now log `true`.

### Solution 2: Using `.then()`

```javascript
async function getLion() {
  return "🦁"; // Returning the lion emoji
}

getLion().then(lion => {
  console.log(lion === "🦁");  // Now, it compares the resolved value
});
```

### Explanation

- `getLion()` returns a promise, and `.then()` is used to handle the resolved value (which is `"🦁"`).
- The comparison `lion === "🦁"` will now log `true` as expected.

### Output for both solutions

```javascript
true
```

### Summary

- Since `getLion()` is an async function, it returns a `Promise`, not a direct value.
- To access the resolved value of the promise, you must use `await` or `.then()`.
- Without this, the comparison will fail because you're comparing a `Promise` with a string.
