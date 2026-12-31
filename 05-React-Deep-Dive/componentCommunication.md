***componentCommunication.md***

In React, data normally flows from Parent → Child using props. To send data from a Child → Parent, you pass a callback function from the parent to the child, and the child calls that function with the data.

A recent React bootcamp discussion in your enterprise content specifically mentions component communication patterns such as parent-to-child and child-to-parent communication.

```js
Method 1: Parent Callback Function (Most Common)
Parent Component
import { useState } from "react";
import Child from "./Child";

function Parent() {

const [message, setMessage] =
useState("");

const handleDataFromChild = (
childData
) => {

    setMessage(childData);

};

return (

<div>

      <h2>
        Parent:
        {message}
      </h2>

      <Child
        sendData={
          handleDataFromChild
        }
      />

    </div>

);
}

export default Parent;

// Child Component
function Child({ sendData }) {

const handleClick = () => {

    sendData(
      "Hello from Child"
    );

};

return (
<button
      onClick={handleClick}
    >
Send Data
</button>
);
}

export default Child;

```

Flow
Parent
↓
Pass Callback
↓
Child
↓
Calls Callback
↓
Parent Receives Data

Example: Input Box

A common interview question.

```js
// Parent
function Parent() {
  const [name, setName] = useState("");

  return (
    <>
      <h3>
        Name:
        {name}
      </h3>

      <Child onNameChange={setName} />
    </>
  );
}

// Child
function Child({ onNameChange }) {
  return <input onChange={(e) => onNameChange(e.target.value)} />;
}
```

Typing:

Sudhir

Updates the parent state.

Method 2: Child Sends Object
// Child

```js
sendData({
  id: 1,
  name: "Sudhir",
  role: "Lead",
});

// Parent
const handleData = (user) => {
  console.log(user.name);
};
```

Output:

Sudhir

Method 3: Child Sends Form Data
// Child

```js
function Child({ onSubmit }) {
  const [email, setEmail] = useState("");

  const submit = () => {
    onSubmit({
      email,
    });
  };

  return (
    <>
      <input value={email} onChange={(e) => setEmail(e.target.value)} />

      <button onClick={submit}>Submit</button>
    </>
  );
}

// Parent
const handleSubmit = (data) => {
  console.log(data);
};
```

Output:

{
email: "<sudhir@test.com>"
}

Method 4: Child Triggering Parent Action
// Parent

```js
function Parent() {
  const openModal = () => {
    console.log("Modal Opened");
  };

  return <Child onOpenModal={openModal} />;
}

// Child
function Child({ onOpenModal }) {
  return <button onClick={onOpenModal}>Open</button>;
}
```

Method 5: Multiple Children Update Parent
Parent
├── ChildA
└── ChildB

Both update shared parent state.

```js
const updateCount =
(value) => {

    setCount(
      prev => prev + value
    );

};

Child A:

updateCount(1);

Child B:

updateCount(5);

```

Interview Answer

React follows unidirectional data flow, meaning data flows from parent to child through props. To pass data from a child to a parent, we pass a callback function from the parent as a prop. The child invokes that callback and sends data back to the parent. This pattern is often called lifting state up because the parent owns the state while the child notifies the parent about changes.

Short Example
// Parent
<Child onSave={handleSave} />

// Child
onSave("data from child");

This is the most common and recommended approach in React interviews and production applications.

A React bootcamp recording in your enterprise content discusses parent-to-child communication, child-to-parent communication, and using props to pass data between components. It also references prop drilling when props are passed through multiple component levels.

1. Passing Data from Parent to Child (Props)

Props are the standard mechanism for sending data from a parent component to a child component.

Parent Component

```js
import Child from "./Child";

function Parent() {

const user = {
id: 1,
name: "Sudhir",
role: "Project Lead"
};

return (

<div>
<h2>Parent Component</h2>

      <Child user={user} />
    </div>

);
}

export default Parent;

// Child Component
function Child({ user }) {

return (

<div>
<h3>Child Component</h3>

      <p>Name: {user.name}</p>
      <p>Role: {user.role}</p>
    </div>

);
}

export default Child;

```

Data Flow
Parent
|
| props
↓
Child

React follows a unidirectional data flow model where the parent passes data down through props.

1. What is Lifting State Up?

Lifting State Up means moving state to the nearest common parent when multiple child components need to share or update the same data.

Problem
Parent
├── ChildA
└── ChildB

