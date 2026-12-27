***classNames.md***

### Classnames Function Problem

The problem revolves around constructing a `classNames` function that takes multiple arguments (strings, arrays, and objects), processes them, and returns a string of CSS class names. The implementation needs to handle various data types, manage recursive data structures (arrays/objects), and provide a final string of valid class names.

Let's walk through the problem and solution step by step.

### Problem Requirements

1. **Handle Multiple Arguments**: The function should be able to handle multiple arguments of various types, including strings, arrays, and objects.
2. **Recursive Handling for Arrays and Objects**: For arrays and objects, the function needs to recursively traverse and handle their contents.
3. **De-duplicating**: We want to avoid repeating class names. If the same class name appears multiple times, it should only appear once in the final output string.

### Types of Inputs

- **Strings**: Directly added to the output.
- **Numbers**: Converted to strings and added.
- **Arrays**: Recursively processed, with each element being treated as a class name.
- **Objects**: Each key is checked. If the value is truthy, the key (class name) is added to the output.

### Steps to Implement

1. **Initial Validation**: Ignore falsy values (e.g., `null`, `undefined`, `false`).
2. **String and Number Handling**: Add them directly to the `classes` array.
3. **Array Handling**: Recursively call the `classNames` function on arrays.
4. **Object Handling**: Loop through the object's properties, adding keys that have truthy values.
5. **De-duplication**: Use a `Set` to collect class names to avoid duplicates.

---

### Solution Code

```typescript
export type ClassValue =
  | ClassArray
  | ClassDictionary
  | string
  | number
  | null
  | boolean
  | undefined;

export type ClassDictionary = Record<string, any>;
export type ClassArray = Array<ClassValue>;

export default function classNames(...args: Array<ClassValue>): string {
  // Using a Set to automatically handle de-duplication
  const classes: Set<string> = new Set();

  // Recursive helper function to process arguments
  function classNamesImpl(...args: Array<ClassValue>) {
    args.forEach((arg) => {
      if (!arg) return; // Ignore falsy values

      const argType = typeof arg;

      // Handle string and number types
      if (argType === 'string' || argType === 'number') {
        classes.add(String(arg)); // Use add to handle de-duplication
        return;
      }

      // Handle arrays (recursively call classNamesImpl for each element)
      if (Array.isArray(arg)) {
        classNamesImpl(...arg);
        return;
      }

      // Handle objects (check for truthy values)
      if (argType === 'object') {
        const objArg = arg as ClassDictionary;
        for (const key in objArg) {
          // Only process own properties and truthy values
          if (Object.hasOwn(objArg, key) && objArg[key]) {
            classes.add(key); // Use add to handle de-duplication
          }
        }
        return;
      }
    });
  }

  // Start processing with the provided arguments
  classNamesImpl(...args);

  // Convert Set to Array and join to form the final string
  return Array.from(classes).join(' ');
}
```

### Explanation

1. **Argument Processing**:
   - For each argument, the function checks its type:
     - **String/Number**: Adds to the `classes` set after converting to a string.
     - **Array**: Calls `classNamesImpl` recursively for each element.
     - **Object**: Iterates over the object’s keys and adds keys with truthy values to the set.
2. **Set for De-duplication**: The `Set` data structure automatically handles duplicate class names by ensuring only unique values are stored.
3. **Final Output**: After processing all arguments, the `Set` is converted to an array and joined into a string.

### Example Usage

```typescript
console.log(classNames('foo', 'bar', { foo: true, baz: false }, ['qux', 'foo']));
// Output: "foo bar qux"

console.log(classNames('foo', { bar: true, baz: false }, ['qux', 'bar']));
// Output: "foo bar qux"
```

### Key Features

- **Recursive Handling**: Supports arrays and nested arrays/objects.
- **De-duplication**: Uses a `Set` to automatically eliminate duplicate class names.
- **Flexible**: Handles strings, numbers, arrays, and objects, making it adaptable to various use cases.
- **Robust**: Handles falsy values and prevents unnecessary class names.

### Performance Considerations

- Using a `Set` for de-duplication is efficient in terms of both time (O(1) insertion) and space.
- Recursion depth should be considered if the input structure is too deep (though unlikely for typical use cases).

This solution addresses the problem efficiently while ensuring that the output is as expected, even with various types of inputs and multiple nested structures.

*****************

# `classNames()`**&#x20;Function in JavaScript / TypeScript**

The `classNames()` function is a utility that dynamically combines multiple CSS class names into a single string.

It is commonly used in React applications when CSS classes depend on component props, state, conditions, or nested data structures.

For example:

