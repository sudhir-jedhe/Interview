# **6. How memoization works with reconciliation and Fiber**

Now let's connect the concepts.

Suppose we have a parent with a counter and a product list.

```javascript
import React, {
  useState,
  useMemo,
  useCallback
} from "react";

const ProductList = React.memo(function ProductList({
  products,
  onSelect
}) {
  console.log("ProductList rendered");

  return (
    <div>
      {products.map(product => (
        <button
          key={product.id}
          onClick={() => onSelect(product)}
        >
          {product.name}
        </button>
      ))}
    </div>
  );
});

function ProductDashboard({ products }) {
  const [count, setCount] = useState(0);
  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(() => {
    console.log("Filtering products");

    return products.filter(product =>
      product.name.toLowerCase().includes(
        search.toLowerCase()
      )
    );
  }, [products, search]);

  const handleSelect = useCallback((product) => {
    console.log("Selected:", product.name);
  }, []);

  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>
        Counter: {count}
      </button>

      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <ProductList
        products={filteredProducts}
        onSelect={handleSelect}
      />
    </>
  );
}
```

## **What happens when the counter changes?**

```plaintext
User clicks Counter
       |
       ↓
setCount()
       |
       ↓
ProductDashboard schedules update
       |
       ↓
ProductDashboard renders
       |
       ↓
useMemo checks dependencies
       |
       ↓
Dependencies unchanged
       |
       ↓
Previous filteredProducts reference reused
       |
       ↓
useCallback returns previous function reference
       |
       ↓
ProductList receives same props references
       |
       ↓
React.memo can skip ProductList rendering
```

This is how memoization works together with React's rendering and reconciliation process.

## **What happens when search changes?**

```plaintext
User types search text
       |
       ↓
setSearch()
       |
       ↓
ProductDashboard renders
       |
       ↓
useMemo dependencies changed
       |
       ↓
Filtering executes again
       |
       ↓
New filteredProducts array created
       |
       ↓
ProductList receives new products reference
       |
       ↓
React.memo cannot skip based on default prop comparison
       |
       ↓
ProductList renders
```

This is the intended behavior.