Both children need access to the same value.

❌ Avoid keeping separate state in both children.

✅ Move the state to the parent.

```js
Before (Wrong)
function ChildA() {
const [count] = useState(0);
}

function ChildB() {
const [count] = useState(0);
}

States are independent.

After (Lift State Up)
Parent
import { useState } from "react";
import ChildA from "./ChildA";
import ChildB from "./ChildB";

function Parent() {

const [count, setCount] =
useState(0);

return (
<>
<ChildA
        count={count}
        setCount={setCount}
      />

      <ChildB
        count={count}
      />
    </>

);
}

ChildA
function ChildA({
count,
setCount
}) {

return (
<button
onClick={() =>
setCount(
count + 1
)
} >
Increment
</button>
);
}

ChildB
function ChildB({ count }) {

return (

<h3>
Count:
{count}
</h3>
);
}

```

Data Flow
Parent (Owns State)
|
├── ChildA (Updates State)
|
└── ChildB (Reads State)

This is called lifting state up because the shared state is moved to the nearest common parent.

1. Callback Props Example

Callback props are the most common way to send data from a child back to a parent.

// Parent Component

```js
import { useState } from "react";
import Child from "./Child";

function Parent() {

const [message, setMessage] =
useState("");

const handleMessage =
(data) => {

      setMessage(data);
    };

return (
<>

<h2>
Message:
{message}
</h2>

      <Child
        onSendMessage={
          handleMessage
        }
      />
    </>

);
}

export default Parent;

// Child Component
function Child({
onSendMessage
}) {

const sendData = () => {

    onSendMessage(
      "Hello from Child"
    );

};

return (
<button
      onClick={sendData}
    >
Send Data
</button>
);
}

export default Child;

```

Flow
Parent
|
| callback prop
↓
Child
|
| invoke callback
↓
Parent receives data

This pattern is commonly used for child-to-parent communication and component interaction.

Real Interview Example – Search Box
Parent

```js
function Parent() {
  const [searchText, setSearchText] = useState("");

  return (
    <>
      <Search onSearch={setSearchText} />

      <ProductList searchText={searchText} />
    </>
  );
}

// Child;
function Search({ onSearch }) {
  return (
    <input placeholder="Search" onChange={(e) => onSearch(e.target.value)} />
  );
}
```

This is a practical example of lifting state up and using callback props together.

Senior React Interview Answer

React uses props to pass data from parent to child. To pass data from child to parent, we use callback props, where the parent passes a function and the child invokes it with data. When multiple components need access to the same state, we lift the state up to their nearest common parent, making the parent the single source of truth and passing data/actions via props.

# **React Component Communication – Senior-Level Review**

Your notes cover the **three most important React communication patterns**:

1. Parent → Child using props.
2. Child → Parent using callback props.
3. Sibling ↔ Sibling using shared state in their nearest common parent.

The concepts are correct. However, there are a few improvements that will make the notes more accurate and production-ready.

## **1. Parent-to-child communication**

The parent passes data through props. The child receives the data and renders it.

```javascript
function Parent() {
  const user = {
    id: 1,
    name: "Alex",
    role: "Developer",
  };

  return <Child user={user} />;
}

function Child({ user }) {
  return (
    <div>
      <h3>{user.name}</h3>
      <p>{user.role}</p>
    </div>
  );
}
```

**Important:** Props are read-only. A child should not directly modify an object received through props.

## **2. Child-to-parent communication**

Your callback approach is correct.

```javascript
import { useState } from "react";

function Parent() {
  const [message, setMessage] = useState("");

  const handleMessage = (data) => {
    setMessage(data);
  };

  return (
    <>
      <h3>{message}</h3>
      <Child onSendMessage={handleMessage} />
    </>
  );
}

function Child({ onSendMessage }) {
  return (
    <button
      onClick={() => onSendMessage("Hello from Child")}
    >
      Send Message
    </button>
  );
}
```

**Execution flow:**

1. Parent creates the callback.
2. Parent passes it to Child as a prop.
3. Child invokes the callback.
4. Parent receives the data.
5. Parent updates its state.
6. React renders the updated UI.

Remember: the child is not directly changing the parent's state. It is requesting a state update through the parent's callback.

## **3. Lifting state up**

This is particularly important when two sibling components need the same data.

**Component relationship**

**Parent**

Owns shared count state

**Child A**

Updates count

**Child B**

Displays count

Improved implementation:

```javascript
function Parent() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount((prev) => prev + 1);
  };

  return (
    <>
      <ChildA onIncrement={increment} />
      <ChildB count={count} />
    </>
  );
}

function ChildA({ onIncrement }) {
  return <button onClick={onIncrement}>Increment</button>;
}

function ChildB({ count }) {
  return <h3>Count: {count}</h3>;
}
```

Notice the use of a functional state updater:

```javascript
setCount((prev) => prev + 1);
```

This is safer when multiple updates are queued because it calculates from the latest pending state.

## **4. Important distinction: callback props vs passing setters**

Both approaches work:

```javascript
<Child setCount={setCount} />
```

And:

```javascript
<Child onIncrement={increment} />
```

However, they have different responsibilities.

| Passing setter                           | Passing callback                         |
| ---------------------------------------- | ---------------------------------------- |
| Child can directly request state changes | Parent controls the available action     |
| More flexible                            | More explicit API                        |
| Can expose implementation details        | Hides parent state implementation        |
| Useful for simple reusable components    | Often better for reusable component APIs |

**Senior recommendation:** Prefer meaningful callbacks such as `onSave`, `onDelete`, `onIncrement`, and `onSearch` when designing reusable components.

## **5. Component communication patterns**

| Communication                        | Recommended approach               |
| ------------------------------------ | ---------------------------------- |
| Parent → Child                       | Props                              |
| Child → Parent                       | Callback props                     |
| Sibling → Sibling                    | Lift state to common parent        |
| Deeply nested components             | Context API                        |
| Application-wide complex state       | Redux Toolkit, Zustand, etc.       |
| Server data shared across components | TanStack Query, RTK Query          |
| Imperative parent-child interaction  | `useRef` and `useImperativeHandle` |

### **6. Additional senior-level pattern: useImperativeHandle**

Sometimes a parent needs to invoke a specific action inside a child, such as focusing an input or resetting a form.

```javascript
import {
  forwardRef,
  useImperativeHandle,
  useRef,
} from "react";

const Child = forwardRef(function Child(props, ref) {
  const inputRef = useRef(null);

  useImperativeHandle(ref, () => ({
    focusInput() {
      inputRef.current?.focus();
    },
  }));

  return <input ref={inputRef} />;
});

function Parent() {
  const childRef = useRef(null);

  return (
    <>
      <Child ref={childRef} />

      <button onClick={() => childRef.current?.focusInput()}>
        Focus Child Input
      </button>
    </>
  );
}
```

Use this sparingly. Prefer props and callbacks for normal data flow; use imperative handles when an actual imperative operation is needed.

## **7. Senior React interview scenarios**

These are useful follow-up questions for your component communication topic.

1. Two sibling components need to update and display the same data. How would you design the communication?
2. A child component needs to update parent state without receiving the entire setter function. What would you do?
3. A deeply nested child needs data from a top-level component. When would you use Context instead of prop drilling?
4. A parent passes a callback to a `React.memo` child. Why might the child still re-render?
5. How would you prevent unnecessary renders when multiple children share state?
6. When would you use `useImperativeHandle` instead of callback props?
7. What happens if the parent updates a prop while the child maintains a separate copy in its local state?
8. How would you communicate between components that are not related in the component tree?
9. When should Redux or Zustand be preferred over Context?
10. Why should a child not mutate an object received through props?

## **8. Interview-ready answer**

> React follows unidirectional data flow. Parent components pass data to children through props. For child-to-parent communication, the parent passes callback functions as props, and the child invokes those callbacks with the required data.
>
> When multiple sibling components need to share the same state, we lift the state to their nearest common parent. The parent becomes the single source of truth and distributes data and actions through props.
>
> For deeply nested communication, we can use Context API, and for complex application-wide state, we can use Redux Toolkit or Zustand. For server state, tools like TanStack Query are useful.

**Most important senior-level takeaway:** Choose the communication pattern based on state ownership, component relationships, reuse, and rendering requirements—not simply based on how to pass data between two components.

# **Senior React Interview: Component Communication – 10 Scenario-Based Answers**

## **1. Two sibling components need to update and display the same data. How would you design the communication?**

**Answer: Lift state up to their nearest common parent.**

The parent owns the shared state and passes:

- Data to the component that displays it.
- A callback to the component that updates it.

