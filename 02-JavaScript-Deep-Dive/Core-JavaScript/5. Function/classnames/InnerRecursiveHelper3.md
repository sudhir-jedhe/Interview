***InnerRecursiveHelper3.md***

In Approach 3, the main difference from the previous two approaches is that the recursive helper function (`classNamesImpl`) accepts an external `classesArr` argument. This argument is directly modified within each recursive call, and the same instance of `classesArr` is passed along, ensuring that all modifications (adding class names) happen to the same array throughout the recursion. This eliminates the need to return a value from `classNamesImpl`.

Here's how this approach works:

### Key Differences

- **External Classes Array (`classesArr`)**: The `classesArr` array is passed to each recursive call of `classNamesImpl`, and each call modifies this array directly.
- **No Return from `classNamesImpl`**: Since the `classesArr` is directly modified, there's no need for `classNamesImpl` to return any value. The `classesArr` will hold all the processed class names by the end of the recursion.

### Code Implementation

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
  const classes: Array<string> = [];

  // Inner recursive helper function
  function classNamesImpl(classesArr: Array<string>, ...args: Array<ClassValue>) {
    args.forEach((arg) => {
      // Ignore falsy values
      if (!arg) {
        return;
      }

      const argType = typeof arg;

      // Handle string and number types
      if (argType === 'string' || argType === 'number') {
        classesArr.push(String(arg));
        return;
      }

      // Handle arrays: recursively process each array item
      if (Array.isArray(arg)) {
        for (const cls of arg) {
          classNamesImpl(classesArr, cls); // Recursively process nested array
        }
        return;
      }

      // Handle objects: process keys with truthy values
      if (argType === 'object') {
        const objArg = arg as ClassDictionary;
        for (const key in objArg) {
          // Only process non-inherited keys and truthy values
          if (Object.hasOwn(objArg, key) && objArg[key]) {
            classesArr.push(key);
          }
        }
        return;
      }
    });
  }

  // Call the inner helper function with the initial arguments and the classes array
  classNamesImpl(classes, ...args);

  // Join the final classes array into a space-separated string
  return classes.join(' ');
}
```

### Key Elements

1. **`classesArr` (External Array)**:
   - The `classesArr` is initialized at the beginning of the `classNames` function. This array will hold the class names generated from the input arguments.

2. **`classNamesImpl` Helper**:
   - The `classNamesImpl` function is called recursively and is responsible for processing each argument.
   - It adds class names to `classesArr` without returning anything. Instead, it directly modifies the `classesArr` array in place.

3. **Recursion Logic**:
   - **Strings and Numbers**: These are directly pushed into the `classesArr`.
   - **Arrays**: If an argument is an array, `classNamesImpl` is called recursively to handle each element in the array.
   - **Objects**: If an argument is an object, keys with truthy values are pushed to the `classesArr`.

4. **Final Output**:
   - After all arguments are processed, the `classesArr` contains the final list of class names, which is then joined into a single string with spaces separating the class names.

### Example Walkthrough

Given this input:

```typescript
console.log(classNames('foo', { bar: true }, ['baz', { qux: true }]));
```

1. **'foo'** is a string and is added to the `classes` array.
2. **{ bar: true }** is an object, so the key `'bar'` is added to `classes`.
3. **['baz', { qux: true }]** is an array, which is processed recursively:
   - **'baz'** is a string, so it’s added to `classes`.
   - **{ qux: true }** is an object, so the key `'qux'` is added to `classes`.

Final result:

```javascript
'foo bar baz qux'
```

### Example Code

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
  const classes: Array<string> = [];

  function classNamesImpl(classesArr: Array<string>, ...args: Array<ClassValue>) {
    args.forEach((arg) => {
      if (!arg) return;

      const argType = typeof arg;

      if (argType === 'string' || argType === 'number') {
        classesArr.push(String(arg));
        return;
      }

      if (Array.isArray(arg)) {
        for (const cls of arg) {
          classNamesImpl(classesArr, cls);
        }
        return;
      }

      if (argType === 'object') {
        const objArg = arg as ClassDictionary;
        for (const key in objArg) {
          if (Object.hasOwn(objArg, key) && objArg[key]) {
            classesArr.push(key);
          }
        }
        return;
      }
    });
  }

  classNamesImpl(classes, ...args);

  return classes.join(' ');
}
```

### Example Outputs

```typescript
console.log(classNames('foo', 'bar')); // 'foo bar'
console.log(classNames('foo', { bar: true })); // 'foo bar'
console.log(classNames({ 'foo-bar': true })); // 'foo-bar'
console.log(classNames({ 'foo-bar': false })); // ''
console.log(classNames({ foo: true }, { bar: true })); // 'foo bar'
console.log(classNames('a', ['b', { c: true, d: false }])); // 'a b c'
console.log(classNames('foo', { bar: true, duck: false }, 'baz', { quux: true })); // 'foo bar baz quux'
console.log(classNames(null, false, 'bar', undefined, { baz: null }, '')); // 'bar'
```

### Benefits

