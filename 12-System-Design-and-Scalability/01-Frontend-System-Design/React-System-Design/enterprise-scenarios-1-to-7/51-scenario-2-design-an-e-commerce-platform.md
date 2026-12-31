# **Scenario 2: Design an E-commerce Platform**

[E-commerce UI Kit & Design System • Craftwork](https://images.openai.com/static-rsc-4/Za6c7qaVWSIBERl8VN7_39bQPlEepSszRYkvPYzB6eFiPjOJXw2SQAWNcqFFQmGVzdIKGOW2_ZZUdLQulWCCHYXXTY_UnweXD9LXBdHuGlx0_nzrQgipYgmDWcUGn3KpBjQGEpHZg-X-DuLWtCl_zDKaaCMNVRH0RgYQ9jmO01o?purpose=inline)

[craftwork.design](https://craftwork.design/product/e-commerce-ui-kit--design-system?utm_source=chatgpt.com)

## **2.1 Business requirements**

Build an e-commerce application supporting:

- Product listing.
- Product details.
- Search.
- Filters.
- Sorting.
- Shopping cart.
- Wishlist.
- Checkout.
- Payments.
- Order history.

### **Architecture**

```text
EcommerceApplication
│
├── HomePage
├── ProductListingPage
│   ├── SearchBar
│   ├── FilterSidebar
│   ├── SortDropdown
│   └── ProductGrid
│       └── ProductCard
│
├── ProductDetailsPage
├── CartPage
├── CheckoutPage
├── PaymentPage
└── OrderHistoryPage
```

## **2.2 Feature-based structure**

```text
src/features/
├── products/
│   ├── components/
│   ├── hooks/
│   ├── services/
│   └── pages/
│
├── cart/
├── wishlist/
├── checkout/
├── payments/
├── orders/
└── search/
```

## **2.3 Product listing implementation**

A typical product API:

```text
GET /api/products?page=1&pageSize=20&category=electronics
```

React component:

```jsx
import { useEffect, useState } from "react";

export default function ProductListing() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const response = await fetch("/api/products", {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error("Unable to load products");
        }

        const data = await response.json();
        setProducts(data.items ?? []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => controller.abort();
  }, []);

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="product-grid">
      {products.map(product => (
        <article key={product.id}>
          <h3>{product.name}</h3>
          <p>{product.price}</p>
        </article>
      ))}
    </div>
  );
}
```

For a production application, I would generally use a server-state library and put pagination, search, and filters into URL parameters.

## **2.4 Shopping cart design**

The cart must support:

- Add product.
- Remove product.
- Update quantity.
- Calculate subtotal.
- Apply discount.
- Calculate taxes and shipping.
- Checkout.

Example reducer:

```js
function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.find(
        item => item.id === action.product.id
      );

      if (existing) {
        return state.map(item =>
          item.id === action.product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...state, { ...action.product, quantity: 1 }];
    }

    case "REMOVE_ITEM":
      return state.filter(item => item.id !== action.id);

    case "UPDATE_QUANTITY":
      return state.map(item =>
        item.id === action.id
          ? { ...item, quantity: action.quantity }
          : item
      );

    default:
      return state;
  }
}
```

**Important:** The browser can calculate an estimated subtotal for user experience, but the backend must recalculate prices, stock, discounts, taxes, and payment amounts during checkout. Never trust client-supplied prices.

## **2.5 E-commerce performance**

| Problem              | Solution                             |
| -------------------- | ------------------------------------ |
| Too many products    | Pagination or infinite scrolling     |
| Large product images | Responsive images and lazy loading   |
| Slow initial load    | Code splitting                       |
| Expensive filters    | Debouncing and server-side filtering |
| Large cart state     | Appropriate state ownership          |
| Repeated API calls   | Query caching                        |
| Slow product pages   | CDN and suitable rendering strategy  |

## **2.6 Interview questions**

1. How would you design product search with filters and sorting?
2. How would you synchronize a shopping cart across multiple devices?
3. How would you handle inventory changes during checkout?
4. How would you prevent duplicate payment submissions?
5. How would you design optimistic updates for cart operations?

A strong answer should mention server-side validation, idempotency for payment operations, cache invalidation, URL state, and failure recovery.