```javascript
import { useState } from "react";

function Parent() {
  const [count, setCount] = useState(0);

  const incrementCount = () => {
    setCount((prev) => prev + 1);
  };

  return (
    <>
      <CounterButton onIncrement={incrementCount} />
      <CounterDisplay count={count} />
    </>
  );
}

function CounterButton({ onIncrement }) {
  return <button onClick={onIncrement}>Increment</button>;
}

function CounterDisplay({ count }) {
  return <h2>Count: {count}</h2>;
}
```

**Real-world example:** An e-commerce application has:

- `ProductList` to add products.
- `CartSummary` to display the cart total.

The cart state can live in their common parent or a shared cart store.

**Senior consideration:** If many unrelated components need the same state, consider Context or a state-management library instead of passing props through many levels.

## **2. A child component needs to update parent state without receiving the entire setter function. What would you do?**

**Answer: Pass a specific callback instead of exposing the state setter.**

This creates a clear component API and keeps the parent's state implementation private.

```javascript
function Parent() {
  const [user, setUser] = useState({
    name: "Alex",
    role: "Developer",
  });

  const updateUserName = (newName) => {
    setUser((prev) => ({
      ...prev,
      name: newName,
    }));
  };

  return <Child onNameChange={updateUserName} />;
}

function Child({ onNameChange }) {
  return (
    <button onClick={() => onNameChange("John")}>
      Update Name
    </button>
  );
}
```

Benefits:

- Encapsulation.
- Clear component responsibilities.
- Parent controls how state changes.
- Easier validation and business-rule enforcement.

**Interview point:** Prefer semantic callbacks such as `onSave`, `onDelete`, and `onNameChange` over exposing setters when designing reusable components.

## **3. A deeply nested child needs data from a top-level component. When would you use Context instead of prop drilling?**

**Answer: Use Context when many components across different nesting levels need the same shared data.**

Example: Theme management.

Without Context:

```plaintext
App
 └── Dashboard
      └── Sidebar
           └── Navigation
                └── ThemeButton
```

You would need to pass `theme` through components that don't actually use it.

With Context:

```javascript
import { createContext, useContext, useState } from "react";

const ThemeContext = createContext(null);

function App() {
  const [theme, setTheme] = useState("light");

  const value = { theme, setTheme };

  return (
    <ThemeContext.Provider value={value}>
      <Dashboard />
    </ThemeContext.Provider>
  );
}

function ThemeButton() {
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={() =>
        setTheme((prev) =>
          prev === "light" ? "dark" : "light"
        )
      }
    >
      Current theme: {theme}
    </button>
  );
}
```

**Use Context for:**

- Theme.
- Authentication/user information.
- Locale and language.
- Shared application configuration.

**Avoid Context when:**

- Only one or two nearby components need the data.
- State changes extremely frequently and many consumers subscribe to it.
- The data is primarily server state better managed by a query library.

Context is a dependency-sharing mechanism, not automatically a complete state-management solution.

## **4. A parent passes a callback to a&#x20;**`React.memo`**&#x20;child. Why might the child still re-render?**

**Answer: Because&#x20;**`React.memo`**&#x20;performs shallow prop comparison by default.**

If the parent creates a new function on every render, the callback reference changes.

Problem:

```javascript
const Child = React.memo(function Child({ onClick }) {
  console.log("Child rendered");

  return <button onClick={onClick}>Click</button>;
});

function Parent() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    console.log("Clicked");
  };

  return (
    <>
      <button onClick={() => setCount((prev) => prev + 1)}>
        Parent: {count}
      </button>

      <Child onClick={handleClick} />
    </>
  );
}
```

Every parent render creates a new `handleClick` function.

Solution:

```javascript
function Parent() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Clicked");
  }, []);

  return <Child onClick={handleClick} />;
}
```

Other reasons a memoized child can render again:

1. Its primitive or object props change.
2. Its own state changes.
3. A Context value it consumes changes.
4. Its parent changes the component's key or type, causing a new instance.

**Important:** `useCallback` should be used when function identity matters, not automatically for every function.

## **5. How would you prevent unnecessary renders when multiple children share state?**

**Answer: Optimize state ownership and subscriptions before adding memoization everywhere.**

Consider a dashboard containing:

- UserProfile
- NotificationPanel
- ShoppingCart
- ProductList

If all these components consume one large Context, updating the cart may cause other Context consumers to render unnecessarily.

Recommended approaches:

**1. Keep state close to where it is needed.**

Don't place every piece of state in the application root.

