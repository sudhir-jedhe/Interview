# How to display dynamic HTML data in React?

Here are the answers to the React-related questions you've listed:

### 1. **How to display dynamic HTML data in React?**

- You can display dynamic HTML data by using JSX. You can use curly braces `{}` to embed dynamic values inside JSX, which React will render.

```js
const MyComponent = () => {
  const name = "John Doe";
  return <div>Hello, {name}</div>;
};
```

### 2. **How do you send data from parent component to child component in React?**

- You pass data to a child component via **props**.

```js
const Parent = () => {
  const message = "Hello from Parent!";
  return <Child message={message} />;
};

const Child = ({ message }) => {
  return <div>{message}</div>;
};
```

### 3. **How to call a parent component method from child component in React?**

- You can pass a method from the parent component to the child via props and then call it in the child.

```js
const Parent = () => {
  const handleClick = () => {
    alert("Hello from Parent!");
  };
  return <Child onClick={handleClick} />;
};

const Child = ({ onClick }) => {
  return <button onClick={onClick}>Click Me</button>;
};
```

### 4. **How do you access the DOM element?**

- You can use `useRef` in functional components or `React.createRef()` in class components to access DOM elements.

```js
const MyComponent = () => {
  const inputRef = useRef(null);
  const handleFocus = () => {
    inputRef.current.focus();
  };

  return (
    <>
      <input ref={inputRef} />
      <button onClick={handleFocus}>Focus Input</button>
    </>
  );
};
```

### 5. **How to bind array/array of objects to dropdown in React?**

- Use `.map()` to render the array elements as `<option>` elements inside a `<select>` tag.

```js
const options = ["Option 1", "Option 2", "Option 3"];
const MyComponent = () => (
  <select>
    {options.map((option, index) => (
      <option key={index} value={option}>
        {option}
      </option>
    ))}
  </select>
);
```

### 6. **Create a lazy-loaded component in React?**

- You can use `React.lazy()` to dynamically import a component.

```js
const LazyComponent = React.lazy(() => import("./LazyComponent"));

const App = () => (
  <React.Suspense fallback={<div>Loading...</div>}>
    <LazyComponent />
  </React.Suspense>
);
```

### 7. **How to display data entered by the user in another textbox?**

- Use state to store the input and bind it to another input.

```js
const MyComponent = () => {
  const [inputValue, setInputValue] = useState("");

  return (
    <>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <input type="text" value={inputValue} readOnly />
    </>
  );
};
```

### 8. **How to loop array/array of objects in React?**

- Use `.map()` to loop over an array and render components or elements.

```js
const items = ["Apple", "Banana", "Orange"];
const MyComponent = () => (
  <ul>
    {items.map((item, index) => (
      <li key={index}>{item}</li>
    ))}
  </ul>
);
```

### 9. **How to conditionally render an element or text in React?**

- Use a conditional operator or `if` statement to conditionally render JSX.

```js
const MyComponent = () => {
  const isLoggedIn = true;
  return <div>{isLoggedIn ? "Welcome!" : "Please Log In"}</div>;
};
```

### 10. **How to change styles based on condition in React?**

- You can dynamically apply styles using the `style` attribute or conditional class names.

```js
const MyComponent = () => {
  const isActive = true;
  return <div style={{ color: isActive ? "green" : "red" }}>Hello</div>;
};
```

### 11. **How to show and hide data based on condition in React?**

- Use conditional rendering with an `if` statement or conditional operator.

```js
const MyComponent = () => {
  const showData = true;
  return <div>{showData ? "Data is visible" : "Data is hidden"}</div>;
};
```

### 12. **Bind array/array of objects to radio button in React?**

- Use `.map()` to render a list of radio buttons.

```js
const options = ["Option 1", "Option 2", "Option 3"];
const [selectedOption, setSelectedOption] = useState("");

return (
  <div>
    {options.map((option, index) => (
      <label key={index}>
        <input
          type="radio"
          value={option}
          checked={selectedOption === option}
          onChange={(e) => setSelectedOption(e.target.value)}
        />
        {option}
      </label>
    ))}
  </div>
);
```

### 13. **Display radio button data selected by user in another textbox?**

- Bind the radio button value to the state and reflect it in the textbox.

```js
const MyComponent = () => {
  const [selectedOption, setSelectedOption] = useState("");

  return (
    <>
      <div>
        <input
          type="radio"
          value="Option 1"
          checked={selectedOption === "Option 1"}
          onChange={(e) => setSelectedOption(e.target.value)}
        />
        Option 1
      </div>
      <input type="text" value={selectedOption} readOnly />
    </>
  );
};
```

