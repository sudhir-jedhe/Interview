# **JavaScript Interview Notes – 6 Practical Code Snippets**

These six examples cover object iteration, TypeScript mapping, date validation, date handling, custom hooks, and object manipulation.

## **1. Iterate over an object like a Map**

Recommended: Object.entries()

### **Three approaches**

**Approach 1: **`for...in`

```javascript
const obj = {
  name: "Sudhir",
  age: 30,
  role: "Developer",
};

for (const key in obj) {
  if (Object.hasOwn(obj, key)) {
    const value = obj[key];
    console.log(key, value);
  }
}
```

**Approach 2: **`Object.keys()`

```javascript
Object.keys(obj).forEach((key) => {
  const value = obj[key];
  console.log(key, value);
});
```

**Approach 3: **`Object.entries()`

```javascript
for (const [key, value] of Object.entries(obj)) {
  console.log(key, value);
}
```

Output for all three:

```plaintext
name Sudhir
age 30
role Developer
```

### **Difference**

| Method             | Own properties | Inherited enumerable properties | Returns                  |
| ------------------ | -------------- | ------------------------------- | ------------------------ |
| `for...in`         | Yes            | Yes                             | Keys                     |
| `Object.keys()`    | Yes            | No                              | Array of keys            |
| `Object.entries()` | Yes            | No                              | Array of key-value pairs |

Why use `Object.entries()`?

- Directly provides keys and values.
- Cleaner syntax.
- Supports `for...of`.
- Avoids repeatedly accessing `obj[key]`.

**Interview questions**

1. Why do we use `Object.hasOwn()`?
2. What is the difference between `for...in` and `for...of`?
3. Does `Object.keys()` return symbol properties? No.
4. Does `Object.entries()` work with a Map? A Map is iterable itself, so use `for...of` directly.

## **2. Replace multiple if-else conditions with an object lookup**

Recommended: Lookup object

### **Before refactoring**

```typescript
const getStatusText = (status: string) => {
  if (status === "FIRST") {
    return "Hints0";
  } else if (status === "SECOND") {
    return "HintsR";
  } else if (status === "THIRD") {
    return "HintsA";
  } else if (status === "FORTH") {
    return "Expired";
  } else if (status === "FIFTH") {
    return "Hints";
  }
};
```

Problem:

- Multiple conditions.
- Difficult to maintain.
- No explicit fallback.
- Typo risk in status values.

### **After refactoring**

```typescript
enum Status {
  first = "FIRST",
  second = "SECOND",
  third = "THIRD",
  forth = "FORTH",
  fifth = "FIFTH",
}

const labels: Record<Status, string> = {
  [Status.first]: "Hints0",
  [Status.second]: "HintsR",
  [Status.third]: "HintsA",
  [Status.forth]: "Expired",
  [Status.fifth]: "Hints",
};

const getStatusText = (status: Status): string => {
  return labels[status];
};

console.log(getStatusText(Status.first));
console.log(getStatusText(Status.forth));
```

Output:

```plaintext
Hints0
Expired
```

### **Important TypeScript concepts**

**What does **`Record`** do?**

```typescript
Record<Status, string>;
```

It creates an object type where every `Status` value must have a corresponding string value.

**What does this mean?**

```typescript
[key in Status]: string
```

It is a mapped type that creates a property for every member of `Status`.

**Interview questions**

1. Why use an enum? To define a set of named values.
2. What happens if a status is missing from `labels`? TypeScript reports an error.
3. What is the difference between `Record` and `Map`? `Record` is a TypeScript object type utility; `Map` is a JavaScript runtime collection.
4. What if an unknown status comes from an API? Validate it before passing it to the typed function.

## **3. Check whether a date is valid**

The image uses `try...catch` with `toISOString()`.

```javascript
const isValidDate = (date) => {
  try {
    new Date(date).toISOString();
  } catch (error) {
    return false;
  }

  return true;
};

console.log(isValidDate("23/23/2021"));
console.log(isValidDate("2021-11-18"));
console.log(isValidDate("28 September 2021"));
console.log(isValidDate("23-11-2021"));
```

Expected output in typical modern browsers:

```plaintext
false
true
true
false
```

### **How does it work?**

1. `new Date(date)` creates a Date object.
2. `toISOString()` converts a valid date into ISO format.
3. If the date is invalid, `toISOString()` throws a `RangeError`.
4. `catch` handles the error and returns `false`.

