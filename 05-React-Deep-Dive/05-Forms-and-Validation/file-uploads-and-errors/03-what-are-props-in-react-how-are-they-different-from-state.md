**Props** (short for "properties") and **State** are the two core data mechanisms in React that determine what a component renders. While both hold data that influences the UI, they have entirely different purposes and data-flow rules.

---

### What are Props?

Props are inputs you pass from a parent component down to a child component. They are **read-only (immutable)** from the perspective of the receiving component.

Think of props like function arguments: a parent component calls a child component and hands it a set of parameters to display.

```js
// Parent Component passes props
export default function App() {
  return <UserProfile username="Alice" role="Admin" />;
}

// Child Component receives props
function UserProfile({ username, role }) {
  // ❌ ERROR: You cannot modify props!
  // username = "Bob";

  return (
    <div>
      {username} is an {role}
    </div>
  );
}
```

---

### Props vs. State: The Key Differences

| Feature             | Props                                                                         | State                                                                                        |
| ------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| **Origin**          | Passed down from a **parent** component.                                      | Managed **internally** by the component itself.                                              |
| **Mutability**      | **Immutable** (Read-only). A child cannot change its own props.               | **Mutable** (Changeable) via state setter functions (e.g., `useState`).                      |
| **Primary Purpose** | To configure a child component from the outside and share data down the tree. | To handle internal data that changes over time (like form inputs, toggles, or fetched data). |
| **Analogy**         | Function arguments passed into a recipe.                                      | The changing ingredients inside the mixing bowl as you bake.                                 |

---

### How They Work Together

A common pattern in React is **lifting state up** or flowing data down:

1. The **parent** component holds the dynamic **state** (e.g., `const [count, setCount] = useState(0)`).
2. The parent passes that state down to a child component as a **prop** (e.g., `<CounterDisplay count="{count}"/>`).
3. The child component simply receives the prop and renders it. If the user interacts with the app, an action triggers a state change in the parent, which recalculates and passes new props down.

Based on the React documentation's guidelines for **"Choosing the state structure"**, writing clean state is about avoiding redundant data, preventing synchronization bugs, and structuring your state so it is impossible to enter invalid UI states.

Here is a detailed breakdown of the core principles from the docs, complete with code examples showing the **wrong way** vs. the **right way**.

---

## 1. Avoid Redundant State (Derived State)

**The Rule:** If you can compute a value from existing props or state during rendering, **do not put it into state**.

Putting derived data into state creates synchronization bugs because you now have to manually update two different pieces of state whenever data changes.

### ❌ The Wrong Way (Redundant State)

```js
import { useState } from "react";

export default function Form() {
  const [firstName, setFirstName] = useState("Jane");
  const [lastName, setLastName] = useState("Doe");

  // ❌ Redundant! Storing computed state in a separate variable using useEffect
  // or duplicate handlers is an anti-pattern.
  const [fullName, setFullName] = useState("Jane Doe");

  function handleFirstNameChange(e) {
    setFirstName(e.target.value);
    setFullName(e.target.value + " " + lastName); // Easy to forget or get out of sync
  }

  return <p>{fullName}</p>;
}
```

### ✅ The Right Way (Compute During Render)

Calculate `fullName` directly on the fly. It is always perfectly in sync and requires zero extra state hooks.

```js
import { useState } from "react";

export default function Form() {
  const [firstName, setFirstName] = useState("Jane");
  const [lastName, setLastName] = useState("Doe");

  // ✅ Computed during render. Always accurate!
  const fullName = `${firstName} ${lastName}`;

  return (
    <div>
      <input value={firstName} onChange={(e) => setFirstName(e.target.value)} />
      <input value={lastName} onChange={(e) => setLastName(e.target.value)} />
      <p>Full name: {fullName}</p>
    </div>
  );
}
```

---

## 2. Avoid Duplication in State

**The Rule:** If the exact same data is mirrored across multiple state variables, or inside an object _and_ an array, your state is duplicated.

### ❌ The Wrong Way (Duplicated Data)

Imagine a selection menu where clicking an item stores the _entire item object_ in state, but you also have a separate array of all items. If an item's details change elsewhere, your selected item becomes stale.

```js
export default function Menu() {
  const [items, setItems] = useState([
    { id: 1, name: "Burger" },
    { id: 2, name: "Pizza" },
  ]);

  // ❌ Duplicating data: storing the whole object instead of just the ID
  const [selectedItem, setSelectedItem] = useState({ id: 1, name: "Burger" });
}
```

### ✅ The Right Way (Store IDs, Not Objects)

Store only the unique identifier (`id`) in state, and look up the full item data from your master list when you need it.