```javascript
const classes = classNames(
  "button",
  "primary",
  { disabled: false, active: true }
);

console.log(classes);
```

Output:

```plaintext
button primary active
```

The function supports:

- Strings: directly add class names.
- Numbers: convert numbers to strings.
- Arrays: recursively process nested values.
- Objects: include keys whose values are truthy.
- Falsy values: ignore `false`, `null`, `undefined`, `0`, and `""`.
- Duplicate removal: use `Set` if uniqueness is required.

**Important:** The deduplication requirement is specific to this problem. Popular libraries such as `classnames` do not necessarily remove duplicate class names.

## **1. Understand the input types**

| Input              | Example               | Expected result |
| ------------------ | --------------------- | --------------- |
| String             | `"btn"`               | `btn`           |
| Number             | `10`                  | `10`            |
| Boolean            | `true`                | Ignored         |
| Null               | `null`                | Ignored         |
| Undefined          | `undefined`           | Ignored         |
| Array              | `["btn", "primary"]`  | `btn primary`   |
| Nested array       | `["btn", ["active"]]` | `btn active`    |
| Object             | `{ active: true }`    | `active`        |
| Conditional object | `{ disabled: false }` | Ignored         |

## **2. Basic implementation**

Start with a simple implementation that supports strings and objects.

```javascript
function classNames(...args) {
  const classes = [];

  args.forEach((arg) => {
    if (typeof arg === "string") {
      classes.push(arg);
    }

    if (typeof arg === "object" && arg !== null) {
      Object.keys(arg).forEach((key) => {
        if (arg[key]) {
          classes.push(key);
        }
      });
    }
  });

  return classes.join(" ");
}

console.log(
  classNames("btn", { active: true, disabled: false })
);
```

Output:

```plaintext
btn active
```

This implementation is only a starting point. It does not yet handle nested arrays, numbers, or duplicate removal.

## **3. Recursive implementation with arrays**

Now add support for nested arrays.

```javascript
function classNames(...args) {
  const classes = [];

  function process(value) {
    if (!value) return;

    if (typeof value === "string" || typeof value === "number") {
      classes.push(String(value));
      return;
    }

    if (Array.isArray(value)) {
      value.forEach(process);
    }
  }

  args.forEach(process);

  return classes.join(" ");
}

console.log(
  classNames("btn", ["primary", ["active", "large"]])
);
```

Output:

```plaintext
btn primary active large
```

The `process()` function calls itself for nested arrays. This is called **recursion**.

## **4. Complete TypeScript implementation with deduplication**

Here is an improved version of your original solution.

This version:

- Supports strings, numbers, objects, arrays, and nested arrays.
- Ignores falsy values.
- Includes object keys when their values are truthy.
- Removes duplicate class tokens.
- Preserves the order of their first occurrence.
- Avoids infinite recursion for cyclic arrays.

```typescript
export type ClassDictionary = Record<string, unknown>;

export type ClassValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | ClassDictionary
  | ClassValue[];

export default function classNames(
  ...args: ClassValue[]
): string {
  const classes = new Set<string>();
  const visitedArrays = new WeakSet<object>();

  function addClass(value: string | number): void {
    // Split whitespace-separated class names into individual tokens.
    value
      .toString()
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .forEach((className) => classes.add(className));
  }

  function process(value: ClassValue): void {
    // Ignore falsy values, including 0.
    if (!value) return;

    if (typeof value === "string" || typeof value === "number") {
      addClass(value);
      return;
    }

    if (Array.isArray(value)) {
      // Protect against circular array references.
      if (visitedArrays.has(value)) return;

      visitedArrays.add(value);

      value.forEach(process);
      return;
    }

    if (typeof value === "object") {
      Object.keys(value).forEach((key) => {
        if (value[key]) {
          addClass(key);
        }
      });
    }
  }

  args.forEach(process);

  return Array.from(classes).join(" ");
}
```

### **Example usage**

```typescript
console.log(
  classNames(
    "btn",
    "primary",
    {
      active: true,
      disabled: false,
    },
    ["large", "btn", ["rounded", "active"]]
  )
);
```

Output:

```plaintext
btn primary active large rounded
```

### **How the implementation works**

| Step | Operation         | Purpose                                       |
| ---- | ----------------- | --------------------------------------------- |
| 1    | `new Set()`       | Stores unique class tokens                    |
| 2    | `process()`       | Handles each input recursively                |
| 3    | `typeof`          | Identifies strings and numbers                |
| 4    | `Array.isArray()` | Identifies nested arrays                      |
| 5    | `Object.keys()`   | Gets own enumerable object keys               |
| 6    | Truthy check      | Includes only enabled object keys             |
| 7    | `WeakSet`         | Prevents repeatedly traversing the same array |
| 8    | `join(" ")`       | Produces the final CSS class string           |

