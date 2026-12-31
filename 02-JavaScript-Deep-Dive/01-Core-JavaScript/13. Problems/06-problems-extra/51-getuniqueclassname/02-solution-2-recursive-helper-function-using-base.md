# Solution 2: Recursive Helper Function Using Base 52

### Solution 2: Recursive Helper Function Using Base 52

```javascript
/**
 * @returns {string}
 */
function getUniqueClassName() {
  // Initialize class name generator counter
  getUniqueClassName.n = getUniqueClassName.n || 1;

  function helper() {
    let count = getUniqueClassName.n++;
    let className = "";
    while (count > 0) {
      let mod = (count - 1) % 52; // Get a number between 0 and 51
      className =
        String.fromCharCode(mod < 26 ? 97 /*a*/ + mod : 65 /*A*/ + (mod - 26)) +
        className; // Determine whether it should be a lowercase or uppercase letter
      count = Math.floor((count - 1) / 52); // Decrement count for the next iteration
    }
    return className;
  }
  return helper();
}

getUniqueClassName.reset = function () {
  // Reset the counter back to 0
  getUniqueClassName.n = 0;
};
```

#### Explanation

- **Functionality**: This solution uses a counter `getUniqueClassName.n` which starts at `1` and increments with each call to `getUniqueClassName()`. The `helper()` function is defined inside the main function.
- The class name is built by converting a `count` to base-52. This is done by calculating the modulus of `count - 1` by 52 to decide whether it’s a lowercase or uppercase letter.
  - If `mod < 26`, it's a lowercase letter (`a-z`).
  - If `mod >= 26`, it's an uppercase letter (`A-Z`).
- The `count` is updated by dividing it by 52 to create the effect of a "carry" when the class name needs to roll over (e.g., from `z` to `aa`).
- **Reset**: The counter `n` is reset back to `0` when the `reset()` method is called.

#### Advantages

- Clearer logic for converting numbers to characters.
- The use of `String.fromCharCode()` makes the code more readable and explicit about the character conversion process.
- The `helper()` function does the actual work, and the `getUniqueClassName()` function simply calls it.

---

