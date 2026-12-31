***clearDigits.md***

The functions you provided are related to removing or handling digits from strings in various ways. Here's an explanation of each function:

### 1. `clearDigits(s)` — Remove all digits

This function removes all digits from the input string and returns the result.

#### Code Explanation

```javascript
function clearDigits(s) {
    const stack = [];
    
    for (let char of s) {
        if (char >= '0' && char <= '9') {
            continue; // Skip digits
        } else {
            stack.push(char); // Push non-digits onto stack
        }
    }
    
    // Convert stack to string and return
    return stack.join('');
}
```

#### How It Works

- **Stack-based approach**: It iterates over each character in the string.
- **Digit check**: If the character is a digit, it skips the iteration (using `continue`).
- **Non-digit characters**: These are pushed to the `stack` array.
- After processing all characters, the `stack` is converted to a string by joining its elements and returned.

#### Example

```javascript
console.log(clearDigits("abc")); // "abc"
console.log(clearDigits("cb34")); // ""
```

### 2. `removeDigits(s)` — Remove digits and their leftward non-digit characters

This function removes digits and the non-digit character to their immediate left in the string.

#### Code Explanation

```javascript
function removeDigits(s) {
    let result = "";
    let i = 0;
  
    while (i < s.length) {
      if (/\d/.test(s[i])) { // Check if current character is a digit
        // Find the closest non-digit character to the left (if any)
        let leftIndex = i - 1;
        while (leftIndex >= 0 && /\d/.test(s[leftIndex])) {
          leftIndex--;
        }
  
        // If a non-digit character is found, remove both the digit and the character
        if (leftIndex >= 0) {
          result = result.substring(0, leftIndex + 1); // Include the non-digit character
        }
        i = leftIndex + 1; // Skip the removed characters
      } else {
        // Append non-digits to the result
        result += s[i];
        i++;
      }
    }
  
    return result;
}
```

#### How It Works

- **Iterating over string**: It uses a `while` loop to iterate through the string.
- **Digit detection**: When a digit is found, it searches to the left for the closest non-digit character.
- **Removing characters**: If a non-digit character is found, it removes both the non-digit character and the digit by adjusting the `result` string.
- **Appending non-digits**: Non-digit characters are added to the result as usual.

#### Example

```javascript
console.log(removeDigits("cb34efg")); // "cfg"
```

### 3. `clearDigits(s: string): string` — Remove digits using a stack

This function seems to be similar to the first `clearDigits` function but implemented with a slightly different logic using `parseInt` to check for digits.

#### Code Explanation

```typescript
function clearDigits(s: string): string {
    const stk: string[] = [];
    for (const c of s) {
        if (!isNaN(parseInt(c))) {
            stk.pop();
        } else {
            stk.push(c);
        }
    }
    return stk.join('');
}
```

#### How It Works

- **Iterate over string**: It loops through each character of the string.
- **Digit check**: `parseInt(c)` is used to check if the character is a digit. If it's a digit (i.e., `isNaN` is `false`), it pops the last element from the stack.
- **Non-digit check**: If the character is not a digit, it's pushed onto the stack.
- **Return**: After iterating, the stack is joined into a string and returned.

#### Example

```typescript
console.log(clearDigits("abc123")); // "abc"
console.log(clearDigits("cb34"));   // "c"
```

### Key Differences

1. **First `clearDigits(s)`**: Simply removes all digits without any additional logic.
2. **`removeDigits(s)`**: Removes digits along with the non-digit characters to their immediate left.
3. **Second `clearDigits(s)` (TypeScript)**: Similar to the first function but uses `parseInt` to check digits and pops the stack for every digit.

---

### Optimization

If the goal is to simply remove digits from the string, the first approach (`clearDigits(s)`) using `stack` is the most straightforward and clear. For more complex logic (such as removing digits and their leftward non-digit characters), the second approach (`removeDigits(s)`) is better suited.

The second `clearDigits` method (using `parseInt`) is a slightly more convoluted way of checking for digits and might be less intuitive than just using direct comparison (`char >= '0' && char <= '9'`).

