**Variable Shadowing** occurs when a variable declared in an inner scope (a block or function) has the same name as a variable in an outer scope.

The inner variable **shadows** (hides) the outer variable within that block. The JavaScript engine resolves the identifier to the closest declaration in the scope chain, rendering the outer variable inaccessible by that bare identifier.

---

### Basic Example: Block & Function Shadowing

```javascript
const name = "Global Alice";

function showUser() {
  const name = "Function Bob"; // Shadows outer `name`

  if (true) {
    const name = "Block Charlie"; // Shadows both function and global `name`
    console.log(name); // "Block Charlie" (Closest scope)
  }

  console.log(name); // "Function Bob"
}

showUser();
console.log(name); // "Global Alice"

```

---

### Valid vs. Illegal Shadowing

#### 1. Valid Shadowing Patterns

| Outer Scope     | Inner Scope      | Valid?    | Why                                                                 |
| --------------- | ---------------- | --------- | ------------------------------------------------------------------- |
| `var`           | `let` / `const`  | ✅ **Yes** | Block-scoped declaration is confined inside the block.              |
| `let` / `const` | `let` / `const`  | ✅ **Yes** | Inner block creates an isolated lexical scope.                      |
| `var`           | `var` (Function) | ✅ **Yes** | Inner `var` is bound to the child function's `VariableEnvironment`. |

```javascript
// Valid: let inside block shadows outer var
var status = "active";
{
  let status = "pending"; // ✅ OK: status is scoped to this block
  console.log(status);   // "pending"
}
console.log(status);     // "active"

```

---

#### 2. Illegal Shadowing (`var` crossing block boundaries)

You **cannot** shadow an outer `let` or `const` using a `var` within the same function boundary.

```javascript
let count = 10;

{
  var count = 20; 
  // ❌ SyntaxError: Identifier 'count' has already been declared
}

```

**Why this fails:** `var` does not respect block scopes `{}` and hoists directly to the enclosing function or global scope. Because `let count` already occupies that same function/global lexical environment, the hoisted `var count` causes a compile-time collision.

---

### Shadowing Function Parameters

Function arguments behave like `let` declarations initialized at the function head:

```javascript
function calculate(total) {
  if (true) {
    let total = 50; // ✅ Valid: Shadows the parameter inside the block
    console.log(total); // 50
  }

  console.log(total); // Prints argument passed to calculate()
}

calculate(100);

```

However, redeclaring a parameter using `let` or `const` at the top level of the function body produces an error:

```javascript
function greet(user) {
  let user = "Alice"; 
  // ❌ SyntaxError: Identifier 'user' has already been declared
}

```

---

### Scope Lookup Mechanism

When evaluating an identifier, the engine walks up the scope chain:

```
[ Current Block Scope ]  ──► Found? ──► Use value & STOP.
          │ (Not found)
          ▼
[ Enclosing Function Scope ] ──► Found? ──► Use value & STOP.
          │ (Not found)
          ▼
[ Global Environment Record ] ──► Found? ──► Use value.
                                  └─► Not found? ──► ReferenceError.

```

Shadowing simply means the lookup finds a match in an early step, so traversal never reaches the outer declarations.

# **JavaScript Variable Shadowing – Senior React Developer Interview Preparation**

**Variable shadowing** occurs when a variable declared in an inner scope has the same name as a variable in an outer scope.

JavaScript resolves the identifier using the nearest matching declaration in the scope chain. The inner variable hides the outer variable within its own scope.

This concept is important for senior React developers because it affects nested functions, callbacks, closures, event handlers, and debugging.

## **1. Basic variable shadowing**

```
const name = "Global Alice";

function showUser() {
  const name = "Function Bob";

  if (true) {
    const name = "Block Charlie";

    console.log(name); // Block Charlie
  }

  console.log(name); // Function Bob
}

showUser();

console.log(name); // Global Alice
```

**Explanation:**

- Global scope contains `Global Alice`.
- Function scope declares another `name`.
- Block scope declares another `name`.
- Each scope accesses its nearest declaration.

The outer variables are not deleted or modified. They are simply hidden by the inner declaration.

## **2. Valid vs. illegal shadowing**

This is one of the most frequently asked JavaScript interview topics.

### **Valid shadowing**