### **Important senior-level correction**

This checks whether JavaScript can parse the date, not whether it strictly matches a required date format.

For example, non-standard date strings can behave differently across environments.

If your API requires `YYYY-MM-DD`, use strict validation:

```javascript
function isValidDate(date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return false;
  }

  const parsed = new Date(`${date}T00:00:00.000Z`);

  return (
    !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === date
  );
}

console.log(isValidDate("2021-11-18")); // true
console.log(isValidDate("2021-02-30")); // false
console.log(isValidDate("23-11-2021")); // false
```

**Interview questions**

1. What does `new Date("invalid")` return? An Invalid Date object.
2. Does creating an Invalid Date throw an error? No.
3. Which method throws for an Invalid Date? `toISOString()`.
4. What does `getTime()` return for an Invalid Date? `NaN`.
5. Why is strict date validation important? To prevent invalid or ambiguous user input.

## **4. Check whether a date is a weekday**

### **Original code**

```javascript
function isWeekDay(date) {
  return date.getDay() % 6 !== 0;
}

console.log(isWeekDay(new Date("2022-01-15")));
console.log(isWeekDay(new Date("2022-01-16")));
console.log(isWeekDay(new Date("2022-01-17")));
```

Output:

```plaintext
false
false
true
```

### **Explanation**

`getDay()` returns a number from 0 to 6.

| Day       | getDay() | Weekday? |
| --------- | -------- | -------- |
| Sunday    | 0        | No       |
| Monday    | 1        | Yes      |
| Tuesday   | 2        | Yes      |
| Wednesday | 3        | Yes      |
| Thursday  | 4        | Yes      |
| Friday    | 5        | Yes      |
| Saturday  | 6        | No       |

Why does `% 6 !== 0` work?

- `0 % 6 = 0` → Sunday returns false.
- `6 % 6 = 0` → Saturday returns false.
- Monday to Friday have non-zero remainders → true.

### **More readable implementation**

```javascript
function isWeekDay(date) {
  const day = date.getDay();

  return day !== 0 && day !== 6;
}
```

**Interview questions**

1. Difference between `getDay()` and `getDate()`?
   - `getDay()` returns the weekday.
   - `getDate()` returns the day of the month.
2. What is the difference between `getDay()` and `getUTCDay()`?
   - `getDay()` uses local time.
   - `getUTCDay()` uses UTC.
3. How would you check business days excluding public holidays?

   Maintain a holiday calendar and check both weekday and holiday status.

## **5. Custom Hook: **`useOutsideClickDetector`

Practical React use case

**Real-world scenario:** Close a dropdown, modal, or navigation menu when a user clicks outside the component.

### **Original implementation**

```javascript
import { useEffect } from "react";

const useOutsideClickDetector = (targetRef, outsideClickHandler) => {
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (targetRef.current && !targetRef.current.contains(event.target)) {
        outsideClickHandler();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [targetRef, outsideClickHandler]);
};

export default useOutsideClickDetector;
```

### **How does it work?**

1. `targetRef` references the component DOM element.
2. An event listener detects mouse clicks.
3. `contains()` checks whether the clicked element is inside the target.
4. If the click is outside, the callback executes.
5. Cleanup removes the event listener.

### **Improved TypeScript implementation**

```typescript
import { useEffect, RefObject } from "react";

function useOutsideClickDetector<T extends HTMLElement>(
  targetRef: RefObject<T | null>,
  outsideClickHandler: () => void,
) {
  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;

      if (
        target instanceof Node &&
        targetRef.current &&
        !targetRef.current.contains(target)
      ) {
        outsideClickHandler();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [targetRef, outsideClickHandler]);
}

export default useOutsideClickDetector;
```

### **Usage in React**

```typescript
import { useRef, useState, useCallback } from "react";
import useOutsideClickDetector from "./useOutsideClickDetector";

function Dropdown() {
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState(false);

  const closeDropdown = useCallback(() => {
    setIsOpen(false);
  }, []);

  useOutsideClickDetector(
    dropdownRef,
    closeDropdown
  );

  return (
    <div>
      <button onClick={() => setIsOpen(prev => !prev)}>
        Toggle Dropdown
      </button>

      {isOpen && (
        <div ref={dropdownRef}>
          <p>Dropdown content</p>
          <button>Profile</button>
          <button>Settings</button>
        </div>
      )}
    </div>
  );
}
```