### 14. **How to call a method when component is rendered for the first time in React?**

- Use the `useEffect` hook with an empty dependency array `[]`.

```js
useEffect(() => {
  console.log("Component mounted");
}, []);
```

### 15. **Display keys and values of objects in a loop in React?**

- Use `Object.entries()` to loop through an object's keys and values.

```js
const obj = { name: "John", age: 30, city: "New York" };
const MyComponent = () => (
  <ul>
    {Object.entries(obj).map(([key, value], index) => (
      <li key={index}>
        {key}: {value}
      </li>
    ))}
  </ul>
);
```

### 16. **How to rerender a component on value change in React?**

- By default, React will rerender a component when the state or props change.

```js
const MyComponent = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
};
```

### 17. **How to call a method on every rerender of a component?**

- Use `useEffect()` with no dependency array.

```js
useEffect(() => {
  console.log("Component rerendered");
});
```

### 18. **How to add data into `useState` array in functional component in React?**

- Use the spread operator to add new data to an array.

```js
const [items, setItems] = useState(["Apple", "Banana"]);

const addItem = () => {
  setItems([...items, "Orange"]);
};

return <button onClick={addItem}>Add Item</button>;
```

### 19. **Create a search textbox filter?**

- Filter items based on user input.

```js
const items = ["Apple", "Banana", "Orange"];
const [search, setSearch] = useState("");

const filteredItems = items.filter((item) =>
  item.toLowerCase().includes(search.toLowerCase()),
);

return (
  <>
    <input
      type="text"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
    <ul>
      {filteredItems.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  </>
);
```

### 20. **Create a counter component using `useState`?**

- Simple counter using `useState`.

```js
const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
    </>
  );
};
```

### 21. **Create a counter component using `useReducer`?**

- Counter using `useReducer`.

```js
jsx;
const initialState = { count: 0 };
const reducer = (state, action) => {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    default:
      return state;
  }
};

const Counter = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: "increment" })}>Increase</button>
      <button onClick={() => dispatch({ type: "decrement" })}>Decrease</button>
    </>
  );
};
```

### 22. **Change focus/enable/disable textbox in child component based on parent component button click?**

- Use `useRef` and pass the ref to the child component.

```js
const Parent = () => {
  const inputRef = useRef(null);

  const enableInput = () => {
    inputRef.current.disabled = false;
  };

  return (
    <>
      <Child inputRef={inputRef} />
      <button onClick={enableInput}>Enable Input</button>
    </>
  );
};

const Child = ({ inputRef }) => <input ref={inputRef} disabled />;
```

### 23. **How to perform debouncing?**

- Use `useEffect` and `setTimeout` for debouncing.

```js
const MyComponent = () => {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState(query);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <p>Debounced Query: {debouncedQuery}</p>
    </>
  );
};
```

### 24. **Create a component to fetch data from API?**

- Use `useEffect` and `fetch` to get data.

```js
const MyComponent = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("https://api.example.com/data")
      .then((response) => response.json())
      .then((data) => setData(data));
  }, []);

  return <div>{data ? JSON.stringify(data) : "Loading..."}</div>;
};
```

### 25. **Force a component to rerender without using `useState` in React?**

- You can force a rerender using `useReducer` with a dummy state.

```js
const [, forceRerender] = useReducer((x) => x + 1, 0);
```

### 26. **How to call a method immediately after state is updated or after component is rerendered?**

- Use `useEffect` with the state variable as a dependency.

```js
const MyComponent = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("State updated!");
  }, [count]);

  return <button onClick={() => setCount(count + 1)}>Increase</button>;
};
```

### 27. **How to display number of characters remaining functionality for `textarea` using `useRef`?**

- Use `useRef` to get the value of the `textarea` and calculate remaining characters.

```js
const MyComponent = () => {
  const textareaRef = useRef();
  const maxLength = 100;

  const handleChange = () => {
    const remaining = maxLength - textareaRef.current.value.length;
    console.log(`${remaining} characters remaining`);
  };

  return (
    <>
      <textarea
        ref={textareaRef}
        maxLength={maxLength}
        onChange={handleChange}
      />
      <div>
        {maxLength - textareaRef.current?.value?.length} characters remaining
      </div>
    </>
  );
};
```

### 28. **Given two dropdowns, select 2nd dropdown options based on value selected in one dropdown?**

- Use state to track the selected value and conditionally render the second dropdown.

