***defaultParameterRequired.md***

In your code, you're defining a function `isRequired` that throws an error when called. You use this function as the default value for the `videoCode` parameter in the `setCurrentVideoCode` function. Here's how it works in the various cases you test:

### Code Breakdown

```javascript
const isRequired = () => {
  throw Error("required parameter");
};

const setCurrentVideoCode = (videoCode = isRequired()) => {
  console.log(videoCode);
};

setCurrentVideoCode("VD101");  // Case 1: Provided argument
setCurrentVideoCode();         // Case 2: Undefined argument
setCurrentVideoCode(null);     // Case 3: Null as an argument
setCurrentVideoCode("");       // Case 4: Empty string as an argument
```

### Expected Behavior

1. **`setCurrentVideoCode("VD101")`:**
   - The parameter `videoCode` is explicitly passed as `"VD101"`.
   - **Output:** `"VD101"`

2. **`setCurrentVideoCode()`:**
   - Since no argument is provided for `videoCode`, the default value is used. The default value is `isRequired()`, which will throw an error (`"required parameter"`).
   - **Error:** `Error: required parameter`

3. **`setCurrentVideoCode(null)`:**
   - The argument `null` is passed explicitly, so the default value is **not used**.
   - **Output:** `null` (It is a valid value, not `undefined`, so the `isRequired()` function is not called).

