# GreatFrontEnd 283 Quiz Questions — Batch 8 (Questions 141–160)

This file covers quiz questions **141 to 160** with detailed explanations, comparisons, and code examples.

## 141. Explain the different ways the `this` keyword can be bound

**Meta:** Closure, JavaScript · Easy

### Answer & Detail

In JavaScript, `this` is bound in five main ways (listed from highest to lowest precedence for regular functions):

1. **`new` Binding:** Calling a function with `new` creates a fresh object and binds `this` to it.
2. **Explicit Binding:** Using `.call(obj)`, `.apply(obj)`, or `.bind(obj)` manually sets `this`.
3. **Implicit Binding:** Calling a method via an object (`obj.method()`) binds `this` to `obj`.
4. **Default Binding:** A standalone call (`fn()`) binds `this` to `undefined` in strict mode, or the global object (`window`/`globalThis`) in non-strict mode.
5. **Lexical Binding (Arrow Functions):** Arrow functions do not have their own `this`; they permanently inherit `this` from their enclosing lexical scope.

### Example

```javascript
function show() { return this?.name; }
const obj = { name: 'Ada', show };

obj.show();                  // 'Ada' (implicit)
show.call({ name: 'Grace' }); // 'Grace' (explicit)
const arrow = () => this;    // lexical
```

## 142. Explain the event phases in a browser

**Meta:** Browser, JavaScript · Easy

### Answer & Detail

When a DOM event fires, it travels through **three phases** (DOM Event Flow):

1. **Capturing Phase (top-down):** Travels from `window` → `document` → `html` → `body` → parent down to the target element.
2. **Target Phase:** The event reaches the actual `event.target` element.
3. **Bubbling Phase (bottom-up):** Propagates back up from the target element through its ancestors to `window`.

By default, `addEventListener` listens during the **bubbling** phase. Pass `{ capture: true }` to listen during the capturing phase.

### Example

```javascript
el.addEventListener('click', handler, { capture: true }); // Capturing
el.addEventListener('click', handler);                    // Bubbling (default)
```

## 143. Explain the Observer pattern and its use cases

**Meta:** JavaScript · Easy

### Answer & Detail

The **Observer pattern** defines a one-to-many dependency where a **Subject** maintains a list of **Observers** (subscribers) and automatically notifies them whenever its state changes.

**Common use cases:**
* DOM event listeners (`addEventListener`).
* Custom `EventEmitter` / pub-sub systems.
* Reactive state management (Redux store subscriptions, RxJS Observables, MobX).

### Example

```javascript
class Subject {
  constructor() { this.observers = []; }
  subscribe(fn) { this.observers.push(fn); }
  notify(data) { this.observers.forEach((fn) => fn(data)); }
}
```

## 144. How can closures be used to create private variables?

**Meta:** Closure, JavaScript · Easy

### Answer & Detail

Because variables declared inside a function are not accessible from outside, returning an object of inner functions (methods) lets you expose controlled access to those variables while keeping them **completely private**.

### Example

```javascript
function createBankAccount(initialBalance) {
  let balance = initialBalance; // Private via closure
  return {
    deposit(amount) { balance += amount; },
    getBalance() { return balance; },
  };
}

const acct = createBankAccount(100);
acct.deposit(50);
console.log(acct.getBalance()); // 150
console.log(acct.balance);      // undefined
```

## 145. How can you avoid problems related to hoisting?

**Meta:** JavaScript · Easy

### Answer & Detail

1. **Prefer `const` and `let` over `var`** so variables are block-scoped and throw explicit errors in the TDZ rather than silently returning `undefined`.
2. **Declare variables and functions at the top** of their scope before using them.
3. **Enable ESLint rules** (such as `no-use-before-define`).
4. **Use `'use strict';`** (or ES modules, which are strict by default).

## 146. How can you create custom error objects?

**Meta:** JavaScript · Easy

### Answer & Detail

Extend the built-in `Error` class, call `super(message)`, and set `this.name` to your custom error class name. You can also attach extra domain-specific fields (like HTTP status codes).

### Example

```javascript
class HttpError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = 'HttpError';
    this.statusCode = statusCode;
  }
}

throw new HttpError('Not Found', 404);
```

