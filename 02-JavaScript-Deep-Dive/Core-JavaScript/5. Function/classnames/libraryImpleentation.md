***libraryImpleentation.md***

This is another implementation of the `classNames` function, where the function processes its arguments and constructs a string of CSS class names based on specific rules.

### Key Features of this Approach

1. **Handling Different Argument Types**:
   - **Strings and Numbers**: These are directly added to the `classes` array.
   - **Arrays**: If an argument is an array, the `classNames` function is recursively applied to the array elements. This means nested arrays will also be flattened into a single string of class names.
   - **Objects**: If an argument is an object, the keys with truthy values are pushed into the `classes` array. If the argument is not a plain object (e.g., it has a custom `toString` method), it will be converted to a string using its `toString()` method.

2. **`hasOwnProperty` Check**: The `hasOwn` variable is used to check if a property is directly on the object (not inherited through the prototype chain). This ensures that only the object's own properties are processed.

3. **String Construction**: After processing all arguments, the resulting `classes` array is joined into a single string, separated by spaces.

### Code Walkthrough

```javascript
var hasOwn = {}.hasOwnProperty;

export default function classNames() {
  var classes = [];

  // Iterate over the arguments
  for (var i = 0; i < arguments.length; i++) {
    var arg = arguments[i];

    // Skip falsey values (null, undefined, false, 0, etc.)
    if (!arg) continue;

    var argType = typeof arg;

    // Handle string and number types: directly add them to the class array
    if (argType === "string" || argType === "number") {
      classes.push(arg);
    } 
    // Handle arrays: recursively apply classNames on nested arrays
    else if (Array.isArray(arg)) {
      if (arg.length) {
        var inner = classNames.apply(null, arg);
        if (inner) {
          classes.push(inner);
        }
      }
    } 
    // Handle objects: process the keys with truthy values
    else if (argType === "object") {
      // Check if it's a plain object (not a custom object with a `toString` method)
      if (arg.toString === Object.prototype.toString) {
        for (var key in arg) {
          if (hasOwn.call(arg, key) && arg[key]) {
            classes.push(key);
          }
        }
      } else {
        // If it's not a plain object, just convert it to a string
        classes.push(arg.toString());
      }
    }
  }

  // Join the class names into a single string, separated by spaces
  return classes.join(" ");
}
```

### Example Walkthrough

For the following example:

```javascript
console.log(classNames('foo', { bar: true }, ['baz', { qux: true }]));
```

1. **'foo'**: This is a string, so it's added directly to the `classes` array.
2. **{ bar: true }**: This is an object with a truthy key, so `'bar'` is added to the `classes` array.
3. **['baz', { qux: true }]**: This is an array, so `classNames` is recursively called on each element:
   - `'baz'` is added to the `classes` array.
   - `{ qux: true }` is an object with a truthy key, so `'qux'` is added.

Final result:

```javascript
'foo bar baz qux'
```

### Example Outputs

```javascript
console.log(classNames('foo', 'bar')); // 'foo bar'
console.log(classNames('foo', { bar: true })); // 'foo bar'
console.log(classNames({ 'foo-bar': true })); // 'foo-bar'
console.log(classNames({ 'foo-bar': false })); // ''
console.log(classNames({ foo: true }, { bar: true })); // 'foo bar'
console.log(classNames('a', ['b', { c: true, d: false }])); // 'a b c'
console.log(classNames('foo', { bar: true, duck: false }, 'baz', { quux: true })); // 'foo bar baz quux'
console.log(classNames(null, false, 'bar', undefined, { baz: null }, '')); // 'bar'
```

### Explanation of the Logic

1. **Falsy Values**: Any falsy values like `null`, `undefined`, `false`, `0`, or empty strings are ignored.
2. **Strings/Numbers**: These are directly added to the final `classes` array.
3. **Arrays**: When the argument is an array, `classNames` is recursively applied to each item in the array, which ensures that nested arrays are flattened.
4. **Objects**: Only the keys with truthy values are added to the class list. Additionally, if the object is not a plain object (e.g., it has a custom `toString`), the object is converted to a string.

### Pros

- Handles nested arrays and objects effectively.
- Recursively flattens arrays and handles them in the same manner as top-level arguments.
- Avoids the use of additional helper functions and directly processes arguments.

### Conclusion

This approach is another efficient way of constructing a space-separated string of class names, with recursion being used for arrays and objects. The usage of `hasOwnProperty` ensures that only the object's own properties are considered, avoiding potential issues with inherited properties.

*********

