# **8. React Fiber, concurrent rendering and priority**

One of the most important benefits of Fiber is that React can schedule rendering work according to priority.

Example:

A user types into a search input while the application also needs to filter 10,000 products.

The input update should feel responsive, while the expensive result rendering can be treated as less urgent.

React provides tools such as `useTransition` and `useDeferredValue`.

## **Example: useTransition**

```javascript
import { useState, useTransition } from "react";

function SearchProducts({ products }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleChange(event) {
    const value = event.target.value;

    setSearch(value);

    startTransition(() => {
      setFilter(value);
    });
  }

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(
      filter.toLowerCase()
    )
  );

  return (
    <>
      <input
        value={search}
        onChange={handleChange}
      />

      {isPending && <p>Updating results...</p>}

      <ProductList products={filteredProducts} />
    </>
  );
}
```

Here:

- The input state update is urgent.
- The filtering-related state update is marked as a transition.
- React can prioritize urgent updates over transition work.

`useTransition` does not make the filtering calculation intrinsically faster. It changes the priority of the associated React update.

For especially expensive synchronous computations, consider whether the computation itself needs to move to a Web Worker or be optimized algorithmically.