## 147. How can you implement secure authentication and authorization in JavaScript applications?

**Meta:** JavaScript, Security · Easy

### Answer & Detail

* **Use HTTPS everywhere** to encrypt credentials and tokens in transit.
* **Store session tokens in `HttpOnly`, `Secure`, `SameSite` cookies** rather than `localStorage` (to protect against XSS token theft).
* **Use short-lived access tokens + refresh tokens** (e.g., OAuth 2.0 / OIDC / JWT).
* **Always enforce authorization on the server**—client-side route guards are only for UX.
* **Hash passwords on the server** using strong algorithms (`bcrypt`, `Argon2`) and never store secrets in frontend code.

## 148. How can you optimize DOM manipulation for better performance?

**Meta:** Web APIs, JavaScript, Performance · Easy

### Answer & Detail

1. **Batch DOM updates** using `DocumentFragment` or building HTML strings before inserting once.
2. **Cache DOM queries** instead of repeatedly calling `querySelector` inside loops.
3. **Avoid layout thrashing:** Separate DOM *reads* (`offsetHeight`, `getBoundingClientRect`) from DOM *writes* (`style.height`).
4. **Use CSS classes** instead of changing multiple inline styles one by one.
5. **Use Event Delegation** to attach fewer listeners.
6. **Virtualize long lists** (render only visible rows in the viewport).

### Example

```javascript
const frag = document.createDocumentFragment();
items.forEach((text) => {
  const li = document.createElement('li');
  li.textContent = text;
  frag.appendChild(li);
});
list.appendChild(frag); // Single DOM insertion
```

## 149. How can you optimize network requests for better performance?

**Meta:** JavaScript, Networking, Performance · Easy

### Answer & Detail

1. **Caching:** Leverage HTTP caching headers (`Cache-Control`, `ETag`) and client-side caching (TanStack Query, SWR).
2. **Debouncing / Throttling:** Prevent firing requests on every keystroke or scroll tick.
3. **Request deduplication & parallelization:** Use `Promise.all()` for independent requests to avoid waterfalls.
4. **Pagination / Infinite scroll:** Fetch only the data needed for the current view.
5. **Compression & Payload trimming:** Use gzip/Brotli and request only required fields.
6. **Abort stale requests** using `AbortController`.

## 150. How can you prevent clickjacking attacks?

**Meta:** JavaScript, Security · Easy

### Answer & Detail

**Clickjacking** tricks users into clicking invisible or disguised elements by embedding your site inside a malicious `<iframe>`.

**Mitigations:**
1. **CSP `frame-ancestors` header (recommended):**
   ```http
   Content-Security-Policy: frame-ancestors 'none';
   ```
2. **`X-Frame-Options` header:**
   ```http
   X-Frame-Options: DENY
   ```
3. **`SameSite` cookies** to limit authenticated actions inside third-party frames.

## 151. How can you prevent SQL injection vulnerabilities in JavaScript applications?

**Meta:** JavaScript, Security · Easy

### Answer & Detail

1. **Use parameterized queries (prepared statements)** so user input is always treated as *data*, never executable SQL.
2. **Use an ORM / Query Builder** (Prisma, Drizzle, TypeORM, Knex) that parameterizes queries automatically.
3. **Validate and sanitize inputs** on the server (type, length, allowlists).
4. **Apply least-privilege database permissions.**

### Example

```javascript
// Bad (vulnerable to SQL injection)
db.query(`SELECT * FROM users WHERE email = '${email}'`);

// Good (parameterized)
db.query('SELECT * FROM users WHERE email = $1', [email]);
```

## 152. How can you test asynchronous code in JavaScript?

**Meta:** Async, JavaScript, Testing · Easy

### Answer & Detail

In modern test runners (Jest, Vitest), use **`async`/`await`**, return the Promise, or use `.resolves` / `.rejects` matchers. For timers (`setTimeout`/`setInterval`), use **fake timers** (`vi.useFakeTimers()` / `jest.useFakeTimers()`).

### Example

```javascript
test('fetches user data', async () => {
  const user = await fetchUser(1);
  expect(user.name).toBe('Ada');
});

test('rejects on invalid id', async () => {
  await expect(fetchUser(-1)).rejects.toThrow('Invalid ID');
});
```