| Outer declaration    | Inner declaration    | Valid?                    |
| -------------------- | -------------------- | ------------------------- |
| `var`                | `let`                | Yes, in a nested block    |
| `var`                | `const`              | Yes, in a nested block    |
| `let`                | `let`                | Yes, in a nested block    |
| `const`              | `const`              | Yes, in a nested block    |
| Function parameter   | `let`                | Yes, in a nested block    |
| Outer function `var` | Inner function `var` | Yes, in a nested function |

Example:

```
var status = "Active";

{
  let status = "Pending";

  console.log(status); // Pending
}

console.log(status); // Active
```

The inner `let` belongs to a separate block scope, so there is no declaration conflict.

### **Illegal shadowing**

Illegal shadowing occurs when declarations conflict within the same applicable declaration environment.

```
let count = 10;

{
  var count = 20; // SyntaxError
}
```

**Why does this happen?**

- `let` creates a lexical binding.
- `var` is not block-scoped.
- The `var` declaration attempts to create a binding in the surrounding variable environment.
- That conflicts with the existing lexical declaration.

Another example:

```
function calculate() {
  let value = 100;

  var value = 200; // SyntaxError
}
```

Here, both declarations conflict within the same function environment.

Interview tip

`var` inside a nested block can still conflict with an outer `let` or `const` because `var` does not create a new block-scoped binding.

## **3. Shadowing function parameters**

Function parameters are bindings within the function's parameter environment.

You can shadow a parameter inside a nested block:

```
function calculate(total) {
  if (true) {
    let total = 50;

    console.log(total); // 50
  }

  console.log(total); // 100
}

calculate(100);
```

But redeclaring the parameter with `let` in the same function body is illegal:

```
function greet(user) {
  let user = "Alice"; // SyntaxError
}
```

The parameter already occupies the relevant function-body declaration environment.

## **4. Shadowing and the scope chain**

JavaScript resolves an identifier by looking from the current lexical environment outward.

**How variable lookup works**

**1. Current block scope**

`name = "Charlie"`

Found – use this value

**2. Enclosing function scope**

`name = "Bob"`

Not checked after the inner match is found.

**3. Global scope**

`name = "Alice"`

Not checked after the inner match is found.

If no matching identifier is found anywhere in the scope chain, JavaScript throws a `ReferenceError`.

## **5. Shadowing vs. overriding vs. reassignment**

These terms are often confused in interviews.

| Concept      | Meaning                                          | Example                                |
| ------------ | ------------------------------------------------ | -------------------------------------- |
| Shadowing    | Inner declaration hides outer declaration        | Same variable name in nested scopes    |
| Reassignment | Changes the value of an existing variable        | `count = 20`                           |
| Overriding   | Replaces inherited behavior, commonly in classes | Subclass method replaces parent method |

Example of reassignment:

```
let count = 10;

count = 20;

console.log(count); // 20
```

Example of shadowing:

```
let count = 10;

function display() {
  let count = 20;
  console.log(count); // 20
}

display();
console.log(count); // 10
```

## **6. Real-world React scenarios**

### **Scenario 1: Shadowing in a React component**

```
function UserProfile() {
  const user = "Admin";

  function displayUser() {
    const user = "Customer";

    console.log(user); // Customer
  }

  return (
    <div>
      <p>{user}</p>
      <button onClick={displayUser}>Display user</button>
    </div>
  );
}
```

**Explanation:**

The `user` variable inside `displayUser` shadows the component-level `user` variable. It does not modify the component-level value.

### **Scenario 2: Shadowing in array callbacks**

```
const users = [
  { name: "John" },
  { name: "David" }
];

const name = "Admin";

const userNames = users.map((user) => {
  const name = user.name;
  return name;
});

console.log(name); // Admin
console.log(userNames); // ["John", "David"]
```

The callback's `name` declaration shadows the outer `name` only within the callback.

### **Scenario 3: Shadowing and stale closures**

Consider this React example:

```
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    const count = 100;

    console.log(count); // 100
    console.log(count); // Still 100
  }

  return (
    <>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
      <button onClick={handleClick}>
        Display
      </button>
    </>
  );
}
```

The local `count` shadows the React state variable inside `handleClick`.

**Senior-level lesson:** Avoid reusing names for different concepts, especially React state variables and local callback variables. It makes debugging harder and can lead to developers misunderstanding which value a callback is accessing.