### Conclusion

Each method has its use case:

- **For clearing digits**: The first or second `clearDigits` functions will work well.
- **For removing digits and adjacent non-digits**: Use the `removeDigits` function.

# `clearDigits.md`**&#x20;– Detailed JavaScript Interview Guide**

Your notes cover three different string-processing problems. The main correction is that **the first and third implementations do different things**, despite both being named `clearDigits`.

Let's distinguish the requirements and correct the implementations.

## **1. Understand the three problems**

| Approach            | Behavior                                                           | Example           |
| ------------------- | ------------------------------------------------------------------ | ----------------- |
| First `clearDigits` | Removes digits only                                                | `"a1b2"` → `"ab"` |
| `removeDigits`      | Removes each digit and the closest remaining character to its left | `"abc3"` → `"ab"` |
| Stack `clearDigits` | Each digit removes the most recent remaining character             | `"abc3"` → `"ab"` |

The second and third approaches are essentially solving the same problem, provided each digit removes one preceding non-digit character.

## **2. Recommended implementations**

### **Approach 1: Remove all digits**

Use `replace()` with a regular expression. A stack is unnecessary here.

```javascript
function clearDigits(s) {
  return s.replace(/[0-9]/g, "");
}

console.log(clearDigits("abc123")); // "abc"
console.log(clearDigits("cb34"));   // "cb"
console.log(clearDigits("a1b2c3")); // "abc"
```

**Explanation:**

- `[0-9]` matches ASCII digits.
- `g` removes all matching digits, not just the first.
- All other characters remain unchanged.

### **Approach 2: Remove each digit and its preceding character**

The stack approach is the cleanest solution.

```javascript
function clearDigits(s) {
  const stack = [];

  for (const char of s) {
    if (char >= "0" && char <= "9") {
      if (stack.length > 0) {
        stack.pop();
      }
    } else {
      stack.push(char);
    }
  }

  return stack.join("");
}

console.log(clearDigits("abc3"));    // "ab"
console.log(clearDigits("cb34"));     // "c"
console.log(clearDigits("abc123"));   // ""
console.log(clearDigits("a1b2c3"));   // ""
```

**How it works:**

A digit removes the most recently added character from the stack.

**Dry run:&#x20;**`"abc3"`

**a**

**Push a**

Stack: [a]

**b**

**Push b**

Stack: [a, b]

**c**

**Push c**

Stack: [a, b, c]

**3**

**Digit → pop c**

Stack: [a, b]

**Final output**

# **"ab"**

### **Approach 3: Using a&#x20;**`for`**&#x20;loop and output array**

You can also use an output array as a stack.

```javascript
function removeDigits(s) {
  const result = [];

  for (let i = 0; i < s.length; i++) {
    const char = s[i];

    if (char >= "0" && char <= "9") {
      result.pop();
    } else {
      result.push(char);
    }
  }

  return result.join("");
}
```

This is effectively the same algorithm as Approach 2.

**Important correction:** Your original `removeDigits()` implementation searches backward through the original string and repeatedly rebuilds the result. It is unnecessarily complicated and can produce incorrect results in certain sequences.

## **3. Why&#x20;**`parseInt()`**&#x20;is not the best digit check**

Your original code:

```javascript
if (!isNaN(parseInt(c))) {
  stk.pop();
}
```

It works for ordinary ASCII digits, but it is less explicit.

For example:

```javascript
parseInt("5"); // 5
parseInt("a"); // NaN
parseInt("5a"); // 5
```

For checking a single ASCII digit, prefer:

```javascript
char >= "0" && char <= "9"
```

Or:

```javascript
/[0-9]/.test(char)
```

For Unicode decimal digits, you can use:

```javascript
/\p{Nd}/u.test(char)
```

## **4. Alternative approaches**