**Why use&#x20;**`Set`**?**

```javascript
const classes = new Set();

classes.add("btn");
classes.add("primary");
classes.add("btn");

console.log([...classes]);
```

Output:

```javascript
["btn", "primary"]
```

A `Set` preserves insertion order and stores each unique value only once.

## **5. Important corrections to your original implementation**

There are a few subtle points worth understanding for senior JavaScript interviews.

### **A. Number zero is ignored**

Your original implementation starts with:

```javascript
if (!arg) return;
```

Therefore:

```javascript
classNames(0, 1, 2);
```

Produces:

```plaintext
1 2
```

Even though your requirements say numbers should be converted to strings, `0` is excluded because it is falsy.

The implementation above follows the rule of ignoring falsy values. If the requirement is to include zero, the validation must be changed.

### **B. Deduplication should consider individual class tokens**

Your original implementation uses:

```javascript
classes.add(String(arg));
```

Consider:

```javascript
classNames("btn primary", "btn");
```

A Set containing the original strings would produce:

```plaintext
btn primary btn
```

This happens because `"btn primary"` and `"btn"` are two different Set values.

The improved implementation splits whitespace-separated strings into individual class tokens before inserting them.

Output:

```plaintext
btn primary
```

### **C. Object values are checked for truthiness**

Consider:

```javascript
classNames({
  active: true,
  disabled: false,
  loading: 1,
  hidden: 0,
});
```

Output:

```plaintext
active loading
```

The object is treated as a dictionary of class names and conditions. Its values are not recursively processed as nested class structures.

### **D. Array recursion and circular references**

Consider:

```javascript
const items = ["btn"];

items.push(items);
```

Without circular-reference protection, recursively processing `items` would continue indefinitely until a stack overflow.

The `WeakSet` in the improved implementation prevents that.

## **6. React real-world example**

Suppose you are developing a reusable button component with multiple states.

```javascript
function Button({
  primary,
  disabled,
  loading,
  children,
}) {
  const className = classNames(
    "button",
    {
      "button-primary": primary,
      "button-disabled": disabled,
      "button-loading": loading,
    }
  );

  return (
    <button className={className} disabled={disabled}>
      {children}
    </button>
  );
}
```

Usage:

```javascript
<Button primary disabled={false} loading>
  Submit
</Button>
```

Generated class name:

```plaintext
button button-primary button-loading
```

This makes component styling conditional and reusable.

# **ClassNames – Output-Based JavaScript Interview Questions**

Here are **6 output-based questions** based on your `classNames()` implementation. These cover recursion, arrays, objects, truthy/falsy values, duplicate removal, and JavaScript type handling.

## **Question 1: Basic strings and duplicate removal**

**What is the output?**

```javascript
function classNames(...args) {
  const classes = new Set();

  function process(args) {
    args.forEach((arg) => {
      if (!arg) return;

      if (typeof arg === "string" || typeof arg === "number") {
        classes.add(String(arg));
      } else if (Array.isArray(arg)) {
        process(arg);
      } else if (typeof arg === "object") {
        for (const key in arg) {
          if (Object.hasOwn(arg, key) && arg[key]) {
            classes.add(key);
          }
        }
      }
    });
  }

  process(args);
  return [...classes].join(" ");
}

console.log(classNames("foo", "bar", "foo", "baz"));
```

Answer

```plaintext
foo bar baz
```

**Explanation:**

- `foo`, `bar`, and `baz` are added to the Set.
- The second occurrence of `foo` is ignored.
- Set preserves insertion order while removing duplicates.

## **Question 2: Nested arrays and recursive execution**

**What is the output?**

```javascript
console.log(
  classNames(
    "header",
    ["container", ["active", "visible"]],
    ["footer", ["header", "dark"]]
  )
);
```

Answer

```plaintext
header container active visible footer dark
```

**Explanation:**

The function recursively processes nested arrays.

Processing order:

1. `header`
2. `container`
3. `active`
4. `visible`
5. `footer`
6. `header` (duplicate, ignored)
7. `dark`

## **Question 3: Objects with truthy and falsy values**

**What is the output?**

```javascript
console.log(
  classNames({
    primary: true,
    secondary: false,
    active: 1,
    disabled: 0,
    visible: "yes",
    hidden: "",
    loading: null,
    error: undefined,
  })
);
```

Answer

```plaintext
primary active visible
```

**Explanation:**

Object properties are included only when their values are truthy.