# `libraryImpleentation.md`**&#x20;– Understanding the Library-Style&#x20;**`classNames()`**&#x20;Implementation**

This implementation is different from the previous approaches because it uses **JavaScript's built-in&#x20;**`arguments`**&#x20;object**, recursively calls `classNames()` using `apply()`, and checks an object's `toString()` method to decide whether to treat it as a class dictionary or convert it into a string.

It is similar to implementations used in real-world utility libraries, but there are a few important technical details and edge cases to understand.

## **1. Overall architecture**

**classNames(...arguments)**

Creates a new classes array for this invocation

**String / Number**

Push into classes

**Array**

Recursive call using apply()

**Plain-like object**

Add truthy own keys

**Custom toString**

Convert object to string

**classes.join(" ")**

Returns the final CSS class string

## **2. Important concepts**

### **A.&#x20;**`arguments`**&#x20;object**

```javascript
function classNames() {
  console.log(arguments);
}

classNames("foo", "bar", "baz");
```

Output:

```plaintext
Arguments(3) ["foo", "bar", "baz"]
```

`arguments` is an array-like object available inside traditional functions.

It contains all arguments passed to the function, even though the function does not declare parameters.

Important differences:

| `arguments`                                          | Rest parameter           |
| ---------------------------------------------------- | ------------------------ |
| Array-like object                                    | Real array               |
| Available in traditional functions                   | Explicitly declared      |
| Does not have array methods such as `map()` directly | Supports array methods   |
| Not available in arrow functions                     | Works in arrow functions |

Modern equivalent:

```javascript
function classNames(...args) {
  console.log(args);
}
```

### **B.&#x20;**`hasOwnProperty`**&#x20;reference**

```javascript
var hasOwn = {}.hasOwnProperty;
```

This stores a reference to the built-in `hasOwnProperty` method.

Later:

```javascript
hasOwn.call(arg, key);
```

This checks whether `key` is an own property of `arg`.

Example:

```javascript
const parent = { inheritedClass: true };

const child = Object.create(parent);
child.ownClass = true;

for (const key in child) {
  if (hasOwn.call(child, key)) {
    console.log(key);
  }
}
```

Output:

```plaintext
ownClass
```

Why use `.call()`?

It explicitly sets `this` to the object being checked. It also avoids depending on the object's own `hasOwnProperty` property, which might be missing or overridden.

Modern alternative:

```javascript
Object.hasOwn(arg, key);
```

### **C.&#x20;**`Array.isArray()`

```javascript
else if (Array.isArray(arg)) {
  var inner = classNames.apply(null, arg);
}
```

This detects whether the argument is an array.

Arrays can contain strings, numbers, objects, and other arrays, so recursion handles nested structures.

### **D.&#x20;**`Function.prototype.apply()`

This is one of the most important parts of this implementation.

```javascript
classNames.apply(null, arg);
```

`apply()` invokes a function with:

- First argument: the `this` value.
- Second argument: an array or array-like collection of arguments.

For example:

```javascript
function add(a, b, c) {
  return a + b + c;
}

const numbers = [10, 20, 30];

console.log(add.apply(null, numbers));
```

Output:

```plaintext
60
```

In the `classNames()` implementation:

```javascript
classNames.apply(null, ["foo", { bar: true }]);
```

is equivalent in effect to:

```javascript
classNames("foo", { bar: true });
```

The `null` receiver is not important here because `classNames()` does not use `this`.

### **E.&#x20;**`arg.toString === Object.prototype.toString`

This condition determines whether the object uses the standard inherited `Object.prototype.toString` method or has a different `toString` method.

```javascript
if (arg.toString === Object.prototype.toString) {
  // Process object keys
} else {
  // Convert object to string
  classes.push(arg.toString());
}
```

Example of a dictionary:

```javascript
const styles = {
  active: true,
  disabled: false
};

console.log(styles.toString === Object.prototype.toString);
```

Output:

```plaintext
true
```

Example of an object with a custom `toString()`:

```javascript
const customValue = {
  toString() {
    return "custom-class";
  }
};

console.log(customValue.toString === Object.prototype.toString);
```

Output:

```plaintext
false
```

Therefore:

```javascript
classNames(customValue);
```

returns:

```plaintext
custom-class
```

**Important correction:** This check does not reliably identify plain objects. It only checks whether the object's `toString` property equals the built-in method. For example, arrays and dates also normally inherit `Object.prototype.toString`, so this implementation treats them as dictionaries if they reach this branch. Also, an object can have a custom prototype while still inheriting the standard method.

