# How to display dynamic HTML data in React?

Let’s go through each of the points and explain them with examples in React.

### 1. **How to display dynamic HTML data in React?**

In React, you can display dynamic HTML data using JSX, which is a syntax extension for JavaScript. To display dynamic content, you use `{}` curly braces to insert expressions or variables inside JSX.

```js
function App() {
  const message = "Hello, React!";
  return <h1>{message}</h1>;
}
```

### 2. **How do you send data from a parent component to a child component in React?**

In React, data is passed from a parent to a child component using **props**.

```js
function ParentComponent() {
  const message = "Hello from Parent!";
  return <ChildComponent message={message} />;
}

function ChildComponent(props) {
  return <h2>{props.message}</h2>;
}
```

### 3. **How to call a parent component method from a child component in React?**

To call a parent method from a child, you need to pass the method as a prop to the child component.

```js
function ParentComponent() {
  const parentMethod = () => {
    console.log("Parent method called");
  };

  return <ChildComponent callParent={parentMethod} />;
}

function ChildComponent({ callParent }) {
  return <button onClick={callParent}>Call Parent Method</button>;
}
```

### 4. **How do you access the DOM element?**

You can access a DOM element directly using **React Refs**.

```js
import React, { useRef } from "react";

function App() {
  const inputRef = useRef();

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <div>
      <input ref={inputRef} type="text" />
      <button onClick={focusInput}>Focus the input</button>
    </div>
  );
}
```

### 5. **How to bind an array/array of objects to a dropdown in React?**

You can bind an array of objects to a `<select>` element by mapping over the array and creating `<option>` elements.

```js
function App() {
  const options = ["Apple", "Banana", "Orange"];

  return (
    <select>
      {options.map((option, index) => (
        <option key={index} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}
```

### 6. **Create a lazy-loaded component in React.**

React provides **React.lazy** to load components lazily. You can use it with `Suspense` to show a loading state.

```js
import React, { Suspense, lazy } from "react";

const LazyComponent = lazy(() => import("./LazyComponent"));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LazyComponent />
    </Suspense>
  );
}
```

### 7. **How to display data entered by the user in another textbox?**

You can bind the value of the input field to the state and reflect changes in another textbox.

```js
import React, { useState } from "react";

function App() {
  const [inputValue, setInputValue] = useState("");

  return (
    <div>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <input type="text" value={inputValue} readOnly />
    </div>
  );
}
```

### 8. **How to loop through an array/array of objects in React?**

You can loop through an array using `map()`.

```js
function App() {
  const users = [{ name: "Alice" }, { name: "Bob" }];

  return (
    <div>
      {users.map((user, index) => (
        <p key={index}>{user.name}</p>
      ))}
    </div>
  );
}
```

### 9. **How to conditionally render an element or text in React?**

Use JavaScript conditional expressions inside JSX.

```js
function App() {
  const isLoggedIn = true;

  return (
    <div>{isLoggedIn ? <h1>Welcome, User!</h1> : <h1>Please log in</h1>}</div>
  );
}
```

### 10. **How to change styles based on conditions in React?**

You can dynamically apply styles using JavaScript expressions in JSX.

```js
function App() {
  const isActive = true;

  const styles = {
    backgroundColor: isActive ? "green" : "red",
    color: "white",
  };

  return (
    <div style={styles}>This is a {isActive ? "Active" : "Inactive"} box.</div>
  );
}
```

### 11. **How to show and hide data based on conditions in React?**

You can conditionally render elements using **`if` statements** or ternary operators.

```js
function App() {
  const showData = true;

  return <div>{showData && <h1>This is visible!</h1>}</div>;
}
```

### 12. **Bind an array/array of objects to radio buttons in React.**

You can map over an array and render radio buttons based on data.

```js
function App() {
  const options = ["Option 1", "Option 2", "Option 3"];

  return (
    <div>
      {options.map((option, index) => (
        <label key={index}>
          <input type="radio" name="options" value={option} /> {option}
        </label>
      ))}
    </div>
  );
}
```

### 13. **Display radio button data selected by the user in another textbox.**

You can manage the selected value in state and bind it to an input.

```js
import React, { useState } from "react";

function App() {
  const [selectedOption, setSelectedOption] = useState("");

  return (
    <div>
      <label>
        <input
          type="radio"
          name="option"
          value="Option 1"
          onChange={(e) => setSelectedOption(e.target.value)}
        />
        Option 1
      </label>
      <label>
        <input
          type="radio"
          name="option"
          value="Option 2"
          onChange={(e) => setSelectedOption(e.target.value)}
        />
        Option 2
      </label>

      <input type="text" value={selectedOption} readOnly />
    </div>
  );
}
```

### 14. **How to call a method when a component is rendered for the first time in React?**

Use `useEffect` with an empty dependency array to call a method only once on the initial render.

```js
import React, { useEffect } from "react";

function App() {
  useEffect(() => {
    console.log("Component rendered for the first time");
  }, []);

  return <div>Welcome</div>;
}
```

### 15. **Display keys and values of objects in a loop in React.**

You can loop through the keys and values of an object using `Object.entries()`.

```js
function App() {
  const user = { name: "Alice", age: 25 };

  return (
    <div>
      {Object.entries(user).map(([key, value]) => (
        <p key={key}>
          {key}: {value}
        </p>
      ))}
    </div>
  );
}
```

### 16. **How to rerender a component on value change in React?**

You can trigger re-renders by using the **state** in a functional component.

```js
import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <p>Count: {count}</p>
    </div>
  );
}
```

### 17. **How to call a method on every rerender of a component?**

Use `useEffect` with no dependency array to call a method on every render.

```js
import React, { useEffect } from "react";

function App() {
  useEffect(() => {
    console.log("Component rerendered");
  });

  return <div>Welcome</div>;
}
```

### 18. **How to add data into a useState array in a functional component in React?**

Use the spread operator to add data to an array state.

```js
import React, { useState } from "react";

function App() {
  const [items, setItems] = useState([]);

  const addItem = () => {
    setItems([...items, "New Item"]);
  };

  return (
    <div>
      <button onClick={addItem}>Add Item</button>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
```

### 19. **Create a search textbox filter.**

You can filter items based on user input.

```js
import React, { useState } from "react";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const items = ["Apple", "Banana", "Orange", "Grapes"];

  return (
    <div>
      <input
        type="text"
        placeholder="Search"
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <ul>
        {items
          .filter((item) =>
            item.toLowerCase().includes(searchTerm.toLowerCase()),
          )
          .map((item, index) => (
            <li key={index}>{item}</li>
          ))}
      </ul>
    </div>
  );
}
```

### 20. **Create a counter component using useState.**

You can build a simple counter using the `useState` hook.

```js
import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
    </div>
  );
}
```

---

This should help you get started with various tasks and functionalities in

React! Let me know if you need more details or any clarifications.
