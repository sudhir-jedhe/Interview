# **5. Memoization in React**

React provides three commonly discussed memoization APIs:

Value

**useMemo**

Caches the result of a calculation between renders.

Function

**useCallback**

Caches a function reference between renders.

Component

**React.memo**

Can skip rendering a component when its props are unchanged.

## **5.1 useMemo – Memoizing a value**

Consider a product dashboard containing 5,000 products.

A user can:

- Search products.
- Filter by category.
- Sort by price.
- Filter by availability.

Suppose the user types in a separate input that does not affect the product list.

Without `useMemo`, filtering and sorting run again on every parent render.

### **Without useMemo**

```javascript
import { useState } from "react";

function ProductDashboard({ products }) {
  const [search, setSearch] = useState("");
  const [text, setText] = useState("");

  const filteredProducts = products
    .filter(product =>
      product.name.toLowerCase().includes(
        search.toLowerCase()
      )
    )
    .sort((a, b) => a.price - b.price);

  return (
    <>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Enter notes"
      />

      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search products"
      />

      <ProductList products={filteredProducts} />
    </>
  );
}
```

Typing into the notes input causes the component to render again and repeats the filtering and sorting work.

### **With useMemo**

```javascript
import { useMemo, useState } from "react";

function ProductDashboard({ products }) {
  const [search, setSearch] = useState("");
  const [text, setText] = useState("");

  const filteredProducts = useMemo(() => {
    console.log("Filtering products");

    return products
      .filter(product =>
        product.name.toLowerCase().includes(
          search.toLowerCase()
        )
      )
      .sort((a, b) => a.price - b.price);
  }, [products, search]);

  return (
    <>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Enter notes"
      />

      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search products"
      />

      <ProductList products={filteredProducts} />
    </>
  );
}
```

Now:

| Action                             | Recalculate products?             |
| ---------------------------------- | --------------------------------- |
| Notes input changes                | No                                |
| Search changes                     | Yes                               |
| Products reference changes         | Yes                               |
| Parent renders for unrelated state | No, if dependencies are unchanged |

**Important:** `useMemo` compares dependencies using `Object.is`. If the parent creates a new products array on every render, the memoized calculation will run again.

## **5.2 useCallback – Memoizing a function**

Consider a parent passing an event handler to a child.

Without `useCallback`:

```javascript
function Parent() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    console.log("Clicked");
  };

  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>
        Count: {count}
      </button>

      <Child onClick={handleClick} />
    </>
  );
}
```

Every parent render creates a new function object.

Even though the function's code is identical, its reference is different.

```javascript
const first = () => {};
const second = () => {};

console.log(first === second); // false
```

### **With useCallback**

```javascript
import { useCallback, useState } from "react";

function Parent() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Clicked");
  }, []);

  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>
        Count: {count}
      </button>

      <Child onClick={handleClick} />
    </>
  );
}
```

The same function reference is reused while the dependencies remain unchanged.

### **Important interview correction**

`useCallback` does not prevent a function from being created internally on every render. React returns the previously cached function reference when dependencies have not changed.

Also, `useCallback` does not automatically prevent a child from rendering. It is useful when stable function identity matters, for example when passing a callback to a `React.memo` child.

## **5.3 React.memo – Memoizing a component**

`React.memo` is a higher-order component that creates a memoized version of a component.

```javascript
import React from "react";

const Child = React.memo(({ onClick }) => {
  console.log("Child rendered");

  return (
    <button onClick={onClick}>
      Click Child
    </button>
  );
});
```

Parent:

```javascript
import { useCallback, useState } from "react";

function Parent() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Child clicked");
  }, []);

  return (
    <>
      <p>Count: {count}</p>

      <button onClick={() => setCount(c => c + 1)}>
        Increment
      </button>

      <Child onClick={handleClick} />
    </>
  );
}
```

When `count` changes:

1. Parent renders again.
2. `handleClick` keeps the same reference.
3. Child receives the same `onClick` prop.
4. `React.memo` can skip the child's render.

### **Important limitation**

`React.memo` uses shallow prop comparison by default.

Consider:

```javascript
<Child user={{ name: "John" }} />
```

A new object is created every render. Therefore, the props are not shallowly equal.

A better approach:

```javascript
const user = useMemo(() => ({
  name: "John"
}), []);

return <Child user={user} />;
```

Or define a stable object outside the component if it does not depend on component state or props.

**Another important interview point:** `React.memo` does not prevent a component from rendering when its own state changes or when a context it consumes changes.