| Property  | Value       | Included? |
| --------- | ----------- | --------- |
| primary   | `true`      | Yes       |
| secondary | `false`     | No        |
| active    | `1`         | Yes       |
| disabled  | `0`         | No        |
| visible   | `"yes"`     | Yes       |
| hidden    | `""`        | No        |
| loading   | `null`      | No        |
| error     | `undefined` | No        |

## **Question 4: Mixed arguments and type conversion**

**What is the output?**

```javascript
console.log(
  classNames(
    "card",
    100,
    0,
    -10,
    true,
    false,
    null,
    undefined,
    ["active", 200, 100],
    {
      selected: true,
      disabled: false,
    }
  )
);
```

Answer

```plaintext
card 100 -10 active 200 selected
```

**Explanation:**

- Strings are added directly.
- Nonzero numbers are converted to strings.
- `0` is ignored because it is falsy.
- Boolean values are ignored.
- `null` and `undefined` are ignored.
- Nested arrays are recursively processed.
- Object keys with truthy values are added.
- Duplicate `100` is removed.

**Interview trap:** `true` does not become the string `"true"` in this implementation because the function ignores booleans.

## **Question 5: Object inheritance and own properties**

**What is the output?**

```javascript
const parent = {
  inherited: true,
  shared: true,
};

const child = Object.create(parent);

child.own = true;
child.disabled = false;
child.active = true;

console.log(classNames(child));
```

Answer

```plaintext
own active
```

**Explanation:**

The implementation uses:

```javascript
Object.hasOwn(obj, key)
```

This ensures that only the object's own properties are considered.

| Property  | Own property? | Truthy? | Included? |
| --------- | ------------- | ------- | --------- |
| inherited | No            | Yes     | No        |
| shared    | No            | Yes     | No        |
| own       | Yes           | Yes     | Yes       |
| disabled  | Yes           | No      | No        |
| active    | Yes           | Yes     | Yes       |

This is important when working with JavaScript prototypes and inheritance.

## **Question 6: Complex nested structure with duplicates**

**What is the output?**

```javascript
console.log(
  classNames(
    "btn",
    ["primary", "active"],
    {
      btn: true,
      rounded: true,
      disabled: false,
    },
    [
      ["large", "primary"],
      {
        active: true,
        shadow: true,
      },
      ["rounded", "responsive"],
    ],
    "responsive"
  )
);
```

Answer

```plaintext
btn primary active rounded large shadow responsive
```

**Explanation:**

The function recursively processes each argument in order.

| Processing order | Value           | Result    |
| ---------------- | --------------- | --------- |
| 1                | `btn`           | Added     |
| 2                | `primary`       | Added     |
| 3                | `active`        | Added     |
| 4                | `btn: true`     | Duplicate |
| 5                | `rounded: true` | Added     |
| 6                | `large`         | Added     |
| 7                | `primary`       | Duplicate |
| 8                | `active: true`  | Duplicate |
| 9                | `shadow: true`  | Added     |
| 10               | `rounded`       | Duplicate |
| 11               | `responsive`    | Added     |
| 12               | `responsive`    | Duplicate |

The Set maintains the first occurrence of every class name.

## **Quick revision: Important interview concepts**

| Concept                     | Expected behavior     |
| --------------------------- | --------------------- |
| Duplicate strings           | Removed using `Set`   |
| Nested arrays               | Processed recursively |
| Object with `true`          | Key included          |
| Object with `false`         | Key ignored           |
| Number `100`                | Converted to `"100"`  |
| Number `0`                  | Ignored               |
| Boolean `true`              | Ignored               |
| `null` / `undefined`        | Ignored               |
| Inherited object properties | Ignored               |
| Nested duplicate classes    | Included only once    |

## **Senior-level follow-up questions**

1. What happens if an array contains itself? The recursive implementation can enter infinite recursion and eventually throw a stack overflow error.
2. Does `Set` preserve insertion order? Yes.
3. What is the time complexity? Typically O(n) processing for n visited values and properties, assuming average constant-time Set operations; recursion depth also affects stack usage.
4. Does `Object.hasOwn()` include inherited properties? No.
5. Does this implementation support `Symbol` class names? It ignores symbol values and does not enumerate symbol keys.
6. Does it support functions as object dictionaries? No. The implementation checks `typeof arg === "object"`, and functions have type `"function"`.

**Interview challenge:** Try modifying the implementation to support `bigint`, symbol keys, and cyclic arrays while preserving duplicate removal.

## **7. Modify the&#x20;**`classNames`**&#x20;implementation to support BigInt, Symbol keys, and cyclic arrays**