A clearer version:

```
function handleClick() {
  const temporaryCount = 100;

  console.log(temporaryCount);
  console.log(count);
}
```

## **7. Senior JavaScript interview questions and answers**

**Q1. What is variable shadowing?**

Variable shadowing occurs when an inner scope declares a variable with the same name as an outer-scope variable. The inner declaration takes precedence during identifier lookup.

**Q2. Can **`let`** shadow **`var`**?**

Yes. A `let` declaration inside a nested block can shadow an outer `var` declaration.

**Q3. Can **`var`** shadow an outer **`let`**?**

Not when its declaration would conflict with that lexical binding. Because `var` is function-scoped or global-scoped, it can produce a `SyntaxError`.

**Q4. Can function parameters be shadowed?**

Yes, inside a nested block. However, redeclaring a parameter using `let` or `const` in the same function body causes a syntax error.

**Q5. Does shadowing change the original variable?**

No. The outer variable remains unchanged. Shadowing only changes which binding is selected by identifier lookup.

**Q6. Is variable shadowing always bad?**

No. It is a valid JavaScript feature. However, excessive or confusing shadowing can reduce readability and make debugging difficult.

**Q7. What happens when a variable is shadowed inside a closure?**

The closure resolves the identifier using the lexical environment where the function was defined. An inner declaration can shadow an outer variable, and the closure retains access to the appropriate binding.

**Q8. Can a function declaration shadow a variable?**

Yes, depending on the declaration context and applicable redeclaration rules. Function declarations and lexical declarations have different conflict rules, so the exact scope matters.

**Q9. How does shadowing affect React hooks?**

Shadowing can make developers confuse component state with local variables or callback parameters. This can lead to incorrect assumptions about which state value an event handler uses.

**Q10. How can you prevent accidental shadowing in a large React application?**

Use meaningful names, follow ESLint rules such as `no-shadow`, keep scopes small, and avoid reusing state variable names for temporary values.

## **8. Practical coding challenges**

Try predicting the output before revealing the answer.

**Test your understanding**

5/5 revealed

**Challenge 1. What is the output?**

let value = 10;\
function test() {\
  let value = 20;\
  console.log(value);\
}\
test();\
console.log(value);

<details><summary>Show Answer</summary>


20, then 10. The function-local variable shadows the outer variable.

Hide answer

**Challenge 2. Is this valid or invalid?**

var price = 100;\
{\
  let price = 200;\
}\
console.log(price);

**Answer**

Valid. The inner let declaration has its own block scope. Output: 100.

Hide answer

**Challenge 3. Is this valid or invalid?**

let amount = 100;\
{\
  var amount = 200;\
}

**Answer**

Invalid. The var declaration conflicts with the existing lexical binding.

Hide answer

**Challenge 4. What is the output?**

const user = 'Admin';\
function display() {\
  console.log(user);\
  const user = 'Customer';\
}\
display();

**Answer**

ReferenceError. The inner user binding exists but is in its Temporal Dead Zone when the first console.log executes.

Hide answer

**Challenge 5. What is the output?**

const count = 10;\
function outer() {\
  const count = 20;\
  return function inner() {\
    console.log(count);\
  };\
}\
outer()();

**Answer**

20\. The returned function closes over the outer function's count binding.

Hide answer


</details>

## **9. Quick revision**

| Topic               | Key takeaway                                      |
| ------------------- | ------------------------------------------------- |
| Variable shadowing  | Inner variable hides outer variable               |
| Scope chain         | Nearest matching binding wins                     |
| Valid shadowing     | Separate nested lexical scopes                    |
| Illegal shadowing   | Conflicting lexical and `var` declarations        |
| Parameter shadowing | Allowed in nested blocks                          |
| TDZ                 | Accessing a lexical binding before initialization |
| React best practice | Use descriptive names to avoid confusion          |

**Interview closing statement:**

> Variable shadowing is a natural consequence of JavaScript's lexical scoping. It allows inner scopes to define their own variables without modifying outer variables. However, in large React applications, I avoid unnecessary shadowing because it can make state management, callbacks, and debugging difficult. I use meaningful variable names and ESLint's `no-shadow` rule to maintain code readability and consistency.