```js
import { useState } from "react";

export default function Menu() {
  const [items, setItems] = useState([
    { id: 1, name: "Burger" },
    { id: 2, name: "Pizza" },
  ]);

  // ✅ Store only the ID. If the item updates, selectedId is never stale.
  const [selectedId, setSelectedId] = useState(1);

  const selectedItem = items.find((item) => item.id === selectedId);

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id} onClick={() => setSelectedId(item.id)}>
          {item.name} {item.id === selectedId && "(Selected)"}
        </li>
      ))}
    </ul>
  );
}
```

---

## 3. Avoid Deeply Nested State

**The Rule:** If your state is nested deeply inside multiple objects, it becomes rigid, hard to update immutably, and prone to mutation bugs. Flat data structures are much easier to manage.

### ❌ The Wrong Way (Deep Nesting)

Trying to update a deeply nested property requires tedious spread syntax (`...`) at every level.

```js
// Hard to update safely
const [travelPlan, setTravelPlan] = useState({
  id: 0,
  title: "(Root)",
  childPlaces: [
    {
      id: 1,
      title: "Planet Earth",
      childPlaces: [{ id: 2, title: "Americas" }],
    },
  ],
});
```

### ✅ The Right Way (Normalized State / Flat Tables)

Flatten your state structure by using IDs as keys pointing to flat records, similar to how a database stores relational data.

```js
// Flat and easy to look up and update by ID
const [places, setPlaces] = useState({
  0: { id: 0, title: "(Root)", childIds: [1] },
  1: { id: 1, title: "Planet Earth", childIds: [2] },
  2: { id: 2, title: "Americas", childIds: [] },
});
```

In React, setting state does not immediately change the variable in your current code snapshot. Instead, it **requests a render** and builds an internal **update queue**.

Understanding how React queues and batches these updates is crucial for avoiding bugs when a state change depends on a previous one.

---

## 1. The Core Concept: State as a Snapshot & Batching

When you call a state setter like `setNumber(number + 1)`, the `number` variable represents a fixed snapshot for that specific render.

React **batches** state updates, meaning it waits until all code in your event handler has finished running before it processes the queue and triggers a single re-render.

### The Trap: Why Multiple Direct Setters Fail

If you try to increment a number three times in a single click event using the direct value:

```javascript
const [number, setNumber] = useState(0);

function handleClick() {
  setNumber(number + 1); // setNumber(0 + 1)
  setNumber(number + 1); // setNumber(0 + 1)
  setNumber(number + 1); // setNumber(0 + 1)
}
```

**What happens under the hood:**

1. `number` is `0` throughout the entire event handler.
2. React adds three separate instructions to its queue: _"Replace state with `1`"_.
3. React batches them together, processes the queue, and finalizes the state at `1` instead of `3`.

---

## 2. The Solution: Passing an Updater Function

If you want to update the same state variable multiple times before the next render, you can pass an **updater function** (e.g., `n => n + 1`) to the state setter instead of a raw value.

```javascript
const [number, setNumber] = useState(0);

function handleClick() {
  setNumber((n) => n + 1); // Passes 0 -> returns 1
  setNumber((n) => n + 1); // Passes 1 -> returns 2
  setNumber((n) => n + 1); // Passes 2 -> returns 3
}
```

### How React Processes the Queue with Updaters

- **Step 1:** React adds the first function `n => n + 1` to its queue.
- **Step 2:** React adds the second function `n => n + 1` to its queue.
- **Step 3:** React adds the third function `n => n + 1` to its queue.
- **Step 4:** During the next render, React loops through the queue. It takes the previous state (`0`), passes it to the first updater (getting `1`), passes _that_ result to the second updater (getting `2`), and finally passes it to the third (getting `3`).

---

## 3. Mixing Values and Updaters

You can even mix regular values and updater functions in the same queue. React executes them sequentially:

```javascript
const [number, setNumber] = useState(0);

function handleClick() {
  setNumber(number + 5); // Replaces state with 5 (assuming initial is 0)
  setNumber((n) => n + 1); // Takes 5, adds 1 -> returns 6
  setNumber(42); // Replaces state outright with 42
}
```

In this scenario, React processes the queue step-by-step and ultimately sets the state to **`42`**.

Your notes cover much more than the basic **Props vs State** interview question. They also cover three important senior-level React concepts:

1. Props vs State and one-way data flow.
2. Choosing the right state structure.
3. State as a snapshot, batching, and updater queues.

The explanations are mostly correct. Below are some important refinements, practical examples, and interview-level details.

# **1. Props vs State in React**

The simplest way to explain the difference:

- **Props:** Data received from a parent component.
- **State:** Data managed by a component that can change over time.