4. **`setCurrentVideoCode("")`:**
   - The argument `""` (empty string) is passed explicitly. The default value is **not used**.
   - **Output:** `""` (Again, it's a valid value, not `undefined`, so `isRequired()` is not invoked).

### Explanation

- **Default Parameters and `undefined`:**
  - The default value (`isRequired()`) is only invoked when the argument is `undefined`. If you pass `null`, an empty string (`""`), or any other falsy value, it will **not** trigger the default.
  
  - This is the key behavior: **default parameters only apply if the argument is `undefined`**, not if it's `null`, `false`, `0`, or an empty string.

- **Error Handling:**
  - When `setCurrentVideoCode()` is called without any argument (i.e., `undefined`), `isRequired()` is called, and it throws an error because no argument was provided.

### To Modify This Behavior

If you want the function to throw an error for **any falsy value** (like `null`, `""`, `false`, etc.), you can change your approach to check for these values explicitly:

```javascript
const isRequired = () => {
  throw Error("required parameter");
};

const setCurrentVideoCode = (videoCode) => {
  if (videoCode == null) {  // Catch both null and undefined
    throw Error("required parameter");
  }
  console.log(videoCode);
};

setCurrentVideoCode("VD101");  // "VD101"
setCurrentVideoCode();         // Error: required parameter
setCurrentVideoCode(null);     // Error: required parameter
setCurrentVideoCode("");       // ""
```

Now, calling `setCurrentVideoCode()` with `null` or an empty string (`""`) will throw an error because the check `videoCode == null` will catch both `null` and `undefined`.

### Summary

- **Default parameters** only trigger if the argument is `undefined`.
- **Explicit values** like `null` or `""` do not trigger default parameters.
- To enforce stricter validation, check for `null` or `undefined` manually.

**********************

# **JavaScript Required Parameters Using Default Parameters**

This is a useful JavaScript technique for making a function parameter mandatory.

The idea is simple: **use a function that throws an error as the default parameter value.**

## **1. Understanding the implementation**

```javascript
const isRequired = () => {
  throw new Error("Required parameter is missing");
};

function setCurrentVideoCode(videoCode = isRequired()) {
  console.log(videoCode);
}
```

Here, `isRequired()` is called only when `videoCode` is `undefined`.

Let's examine each call.

```javascript
setCurrentVideoCode("VD101"); // VD101

setCurrentVideoCode();        // Throws Error

setCurrentVideoCode(undefined); // Throws Error

setCurrentVideoCode(null);    // null

setCurrentVideoCode("");      // ""

setCurrentVideoCode(0);       // 0

setCurrentVideoCode(false);   // false
```

**Why does this happen?**

JavaScript evaluates the default parameter only when the argument is:

- Omitted.
- Explicitly `undefined`.

Other values do not trigger the default.

## **2. How does JavaScript execute this internally?**

Consider:

```javascript
function setCurrentVideoCode(videoCode = isRequired()) {
  console.log(videoCode);
}

setCurrentVideoCode();
```

Execution flow:

**Function called**

`setCurrentVideoCode()`

**Parameter value**

`videoCode = undefined`

**Evaluate default expression**

`isRequired()`

Error

**Required parameter is missing**

The function body never executes.

## **3. How to validate different types of missing values**

There are different ways to enforce required parameters depending on your requirements.

### **Option A: Reject only undefined**

```javascript
function setCurrentVideoCode(videoCode = isRequired()) {
  console.log(videoCode);
}
```

Accepts `null`, `""`, `0`, and `false`.

### **Option B: Reject null and undefined**

```javascript
function setCurrentVideoCode(videoCode) {
  if (videoCode == null) {
    throw new Error("Video code is required");
  }

  console.log(videoCode);
}
```

`== null` intentionally matches both `null` and `undefined`.

### **Option C: Reject all falsy values**

```javascript
function setCurrentVideoCode(videoCode) {
  if (!videoCode) {
    throw new Error("Video code is required");
  }

  console.log(videoCode);
}
```

Rejects:

- `undefined`
- `null`
- `""`
- `0`
- `false`
- `NaN`

Be careful: this may reject valid values.

### **Option D: Require a non-empty string**

For a video code, this is often a more appropriate validation.

```javascript
function setCurrentVideoCode(videoCode = isRequired()) {
  if (typeof videoCode !== "string" || videoCode.trim() === "") {
    throw new TypeError("A valid video code is required");
  }

  console.log(videoCode);
}

function isRequired() {
  throw new Error("Video code parameter is required");
}

setCurrentVideoCode("VD101"); // VD101
setCurrentVideoCode("");      // TypeError
setCurrentVideoCode(null);    // TypeError
setCurrentVideoCode();        // Error
```

This checks both presence and type.

## **4. Why is this technique useful?**

It is useful when:

1. A function has mandatory parameters.
2. You want to fail immediately when a required argument is omitted.
3. You want to avoid repeating `if (value === undefined)` checks.
4. You are building reusable utility functions or APIs.

Example with multiple required parameters:

```javascript
const required = (name) => {
  throw new Error(`${name} is required`);
};

function createUser(
  name = required("name"),
  email = required("email"),
  age = required("age")
) {
  return { name, email, age };
}

console.log(
  createUser("John", "john@example.com", 30)
);

// Error: email is required
createUser("John");
```

Notice that JavaScript evaluates parameter defaults from left to right. The first missing parameter causes an error immediately.

## **5. Senior-level interview questions**

1. Why does `isRequired()` execute only when the argument is `undefined`?
2. What happens if the caller explicitly passes `undefined`?
3. Can we use this technique with multiple required parameters?
4. What happens if the first required parameter throws an error?
5. How would you validate a required string without rejecting valid values such as `"0"`?
6. What is the difference between `value == null` and `!value`?
7. Can default parameter expressions call other functions?
8. Can this technique be used with destructured function parameters?

**Key interview takeaway:** A throwing function used as a default parameter provides a concise way to enforce mandatory arguments, but it only catches omitted and `undefined` arguments. Use explicit validation when the requirement is stricter.

# **JavaScript Required Parameters – 8 Senior Interview Questions and Answers**

## **1. Why does&#x20;**`isRequired()`**&#x20;execute only when the argument is&#x20;**`undefined`**?**

Because JavaScript default parameters are evaluated only when the argument is omitted or explicitly `undefined`.

```javascript
const isRequired = () => {
  throw new Error("Parameter is required");
};

function setVideoCode(videoCode = isRequired()) {
  return videoCode;
}

console.log(setVideoCode("VD101")); // VD101
console.log(setVideoCode(null));    // null
console.log(setVideoCode(""));      // ""
console.log(setVideoCode(0));       // 0

console.log(setVideoCode());        // Error
```

JavaScript does not check whether the argument is falsy. It checks whether it is `undefined`.

**Interview takeaway:** Default parameters are not equivalent to `||`.

## **2. What happens if the caller explicitly passes&#x20;**`undefined`**?**

The default expression executes exactly as it does when the argument is omitted.

```javascript
const required = () => {
  throw new Error("Required parameter missing");
};

function createUser(name = required()) {
  return name;
}

createUser("John");     // "John"
createUser(undefined);  // Throws Error
createUser();           // Throws Error
```

Both `createUser()` and `createUser(undefined)` behave identically for this parameter.

However, `null` does not trigger the default:

```javascript
createUser(null); // null
```

## **3. Can we use this technique with multiple required parameters?**

**Yes.** Each parameter can have its own throwing default expression.

```javascript
const required = (name) => {
  throw new Error(`${name} is required`);
};

function createUser(
  name = required("name"),
  email = required("email"),
  age = required("age")
) {
  return { name, email, age };
}

console.log(
  createUser("John", "john@example.com", 30)
);
```

Calling with missing arguments:

```javascript
createUser("John");
```

Output:

```plaintext
Error: email is required
```

Calling without arguments:

```javascript
createUser();
```

Output:

```plaintext
Error: name is required
```

JavaScript evaluates parameters from left to right.

**Important:** This technique catches omitted or `undefined` arguments. It does not validate `null`, empty strings, or incorrect types.

## **4. What happens if the first required parameter throws an error?**

JavaScript immediately stops parameter initialization and throws the error.

The remaining default parameter expressions and function body are not executed.

```javascript
const required = (name) => {
  console.log(`Checking ${name}`);
  throw new Error(`${name} is required`);
};

function createUser(
  name = required("name"),
  email = required("email"),
  age = required("age")
) {
  console.log("Function body executed");
}

createUser();
```

Output:

```plaintext
Checking name
Error: name is required
```

Notice:

- `required("name")` executes.
- It throws an error.
- `required("email")` never executes.
- `required("age")` never executes.
- The function body never executes.

**Interview takeaway:** An exception during parameter initialization prevents the function body from running.

## **5. How would you validate a required string without rejecting valid values such as&#x20;**`"0"`**?**

Use explicit type and empty-string validation rather than a general falsy check.

```javascript
function setVideoCode(videoCode = required("videoCode")) {
  if (
    typeof videoCode !== "string" ||
    videoCode.trim() === ""
  ) {
    throw new TypeError("Video code must be a non-empty string");
  }

  return videoCode;
}

function required(name) {
  throw new Error(`${name} is required`);
}

console.log(setVideoCode("VD101")); // VD101
console.log(setVideoCode("0"));     // 0 (string)
console.log(setVideoCode(" 0 "));   // " 0 "

setVideoCode("");      // TypeError
setVideoCode("   ");   // TypeError
setVideoCode(null);    // TypeError
setVideoCode(0);       // TypeError
setVideoCode();        // Error
```

Why not use `if (!videoCode)`?

Because `"0"` is truthy, but numeric `0` is falsy. More importantly, a required string should be validated based on its type and content, not general truthiness.

For a normalized video code, you could return the trimmed value:

```javascript
function setVideoCode(videoCode = required("videoCode")) {
  if (typeof videoCode !== "string" || !videoCode.trim()) {
    throw new TypeError("Invalid video code");
  }

  return videoCode.trim();
}
```

## **6. What is the difference between&#x20;**`value == null`**&#x20;and&#x20;**`!value`**?**

These expressions check different conditions.

`value == null`

Intentionally checks for both `null` and `undefined`.

```javascript
console.log(undefined == null); // true
console.log(null == null);      // true

console.log(0 == null);         // false
console.log(false == null);     // false
console.log("" == null);        // false
```

`!value`

Checks whether a value is falsy.

```javascript
console.log(!undefined); // true
console.log(!null);      // true
console.log(!0);         // true
console.log(!false);     // true
console.log(!"");        // true
console.log(!NaN);       // true
```

Comparison:

| Value       | `value == null` | `!value` |
| ----------- | --------------- | -------- |
| `undefined` | true            | true     |
| `null`      | true            | true     |
| `0`         | false           | true     |
| `false`     | false           | true     |
| `""`        | false           | true     |
| `NaN`       | false           | true     |
| `"0"`       | false           | false    |
| `"John"`    | false           | false    |

**Real-world scenario:** If zero is a valid transaction amount, use `value == null` to detect only missing values, followed by separate numeric validation. Do not use `!value`.

## **7. Can default parameter expressions call other functions?**

**Yes.** Default expressions can call normal functions, methods, and asynchronous functions that return Promises.

Example:

```javascript
function generateId() {
  return Math.random().toString(36).slice(2);
}

function createUser(id = generateId()) {
  return { id };
}

console.log(createUser());
console.log(createUser("USER101"));
```

The function is called only when `id` is `undefined`.

Another example:

```javascript
let count = 0;

function getNextId() {
  return ++count;
}

function createRecord(id = getNextId()) {
  return id;
}

console.log(createRecord());    // 1
console.log(createRecord());    // 2
console.log(createRecord(100)); // 100
console.log(createRecord());    // 3
```

**Important:** Default expressions are evaluated at invocation time, not when the function is defined.

For asynchronous defaults:

```javascript
async function fetchConfig() {
  return { theme: "dark" };
}

async function initialize(configPromise = fetchConfig()) {
  const config = await configPromise;
  return config;
}

initialize().then(console.log);
```

The parameter receives a Promise. The function body must await it.

## **8. Can this technique be used with destructured function parameters?**

**Yes.** You can combine a throwing default function with object destructuring.

### **Example 1: Require the entire object**

```javascript
const required = (name) => {
  throw new Error(`${name} is required`);
};

function createUser(
  { name, email } = required("user")
) {
  return { name, email };
}

console.log(
  createUser({
    name: "John",
    email: "john@example.com"
  })
);
```

Calling:

```javascript
createUser();
```

Throws:

```plaintext
Error: user is required
```

### **Example 2: Require individual properties**

```javascript
const required = (name) => {
  throw new Error(`${name} is required`);
};

function createUser({
  name = required("name"),
  email = required("email")
} = {}) {
  return { name, email };
}

createUser({
  name: "John",
  email: "john@example.com"
});
```

Calling:

```javascript
createUser({ name: "John" });
```

Throws:

```plaintext
Error: email is required
```

### **Example 3: Require both object and individual properties**

| Input                                                   | Result                   |
| ------------------------------------------------------- | ------------------------ |
| `createUser()`                                          | Error: name is required  |
| `createUser(undefined)`                                 | Error: name is required  |
| `createUser({})`                                        | Error: name is required  |
| `createUser({name: "John"})`                            | Error: email is required |
| `createUser({name: "John", email: "john@example.com"})` | Success                  |
| `createUser(null)`                                      | TypeError                |

The outer `= {}` handles missing or undefined objects. The inner defaults validate individual properties.

## **Final interview revision**

| Concept                      | Remember                          |
| ---------------------------- | --------------------------------- |
| Required parameter           | Throwing default function         |
| Explicit `undefined`         | Triggers default                  |
| Explicit `null`              | Does not trigger default          |
| Multiple required parameters | Supported                         |
| First default throws         | Remaining initialization stops    |
| Required string              | Validate type and trimmed content |
| `== null`                    | Checks null and undefined         |
| `!value`                     | Checks all falsy values           |
| Function in default          | Evaluated at call time            |
| Destructuring                | Combine outer and inner defaults  |

## **Practice challenge**

Predict the output of these three questions.