```js
const countries = ["USA", "India"];
const states = {
  USA: ["California", "Texas"],
  India: ["Delhi", "Mumbai"],
};

const MyComponent = () => {
  const [country, setCountry] = useState("");
  const [state, setState] = useState("");

  return (
    <>
      <select onChange={(e) => setCountry(e.target.value)}>
        <option value="">Select Country</option>
        {countries.map((country) => (
          <option key={country} value={country}>
            {country}
          </option>
        ))}
      </select>
      <select onChange={(e) => setState(e.target.value)} disabled={!country}>
        <option value="">Select State</option>
        {states[country]?.map((state) => (
          <option key={state} value={state}>
            {state}
          </option>
        ))}
      </select>
    </>
  );
};
```

### 29. **Perform type checking using `prop-types`?**

- Use `prop-types` library to enforce types for props.

```bash
npm install prop-types
```

```js
import PropTypes from "prop-types";

const MyComponent = ({ name, age }) => {
  return (
    <div>
      {name} is {age} years old
    </div>
  );
};

MyComponent.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.number.isRequired,
};
```

### 30. **Share data between components using Context API?**

- Use `React.createContext` to share data.

```js
const MyContext = React.createContext();

const Parent = () => {
  return (
    <MyContext.Provider value="Hello from Context">
      <Child />
    </MyContext.Provider>
  );
};

const Child = () => {
  const value = useContext(MyContext);
  return <div>{value}</div>;
};
```

### 31. **Give an example of optimization using `useMemo`?**

- `useMemo` is used to memoize expensive calculations.

```js
const MyComponent = () => {
  const [count, setCount] = useState(0);

  const expensiveCalculation = useMemo(() => {
    console.log("Expensive calculation");
    return count * 2;
  }, [count]);

  return (
    <>
      <p>Result: {expensiveCalculation}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </>
  );
};
```

### 32. **Give an example of optimization using `useCallback` in React?**

- `useCallback` memoizes a callback function.

```js
const MyComponent = () => {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return <button onClick={increment}>Increase</button>;
};
```

### 33. **Create an error boundary component in React?**

- Error boundaries are implemented using `componentDidCatch` in class components.

```js
class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.log(error, info);
  }

  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong</h1>;
    }
    return this.props.children;
  }
}

const MyComponent = () => {
  throw new Error("Test Error");
  return <div>MyComponent</div>;
};

const App = () => (
  <ErrorBoundary>
    <MyComponent />
  </ErrorBoundary>
);
```

### 34. **How to display dropdown value selected by user in another textbox?**

- Bind the dropdown value to state and show it in a textbox.

```js
const MyComponent = () => {
  const [selectedOption, setSelectedOption] = useState("");

  return (
    <>
      <select
        value={selectedOption}
        onChange={(e) => setSelectedOption(e.target.value)}
      >
        <option value="">Select</option>
        <option value="Option 1">Option 1</option>
        <option value="Option 2">Option 2</option>
      </select>
      <input type="text" value={selectedOption} readOnly />
    </>
  );
};
```

### 35. **Create a pure component?**

- Pure components only rerender when props or state change.

```js
class MyComponent extends React.PureComponent {
  render() {
    return <div>Pure Component</div>;
  }
}
```

### 36. **Create a controlled and uncontrolled component in React?**

- **Controlled**: Managed by React state.
- **Uncontrolled**: Managed by the DOM using `ref`.

```js
// Controlled component
const ControlledInput = () => {
  const [value, setValue] = useState("");
  return <input value={value} onChange={(e) => setValue(e.target.value)} />;
};

// Uncontrolled component
const UncontrolledInput = () => {
  const inputRef = useRef();
  return <input ref={inputRef} />;
};
```

### 37. **Create a custom hook using React?**

- Custom hooks allow you to reuse stateful logic.

```js
function useCounter() {
  const [count, setCount] = useState(0);
  const increment = () => setCount(count + 1);
  return { count, increment };
}

const MyComponent = () => {
  const { count, increment } = useCounter();
  return <button onClick={increment}>Count: {count}</button>;
};
```

### 38. \*\*Create a popup using portal in React

?\*\*

- React `Portal` is used to render children into a DOM node outside the parent component.

```js
import ReactDOM from "react-dom";

const Popup = () => {
  return ReactDOM.createPortal(
    <div className="popup">This is a Popup!</div>,
    document.getElementById("popup-root"),
  );
};

const App = () => (
  <>
    <Popup />
  </>
);
```

### 39. **Which lifecycle hooks in class component are replaced with `useEffect` in functional components?**

- `componentDidMount`, `componentDidUpdate`, `componentWillUnmount` are replaced by `useEffect`.

### 40. **Create a pagination component?**