| Feature      | Props                             | State                             |
| ------------ | --------------------------------- | --------------------------------- |
| Ownership    | Parent owns the passed value      | Component owns its state          |
| Modification | Read-only for receiving component | Updated through setter or reducer |
| Data flow    | Parent to child                   | Managed by the component          |
| Changes      | Parent can pass new props         | State setter requests an update   |
| Purpose      | Configure components              | Manage changing UI data           |
| Example      | `userName`, `role`, `products`    | `isOpen`, `count`, `formData`     |

### **Practical example**

Imagine an e-commerce application.

```typescript

import { useState } from "react";

function ProductPage() {
  const [quantity, setQuantity] = useState(1);

  return (
    <ProductDetails
      productName="Laptop"
      price={50000}
      quantity={quantity}
      onQuantityChange={setQuantity}
    />
  );
}

function ProductDetails({
  productName,
  price,
  quantity,
  onQuantityChange
}) {
  return (
    <div>
      <h2>{productName}</h2>
      <p>Price: {price}</p>
      <p>Quantity: {quantity}</p>

      <button
        onClick={() => onQuantityChange(q => q + 1)}
      >
        Add Quantity
      </button>
    </div>
  );
}

```

**What is happening?**

1. `ProductPage` owns the quantity state.
2. It passes quantity as a prop to `ProductDetails`.
3. It passes a callback as another prop.
4. The child invokes the callback to request an update.
5. The parent updates its state and passes the new quantity down.

This is called **one-way data flow**: data flows down, while events or callback requests flow up.

**Senior-level point:** Props are not necessarily static. They can change whenever the parent renders with new values. The receiving child must treat them as read-only.

# **2. Choosing the right state structure**

Your three principles are correct. Let's understand their practical significance.

## **A. Avoid redundant state**

If a value can be calculated from existing props or state, calculate it during rendering.

Avoid

```javascript
const [firstName, setFirstName] = useState("Jane");
const [lastName, setLastName] = useState("Doe");
const [fullName, setFullName] = useState("Jane Doe");
```

Prefer

```javascript
const [firstName, setFirstName] = useState("Jane");
const [lastName, setLastName] = useState("Doe");

const fullName = `${firstName} ${lastName}`;
```

Why?

- No synchronization problems.
- Fewer state variables.
- No unnecessary effect.
- Always reflects the latest values.

**Interview question: Should we use **`useMemo`** for **`fullName`**?**

Usually, no. Simple string concatenation is inexpensive. `useMemo` is useful when a calculation is genuinely expensive or when stable identity matters.

## **B. Avoid duplicated state**

Your selected item example is correct.

Instead of storing an entire selected object, store its ID and derive the object from the source list.

```javascript
const [items, setItems] = useState([
  { id: 1, name: "Burger" },
  { id: 2, name: "Pizza" },
]);

const [selectedId, setSelectedId] = useState(1);

const selectedItem = items.find((item) => item.id === selectedId);
```

This avoids keeping two separate copies of the same information.

**Real-world use case:** A product list where the user selects a product, then the product's price or description changes after an API update. Looking up by ID ensures the selected product reflects the latest list data.

## **C. Avoid deeply nested state**

Your normalized state example is a good approach for complex hierarchical data.

For example:

```javascript
const [places, setPlaces] = useState({
  0: {
    id: 0,
    title: "Root",
    childIds: [1],
  },
  1: {
    id: 1,
    title: "Earth",
    childIds: [2],
  },
  2: {
    id: 2,
    title: "Americas",
    childIds: [],
  },
});
```

Benefits:

- Easier updates by ID.
- Less deeply nested spread syntax.
- Reduced risk of accidental mutation.
- Easier relationships between records.

One qualification: normalization is not always necessary. For small, simple objects, ordinary nested state is perfectly reasonable.

# **3. State as a snapshot**

This is one of the most important React interview concepts.

React state is a **snapshot associated with a particular render**.

Consider:

```javascript
const [number, setNumber] = useState(0);

function handleClick() {
  setNumber(number + 1);
  setNumber(number + 1);
  setNumber(number + 1);
}
```

All three calls read the same `number` value from the current render.

If `number` is initially `0`, all three calls request that the state be replaced with `1`.

**How the queue is processed**

Initial state

**0**

setNumber(1)

Replace with 1

setNumber(1)

Replace with 1

setNumber(1)

Replace with 1

**Final state**

# **1**

## **Functional updater solution**

```javascript
function handleClick() {
  setNumber((n) => n + 1);
  setNumber((n) => n + 1);
  setNumber((n) => n + 1);
}
```

**Updater queue**

Initial

**0**

First updater

**0 + 1 = 1**

Second updater

**1 + 1 = 2**

Third updater

**2 + 1 = 3**