## **3. Step-by-step execution**

Consider:

```javascript
console.log(
  classNames("foo", { bar: true }, ["baz", { qux: true }])
);
```

### **First function invocation**

The original call receives three arguments:

| Index | Argument                 | Processing                |
| ----- | ------------------------ | ------------------------- |
| 0     | `"foo"`                  | Push `"foo"`              |
| 1     | `{ bar: true }`          | Push `"bar"`              |
| 2     | `["baz", { qux: true }]` | Recursively process array |

At this point, the outer `classes` array contains:

```javascript
["foo", "bar"]
```

### **Recursive invocation**

This line executes:

```javascript
var inner = classNames.apply(null, arg);
```

It is equivalent to:

```javascript
var inner = classNames("baz", { qux: true });
```

The recursive invocation creates its own `classes` array.

| Argument        | Processing   |
| --------------- | ------------ |
| `"baz"`         | Push `"baz"` |
| `{ qux: true }` | Push `"qux"` |

The recursive invocation returns:

```plaintext
baz qux
```

The outer invocation then executes:

```javascript
classes.push(inner);
```

The outer array becomes:

```javascript
["foo", "bar", "baz qux"]
```

Finally:

```javascript
return classes.join(" ");
```

Output:

```plaintext
foo bar baz qux
```

**Important:** Every recursive invocation creates a separate `classes` array. Unlike your earlier accumulator-based implementation, this version does not share one accumulator between recursive calls. It returns a string from the recursive invocation and adds that string to the parent array.

## **4. Important differences from previous implementations**

| Feature           | Previous accumulator approach      | This library-style approach                             |
| ----------------- | ---------------------------------- | ------------------------------------------------------- |
| Accumulator       | Shared array passed to helper      | New array per invocation                                |
| Recursion         | Processes individual nested values | Passes array elements using `apply()`                   |
| Recursive result  | Mutates shared array               | Returns a string                                        |
| Closure           | May use an outer accumulator       | Does not need an accumulator closure                    |
| Duplicate classes | Preserved with array               | Preserved with array                                    |
| Object handling   | Truthy own properties              | Truthy own properties or custom `toString()` conversion |
| Function syntax   | Often modern syntax                | Traditional function syntax                             |

### **Array vs Set**

This implementation uses:

```javascript
var classes = [];
```

Therefore, duplicates are preserved.

```javascript
console.log(classNames("foo", "bar", "foo"));
```

Output:

```plaintext
foo bar foo
```

If you want to remove duplicates, you could use a `Set`, but that changes the output behavior.

## **5. Important edge cases and limitations**

The implementation is useful for understanding library-style utilities, but it has some limitations.

### **A. It does not reliably detect plain objects**

The condition:

```javascript
arg.toString === Object.prototype.toString
```

does not prove that an object is a plain object.

For example:

```javascript
const date = new Date();

console.log(date.toString === Object.prototype.toString);
```

Output:

```plaintext
false
```

The date is converted into a string.

A more problematic example:

```javascript
const value = Object.create(null);

classNames(value);
```

This can throw a `TypeError` because `value.toString` is undefined, but the implementation tries to invoke it.

A proper plain-object check should examine the object's prototype:

```javascript
function isPlainObject(value) {
  if (value === null || typeof value !== "object") {
    return false;
  }

  const prototype = Object.getPrototypeOf(value);

  return (
    prototype === Object.prototype ||
    prototype === null
  );
}
```

### **B. Circular arrays cause infinite recursion**

```javascript
const values = ["foo"];

values.push(values);

classNames(values);
```

The array contains itself, so recursion never terminates normally. Eventually, JavaScript throws a `RangeError` due to excessive recursion depth.

### **C. Large arrays can exceed argument limits**

```javascript
classNames.apply(null, arg);
```

This spreads array elements into function arguments.

For extremely large arrays, the engine may throw an argument-limit error.

A loop-based recursive implementation avoids that particular limitation.

### **D. Duplicates are not removed**

```javascript
classNames("active", ["active", "selected"]);
```

Output:

```plaintext
active active selected
```

### **E. Only truthy object properties are included**

```javascript
classNames({
  active: true,
  disabled: false,
  loading: 1,
  hidden: 0
});
```

Output:

```plaintext
active loading
```

### **F. Symbols and functions are ignored**

```javascript
classNames(Symbol("active"), function () {});
```

Output:

```plaintext
""
```

The implementation does not have explicit handling for either type.

## **6. Improved modern implementation**