**Interview questions**

1. Why use `useRef`? To reference the actual DOM element.
2. Why use `contains()`? To determine whether the event target is inside the element.
3. Why use `useCallback()`? To keep the callback reference stable between renders.
4. Why remove the event listener? To avoid unnecessary listeners and resource leaks.
5. Why use `pointerdown` instead of `mousedown`? It supports mouse, touch, and pen input.
6. Does this work with SSR? Yes. The `document` API is accessed inside `useEffect`, which does not run during server rendering.

## **6. Remove a property from an object**

Recommended: Object destructuring

### **Original implementation**

```javascript
const removeKey = (key, obj) => {
  const { [key]: omitted, ...res } = obj;

  return res;
};

console.log(
  removeKey("bar", {
    foo: 1,
    bar: 2,
  }),
);
```

Output:

```javascript
{
  foo: 1;
}
```

### **Step-by-step explanation**

Consider:

```javascript
const obj = {
  foo: 1,
  bar: 2,
  baz: 3,
};
```

First:

```javascript
const key = "bar";
```

Then:

```javascript
const { [key]: omitted, ...res } = obj;
```

Equivalent to:

```javascript
const { bar: omitted, ...res } = obj;
```

Result:

```javascript
omitted = 2;

res = {
  foo: 1,
  baz: 3,
};
```

The computed property name `[key]` allows us to remove a dynamically selected property.

### **Alternative: Using delete**

```javascript
const removeKey = (key, obj) => {
  const result = { ...obj };

  delete result[key];

  return result;
};
```

Both approaches return a new object without mutating the original.

### **Difference**

| Destructuring            | Delete                               |
| ------------------------ | ------------------------------------ |
| Creates a new object     | Mutates the object it operates on    |
| Does not mutate original | Mutates original unless copied first |
| Clean immutable approach | Useful for intentional mutation      |

**Interview questions**

1. What is `[key]`? Computed property name.
2. What does `...res` do? Collects remaining enumerable own properties.
3. Does this mutate the original object? No.
4. Is it a deep copy? No, it is a shallow copy.
5. What happens if the property does not exist? The remaining object contains all original properties.

Example of shallow-copy behavior:

```javascript
const obj = {
  name: "React",
  details: {
    version: 19,
  },
};

const result = removeKey("name", obj);

result.details.version = 20;

console.log(obj.details.version); // 20
```

The nested object is shared between the original and returned object.

# **Final interview revision**

| No. | Topic                   | Key concept                   |
| --- | ----------------------- | ----------------------------- |
| 1   | Object iteration        | `Object.entries()`            |
| 2   | Conditional refactoring | Enum + lookup object          |
| 3   | Date validation         | `Date` + `toISOString()`      |
| 4   | Weekday detection       | `getDay()`                    |
| 5   | Outside click           | `useRef` + `useEffect`        |
| 6   | Remove object key       | Computed destructuring + rest |

## **Practice challenge**

Try answering these without looking at the explanations:

1. What is the difference between `Object.entries()` and `Object.fromEntries()`?
2. How would you replace a 10-condition `if-else` statement with a lookup object?
3. How would you validate a date without using `try...catch`?
4. How would you check whether a date falls on a weekend?
5. How would you implement an outside-click hook for multiple elements?
6. How would you remove multiple dynamic keys from an object without mutating it?

These six snippets are useful interview exercises because they test JavaScript fundamentals, TypeScript, immutability, and practical React hook design.

# **JavaScript & React Interview – 25 Questions and Answers**

## **Part 1: Object iteration and TypeScript**

### **1. Why do we use **`Object.hasOwn()`**?**

To check whether a property belongs directly to an object, rather than being inherited through its prototype.

```javascript
const obj = { name: "React" };

console.log(Object.hasOwn(obj, "name")); // true
console.log(Object.hasOwn(obj, "toString")); // false
```

**Senior-level point:** It is safer than `obj.hasOwnProperty()` because objects can override that method or have no prototype.

### **2. What is the difference between **`for...in`** and **`for...of`**?**

| `for...in`                                  | `for...of`                            |
| ------------------------------------------- | ------------------------------------- |
| Iterates over enumerable property keys      | Iterates over iterable values         |
| Used with objects                           | Used with arrays, strings, Maps, Sets |
| Can include inherited enumerable properties | Uses the object's iterator            |