- Implement pagination with button clicks to change the page.

```js
const Pagination = ({ totalPages, currentPage, onPageChange }) => {
  return (
    <div>
      {Array.from({ length: totalPages }).map((_, index) => (
        <button
          key={index}
          onClick={() => onPageChange(index + 1)}
          disabled={currentPage === index + 1}
        >
          {index + 1}
        </button>
      ))}
    </div>
  );
};
```

### 41. **How do you safeguard your application?**

- Some strategies include:
  - Input validation.
  - Error boundaries.
  - Authentication and authorization.
  - Dependency management and updates.

This is an excellent, comprehensive list of fundamental React interview questions and code snippets! It covers almost every core concept needed for React front-end interviews—from basic JSX and props to advanced hooks, portals, performance optimization, and error handling.

To make this collection even more robust, here are a few **important corrections, optimizations, and best practices** for some of the snippets above that interviewers often look out for:

---

### **Key Improvements & Best Practices**

#### **1. Question 1 (Display Dynamic HTML / DangerouslySetInnerHTML)**

- **Note:** Standard JSX `{name}` renders plain text/strings. If an interviewer asks how to render raw, dynamic **HTML strings** (e.g., HTML from a CMS or API like `"<h1>Title</h1>"`), you must use `dangerouslySetInnerHTML`:

```js
const RawHtmlComponent = ({ htmlString }) => {
  return <div dangerouslySetInnerHTML={{ __html: htmlString }} />;
};
```

#### **2. Question 5, 8, & 12 (Using `key={index}` in Lists)**

- **Best Practice:** Using `index` as a key can cause rendering bugs and state issues if items are added, removed, or reordered. It’s always best to use a unique ID (e.g., `item.id`):

```js
// Recommended when possible
{
  items.map((item) => <li key={item.id}>{item.name}</li>);
}
```

#### **3. Question 21 (`useReducer` Hook Syntax Correction)**

- In your example, the `useReducer` import was slightly misformatted inside the snippet. Here is the clean version:

```js
import React, { useReducer } from "react";

const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    default:
      return state;
  }
}

const Counter = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: "increment" })}>+</button>
      <button onClick={() => dispatch({ type: "decrement" })}>-</button>
    </div>
  );
};
```

#### **4. Question 22 (Ref Forwarding to Child Components)**

- Standard DOM `ref` passing across custom components often uses `React.forwardRef` (or direct prop passing in React 19+). Here is the standard `forwardRef` pattern:

```js
import React, { useRef, forwardRef } from "react";

const Child = forwardRef((props, ref) => (
  <input ref={ref} disabled placeholder="I am child input" />
));

const Parent = () => {
  const inputRef = useRef(null);

  const enableInput = () => {
    if (inputRef.current) {
      inputRef.current.disabled = false;
      inputRef.current.focus();
    }
  };

  return (
    <div>
      <Child ref={inputRef} />
      <button onClick={enableInput}>Enable & Focus Input</button>
    </div>
  );
};
```

#### **5. Question 27 (Character Count using Controlled State vs. Ref)**

- Reading `.current.value` during render inside JSX (`maxLength - textareaRef.current?.value?.length`) doesn't always trigger a re-render automatically unless state changes. The cleanest way is using state:

```js
const CharCounter = () => {
  const [text, setText] = useState("");
  const maxLength = 100;

  return (
    <div>
      <textarea
        maxLength={maxLength}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p>{maxLength - text.length} characters remaining</p>
    </div>
  );
};
```

#### **6. Question 38 (React Portal Guard)**

- Always verify that `document.getElementById('popup-root')` exists before calling `createPortal`, or append it dynamically to avoid `null` target element errors:

```js
import ReactDOM from "react-dom";

const Popup = ({ children }) => {
  const portalRoot = document.getElementById("popup-root") || document.body;
  return ReactDOM.createPortal(
    <div className="popup-modal">{children}</div>,
    portalRoot,
  );
};
```

---

### **Summary Table of React Lifecycle vs. `useEffect` Equivalent**

For **Question 39**, here is a quick cheat sheet for interviews:

| Class Lifecycle Method  | Functional `useEffect` Equivalent                         |
| ----------------------- | --------------------------------------------------------- |
| `componentDidMount`     | `useEffect(() => { ... }, [])`                            |
| `componentDidUpdate`    | `useEffect(() => { ... }, [dependency1, dependency2])`    |
| `componentWillUnmount`  | `useEffect(() => { return () => { /* cleanup */ } }, [])` |
| `shouldComponentUpdate` | Handled by `React.memo()` or `useMemo()`                  |