The following version retains the main behavior but improves readability, avoids `arguments` and `apply()`, and uses an explicit plain-object check.

```javascript
function isPlainObject(value) {
  if (value === null || typeof value !== "object") {
    return false;
  }

  const prototype = Object.getPrototypeOf(value);

  return (
    prototype === Object.prototype ||
    prototype === null
  );
}

export default function classNames(...args) {
  const classes = [];

  function processValue(value) {
    if (!value) return;

    const type = typeof value;

    if (type === "string" || type === "number") {
      classes.push(String(value));
      return;
    }

    if (Array.isArray(value)) {
      for (const item of value) {
        processValue(item);
      }
      return;
    }

    if (type === "object") {
      if (isPlainObject(value)) {
        for (const key of Object.keys(value)) {
          if (value[key]) {
            classes.push(key);
          }
        }
      } else {
        classes.push(String(value));
      }
    }
  }

  for (const arg of args) {
    processValue(arg);
  }

  return classes.join(" ");
}
```

This version still does not protect against cyclic arrays. If cycle protection is required, a `WeakSet` can be added.

**Note:** The improved version intentionally changes some behavior of the original. It uses a stricter plain-object check, and non-plain objects are converted with `String(value)`. This is a design choice rather than an exact reproduction of the original implementation.

## **7. Real-world React use case**

A `classNames()` utility is commonly used to conditionally apply CSS classes to React components.

```javascript
function Button({ primary, disabled, loading, children }) {
  const buttonClass = classNames(
    "btn",
    {
      "btn-primary": primary,
      "btn-disabled": disabled,
      "btn-loading": loading
    }
  );

  return (
    <button
      className={buttonClass}
      disabled={disabled || loading}
    >
      {children}
    </button>
  );
}
```

Usage:

```javascript
<Button primary loading>
  Submit
</Button>
```

Generated class string:

```plaintext
btn btn-primary btn-loading
```

This makes conditional styling easier to maintain, especially in reusable component libraries.

## **8. Senior JavaScript interview questions**

**Q1. What is the difference between&#x20;**`apply()`**&#x20;and&#x20;**`call()`**?**

- `call()` accepts arguments individually.
- `apply()` accepts arguments as an array or array-like object.

```javascript
fn.call(null, "foo", "bar");

fn.apply(null, ["foo", "bar"]);
```

**Q2. Why does each recursive&#x20;**`classNames()`**&#x20;invocation have a separate accumulator?**

Because `classes` is declared inside the function. Every function invocation creates its own local execution context and local `classes` array.

**Q3. Does this implementation remove duplicate CSS classes?**

No. It uses an array and `push()`, so duplicates are preserved.

**Q4. Why use&#x20;**`hasOwn.call(arg, key)`**&#x20;instead of&#x20;**`arg.hasOwnProperty(key)`**?**

Because an object may override or lack its own `hasOwnProperty` method. Calling the built-in method explicitly avoids that problem.

**Q5. What happens when a circular array is passed?**

Recursive calls continue indefinitely until the call stack limit is exceeded, resulting in a `RangeError`.

**Q6. Is checking&#x20;**`arg.toString === Object.prototype.toString`**&#x20;a reliable way to identify plain objects?**

No. It checks method identity, not the object's prototype. Use `Object.getPrototypeOf()` when actual plain-object detection is required.

**Q7. What is the time complexity?**

For ordinary, non-cyclic inputs, the processing time is approximately **O(n)**, where `n` represents the total number of visited values and enumerable object properties. String construction adds the cost of joining the collected class names.

## **9. Quick revision**

| Concept             | Key takeaway                                    |
| ------------------- | ----------------------------------------------- |
| `arguments`         | Array-like object containing function arguments |
| `apply()`           | Invokes a function using an array of arguments  |
| `hasOwn.call()`     | Checks own property existence safely            |
| `Array.isArray()`   | Identifies arrays                               |
| Recursion           | Processes nested arrays                         |
| `toString()`        | Converts custom objects into strings            |
| `classes.join(" ")` | Builds the final class string                   |
| Duplicate handling  | Duplicates are preserved                        |
| Circular arrays     | Can cause stack overflow                        |

**Interview-ready explanation:**

"This implementation processes variadic arguments using the `arguments` object. It handles strings and numbers directly, recursively processes arrays using `apply()`, and handles objects by checking their own properties and truthy values. Objects with a custom `toString()` method are converted into strings. Each recursive invocation creates its own accumulator and returns a string, which is added to the parent accumulator. Finally, all collected class names are joined with spaces."