```javascript
const obj = { a: 10, b: 20 };

for (const key in obj) {
  console.log(key);
}
// a, b

const arr = [10, 20];

for (const value of arr) {
  console.log(value);
}
// 10, 20
```

### **3. Does **`Object.keys()`** return symbol properties?**

No. It returns only own, enumerable, string-keyed property names.

```javascript
const id = Symbol("id");

const obj = {
  name: "React",
  [id]: 100,
};

console.log(Object.keys(obj));
// ["name"]

console.log(Object.getOwnPropertySymbols(obj));
// [Symbol(id)]
```

To retrieve all own property keys, including symbols and non-enumerable properties, use:

```javascript
Reflect.ownKeys(obj);
```

### **4. Does **`Object.entries()`** work with a Map?**

`Object.entries()` is designed for ordinary objects. It does not return Map entries.

Use `Map` iteration directly:

```javascript
const map = new Map([
  ["name", "React"],
  ["version", 19],
]);

for (const [key, value] of map) {
  console.log(key, value);
}
```

Output:

```plaintext
name React
version 19
```

### **5. Why use an enum?**

An enum defines a named set of related values.

```typescript
enum Status {
  FIRST = "FIRST",
  SECOND = "SECOND",
  THIRD = "THIRD",
}
```

Benefits:

- Avoids repeated string literals.
- Improves readability.
- Provides TypeScript type checking.
- Reduces spelling mistakes.

### **6. What happens if a status is missing from **`labels`**?**

If `labels` is declared as:

```typescript
const labels: Record<Status, string> = {
  FIRST: "Hints0",
  SECOND: "HintsR",
  THIRD: "HintsA",
};
```

TypeScript reports an error if a required status is missing.

However, TypeScript checks this at compile time. It cannot guarantee that an API response contains a valid status at runtime.

### **7. What is the difference between **`Record`** and **`Map`**?**

| Record                             | Map                            |
| ---------------------------------- | ------------------------------ |
| TypeScript utility type            | JavaScript collection          |
| Describes an object shape          | Stores key-value pairs         |
| Compile-time type checking         | Runtime data structure         |
| Object keys are strings or symbols | Keys can be any value          |
| Uses object properties             | Uses `set()`, `get()`, `has()` |

Example:

```typescript
type UserRoles = Record<string, string>;

const roles: UserRoles = {
  admin: "Full Access",
  user: "Read Only",
};
```

Map:

```javascript
const roles = new Map();

roles.set("admin", "Full Access");
roles.set("user", "Read Only");

console.log(roles.get("admin"));
```

### **8. What if an unknown status comes from an API?**

Validate the API value before using it as a TypeScript enum.

```typescript
enum Status {
  FIRST = "FIRST",
  SECOND = "SECOND",
  THIRD = "THIRD",
}

function isValidStatus(value: unknown): value is Status {
  return (
    typeof value === "string" &&
    Object.values(Status).some((status) => status === value)
  );
}

const apiStatus: unknown = "FIRST";

if (isValidStatus(apiStatus)) {
  console.log(apiStatus); // Status
} else {
  console.log("Invalid status");
}
```

**Interview point:** Never assume external API data is type-safe just because your TypeScript interface says it is.

## **Part 2: JavaScript Date handling**

### **9. What does **`new Date("invalid")`** return?**

It returns an Invalid Date object.

```javascript
const date = new Date("invalid");

console.log(date);
// Invalid Date

console.log(date instanceof Date);
// true
```

### **10. Does creating an Invalid Date throw an error?**

No.

```javascript
const date = new Date("hello");

console.log(date);
```

The Date object is created, but its internal timestamp is invalid (`NaN`).

### **11. Which method throws for an Invalid Date?**

`toISOString()` throws a `RangeError`.

```javascript
const date = new Date("invalid");

date.toISOString();
// RangeError: Invalid time value
```

### **12. What does **`getTime()`** return for an Invalid Date?**

It returns `NaN`.

```javascript
const date = new Date("invalid");

console.log(date.getTime());
// NaN
```

You can check validity using:

```javascript
const isValid = !Number.isNaN(date.getTime());
```

### **13. Why is strict date validation important?**

Because JavaScript can parse different date formats inconsistently.

For example:

- Invalid calendar dates should be rejected.
- Ambiguous formats should be avoided.
- API date formats should be predictable.
- Incorrect dates can cause business logic errors.