| Approach                                 | Time         | Auxiliary space | Notes                                    |
| ---------------------------------------- | ------------ | --------------- | ---------------------------------------- |
| `replace(/[0-9]/g, "")`                  | O(n)         | O(n) output     | Best for removing digits only            |
| Stack with array                         | O(n)         | O(n)            | Best for removing preceding characters   |
| String concatenation                     | O(n) typical | O(n)            | Less suitable for repeated modifications |
| Rebuilding output with backward scanning | Can be O(n²) | O(n)            | Avoid unnecessary rescanning             |

The stack approach has O(n) time complexity because every character is pushed at most once and popped at most once.

## **5. Important edge cases**

| Input     | Remove digits only | Remove digit + preceding character |
| --------- | ------------------ | ---------------------------------- |
| `""`      | `""`               | `""`                               |
| `"abc"`   | `"abc"`            | `"abc"`                            |
| `"123"`   | `""`               | `""`                               |
| `"a1"`    | `"a"`              | `""`                               |
| `"ab12"`  | `"ab"`             | `""`                               |
| `"a12b"`  | `"ab"`             | `""`                               |
| `"abc3d"` | `"abcd"`           | `"abd"`                            |
| `"a1b2c"` | `"abc"`            | `"c"`                              |

Notice that in `"a12b"`, the first digit removes `a`, and the second digit removes nothing because the stack is empty.

## **6. Real-world applications**

1. **Text cleanup:** Remove numeric characters from user-entered text.
2. **Undo operations:** Stack-based processing can reverse the latest operation.
3. **Editor behavior:** Backspace-like processing of previous characters.
4. **Expression processing:** Stack-based removal of previously added tokens.
5. **Data sanitization:** Filter characters according to input rules.

## **7. Senior JavaScript interview questions**

Try answering before revealing each answer.

**Interview practice**

14/14 revealed

1.What is the difference between removing digits and removing digits with their preceding characters?

Removing digits only filters the input. Removing digits with preceding characters requires state, typically a stack, because a digit can cancel a previously retained character.

2.Why is a stack suitable for this problem?

Because each digit removes the most recently retained character. This is Last-In-First-Out (LIFO) behavior.

3.What is the time complexity of the stack solution?

O(n). Each character is processed once and can be pushed and popped at most once.

4.What happens when a digit appears at the beginning of the string?

The stack is empty, so pop() has no effect. The digit is discarded.

5.Why is parseInt() not ideal for checking digits?

It parses numeric prefixes and is intended for number parsing, not character classification. A direct ASCII range check is clearer.

6.Does String.replace() mutate the original string?

No. Strings are immutable in JavaScript. replace() returns a new string.

7.How would you remove only the first digit?

Use s.replace(/[0-9]/, ""). Without the global flag, only the first match is replaced.

8.How would you handle Unicode letters and digits?

Use Unicode property escapes such as /\p{L}/u for letters and /\p{Nd}/u for decimal digits.

9.Can the stack solution be implemented without an explicit array?

Yes, with a mutable output buffer or a string, but an array is generally clearer and efficient for push/pop operations.

10.What happens with input "a12b"?

The first digit removes a; the second digit finds no retained character to remove; b remains. Output: "b".

11.Is the stack algorithm stable for the remaining characters?

Yes. Characters that are not removed retain their original relative order.

12.How would you modify the algorithm to remove the preceding word instead of one character?

When a digit is encountered, pop characters until a word boundary is reached, according to the required definition of a word.

13.What is the difference between pop() and shift() for arrays?

pop() removes the last element, generally O(1). shift() removes the first element and typically requires shifting remaining elements, O(n).

14.How would you implement the solution if digits should remove two preceding characters?

On each digit, call pop() up to twice, checking stack.length before each removal.

Hide all answers

## **Final interview takeaway**

Remember these two patterns:

```javascript
// Problem 1: Remove digits only
const result = s.replace(/[0-9]/g, "");

// Problem 2: Digit removes preceding retained character
const stack = [];

for (const char of s) {
  if (/[0-9]/.test(char)) {
    stack.pop();
  } else {
    stack.push(char);
  }
}

return stack.join("");
```

**Senior-level insight:** Recognize when a problem requires only filtering versus when it requires tracking previous operations. That distinction helps identify when a stack is the appropriate data structure.