## 153. How do currying and partial application differ from each other?

**Meta:** Closure, JavaScript · Easy

### Answer & Detail

* **Currying:** Transforms a function of arity `n` (`f(a, b, c)`) into a chain of **unary** (single-argument) functions: `f(a)(b)(c)`.
* **Partial Application:** Pre-fills **some** arguments of a function (`f(a, b, c)`) and returns a new function taking the **remaining** arguments (`g(b, c)`), which does not have to be unary.

## 154. How do `<iframe>` on a page communicate?

**Meta:** Web APIs, JavaScript, HTML · Easy

### Answer & Detail

Use the **`window.postMessage()`** API to safely pass messages between a parent page and an `<iframe>`—even across different origins.

Always **specify `targetOrigin`** when sending and **validate `event.origin`** when receiving messages.

### Example

```javascript
// Sender (parent)
iframe.contentWindow.postMessage({ type: 'PING' }, 'https://child.example.com');

// Receiver (iframe)
window.addEventListener('message', (event) => {
  if (event.origin !== 'https://parent.example.com') return;
  console.log('Message:', event.data);
});
```

## 155. How do `Set`s and `Map`s handle equality checks for objects?

**Meta:** JavaScript · Easy

### Answer & Detail

`Set` and `Map` use the **SameValueZero** algorithm:
* **Primitives:** Compared by value (`NaN` equals `NaN`, `+0` equals `-0`).
* **Objects, arrays, and functions:** Compared by **reference identity**, *not* by deep content equality. Two distinct `{ a: 1 }` objects are treated as different entries.

### Example

```javascript
const set = new Set();
set.add({ a: 1 });
set.has({ a: 1 }); // false (different object reference!)
```

## 156. How do you access the index of an element in an array during iteration?

**Meta:** JavaScript · Easy

### Answer & Detail

* **`for` loop:** `for (let i = 0; i < arr.length; i++)`
* **Array methods:** The second callback parameter: `arr.forEach((item, index) => ...)`, `.map((item, index) => ...)`.
* **`for...of` with `.entries()`:** `for (const [index, item] of arr.entries())`.

## 157. How do you add, remove, and modify HTML elements using JavaScript?

**Meta:** Web APIs, JavaScript, HTML · Easy

### Answer & Detail

* **Create:** `document.createElement('div')`
* **Add:** `parent.append(el)`, `parent.appendChild(el)`, `parent.prepend(el)`
* **Modify:** `el.textContent = '...'`, `el.setAttribute('class', 'box')`, `el.classList.add('active')`
* **Remove:** `el.remove()` or `parent.removeChild(el)`

## 158. How do you add, remove, and update elements in an array?

**Meta:** JavaScript · Easy

### Answer & Detail

* **Add:** `push()` (end), `unshift()` (start), `splice(i, 0, item)` (middle), or immutable `[...arr, item]`.
* **Remove:** `pop()` (end), `shift()` (start), `splice(i, 1)` (middle), or immutable `arr.filter(...)`.
* **Update:** `arr[i] = newVal`, or immutable `arr.map((v, idx) => idx === i ? newVal : v)` / `arr.with(i, newVal)`.

## 159. How do you check if an object has a specific property?

**Meta:** JavaScript · Easy

### Answer & Detail

1. **`Object.hasOwn(obj, 'key')` (recommended):** Checks only the object's **own** properties (ignores prototype chain).
2. **`obj.hasOwnProperty('key')`:** Older equivalent (can fail on `Object.create(null)` objects).
3. **`'key' in obj`:** Checks both **own and inherited** prototype properties.

## 160. How do you check the data type of a variable?

**Meta:** JavaScript · Easy

### Answer & Detail

* **`typeof x`:** Best for primitives (`'string'`, `'number'`, `'boolean'`, `'undefined'`, `'symbol'`, `'bigint'`, `'function'`). *Quirk:* `typeof null === 'object'`.
* **`Array.isArray(x)`:** Reliably checks for arrays.
* **`x instanceof Class`:** Checks if an object is an instance of a constructor/class.
* **`Object.prototype.toString.call(x)`:** Returns exact internal tag (e.g., `'[object Date]'`, `'[object Null]'`).