Example of strict `YYYY-MM-DD` validation:

```javascript
function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);

  return (
    !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}

console.log(isValidDate("2021-11-18")); // true
console.log(isValidDate("2021-02-30")); // false
console.log(isValidDate("23-11-2021")); // false
```

## **Part 3: React custom hooks**

### **14. Why use **`useRef`**?**

`useRef` stores a mutable value between renders without triggering a re-render when its `.current` property changes.

Common uses:

- Access DOM elements.
- Store timer IDs.
- Store previous values.
- Hold references to external objects.

```javascript
const inputRef = useRef(null);

useEffect(() => {
  inputRef.current?.focus();
}, []);

return <input ref={inputRef} />;
```

### **15. Why use **`contains()`**?**

To check whether an element contains another DOM node.

```javascript
if (!containerRef.current.contains(event.target)) {
  console.log("Clicked outside");
}
```

It is useful for:

- Dropdowns.
- Modals.
- Popovers.
- Context menus.

### **16. Why use **`useCallback()`**?**

It memoizes a function reference between renders until its dependencies change.

```javascript
const closeDropdown = useCallback(() => {
  setIsOpen(false);
}, []);
```

Benefits:

- Helps avoid unnecessary effect re-execution caused by changing callback references.
- Useful when passing callbacks to memoized child components.
- Useful when a custom hook depends on a callback.

**Important:** `useCallback` does not automatically prevent component re-renders. Use it when stable function identity provides a benefit.

### **17. Why remove the event listener?**

To clean up resources when the component unmounts or the effect is recreated.

```javascript
useEffect(() => {
  const handleClick = () => {
    console.log("Clicked");
  };

  document.addEventListener("click", handleClick);

  return () => {
    document.removeEventListener("click", handleClick);
  };
}, []);
```

Without cleanup, old listeners can remain active and cause duplicate event handling or unnecessary work.

### **18. Why use **`pointerdown`** instead of **`mousedown`**?**

`pointerdown` supports:

- Mouse.
- Touch.
- Pen/stylus.

`mousedown` primarily handles mouse input.

```javascript
document.addEventListener("pointerdown", handleClick);
```

It is a good choice for cross-device interactions.

### **19. Does the outside-click hook work with SSR?**

Yes, provided browser APIs are accessed only inside client-side effects.

```javascript
useEffect(() => {
  document.addEventListener("pointerdown", handleClick);

  return () => {
    document.removeEventListener("pointerdown", handleClick);
  };
}, []);
```

`useEffect` does not execute during server rendering.

Avoid accessing `document` or `window` directly during component rendering or module initialization.

## **Part 4: Practical coding questions**

### **20. What is the difference between **`Object.entries()`** and **`Object.fromEntries()`**?**

`Object.entries()` converts an object into an array of key-value pairs.

```javascript
const user = {
  name: "React",
  age: 10,
};

const result = Object.entries(user);

console.log(result);
```

Output:

```javascript
[
  ["name", "React"],
  ["age", 10],
];
```

`Object.fromEntries()` converts key-value pairs into an object.

```javascript
const entries = [
  ["name", "React"],
  ["age", 10],
];

const result = Object.fromEntries(entries);

console.log(result);
```

Output:

```javascript
{
  name: "React",
  age: 10
}
```

Common use case: converting a Map into an object.

```javascript
const map = new Map([
  ["name", "React"],
  ["version", 19],
]);

console.log(Object.fromEntries(map));
```

### **21. How would you replace a 10-condition if-else statement with a lookup object?**

Use an object as a lookup table.

```javascript
const statusLabels = {
  FIRST: "Hints0",
  SECOND: "HintsR",
  THIRD: "HintsA",
  FOURTH: "Expired",
  FIFTH: "Hints",
};

function getStatusText(status) {
  return statusLabels[status] ?? "Unknown Status";
}

console.log(getStatusText("FIRST"));
console.log(getStatusText("FOURTH"));
console.log(getStatusText("INVALID"));
```

Output:

```plaintext
Hints0
Expired
Unknown Status
```

**Advantages:**

- Cleaner code.
- Easier maintenance.
- Easier to add new conditions.
- Avoids long conditional chains.

For arbitrary user-controlled keys, use a `Map` or an own-property check to avoid inherited object properties.

### **22. How would you validate a date without using **`try...catch`**?**

