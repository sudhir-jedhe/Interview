# What is React component

A **React component** is an independent, reusable piece of UI that encapsulates structure (HTML/JSX), style, and logic (JavaScript). Javascript function that retun JSX Markup. In React, an entire application is built like a tree of nested components.
React component names must always start with a capital letter, while HTML tags must be lowercase
---

## Core Types of Components

* **Function Components (Modern Standard):** Plain JavaScript functions that accept `props` (inputs) and return JSX (UI markup). They use React Hooks (like `useState`, `useEffect`) to manage state and side effects.
* **Class Components (Legacy):** ES6 classes extending `React.Component` with a `render()` method. Largely superseded by function components with hooks.

---

### Basic Example

```jsx
// A reusable Button component
function ActionButton({ label, onClick }) {
  return (
    <button onClick={onClick} className="btn-primary">
      {label}
    </button>
  );
}

// Parent component using ActionButton
function App() {
  const handleClick = () => alert("Clicked!");

  return (
    <div>
      <h1>Welcome</h1>
      <ActionButton label="Click Me" onClick={handleClick} />
    </div>
  );
}

```

---

### Key Characteristics

* **Reusability:** Write once and render multiple times with different data.
* **Props (Inputs):** Read-only data passed from parent components to customize behavior and appearance.
* **State (Internal Memory):** Private, dynamic data managed inside the component that triggers a re-render when updated.
* **Composability:** Complex interfaces are created by assembling smaller, simpler components together.

Your explanation is correct and provides a good foundation. For a **Senior React Developer interview**, I would make a few improvements, particularly around component types, props, state, and how React renders components.

# **1. What is a React component?**

A **React component is a reusable, independent piece of UI that describes what should appear on the screen.**

A component is commonly a JavaScript function that accepts inputs called `props` and returns React elements using JSX.

A React application is built by combining multiple components into a component tree.

For example:

**App**

**Header**

**Dashboard**

**UserProfile**

**Statistics**

**Footer**

Example of a React component hierarchy.

# **2. Types of React components**

There are two traditional types:

### **A. Functional components**

Modern standard for React development.

```javascript
function Welcome(props) {
  return <h1>Welcome {props.name}</h1>;
}

export default Welcome;
```

Using destructuring:

```javascript
function Welcome({ name }) {
  return <h1>Welcome {name}</h1>;
}
```

Functional components can use Hooks such as:

* `useState` – manage component state.
* `useEffect` – synchronize with external systems.
* `useRef` – maintain mutable values or access DOM elements.
* `useMemo` – cache calculated values.
* `useCallback` – cache function definitions.

### **B. Class components**

Traditional component approach using ES6 classes.

```javascript
import React, { Component } from "react";

class Welcome extends Component {
  render() {
    return <h1>Welcome {this.props.name}</h1>;
  }
}

export default Welcome;
```

Class components use lifecycle methods such as:

* `componentDidMount()`
* `componentDidUpdate()`
* `componentWillUnmount()`

They are still supported, but functional components with Hooks are generally preferred for new development.

# **3. Important characteristics**

| Characteristic           | Explanation                                              |
| ------------------------ | -------------------------------------------------------- |
| Reusability              | Reuse the same component with different props.           |
| Props                    | Inputs received from parent components.                  |
| State                    | Component-managed data that can trigger rendering.       |
| Composition              | Build complex UI from smaller components.                |
| Lifecycle                | Component mounting, updating and unmounting.             |
| Unidirectional data flow | Data generally flows from parent to child through props. |

# **4. Real-world example: E-commerce application**

Imagine building an e-commerce product listing page.

**Product listing**

[AI Product Image Generator — Free Photo Maker | ListIQ](https://images.openai.com/static-rsc-4/xMU35Tb8p_mbsuK6vf5p7pnOVMX3xfQ3aDwDNwaNopys-4BXqqrvDHLupv09fcB5aLRIEcdLkw4H36K0p_xRmg0fS0mKLCtl_o6d8H966Lh9agXRZJwfeR-X03cFaZGhGHipFqaEuSYfddNVpgBo0uR7HCcKtMxPmILDn0na564?purpose=inline)

**Wireless Headphones**

₹2,499

In stock

[Series 9 1.1 Remastered Smartwatch with HD Display | Zone Alpha](https://images.openai.com/static-rsc-4/hdTaXTCaj714DYEMGjrEMfjKHq7oPVtYZcgg88snHu98Ck9P9wZF0DGUFEOOMyBe2z5o6aUV_xBTouqfM88VIaPORwGM__xIyJUwlcMxeaNU91oUYJ_oA5fhbIJxPxx_8x9C3ytQ26d2wHhIhbo68K_rLoAu2LY5qE-Wy4qrC4E?purpose=inline)

**Smart Watch**

₹3,999

In stock

Each product can be rendered using the same reusable ProductCard component.

```javascript
function ProductCard({ product }) {
  return (
    <div className="product-card">
      <h2>{product.name}</h2>
      <p>₹{product.price}</p>
      <button>Add to Cart</button>
    </div>
  );
}

function ProductList() {
  const products = [
    { id: 1, name: "Headphones", price: 2499 },
    { id: 2, name: "Smart Watch", price: 3999 },
  ];

  return (
    <div>
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}
```

Here, we create one component and reuse it for multiple products.

# **5. Important senior-level interview concepts**

**Q1. Why should a React component name start with a capital letter?**

React uses capitalization to distinguish custom components from built-in HTML elements.

```javascript
<div />       // HTML element
<Product />   // React component
```

**Q2. Can a React component return multiple elements?**

Yes. Use a Fragment:

```javascript
function App() {
  return (
    <>
      <h1>Hello</h1>
      <p>Welcome to React</p>
    </>
  );
}
```

**Q3. Can a component return another component?**

Yes. Components can be nested and composed to build complex interfaces.

**Q4. Are props mutable?**

Props should be treated as read-only. A child should not modify props received from its parent.

**Q5. Does every component need state?**

No. A component can be completely stateless and receive everything it needs through props.

**Q6. Is JSX mandatory for React components?**

No. JSX is the common syntax, but components can also return React elements created using `React.createElement()`.

# **6. Important distinction: Component vs Element**

This is a common interview trap.

| Component                           | Element                            |
| ----------------------------------- | ---------------------------------- |
| Describes how UI should be created. | Describes what should be rendered. |
| Function or class.                  | React element object.              |
| Example: `function Header() {}`     | Example: `<Header />`              |

```javascript
function Header() {
  return <h1>Dashboard</h1>;
}

// Header is the component.
// <Header /> is JSX describing a React element.
const element = <Header />;
```

# **7. Interview-ready answer**

> A React component is a reusable, independent building block of a user interface. It is commonly implemented as a JavaScript function that receives props and returns React elements using JSX.
>
> Components help us divide a complex application into smaller, maintainable units. They support reusability through props, dynamic updates through state, and composition through nested components.
>
> Modern React development primarily uses functional components with Hooks, although class components are still supported.

**Remember these three concepts:**

* Component = Reusable UI building block.
* Props = Data passed into a component.
* State = Internal component data that can trigger a re-render.