**2. Split Context by responsibility.**

```javascript
const UserContext = createContext(null);
const CartContext = createContext(null);
const ThemeContext = createContext(null);
```

**3. Memoize expensive child components.**

```javascript
const ProductList = React.memo(function ProductList({ products }) {
  return products.map((product) => (
    <div key={product.id}>{product.name}</div>
  ));
});
```

**4. Use stable callbacks and derived values where useful.**

```javascript
const handleAddToCart = useCallback((product) => {
  setCart((prev) => [...prev, product]);
}, []);
```

**5. Consider selector-based state management.**

Libraries such as Zustand or Redux Toolkit with appropriate selectors can allow components to subscribe to specific slices of state.

**Senior consideration:** `React.memo` does not prevent updates caused by a component's own state or consumed Context. Always profile before optimizing.

## **6. When would you use&#x20;**`useImperativeHandle`**&#x20;instead of callback props?**

**Answer: Use&#x20;**`useImperativeHandle`**&#x20;when a parent needs to trigger a specific imperative operation inside a child.**

Examples:

- Focus an input.
- Reset a form.
- Start or stop a media player.
- Scroll a child container.

Example:

```javascript
import {
  forwardRef,
  useImperativeHandle,
  useRef,
} from "react";

const Child = forwardRef(function Child(props, ref) {
  const inputRef = useRef(null);

  useImperativeHandle(ref, () => ({
    focus() {
      inputRef.current?.focus();
    },

    clear() {
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    },
  }));

  return <input ref={inputRef} />;
});

function Parent() {
  const childRef = useRef(null);

  return (
    <>
      <Child ref={childRef} />

      <button onClick={() => childRef.current?.focus()}>
        Focus
      </button>

      <button onClick={() => childRef.current?.clear()}>
        Clear
      </button>
    </>
  );
}
```

| Callback props                 | useImperativeHandle               |
| ------------------------------ | --------------------------------- |
| Declarative communication      | Imperative communication          |
| Child reports events/data      | Parent invokes child methods      |
| Example: `onSave(data)`        | Example: `ref.current.focus()`    |
| Preferred for normal data flow | Useful for DOM-related operations |

**Interview point:** Don't expose the entire child implementation. Expose only the imperative methods the parent actually needs.

## **7. What happens if the parent updates a prop while the child maintains a separate copy in its local state?**

**Answer: The child’s local state does not automatically update when the prop changes.**

Example:

```javascript
function Child({ name }) {
  const [localName, setLocalName] = useState(name);

  return (
    <input
      value={localName}
      onChange={(e) => setLocalName(e.target.value)}
    />
  );
}
```

Suppose:

1. Parent initially sends `name = "Alex"`.
2. Child initializes `localName = "Alex"`.
3. Parent updates `name = "John"`.
4. Child receives the new prop, but `localName` remains `"Alex"`.

This can create stale or inconsistent UI.

**Solution A: Don't duplicate state unnecessarily.**

```javascript
function Child({ name }) {
  return <h3>{name}</h3>;
}
```

**Solution B: Synchronize local state intentionally.**

```javascript
function Child({ name }) {
  const [localName, setLocalName] = useState(name);

  useEffect(() => {
    setLocalName(name);
  }, [name]);

  return (
    <input
      value={localName}
      onChange={(e) => setLocalName(e.target.value)}
    />
  );
}
```

Be careful: this synchronization can overwrite an unsaved user edit when the parent changes the prop.

**Solution C: Reset the component using a key.**

```javascript
<Child key={user.id} name={user.name} />
```

When the user ID changes, React treats it as a different component identity and resets its local state.

**Senior recommendation:** Decide whether the value is parent-controlled, child-owned draft state, or derived data. Don't copy props into state without a clear reason.

## **8. How would you communicate between components that are not related in the component tree?**

**Answer: Choose based on the scope and lifetime of the communication.**

Consider a notification component and a navigation component that are far apart in the component tree.

Possible approaches:

| Approach                | Best use                                             |
| ----------------------- | ---------------------------------------------------- |
| Context API             | Shared state within a subtree                        |
| Redux Toolkit           | Complex application-wide state                       |
| Zustand                 | Lightweight shared client state                      |
| External event emitter  | Loosely coupled event notifications                  |
| Server events/WebSocket | Communication involving backend or real-time updates |

Example using Zustand:

```javascript
import { create } from "zustand";

const useNotificationStore = create((set) => ({
  message: "",

  setMessage: (message) => set({ message }),
}));

function NotificationButton() {
  const setMessage = useNotificationStore(
    (state) => state.setMessage
  );

  return (
    <button onClick={() => setMessage("New notification")}>
      Notify
    </button>
  );
}

function NotificationDisplay() {
  const message = useNotificationStore(
    (state) => state.message
  );

  return <h3>{message}</h3>;
}
```

Both components access the same store without passing props through their ancestors.

**Senior consideration:** Avoid introducing a global event bus for ordinary state. It can make data flow harder to trace, test, and debug.

## **9. When should Redux or Zustand be preferred over Context?**

**Answer: Context is useful for dependency sharing and relatively simple shared state. Redux or Zustand becomes useful when application state has more complex update and subscription requirements.**

| Requirement                | Context                  | Redux Toolkit       | Zustand             |
| -------------------------- | ------------------------ | ------------------- | ------------------- |
| Simple theme state         | Excellent                | Usually unnecessary | Usually unnecessary |
| Authentication UI state    | Good                     | Good                | Good                |
| Complex business workflows | Possible                 | Excellent           | Good                |
| Selective subscriptions    | Limited built-in support | Selectors           | Selectors           |
| Middleware ecosystem       | Limited                  | Extensive           | Available           |
| DevTools                   | Basic                    | Excellent           | Available           |
| Boilerplate                | Low                      | Moderate            | Low                 |

**Example:**

An enterprise financial dashboard might have:

- User preferences.
- Portfolio filters.
- Transaction selection.
- Dashboard widgets.
- Complex workflow state.

Redux Toolkit can help centralize transitions, use selectors, support middleware, and make state changes easier to debug.

Zustand is useful when you want a lightweight store with selector-based subscriptions.

**Important distinction:** Don't use Redux or Zustand just because an application has many components. Consider state complexity, ownership, update frequency, debugging needs, and team conventions.

For server data such as transactions fetched from APIs, consider TanStack Query or RTK Query rather than treating every API response as ordinary client state.

## **10. Why should a child not mutate an object received through props?**

**Answer: Props are read-only. Mutating an object passed by the parent can create unpredictable behavior and break React's rendering assumptions.**

Problem:

```javascript
function Child({ user }) {
  const updateName = () => {
    user.name = "John"; // Avoid mutation
  };

  return <button onClick={updateName}>Update</button>;
}
```

Why is this problematic?

1. The parent owns the original object.
2. The child changes the shared object directly.
3. The parent's state setter is not called.
4. React may not detect the intended state change.
5. Other components can observe inconsistent data.

Correct approach:

```javascript
function Parent() {
  const [user, setUser] = useState({
    name: "Alex",
    role: "Developer",
  });

  const updateName = () => {
    setUser((prev) => ({
      ...prev,
      name: "John",
    }));
  };

  return <Child user={user} onUpdate={updateName} />;
}

function Child({ user, onUpdate }) {
  return (
    <>
      <h3>{user.name}</h3>
      <button onClick={onUpdate}>Update Name</button>
    </>
  );
}
```

This creates a new object instead of modifying the existing one.

**Senior consideration:** For nested objects, use immutable updates at the relevant levels or a tool such as Immer. A shallow copy alone does not protect nested objects from mutation.

## **Final interview revision**

| Question                       | Main concept                               |
| ------------------------------ | ------------------------------------------ |
| 1. Sibling communication       | Lifting state up                           |
| 2. Avoid passing setter        | Callback props and encapsulation           |
| 3. Deeply nested communication | Context API                                |
| 4. React.memo still renders    | Shallow comparison and reference identity  |
| 5. Prevent unnecessary renders | State colocation, split Context, selectors |
| 6. Imperative child methods    | useImperativeHandle                        |
| 7. Prop changes vs local state | State synchronization                      |
| 8. Unrelated components        | Shared store or Context                    |
| 9. Redux vs Zustand vs Context | State complexity and subscriptions         |
| 10. Props mutation             | Immutability and one-way data flow         |

## **Three especially important senior-level distinctions**

1. **State ownership:** The component that owns the state should control how it changes.
2. **Rendering optimization:** A component re-render does not necessarily mean its DOM changes.
3. **Communication architecture:** Use props for local relationships, Context for shared subtree dependencies, and external stores when application-wide state complexity justifies them.

These three principles can help you answer many component communication questions beyond these ten.