Use `getTime()` and `Number.isNaN()`.

```javascript
function isValidDate(value) {
  const date = new Date(value);

  return !Number.isNaN(date.getTime());
}

console.log(isValidDate("2021-11-18")); // true
console.log(isValidDate("invalid")); // false
```

This checks whether JavaScript can parse the value.

For strict date formats and calendar validation, use the implementation from question 13.

### **23. How would you check whether a date falls on a weekend?**

```javascript
function isWeekend(date) {
  const day = date.getDay();

  return day === 0 || day === 6;
}

console.log(isWeekend(new Date(2022, 0, 15))); // true
console.log(isWeekend(new Date(2022, 0, 17))); // false
```

Explanation:

- Sunday = 0.
- Saturday = 6.
- Monday to Friday = 1 to 5.

Time complexity: O(1).

### **24. How would you implement an outside-click hook for multiple elements?**

Use an array of refs and check whether the clicked element is outside every referenced element.

**Custom hook:**

```typescript
import { useEffect, RefObject } from "react";

function useOutsideClick(
  refs: RefObject<HTMLElement | null>[],
  callback: () => void,
) {
  useEffect(() => {
    const handleClick = (event: PointerEvent) => {
      const target = event.target;

      if (!(target instanceof Node)) return;

      const clickedInside = refs.some((ref) => ref.current?.contains(target));

      if (!clickedInside) {
        callback();
      }
    };

    document.addEventListener("pointerdown", handleClick);

    return () => {
      document.removeEventListener("pointerdown", handleClick);
    };
  }, [refs, callback]);
}

export default useOutsideClick;
```

**Usage:**

```typescript
import { useRef, useState, useCallback } from "react";

function Dropdown() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  useOutsideClick(
    [buttonRef, menuRef],
    closeMenu
  );

  return (
    <>
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(prev => !prev)}
      >
        Toggle
      </button>

      {isOpen && (
        <div ref={menuRef}>
          <p>Profile</p>
          <p>Settings</p>
        </div>
      )}
    </>
  );
}
```

**Important:** For production, keep the refs array stable (for example, using `useMemo` or a stable constant) and ensure the callback reference is stable. Also consider portals and nested overlays.

### **25. How would you remove multiple dynamic keys from an object without mutating it?**

Use `Object.entries()`, `filter()`, and `Object.fromEntries()`.

```javascript
function removeKeys(obj, keysToRemove) {
  const keys = new Set(keysToRemove);

  return Object.fromEntries(
    Object.entries(obj).filter(([key]) => !keys.has(key)),
  );
}

const user = {
  name: "React",
  age: 10,
  city: "Pune",
  role: "Developer",
};

const result = removeKeys(user, ["age", "city"]);

console.log(result);
console.log(user);
```

Output:

```javascript
// result
{
  name: "React",
  role: "Developer"
}

// original user remains unchanged
{
  name: "React",
  age: 10,
  city: "Pune",
  role: "Developer"
}
```

**Why this approach?**

1. `Object.entries()` converts the object into key-value pairs.
2. `filter()` excludes the specified keys.
3. `Object.fromEntries()` creates a new object.
4. The original object remains unchanged.

Time complexity: O(n + k), where `n` is the number of object properties and `k` is the number of keys to remove (assuming average constant-time Set lookup).

Note: This copies enumerable own string-keyed properties and is a shallow operation. Symbol and non-enumerable properties are not preserved.

## **Quick revision sheet**

| No.   | Topic             | Main concept                                  |
| ----- | ----------------- | --------------------------------------------- |
| 1–4   | Object iteration  | `Object.hasOwn`, `for...of`, `Object.entries` |
| 5–8   | TypeScript        | Enum, Record, runtime validation              |
| 9–13  | Date              | Invalid Date, `getTime`, strict validation    |
| 14–19 | React             | `useRef`, `useCallback`, effects, cleanup     |
| 20    | Object conversion | `entries` vs `fromEntries`                    |
| 21    | Refactoring       | Lookup object                                 |
| 22–23 | Date coding       | Validation and weekend                        |
| 24    | Custom hook       | Multiple refs and outside click               |
| 25    | Immutability      | `filter` + `fromEntries`                      |

**Senior developer interview tip:** Be prepared to explain not just what the code does, but also its edge cases, runtime behavior, TypeScript limitations, cleanup requirements, and time complexity.
