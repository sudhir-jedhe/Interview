# Equality and Type Coercion (== vs === vs Object.is)

This JavaScript quiz you’ve shared covers several interesting topics about type coercion, comparison operators, and various edge cases in JavaScript. Let’s break down each section to understand what’s happening with the different expressions.

---

### **Equality and Type Coercion (`==` vs `===` vs `Object.is`)**

#### `==` (Loose Equality)

- **`==`** compares values for equality, but **performs type coercion** if the values are of different types. This means that JavaScript will try to convert the operands to a common type before comparing them.

#### `===` (Strict Equality)

- **`===`** compares both the value **and the type**, so no type coercion is performed.

#### `Object.is()`

- **`Object.is()`** behaves similarly to `===`, but has a few edge cases, such as distinguishing between `+0` and `-0`, and treating `NaN` as equal to `NaN`.

---

### **Quiz Breakdown**

1. **`0 == false`**:
   - **True**. JavaScript coerces both sides to numbers (`0` and `false`), and since `false` becomes `0`, the comparison evaluates to true.

2. **`"" == false`**:
   - **True**. Both `""` (an empty string) and `false` coerce to `0` when compared, so the result is `true`.

3. **`[] == false`**:
   - **True**. An empty array `[]` is coerced into an empty string `""` when used in a comparison. `""` is coerced into `false`, so the comparison results in `true`.

4. **`undefined == false`**:
   - **False**. `undefined` does not coerce to `false`. The only values loosely equal to `undefined` are `undefined` and `null`.

5. **`null == false`**:
   - **False**. `null` and `false` are not equal, even when coerced.

6. **`"1" == true`**:
   - **False**. `"1"` is coerced to a number (`1`), and `true` is coerced to `1`, so the comparison is `1 == 1`, which evaluates to true. However, there is no strict equality check here.

7. **`1n == true`**:
   - **False**. `1n` is a BigInt, and JavaScript does not coerce BigInt into `true`.

8. **`" 1     " == true`**:
   - **True**. The string `" 1     "` is coerced to a number (`1`), and `true` is coerced to `1`, so the result is `1 == 1`, which is `true`.

9. **`((2.0 == "2") == new Boolean(true)) == "1"`**:
   - **True**. This is a tricky one:
     - `2.0 == "2"` is true because both are coerced to the same number (`2`).
     - `new Boolean(true)` is an object and will be coerced to `true` when used in comparison, so `true == true` is `true`.
     - Finally, `true == "1"` will be `true`, because JavaScript coerces `"1"` to a boolean value (`true`).

10. **`[0] == ""`**:
    - **True**. `[0]` coerces into `"0"` (string), and `""` is an empty string. Since `"0" == ""` is false, this comparison is a result of JavaScript's coercion process.

11. **`[0] == 0`**:
    - **True**. Arrays are coerced to strings when compared with a number. `[0]` becomes `"0"`, and `"0" == 0` is `true`.

---

### **Comparison with `>` and `Boolean` conversions**

 1. **`10 > 9`**:
    - **True**. It's a direct number comparison.

 2. **`10 > "9"`**:
    - **True**. JavaScript coerces the string `"9"` to the number `9`, and `10 > 9` is `true`.

 3. **`"10" > 9`**:
    - **True**. `"10"` is coerced to `10`, so the comparison `10 > 9` evaluates to `true`.

 4. **`"10" > "9"`**:
    - **True**. In string comparison, the strings are compared lexicographically (character-by-character), so `"10"` comes after `"9"`.

 5. **`Boolean("false")`**:
    - **True**. Non-empty strings, including `"false"`, are truthy in JavaScript.

 6. **`Boolean(false)`**:
    - **False**. `false` is a falsy value.

 7. **`"3" + 1`**:
    - **"31"**. The `+` operator triggers string concatenation when one operand is a string.

 8. **`"3" - 1`**:
    - **2**. The `-` operator triggers numeric subtraction, so `"3"` is coerced to `3` and `3 - 1` evaluates to `2`.

 9. **`"3" - " 02 "`**:
    - **1**. Both `"3"` and `" 02 "` are coerced to numbers (`3` and `2`), so the result is `3 - 2 = 1`.