We can improve the implementation using:

1. **BigInt support:** Convert BigInt values into strings.
2. **Symbol key support:** Use `Reflect.ownKeys()` to retrieve both string and symbol keys.
3. **Cyclic array support:** Use a `WeakSet` to track arrays already visited and prevent infinite recursion.
4. **Duplicate removal:** Continue using `Set` to preserve insertion order and remove duplicate class names.

### **Updated TypeScript implementation**

```typescript
type ClassValue =
  | string
  | number
  | bigint
  | symbol
  | boolean
  | null
  | undefined
  | ClassValue[]
  | Record<PropertyKey, unknown>;

function classNames(...args: ClassValue[]): string {
  const classes = new Set<string>();
  const visitedArrays = new WeakSet<object>();

  function process(value: unknown): void {
    // Ignore null, undefined, and booleans
    if (value == null || typeof value === "boolean") {
      return;
    }

    // Handle strings, numbers, and BigInt
    if (
      typeof value === "string" ||
      typeof value === "number" ||
      typeof value === "bigint"
    ) {
      if (String(value)) {
        classes.add(String(value));
      }
      return;
    }

    // Handle Symbol values
    if (typeof value === "symbol") {
      classes.add(value.description ?? value.toString());
      return;
    }

    // Handle arrays, including cyclic arrays
    if (Array.isArray(value)) {
      if (visitedArrays.has(value)) {
        return;
      }

      visitedArrays.add(value);

      for (const item of value) {
        process(item);
      }

      return;
    }

    // Handle objects and symbol keys
    if (typeof value === "object") {
      for (const key of Reflect.ownKeys(value)) {
        if (
          Object.prototype.propertyIsEnumerable.call(value, key) &&
          Boolean((value as Record<PropertyKey, unknown>)[key])
        ) {
          process(key);
        }
      }
    }
  }

  for (const arg of args) {
    process(arg);
  }

  return Array.from(classes).join(" ");
}
```

### **Example 1: BigInt support**

```javascript
console.log(classNames("container", 100n, 200n, 100n));
```

Output:

```plaintext
container 100 200
```

### **Example 2: Symbol keys**

```javascript
const active = Symbol("active");
const disabled = Symbol("disabled");

const styles = {
  [active]: true,
  [disabled]: false,
};

console.log(classNames(styles));
```

Output:

```plaintext
active
```

### **Example 3: Cyclic array**

```javascript
const arr = ["container", "active"];

arr.push(arr);

console.log(classNames(arr));
```

Output:

```plaintext
container active
```

The `WeakSet` prevents the same array from being processed repeatedly.

### **Example 4: Duplicate removal**

```javascript
console.log(
  classNames(
    "btn",
    ["primary", "active"],
    { active: true, disabled: false },
    100n,
    100n
  )
);
```

Output:

```plaintext
btn primary active 100
```

### **How the improved implementation works**

**Processing flow**

**Input arguments**

Strings, numbers, BigInt, symbols, arrays, objects

**WeakSet**

Prevents cyclic array recursion

**Reflect.ownKeys()**

Includes string and symbol keys

**Set**

Converts values to strings and removes duplicates while preserving insertion order

**Final class string**

`btn primary active 100`

### **Senior-level considerations**

| Consideration            | Explanation                                                                                    |
| ------------------------ | ---------------------------------------------------------------------------------------------- |
| `WeakSet`                | Tracks visited arrays without keeping them alive solely because of the tracking set.           |
| `Reflect.ownKeys()`      | Returns own string and symbol keys, including non-enumerable keys.                             |
| `propertyIsEnumerable()` | Ensures only enumerable properties are considered.                                             |
| `Set`                    | Removes duplicate strings and preserves insertion order.                                       |
| BigInt                   | Converts values such as `100n` into `"100"`.                                                   |
| Symbol                   | Uses the description as the class name, falling back to `Symbol()` when no description exists. |

**Important edge cases:**

- The implementation ignores a repeated reference to an array, even if that array appears again in a separate argument. This is safe for duplicate class output, but it also skips reprocessing that array.
- Objects containing circular references are not recursively traversed; only their own keys are examined.
- Functions are still ignored as dictionaries.
- Symbol descriptions can collide. For example, `Symbol("active")` and another `Symbol("active")` both produce the class name `active`.
- Numeric values such as `0` and `NaN` are converted to strings in this implementation. If you want conventional `classnames` behavior, you may choose to ignore falsy numbers instead.

**Interview takeaway:** Use `Set` for duplicate removal, `WeakSet` for cycle detection, and `Reflect.ownKeys()` for handling both string and symbol properties.