**Final state**

# **3**

The key difference:

- `setNumber(number + 1)` passes a replacement value.
- `setNumber(n => n + 1)` passes an updater function that calculates the next value from the previous queued value.

# **4. Mixing replacement values and updater functions**

Your mixed-update example is correct. This is a useful senior-level interview topic.

```javascript
const [number, setNumber] = useState(0);

function handleClick() {
  setNumber(number + 5);
  setNumber((n) => n + 1);
  setNumber(42);
}
```

React processes these updates in order:

| Step    | Operation         | Result |
| ------- | ----------------- | ------ |
| Initial | Initial state     | 0      |
| 1       | Replace with `5`  | 5      |
| 2       | `n => n + 1`      | 6      |
| 3       | Replace with `42` | 42     |

Final state: 42

The important rule is that a replacement value replaces the result accumulated so far, while an updater function receives that accumulated value.

# **5. What is batching in React?**

Batching means React groups multiple state updates together and processes them with fewer renders.

Example:

```javascript
function handleClick() {
  setFirstName("John");
  setLastName("Smith");
  setAge(30);
}
```

React generally batches these updates so the component doesn't need to render separately for every setter call.

### **React 18 and automatic batching**

With React 18's `createRoot` API, automatic batching also applies to updates inside:

- Promise callbacks
- `setTimeout`
- Native event handlers
- React event handlers

For example:

```javascript
setTimeout(() => {
  setCount((c) => c + 1);
  setLoading(false);
}, 1000);
```

These updates are normally batched together.

**Important:** Batching does not mean React combines all state variables into one state object. It means React groups updates into a render cycle where possible.

# **6. Important senior-level corrections**

There are a few details worth remembering from your notes.

| Your concept                            | More precise explanation                                                         |
| --------------------------------------- | -------------------------------------------------------------------------------- |
| State is mutable                        | State is treated as immutable. Update it through its setter or reducer.          |
| Props are immutable                     | A child must not mutate props, but the parent can pass new prop values.          |
| State setter updates state              | It requests an update; the current render's state variable remains unchanged.    |
| Multiple setters cause multiple renders | React batches many updates, but not necessarily every update in every situation. |
| Updater functions execute immediately   | React queues them and applies them during update processing.                     |
| Store computed values in state          | Prefer calculating derived values during rendering.                              |

One additional detail: updater functions should be pure. React Strict Mode may invoke them more than once in development to help detect accidental side effects.

Also, a small JSX correction in your notes:

```javascript
// Correct: pass a JavaScript expression
<CounterDisplay count={count} />

// This passes a string, not the count variable
<CounterDisplay count="{count}" />
```

# **7. Senior React interview questions**

Try answering these before revealing the answers.

**Test your understanding**

8/8

**Q1. Can a child component update its parent's state?**

Not directly. The parent can pass a callback prop, and the child can invoke that callback to request a parent state update.

**Q2. Can props change during a component's lifetime?**

Yes. Props are read-only to the receiving component, but the parent can pass new values during subsequent renders.

**Q3. Why should we avoid storing derived data in state?**

It creates duplicate information and synchronization problems. Calculate values from existing props or state during rendering.

**Q4. Why does calling setCount(count + 1) three times only increment once?**

All three calls use the same state snapshot. Each requests replacement with the same value.

**Q5. When should we use a functional state updater?**

When the next state depends on the previous state, particularly when multiple updates are queued or callbacks may have stale snapshots.

**Q6. Does React immediately update the state variable after calling a setter?**

No. The setter schedules an update. The variable in the current render remains the same snapshot.

**Q7. What is the difference between batching and functional updates?**

Batching groups updates to reduce rendering work. Functional updates calculate each next value from the previous queued value.

**Q8. Should we use useMemo for every derived value?**

No. Use it when a calculation is expensive or stable reference identity is useful. Simple calculations don't need it.

Reset

# **8. Interview-ready answer**

If the interviewer asks, **"What are props and state, and how are they different?"**, you can answer:

> Props and state are two important mechanisms for managing data in React.
>
> Props are read-only inputs passed from a parent component to a child component. They help with component configuration and data sharing.
>
> State is data managed by a component using hooks such as `useState` or `useReducer`. When state changes, React schedules a re-render.
>
> Props follow one-way data flow, while state manages changing UI information.
>
> In real-world applications, I also follow good state-management principles: avoid redundant state, avoid duplicated data, normalize complex state when appropriate, and use functional state updates when the next value depends on the previous value.

**My recommendation for senior interviews:** Be especially comfortable explaining the difference between props and state, lifting state up, derived state, state snapshots, automatic batching, and functional updates. Interviewers often use these concepts together in practical coding scenarios.