10. **`"3" * " 02 "`**:
    - **6**. Multiplying converts both operands to numbers (`3 * 2`), so the result is `6`.

11. **`Number("1")`**:
    - **1**. The string `"1"` is successfully coerced into the number `1`.

12. **`Number("number")`**:
    - **NaN**. Non-numeric strings are coerced to `NaN`.

13. **`Number(null)`**:
    - **0**. `null` coerces to `0` in numeric contexts.

14. **`Number(false)`**:
    - **0**. `false` coerces to `0` in numeric contexts.

---

### **Handling Arrays, Booleans, and Special Cases**

 1. **`[1] == 1`**:
    - **True**. The array `[1]` is coerced to the string `"1"`, which is then coerced to `1`, so `1 == 1`.

 2. **`[1] == "1"`**:
    - **True**. The array `[1]` is coerced to the string `"1"`, and `"1" == "1"` is `true`.

 3. **`["1"] == "1"`**:
    - **True**. The array `["1"]` is coerced to the string `"1"`, so the result is `true`.

 4. **`["1"] == 1`**:
    - **True**. The array `["1"]` is coerced to the string `"1"`, and `"1" == 1` is `true`.

 5. **`[1] == ["1"]`**:
    - **False**. Arrays are objects, so `==` will compare their references, and since `1 != "1"`, the comparison returns `false`.

 6. **`new Boolean(true) == 1`**:
    - **True**. The object `new Boolean(true)` is coerced to `true`, and `true == 1` is `true`.

 7. **`new Boolean(true) == new Boolean(true)`**:
    - **False**. Each `Boolean` object is a different object in memory, so the comparison is `false` even though both have the same boolean value.

 8. **`Boolean(true) == "1"`**:
    - **True**. `Boolean(true)` is coerced to `true`, and `"1"` is coerced to `true`, so the comparison is `true`.

 9. **`Boolean(false) == [0]`**:
    - **True**. `Boolean(false)` is coerced to `false`, and `[0]` coerces to an empty string `""`, which is falsy, so the result is `false`.

10. **`new Boolean(true) == "1"`**:
    - **True**. The `new Boolean(true)` is coerced to `true`, and `"1"` is coerced to `true`, so the comparison is `true`.

11. **`new Boolean(false) == [0]`**:
    - **True**. Both are falsy values, so the comparison is `true`.

12. **`null == undefined`**:
    - **True**. `null` and `undefined` are loosely equal to each other, but not to any other values.

---

### **JSON and Special Cases**

 1. **`JSON.stringify([1, 2, null, 3])`**:
    - **`"[1,2,null,3]"`**. `null` is included as `null`.

 2. **`JSON.stringify([1, 2, undefined, 3])`**:
    - **`"[1,2,null,3]"`**. `undefined` is replaced with `null` in arrays when stringified.

---

### \*\*Comparison Operators with

`null` and `undefined`\*\*

 1. **`null == 0`**:
    - **False**. `null` is not loosely equal to `0`.

 2. **`null < 0`**:
    - **False**. `null` is treated as `0`, so the comparison is `0 < 0`.

 3. **`null > 0`**:
    - **False**. `null` is treated as `0`, so the comparison is `0 > 0`.

 4. **`null <= 0`**:
    - **True**. `null` is treated as `0`, so the comparison is `0 <= 0`.

 5. **`null >= 0`**:
    - **True**. `null` is treated as `0`, so the comparison is `0 >= 0`.

 6. **`undefined == 0`**:
    - **False**. `undefined` is not loosely equal to `0`.

 7. **`undefined < 0`**:
    - **False**. `undefined` is not comparable to numbers.

 8. **`undefined > 0`**:
    - **False**. `undefined` is not comparable to numbers.

 9. **`undefined <= 0`**:
    - **False**. `undefined` is not comparable to numbers.

10. **`undefined >= 0`**:
    - **False**. `undefined` is not comparable to numbers.

---

### Summary

This quiz provides a great overview of JavaScript’s **type coercion**, **equality comparisons**, and some **edge cases** in JavaScript. Understanding how comparisons work with different types like `null`, `undefined`, objects, and primitive values is crucial for avoiding bugs and writing more predictable code.