- **Efficient Memory Usage**: Since the `classesArr` is passed and modified directly, there's no need to create additional arrays or return values from recursive calls.
- **Cleaner Code**: No need for return statements in the recursive helper, simplifying the function.
- **Handling Nested Arrays and Objects**: The recursion ensures that deeply nested arrays and objects are processed correctly.

This approach makes the function efficient and elegant by leveraging the same array across recursive calls.

*****************

# `InnerRecursiveHelper3.md`**&#x20;— Recursive Helper with an External Array Parameter**

This is the third variation of the `classNames()` implementation.

The main difference from the previous two approaches is that **the&#x20;**`classes`**&#x20;array is explicitly passed as an argument to the recursive helper function** instead of being accessed through a closure.

All recursive calls receive the same array reference and modify that array directly.

This approach demonstrates an important JavaScript concept: **passing objects (including arrays) by sharing their reference value.**

## **1. Understanding the architecture**

There are two functions:

1\. **Outer function (**`classNames`**)**

- Accepts multiple input arguments.
- Creates the `classes` array.
- Passes the array to the helper function.
- Returns the final string.

2\. **Inner function (**`classNamesImpl`**)**

- Receives the `classesArr` array explicitly.
- Processes strings, numbers, arrays, and objects.
- Passes the same array to every recursive call.
- Does not need to return anything.

**classNames(...args)**

Creates classes = []

**classNamesImpl(classes, ...args)**

Receives the shared array explicitly

**String / Number**

push()

**Array**

Recursive call

**Object**

Truthy keys

**Same classes array**

All recursive calls modify the same array

**classes.join(" ")**

## **2. Understanding how the same array is shared**

This is the most important concept in this approach.

Consider:

```javascript
function process(arr, value) {
  arr.push(value);
}

const classes = [];

process(classes, "foo");
process(classes, "bar");

console.log(classes);
```

Output:

```plaintext
["foo", "bar"]
```

Why?

- `classes` is an array object.
- When passed to `process()`, its reference value is copied into the parameter `arr`.
- Both variables refer to the same underlying array.
- Therefore, modifying the array through `arr.push()` also changes what is observed through `classes`.

**Important interview distinction:** JavaScript is pass-by-value. The value being copied here is an object reference, not the entire array.

## **3. Step-by-step execution**

Consider this input:

```javascript
console.log(
  classNames("foo", { bar: true }, ["baz", { qux: true }])
);
```

The initial array is:

```javascript
const classes = [];
```

The first helper call is:

```javascript
classNamesImpl(classes, "foo", { bar: true }, ["baz", { qux: true }]);
```

Execution:

| Step | Function call           | Operation        | Shared array                   |
| ---- | ----------------------- | ---------------- | ------------------------------ |
| 1    | Initial call            | Initialize array | `[]`                           |
| 2    | Process `"foo"`         | Push string      | `["foo"]`                      |
| 3    | Process `{ bar: true }` | Push object key  | `["foo", "bar"]`               |
| 4    | Process nested array    | Recursive call   | `["foo", "bar"]`               |
| 5    | Process `"baz"`         | Push string      | `["foo", "bar", "baz"]`        |
| 6    | Process `{ qux: true }` | Push object key  | `["foo", "bar", "baz", "qux"]` |

Final output:

```plaintext
foo bar baz qux
```

Notice that the same array is passed into every recursive call.

## **4. Understanding the recursive call**

Look at this line:

```javascript
classNamesImpl(classesArr, cls);
```

There are two arguments:

- `classesArr`: The existing array reference.
- `cls`: The current element being processed.

For example:

```javascript
const classes = [];

classNamesImpl(classes, ["foo", ["bar", "baz"]]);
```

The recursive calls look like this:

```javascript
classNamesImpl(classes, "foo");

classNamesImpl(classes, ["bar", "baz"]);

classNamesImpl(classes, "bar");

classNamesImpl(classes, "baz");
```

Every call receives the same `classes` array.

## **5. Comparison: Three recursive helper approaches**

You have now covered three variations of the same problem.

| Feature                           | Approach 1              | Approach 2              | Approach 3                          |
| --------------------------------- | ----------------------- | ----------------------- | ----------------------------------- |
| Helper function                   | Inner function          | Inner function          | Inner function                      |
| Shared array                      | Outer closure           | Outer closure           | Explicit parameter                  |
| Recursive calls                   | `classNamesImpl(value)` | `classNamesImpl(value)` | `classNamesImpl(classesArr, value)` |
| Closure required for array access | Yes                     | Yes                     | No                                  |
| Modifies shared array             | Yes                     | Yes                     | Yes                                 |
| Returns helper result             | No                      | No                      | No                                  |
| Duplicate removal                 | No                      | No                      | No                                  |

**Key difference:**

- Approaches 1 and 2 access the outer array through closure.
- Approach 3 receives the array explicitly as a function parameter.

All three approaches use shared mutable state.

## **6. Important correction: Does this implementation remove duplicates?**

No.

The implementation uses:

```javascript
classesArr.push(String(arg));
```

The `push()` method preserves duplicate values.

Example:

```javascript
console.log(
  classNames("foo", "bar", "foo", ["bar", "baz"])
);
```

Output:

```plaintext
foo bar foo bar baz
```

If duplicate removal is required, use a `Set`:

```typescript
const classes = new Set<string>();

function classNamesImpl(
  classesArr: Set<string>,
  ...args: ClassValue[]
): void {
  // Add values using classesArr.add(value)
}
```

Then return:

```typescript
return [...classes].join(" ");
```

## **7. Improved TypeScript implementation**

Here is a slightly cleaner version of Approach 3. It retains the explicit array parameter and avoids spreading nested arrays into function arguments.

```typescript
export type ClassValue =
  | ClassArray
  | ClassDictionary
  | string
  | number
  | null
  | boolean
  | undefined;

export type ClassDictionary = Record<string, unknown>;
export type ClassArray = ClassValue[];

export default function classNames(...args: ClassValue[]): string {
  const classes: string[] = [];

  function classNamesImpl(
    classesArr: string[],
    value: ClassValue
  ): void {
    if (!value) return;

    const argType = typeof value;

    if (argType === "string" || argType === "number") {
      classesArr.push(String(value));
      return;
    }

    if (Array.isArray(value)) {
      for (const item of value) {
        classNamesImpl(classesArr, item);
      }
      return;
    }

    if (argType === "object") {
      for (const key in value) {
        if (
          Object.hasOwn(value, key) &&
          value[key]
        ) {
          classesArr.push(key);
        }
      }
    }
  }

  for (const arg of args) {
    classNamesImpl(classes, arg);
  }

  return classes.join(" ");
}
```

This implementation has the same output behavior as your original version, but avoids the extra rest-parameter creation inside recursive calls.

It still has two limitations:

- Duplicate class names are preserved.
- Cyclic arrays can cause infinite recursion and eventually a stack overflow.

## **8. Output-based interview questions**

**Question 1: What is the output?**

```javascript
console.log(classNames("foo", "bar", "foo"));
```

Answer

```plaintext
foo bar foo
```

Reason: The implementation uses an array, not a Set.

**Question 2: What is the output?**

```javascript
console.log(
  classNames(["a", ["b", ["c"]]], "d")
);
```

Answer

```plaintext
a b c d
```

Reason: Nested arrays are recursively processed.

**Question 3: What is the output?**

```javascript
console.log(
  classNames(
    "btn",
    { active: true, disabled: false },
    ["primary", { selected: true }]
  )
);
```

Answer

```plaintext
btn active primary selected
```

**Question 4: What is the output?**

```javascript
const classes = [];

function addClass(arr, value) {
  arr.push(value);
}

addClass(classes, "header");

console.log(classes);
```

Answer

```javascript
["header"]
```

Reason: Both references point to the same array object.

**Question 5: What happens if the helper reassigns its parameter?**

```javascript
const classes = ["foo"];

function process(arr) {
  arr = ["bar"];
}

process(classes);

console.log(classes);
```

Answer

```javascript
["foo"]
```

Reason: Reassigning the local parameter does not reassign the original variable. Only mutations to the shared array are visible outside the function.

## **9. Senior-level interview questions**

| Question                                              | Expected answer                                                                                                           |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Why pass `classesArr` explicitly?                     | To make the shared accumulator dependency visible in the helper's parameters.                                             |
| Is this implementation using closure?                 | The helper is lexically nested, but it does not need closure to access the accumulator because it receives it explicitly. |
| Is the array copied on each recursive call?           | No. The reference value is passed; all calls can mutate the same array.                                                   |
| Why doesn't the helper return anything?               | It updates the accumulator directly.                                                                                      |
| What happens if we pass a new array during recursion? | The new array would become a separate accumulator, so previous results might not be included.                             |
| Does this implementation support cyclic arrays?       | No. It needs cycle detection.                                                                                             |
| How do you remove duplicate class names?              | Use a Set instead of an array.                                                                                            |

## **10. Time and space complexity**

Let `n` represent the total number of visited values and object properties.

| Complexity      | Explanation                                       |
| --------------- | ------------------------------------------------- |
| Time            | Typically O(n), excluding string conversion costs |
| Output storage  | O(n) in the worst case                            |
| Recursion stack | O(d), where `d` is maximum nested array depth     |

## **Final revision: Approach 1 vs 2 vs 3**

Remember these differences:

- **Approach 1:** Inner helper accesses the outer `classes` array through closure.
- **Approach 2:** Same closure-based approach, with recursive processing of individual values.
- **Approach 3:** The `classes` array is explicitly passed into every helper call.

**Interview-ready answer:**

"In Approach 3, I use an accumulator pattern. The outer function initializes an array and passes it explicitly to the recursive helper. Each recursive call receives the same array reference and modifies it using push(). This avoids relying on closure for access to the accumulator and avoids returning intermediate arrays from recursive calls. Finally, the outer function joins the accumulated class names into a string."
