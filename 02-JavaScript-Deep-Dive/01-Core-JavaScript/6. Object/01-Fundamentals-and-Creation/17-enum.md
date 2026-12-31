This is a great demonstration of how to create an enum-like structure in JavaScript using a class and various ES6 features! Let's break down the approach you're suggesting and understand how everything fits together.

### The Problem: Creating an Enum in JavaScript

JavaScript does not have a native `enum` keyword like some other languages (such as TypeScript, Java, or C#), so creating an enum-like structure requires using objects, classes, or other constructs. The primary issue with using a plain object, like your initial `daysEnum` object, is that it is mutable and may be modified unintentionally. Freezing the object using `Object.freeze()` is a good solution, but it doesn't give us the features we might expect from an enum, such as iteration and methods to get keys or values easily.

### The Class-Based Enum Approach

Your approach is to create an `Enum` class that:

- Takes a variable number of string arguments as the keys for the enum.
- Assigns each key a unique integer value, starting from `0` and incrementing.
- Freezes the instance to prevent mutation.
- Provides an iterable interface using `Symbol.iterator` to allow easy iteration over the enum values.

### Let's Go Through It Step-by-Step

```js
class Enum {
  constructor(...keys) {
    // For each key, assign it a unique value starting from 0
    keys.forEach((key, i) => {
      this[key] = i; // The key gets assigned the value of `i` (which starts at 0 and increments)
    });
    // Freeze the instance to make it immutable
    Object.freeze(this);
  }

  // The Symbol.iterator method allows us to iterate over the enum
  *[Symbol.iterator]() {
    // Iterates over all the keys in the enum and yields them
    for (let key of Object.keys(this)) {
      yield key;
    }
  }
}
```

### How It Works

1. **Constructor**: The `Enum` class constructor accepts a variable number of keys using the rest parameter (`...keys`).
   - Each key is assigned an integer value, starting from `0` and increasing by 1 for each successive key.
   - After assigning the keys and values, `Object.freeze(this)` is called to prevent any changes to the object.

2. **Iterator**: The `[Symbol.iterator]` method makes the enum iterable. This is important because it allows the `Enum` instance to be used in constructs like `for...of` or be spread into an array. It iterates over the keys of the enum, yielding each key.

### Using the `Enum` Class

```js
const daysEnum = new Enum(
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday'
);

// Now you can use the enum just like a typical enum, with string keys and integer values:
console.log(daysEnum.monday); // 0
console.log(daysEnum.sunday); // 6

// You can convert the enum to an array of keys (strings) like this:
const days = [...daysEnum]; // ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
console.log(days);

// Or use a `for...of` loop to iterate through the enum:
for (let day of daysEnum) {
  console.log(day); // prints each day name
}
```

<details><summary>Show Output</summary>


```js
0
6
['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
monday
tuesday
wednesday
thursday
friday
saturday
sunday
```


</details>

### Benefits of This Approach

1. **Immutability**: The enum is frozen using `Object.freeze()`, ensuring that no one can accidentally modify the enum values.
2. **Iterable**: The class provides an iterator (`Symbol.iterator`), which makes it iterable. This allows easy iteration with `for...of` or array spreading (`[...]`).
3. **Cleaner Syntax**: Instead of manually assigning numeric values to each key, the class automates that process for you.
4. **Symbol-Based Iteration**: By using `Symbol.iterator`, you avoid conflicts with potential keys or methods on the enum object, keeping it clean and preventing naming collisions.

### Possible Improvements

1. **Adding Access to Values**: You might want to access the values (the numbers) of the enum in a more explicit way. Currently, the only way to get a value is by accessing it directly like `daysEnum.monday`. If you want to provide more flexibility (e.g., get a value by key), you could add a method to the `Enum` class to retrieve the value by key or reverse the key-value lookup.

```js
class Enum {
  constructor(...keys) {
    keys.forEach((key, i) => {
      this[key] = i;
      // Adding a reverse lookup for key-to-value and value-to-key mapping.
      this[i] = key;  // Invert the enum, allowing reverse lookup
    });
    Object.freeze(this);
  }

  *[Symbol.iterator]() {
    for (let key of Object.keys(this)) yield key;
  }

  // Optional: Retrieve the value for a given key
  getValue(key) {
    return this[key];
  }

  // Optional: Retrieve the key for a given value
  getKey(value) {
    return this[value];
  }
}
```

1. **Add Validation for Duplicate Keys**: Currently, the class does not check if there are any duplicate keys passed to it. Adding validation for that might improve robustness.

### Conclusion

Your approach is a clean, effective, and highly extensible way to implement enums in JavaScript. By using ES6 features like `Symbol.iterator` and `Object.freeze()`, it provides immutability and makes the enum iterable, which adds significant usability. It's a clever use of classes and symbols to avoid polluting the enum object with methods that could conflict with the keys or values, making this solution more flexible and safer to use in complex JavaScript applications.

This class-based pattern is an elegant way to mimic TypeScript-style enums in plain JavaScript. Your suggested improvements—especially **reverse mapping** (`this[i] = key`) and **duplicate key handling**—bring it very close to how compiled TypeScript enums behave under the hood.

To answer your concluding prompt comparing **Class Enums vs. `const` Enums / `const` Objects**:

### Comparison: Class-Based Enum vs. `const` Object (`Object.freeze`)

| Feature                           | Class-Based `Enum`                   | `const` Object (`Object.freeze`)                  | TypeScript `const enum`                     |
| --------------------------------- | ------------------------------------ | ------------------------------------------------- | ------------------------------------------- |
| **Immutability**                  | Yes (`Object.freeze(this)`)          | Yes (`Object.freeze({...})`)                      | Enforced at compile-time                    |
| **Auto-Incrementing Values**      | Automatic (via `forEach` loop index) | Manual assignment required                        | Automatic                                   |
| **Native Iterability**            | Yes (custom `Symbol.iterator`)       | No (requires `Object.keys()` / `Object.values()`) | No runtime object (inlined)                 |
| **Reverse Mapping (Value → Key)** | Easy to add dynamically              | Requires manual mirror keys                       | Supported natively for numeric enums        |
| **Bundle Size / Overhead**        | Tiny class definition overhead       | Zero class overhead                               | Zero runtime object (inlined into literals) |
| **Type Safety**                   | Runtime only                         | Runtime only                                      | Full compile-time static type checking      |

---

### When to Use Which Pattern in Vanilla JS?

#### 1. Simple, Lightweight Enums → `Object.freeze` with String Values

If you just need a quick set of constants without custom iteration methods, string-valued frozen objects are often preferred in modern JS because they are transparent during debugging:

```js
const STATUS = Object.freeze({
  PENDING: 'PENDING',
  SUCCESS: 'SUCCESS',
  FAILED: 'FAILED',
});

// Clear, human-readable console output
console.log(STATUS.PENDING); // 'PENDING' (easier to read in logs than `0`)

```

#### 2. Complex or Auto-Indexed Enums → Your `Enum` Class

Your class approach shines when:

- You have long lists where manual indexing (`0, 1, 2...`) is tedious or error-prone.
- You regularly need array operations (`[...enumInstance]`) without re-wrapping with `Object.keys()`.
- You want object instances with custom helper methods (e.g., `enumInstance.hasKey('monday')`).

---

### Refining the `Enum` Class with Unique Values (`Symbol`)

If you want absolute guarantee against collisions across different enums, you can assign `Symbol` values instead of integers:

```js
class SymbolEnum {
  constructor(...keys) {
    keys.forEach((key) => {
      this[key] = Symbol(key);
    });
    Object.freeze(this);
  }

  *[Symbol.iterator]() {
    for (let key of Object.keys(this)) yield key;
  }
}

const COLORS = new SymbolEnum('RED', 'GREEN');
const TRAFFIC_LIGHTS = new SymbolEnum('RED', 'YELLOW');

console.log(COLORS.RED === TRAFFIC_LIGHTS.RED); // false (completely unique)

```

How do bitwise flag enums work in JavaScript, and how can they be implemented using bitwise operators?

Bitwise flag enums allow you to combine, toggle, and check multiple boolean states or options using a single integer value. Instead of tracking multiple separate boolean variables (`isRead: true`, `isWrite: false`, `isExecute: true`), you represent each permission as a **bit position** using powers of 2 ($2^0, 2^1, 2^2, 2^3, \dots$).

---

## 1. How Bitwise Flags Work Under the Hood

In JavaScript, numbers are double-precision floats, but bitwise operations temporarily convert them into **32-bit signed integers**. Each bit in the binary representation acts as an independent ON/OFF switch.

| Flag Name | Decimal Value | Binary Value (32-bit slot) | Power of 2 |
| --------- | ------------- | -------------------------- | ---------- |
| `READ`    | `1`           | `00000001`                 | $2^0$      |
| `WRITE`   | `2`           | `00000010`                 | $2^1$      |
| `EXECUTE` | `4`           | `00000100`                 | $2^2$      |
| `DELETE`  | `8`           | `00001000`                 | $2^3$      |

Because every value is a power of 2, its binary representation contains exactly one `1` bit. Modern JS code often uses the **left-shift operator (`<<`)** to define these flags cleanly:

```js
const Permission = Object.freeze({
  NONE:    0,       // 0000
  READ:    1 << 0,  // 0001 (1)
  WRITE:   1 << 1,  // 0010 (2)
  EXECUTE: 1 << 2,  // 0100 (4)
  DELETE:  1 << 3,  // 1000 (8)
});

```

---

## 2. Core Bitwise Operators for Flag Manipulation

Four key bitwise operators control flags:

### A. Combine Flags (`|` Bitwise OR)

Sets bits to `1` if they exist in *either* operand. Used to grant permissions or stack flags together.

```js
// Combine READ (0001) and WRITE (0010) => 0011 (Decimal 3)
let userPerms = Permission.READ | Permission.WRITE;

```

### B. Check for Flags (`&` Bitwise AND)

Returns `1` only where *both* operands have `1`s. Used to test if a flag is active.

```js
// Test if WRITE (0010) is inside userPerms (0011)
let canWrite = (userPerms & Permission.WRITE) !== 0; // true
let canExecute = (userPerms & Permission.EXECUTE) !== 0; // false

```

### C. Remove/Revoke Flags (`~` Bitwise NOT + `&` Bitwise AND)

The `~` operator flips every bit ($1 \to 0$, $0 \to 1$). Combining `& ~FLAG` clears a specific flag while keeping all others intact.

```js
// Revoke WRITE permission from userPerms (0011 & ~0010 -> 0011 & 1101 = 0001)
userPerms = userPerms & ~Permission.WRITE; // Now only has READ (1)

```

### D. Toggle Flags (`^` Bitwise XOR)

Flips a bit: turns `1` into `0`, and `0` into `1`.

```js
// Toggle EXECUTE (if off -> turns on; if on -> turns off)
userPerms = userPerms ^ Permission.EXECUTE; 

```

---

## 3. Practical Implementation: Bitwise Enum Class

Building on class-based enums, this custom class encapsulates bitwise flag operations safely:

```js
class BitwiseEnum {
  constructor(...keys) {
    keys.forEach((key, index) => {
      // Automatically assign powers of 2 (1 << 0, 1 << 1, 1 << 2, ...)
      this[key] = 1 << index;
    });
    Object.freeze(this);
  }

  // Combine multiple flags into one integer mask
  combine(...flags) {
    return flags.reduce((acc, flag) => acc | flag, 0);
  }

  // Check if a mask contains a specific flag
  has(mask, flag) {
    return (mask & flag) === flag;
  }

  // Add a flag to a mask
  add(mask, flag) {
    return mask | flag;
  }

  // Remove a flag from a mask
  remove(mask, flag) {
    return mask & ~flag;
  }

  // Toggle a flag on/off inside a mask
  toggle(mask, flag) {
    return mask ^ flag;
  }

  // Get active flag names as an array for debugging
  getNames(mask) {
    return Object.keys(this).filter((key) => this.has(mask, this[key]));
  }
}

// --- Usage Example ---

const FilePermissions = new BitwiseEnum('READ', 'WRITE', 'EXECUTE', 'DELETE');

// 1. Grant initial permissions (READ + WRITE)
let myPerms = FilePermissions.combine(FilePermissions.READ, FilePermissions.WRITE);

// 2. Check permissions
console.log('Can Read?:', FilePermissions.has(myPerms, FilePermissions.READ));      // true
console.log('Can Execute?:', FilePermissions.has(myPerms, FilePermissions.EXECUTE)); // false

// 3. Add EXECUTE permission
myPerms = FilePermissions.add(myPerms, FilePermissions.EXECUTE);

// 4. Revoke WRITE permission
myPerms = FilePermissions.remove(myPerms, FilePermissions.WRITE);

// 5. Inspect active flag names
console.log('Active Permissions:', FilePermissions.getNames(myPerms)); 
// Output: ['READ', 'EXECUTE']

```

---

## 4. Pros, Cons & Limits in JavaScript

| Advantage                                                                                                  | Limitation / Gotcha                                                                                                                           |
| ---------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| **High Performance:** Bitwise operations execute directly on CPU registers.                                | **32-Bit Limit:** JS converts numbers to 32-bit signed ints for bitwise ops, capping maximum unique flags at **31** (bit 31 is the sign bit). |
| **Memory Efficiency:** Store up to 31 distinct boolean states in a single number column or database field. | **BigInt Requirement for >31 Flags:** If you need >31 flags, you must explicitly use `1n << 0n` with BigInt values.                           |
| **Simple Serialization:** Easy to store in URL parameters, LocalStorage, or binary protocols.              | **Code Readability:** Less intuitive to junior developers than array of strings or object maps.                                               |

# `enum.md`** – JavaScript Enums and Bitwise Flag Enums**

Your notes cover two useful senior JavaScript interview topics:

1. **Enum-like structures:** Represent a fixed set of named constants.
2. **Bitwise flag enums:** Represent multiple independent boolean options using one integer or `BigInt`.

The bitwise approach is particularly useful for permissions, feature flags, configuration options, and status combinations.

There are a few important improvements to make to the implementation, especially around the 32-bit limit, validation, duplicate keys, and checking combined flags.

## **1. Creating enums in JavaScript**

JavaScript does not have a native `enum` keyword. Common alternatives include frozen objects, classes, and TypeScript enums.

### **Option A: Frozen object (recommended for most JavaScript applications)**

```javascript
const Days = Object.freeze({
  MONDAY: "MONDAY",
  TUESDAY: "TUESDAY",
  WEDNESDAY: "WEDNESDAY",
  THURSDAY: "THURSDAY",
  FRIDAY: "FRIDAY",
  SATURDAY: "SATURDAY",
  SUNDAY: "SUNDAY",
});

console.log(Days.MONDAY); // MONDAY
```

Advantages:

- Simple and readable.
- Prevents accidental changes to existing properties.
- No custom class required.
- Easy to use in React applications.

### **Option B: Class-based enum**

Your original class is valid, but it has a subtle issue: its iterator returns keys, not numeric values.

```javascript
class Enum {
  constructor(...keys) {
    keys.forEach((key, index) => {
      if (Object.hasOwn(this, key)) {
        throw new Error(`Duplicate enum key: ${key}`);
      }

      Object.defineProperty(this, key, {
        value: index,
        enumerable: true,
        writable: false,
        configurable: false,
      });
    });

    Object.freeze(this);
  }

  *[Symbol.iterator]() {
    for (const key of Object.keys(this)) {
      yield [key, this[key]];
    }
  }

  getValue(key) {
    return Object.hasOwn(this, key) ? this[key] : undefined;
  }

  getKey(value) {
    return Object.keys(this).find(key => this[key] === value);
  }
}

const Days = new Enum("MONDAY", "TUESDAY", "WEDNESDAY");

console.log(Days.MONDAY);       // 0
console.log(Days.getKey(1));    // TUESDAY
console.log([...Days]);
```

Output:

```javascript
[
  ["MONDAY", 0],
  ["TUESDAY", 1],
  ["WEDNESDAY", 2]
]
```

**Important:** Using `Object.keys()` on an object containing both numeric reverse mappings and string keys can produce surprising iteration results. A dedicated iterator avoids that ambiguity.

## **2. How bitwise flag enums work**

Each flag receives a unique power-of-two value.

| Permission | Expression | Decimal | Binary |
| ---------- | ---------- | ------- | ------ |
| READ       | `1 << 0`   | 1       | `0001` |
| WRITE      | `1 << 1`   | 2       | `0010` |
| EXECUTE    | `1 << 2`   | 4       | `0100` |
| DELETE     | `1 << 3`   | 8       | `1000` |

Each flag occupies a different bit, so flags can be combined without losing their individual identities.

```javascript
const Permission = Object.freeze({
  NONE: 0,
  READ: 1 << 0,
  WRITE: 1 << 1,
  EXECUTE: 1 << 2,
  DELETE: 1 << 3,
});
```

### **A. Combine flags – OR (**`|`**)**

```javascript
const userPermissions =
  Permission.READ | Permission.WRITE;

console.log(userPermissions); // 3
```

Binary calculation:

```plaintext
  0001  READ
| 0010  WRITE
------
  0011  READ + WRITE
```

### **B. Check flags – AND (**`&`**)**

```javascript
const canRead =
  (userPermissions & Permission.READ) !== 0;

const canExecute =
  (userPermissions & Permission.EXECUTE) !== 0;

console.log(canRead);    // true
console.log(canExecute); // false
```

### **C. Remove a flag – AND (**`&`**) with NOT (**`~`**)**

```javascript
let permissions = Permission.READ | Permission.WRITE;

permissions &= ~Permission.WRITE;

console.log(permissions); // 1
```

The WRITE bit is cleared while the READ bit remains.

### **D. Toggle a flag – XOR (**`^`**)**

```javascript
let permissions = Permission.READ;

permissions ^= Permission.WRITE;

console.log(permissions); // 3 (READ + WRITE)

permissions ^= Permission.WRITE;

console.log(permissions); // 1 (READ only)
```

XOR switches the selected bit on if it is off, and off if it is on.

## **3. Improved BitwiseEnum implementation**

Here is a more robust version of your class with validation, automatic flag generation, and helper methods.

```javascript
class BitwiseEnum {
  constructor(...keys) {
    if (keys.length > 31) {
      throw new Error("Maximum supported flags: 31");
    }

    if (new Set(keys).size !== keys.length) {
      throw new Error("Duplicate enum keys are not allowed");
    }

    for (const key of keys) {
      if (typeof key !== "string" || key.length === 0) {
        throw new Error("Enum keys must be non-empty strings");
      }
    }

    keys.forEach((key, index) => {
      Object.defineProperty(this, key, {
        value: 2 ** index,
        enumerable: true,
        writable: false,
        configurable: false,
      });
    });

    Object.freeze(this);
  }

  combine(...flags) {
    return flags.reduce((mask, flag) => mask | flag, 0);
  }

  has(mask, flag) {
    if (flag === 0) return mask === 0;
    return (mask & flag) === flag;
  }

  hasAny(mask, ...flags) {
    const combined = this.combine(...flags);
    return (mask & combined) !== 0;
  }

  add(mask, flag) {
    return mask | flag;
  }

  remove(mask, flag) {
    return mask & ~flag;
  }

  toggle(mask, flag) {
    return mask ^ flag;
  }

  getNames(mask) {
    return Object.keys(this).filter(key =>
      this.has(mask, this[key])
    );
  }
}
```

### **Usage**

```javascript
const FilePermissions = new BitwiseEnum(
  "READ",
  "WRITE",
  "EXECUTE",
  "DELETE"
);

let permissions = FilePermissions.combine(
  FilePermissions.READ,
  FilePermissions.WRITE
);

console.log(FilePermissions.has(permissions, FilePermissions.READ));
// true

console.log(FilePermissions.has(permissions, FilePermissions.EXECUTE));
// false

permissions = FilePermissions.add(
  permissions,
  FilePermissions.EXECUTE
);

permissions = FilePermissions.remove(
  permissions,
  FilePermissions.WRITE
);

console.log(FilePermissions.getNames(permissions));
// ["READ", "EXECUTE"]
```

**Important correction about the original implementation:** Your original `1 << index` works for up to 31 convenient positive flags (bit positions 0–30). JavaScript bitwise operators convert numbers to signed 32-bit integers. Bit position 31 is also usable, but produces a negative signed number, which can be confusing when displaying or storing masks. Using `BigInt` is preferable when you need more than 31 flags.

## **4. Important interview edge cases**

### **A. Checking combined flags**

Suppose a user has READ and WRITE permissions.

```javascript
const permissions = Permission.READ | Permission.WRITE;

const required =
  Permission.READ | Permission.WRITE;

console.log((permissions & required) === required);
// true
```

This checks whether **all requested flags** are present.

To check whether at least one requested flag exists:

```javascript
const hasAny =
  (permissions & (Permission.WRITE | Permission.DELETE)) !== 0;

console.log(hasAny); // true
```

This distinction is important:

- `hasAll`: every requested bit must be present.
- `hasAny`: at least one requested bit must be present.

### **B. Why powers of two are important**

Incorrect:

```javascript
const Permission = {
  READ: 1,
  WRITE: 2,
  EXECUTE: 3,
};
```

Here, EXECUTE (`3`) is actually the combination of READ and WRITE.

Correct:

```javascript
const Permission = {
  READ: 1,
  WRITE: 2,
  EXECUTE: 4,
};
```

Each independent flag must have exactly one set bit.

### **C. The zero-flag problem**

```javascript
const NONE = 0;

console.log((0 & NONE) === NONE); // true
console.log((5 & NONE) === NONE); // true
```

The second result is also true, which means a generic all-flags check cannot distinguish an empty permission set from a nonempty one when the requested flag is zero.

Handle `NONE` separately, as in the improved `has()` implementation.

### **D. Bitwise operations with BigInt**

For more than 31 convenient positive flags, use `BigInt` consistently.

```javascript
const Permission = Object.freeze({
  READ: 1n << 0n,
  WRITE: 1n << 1n,
  EXECUTE: 1n << 2n,
  DELETE: 1n << 3n,
  SHARE: 1n << 4n,
});

let permissions = Permission.READ | Permission.WRITE;

permissions |= Permission.SHARE;

console.log(
  (permissions & Permission.SHARE) === Permission.SHARE
); // true
```

Do not mix `Number` and `BigInt` in bitwise operations:

```javascript
console.log(1n | 2); // TypeError
```

## **5. Real-world React scenario: User permissions**

**Scenario:** A dashboard displays different actions depending on the logged-in user's permissions.

```javascript
const Permission = Object.freeze({
  READ: 1,
  WRITE: 2,
  DELETE: 4,
  EXPORT: 8,
});

function UserActions({ permissions }) {
  const canRead =
    (permissions & Permission.READ) !== 0;

  const canWrite =
    (permissions & Permission.WRITE) !== 0;

  const canDelete =
    (permissions & Permission.DELETE) !== 0;

  return (
    <div>
      {canRead && <button>View</button>}
      {canWrite && <button>Edit</button>}
      {canDelete && <button>Delete</button>}
    </div>
  );
}

// User has READ and WRITE permissions.
const userPermissions =
  Permission.READ | Permission.WRITE;

// <UserActions permissions={userPermissions} />
```

This is useful for representing UI capabilities compactly.

**Security note:** Hiding a button in React is not authorization. The backend must independently validate permissions before allowing an operation.

## **6. Class enum vs frozen object vs TypeScript enum**

| Feature                  | Class-based enum      | Frozen object                        | TypeScript enum          |
| ------------------------ | --------------------- | ------------------------------------ | ------------------------ |
| Runtime object           | Yes                   | Yes                                  | Usually yes              |
| Immutable at runtime     | Can be frozen         | Can be frozen                        | Not automatically        |
| Auto-increment           | Custom implementation | Manual                               | Supported                |
| Iteration                | Custom iterator       | `Object.keys()` / `Object.entries()` | Requires filtering       |
| Reverse mapping          | Custom implementation | Custom implementation                | Numeric enums support it |
| Compile-time type safety | No                    | No, unless typed with TypeScript     | Yes                      |
| Runtime overhead         | Class and instance    | Small object                         | Depends on enum type     |

A TypeScript `const enum` is generally erased during compilation and its values are inlined, subject to compiler configuration and compatibility considerations.

## **7. When should you use bitwise flags?**

| Scenario                       | Recommended approach                                   |
| ------------------------------ | ------------------------------------------------------ |
| User permissions               | Bitwise flags                                          |
| Multiple feature options       | Bitwise flags                                          |
| Simple application statuses    | Frozen object with strings                             |
| Workflow states                | String constants or TypeScript enum                    |
| More than 31 independent flags | BigInt flags or a Set                                  |
| Complex permission rules       | Permission objects or a dedicated authorization system |

For example, a simple order status should generally use strings:

```javascript
const OrderStatus = Object.freeze({
  PENDING: "PENDING",
  PROCESSING: "PROCESSING",
  SHIPPED: "SHIPPED",
  DELIVERED: "DELIVERED",
});
```

An order normally has one current status, not multiple simultaneously active statuses. Bitwise flags are more appropriate when several independent conditions can be active together.

## **8. Senior JavaScript interview questions**

**Test your understanding**

10/10

1\. Why should enum flag values be powers of two?

Each power of two has exactly one bit set. This allows independent flags to be combined and checked without overlapping.

2\. What is the difference between OR and XOR?

OR sets a bit to 1 and leaves it set. XOR toggles the bit, switching 0 to 1 or 1 to 0.

3\. How do you check whether all permissions are present?

Use (mask & requiredFlags) === requiredFlags.

4\. How do you check whether at least one permission is present?

Use (mask & requestedFlags) !== 0, provided requestedFlags is not zero.

5\. Why does JavaScript have a 32-bit bitwise limitation?

Number bitwise operators convert operands to 32-bit integers. For convenient non-negative masks, positions 0 through 30 are commonly used.

6\. How can you support more than 31 convenient flags?

Use BigInt bitwise operators, or use a Set when readability and flexible collections are more important.

7\. Why is zero a special case in bitwise permission checks?

Every integer AND zero produces zero. Therefore, a normal all-flags check with a zero mask always succeeds.

8\. How do you revoke a permission without affecting other permissions?

Use mask & \~flag.

9\. What is the difference between an enum and a bitwise enum?

A conventional enum represents named values, often mutually exclusive. A bitwise enum represents independent flags that can be combined.

10\. Are frontend bitwise permissions sufficient for application security?

No. They can control UI visibility, but backend authorization must enforce access to protected resources and operations.

Hide all answers

## **9. Final interview takeaway**

Remember these four operations:

```javascript
const combined = READ | WRITE;       // Combine
const exists = (combined & READ) !== 0; // Check
const removed = combined & ~WRITE;   // Remove
const toggled = combined ^ EXECUTE;  // Toggle
```

**The key distinction:** Normal enums represent named values; bitwise enums represent combinations of independent flags. Use frozen objects for simple constants and bitwise masks when compactly storing multiple independent options.
