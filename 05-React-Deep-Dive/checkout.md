***checkout.md***

# Shopping Cart Checkout (React Machine Coding Interview)

A Shopping Cart Checkout flow is one of the most frequently asked React machine-coding problems. Common requirements include:

* Product listing
* Add to cart
* Remove item
* Quantity update
* Dynamic totals
* Checkout flow
* Order confirmation [\[linkedin.com\]](https://www.linkedin.com/posts/ranjna-devi-7a69a6137_machine-coding-round-shopping-cart-add-activity-7445856550293979136-U9jK), [\[youtube.com\]](https://www.youtube.com/watch?v=r9v9nR6QQYE), [\[geeksforgeeks.org\]](https://www.geeksforgeeks.org/reactjs/shopping-cart-app-using-react/)

Enterprise examples in internal commerce and user-story documents describe shopping cart management, cart review, quantity updates, total calculation, and checkout confirmation as core checkout requirements. [\[Writing Go...e written  \| Viva Engage\]](https://engage.cloud.microsoft/main/threads/eyJfdHlwZSI6IlRocmVhZCIsImlkIjoiMjk1NzYxOTEwMjEwNTYwMCJ9), [\[Generating...right test \| Viva Engage\]](https://engage.cloud.microsoft/main/threads/eyJfdHlwZSI6IlRocmVhZCIsImlkIjoiMzUxMTM2OTk0NDU4MDA5NiJ9)

***

# Requirements

✅ Add Product

✅ Remove Product

✅ Increase Quantity

✅ Decrease Quantity

✅ Calculate Subtotal

✅ Tax Calculation

✅ Shipping Charge

✅ Order Total

✅ Checkout

✅ Order Confirmation

***

# Folder Structure

```text
src/
├── App.tsx
├── data/products.ts
├── components/
│   ├── ProductList.tsx
│   ├── Cart.tsx
│   ├── Checkout.tsx
│   └── OrderSuccess.tsx
├── context/
│   └── CartContext.tsx
└── styles.css
```

***

# Types

```ts
export interface Product {
  id: number;
  name: string;
  price: number;
}

export interface CartItem
  extends Product {
  quantity: number;
}
```

***

# Mock Products

```ts
export const products = [
  {
    id: 1,
    name: "Laptop",
    price: 80000,
  },
  {
    id: 2,
    name: "Phone",
    price: 35000,
  },
  {
    id: 3,
    name: "Headphones",
    price: 5000,
  },
];
```

***

# Cart Context

```tsx
import {
  createContext,
  useContext,
  useState,
} from "react";

const CartContext =
  createContext<any>(null);

export function CartProvider({
  children,
}: any) {
  const [cart, setCart] =
    useState([]);

  const addToCart = (
    product
  ) => {
    setCart(prev => {
      const existing =
        prev.find(
          item =>
            item.id ===
            product.id
        );

      if (existing) {
        return prev.map(
          item =>
            item.id ===
            product.id
              ? {
                  ...item,
                  quantity:
                    item.quantity +
                    1,
                }
              : item
        );
      }

      return [
        ...prev,
        {
          ...product,
          quantity: 1,
        },
      ];
    });
  };

  const removeItem = id => {
    setCart(prev =>
      prev.filter(
        item =>
          item.id !== id
      )
    );
  };

  const updateQuantity = (
    id,
    qty
  ) => {
    setCart(prev =>
      prev.map(item =>
        item.id === id
          ? {
              ...item,
              quantity:
                Math.max(
                  1,
                  qty
                ),
            }
          : item
      )
    );
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeItem,
        updateQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart =
  () =>
    useContext(
      CartContext
    );
```

***

# Product List

```tsx
import { products }
from "../data/products";

import { useCart }
from "../context/CartContext";

export default function ProductList() {
  const {
    addToCart,
  } = useCart();

  return (
    <div>
      <h2>
        Products
      </h2>

      {products.map(
        product => (
          <div
            key={
              product.id
            }
            className="card"
          >
            <h3>
              {product.name}
            </h3>

            <p>
              ₹{
                product.price
              }
            </p>

            <button
              onClick={() =>
                addToCart(
                  product
                )
              }
            >
              Add To Cart
            </button>
          </div>
        )
      )}
    </div>
  );
}
```

***

# Cart Component

```tsx
import { useCart }
from "../context/CartContext";

export default function Cart() {
  const {
    cart,
    removeItem,
    updateQuantity,
  } = useCart();

  return (
    <div>
      <h2>
        Shopping Cart
      </h2>

      {cart.map(item => (
        <div
          key={item.id}
          className="cart-row"
        >
          <span>
            {item.name}
          </span>

          <button
            onClick={() =>
              updateQuantity(
                item.id,
                item.quantity -
                  1
              )
            }
          >
            -
          </button>

          <span>
            {
              item.quantity
            }
          </span>

          <button
            onClick={() =>
              updateQuantity(
                item.id,
                item.quantity +
                  1
              )
            }
          >
            +
          </button>

          <span>
            ₹
            {item.price *
              item.quantity}
          </span>

          <button
            onClick={() =>
              removeItem(
                item.id
              )
            }
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
```

***

# Checkout Component

```tsx
import { useCart }
from "../context/CartContext";

interface Props {
  onCheckout:
    () => void;
}

export default function Checkout({
  onCheckout,
}: Props) {
  const {
    cart,
  } = useCart();

  const subtotal =
    cart.reduce(
      (
        sum,
        item
      ) =>
        sum +
        item.price *
          item.quantity,
      0
    );

  const tax =
    subtotal * 0.18;

  const shipping =
    subtotal > 50000
      ? 0
      : 500;

  const total =
    subtotal +
    tax +
    shipping;

  return (
    <div>
      <h2>
        Checkout
      </h2>

      <p>
        Subtotal:
        ₹
        {subtotal}
      </p>

      <p>
        Tax:
        ₹
        {tax}
      </p>

      <p>
        Shipping:
        ₹
        {shipping}
      </p>

      <h3>
        Total:
        ₹{total}
      </h3>

      <button
        onClick={
          onCheckout
        }
      >
        Place Order
      </button>
    </div>
  );
}
```

***

# Order Success

```tsx
export default function OrderSuccess() {
  return (
    <div>
      <h2>
        ✅ Order Placed
      </h2>

      <p>
        Thank you for
        shopping.
      </p>
    </div>
  );
}
```

***

# App.tsx

```tsx
import {
  useState,
} from "react";

import ProductList
from "./components/ProductList";

import Cart
from "./components/Cart";

import Checkout
from "./components/Checkout";

import OrderSuccess
from "./components/OrderSuccess";

import {
  CartProvider,
} from "./context/CartContext";

export default function App() {
  const [
    orderPlaced,
    setOrderPlaced,
  ] = useState(false);

  return (
    <CartProvider>
      <div>
        <ProductList />

        <Cart />

        {!orderPlaced ? (
          <Checkout
            onCheckout={() =>
              setOrderPlaced(
                true
              )
            }
          />
        ) : (
          <OrderSuccess />
        )}
      </div>
    </CartProvider>
  );
}
```

***

# Interview Discussion

### State Machine

```text
BROWSING
    ↓
CART
    ↓
CHECKOUT
    ↓
PAYMENT
    ↓
SUCCESS
```

### Optimisations

```text
✅ Context API
✅ Redux Toolkit
✅ React Query
✅ LocalStorage Persistence
✅ Coupon Support
✅ Inventory Validation
✅ Payment Gateway
✅ Address Management
✅ Order Tracking
✅ Guest Checkout
```

### Complexity

```text
Add Item        O(n)
Remove Item     O(n)
Update Qty      O(n)
Calculate Total O(n)
```

### Senior-Level Architecture

```text
Product Page
      │
      ▼
Cart Store
      │
      ▼
Checkout
      │
      ▼
Payment Gateway
      │
      ▼
Order Service
      │
      ▼
Confirmation
```

This implementation covers the exact behaviours typically expected in a React machine-coding round: add-to-cart, quantity management, total calculations, cart review, checkout, and order confirmation. [\[linkedin.com\]](https://www.linkedin.com/posts/ranjna-devi-7a69a6137_machine-coding-round-shopping-cart-add-activity-7445856550293979136-U9jK), [\[youtube.com\]](https://www.youtube.com/watch?v=r9v9nR6QQYE), [\[Writing Go...e written  \| Viva Engage\]](https://engage.cloud.microsoft/main/threads/eyJfdHlwZSI6IlRocmVhZCIsImlkIjoiMjk1NzYxOTEwMjEwNTYwMCJ9)

# **Shopping Cart Checkout – senior React code review**

This is a good starting solution for a React machine-coding interview. It covers the basic shopping cart lifecycle:

* Product listing
* Add and remove products
* Increase and decrease quantity
* Subtotal, tax, shipping, and total
* Checkout and confirmation
* Shared cart state through Context API

However, there are several issues an interviewer may expect a senior developer to identify.

**My assessment:** The implementation is suitable for demonstrating basic functionality, but it needs improvements in TypeScript safety, state management, monetary calculations, checkout validation, and transaction reliability.

## **1. Problems in the current implementation**

| Area               | Current implementation              | Improvement                                                        |
| ------------------ | ----------------------------------- | ------------------------------------------------------------------ |
| Context            | `createContext<any>(null)`          | Create a strongly typed context                                    |
| Cart state         | `useState([])`                      | Explicitly use `CartItem[]`                                        |
| Provider props     | `any`                               | Define `PropsWithChildren`                                         |
| Quantity           | Minimum quantity is 1               | Decide whether decrementing 1 removes the item or remains at 1     |
| Duplicate products | Identified by product ID            | Correct for simple products; consider variant ID for real commerce |
| Totals             | Calculated inside Checkout          | Extract into a reusable calculation function                       |
| Money              | Floating-point calculations         | Use integer minor units (paise)                                    |
| Tax                | Hardcoded 18%                       | Use configurable, server-authoritative tax rules                   |
| Shipping           | Hardcoded threshold                 | Use configurable shipping rules                                    |
| Empty cart         | Checkout remains visible            | Prevent checkout with an empty cart                                |
| Order creation     | `setOrderPlaced(true)`              | Submit to backend and use its response                             |
| Persistence        | No persistence                      | Restore cart safely if required                                    |
| Performance        | Every Context consumer can rerender | Split state/actions or use a selector-based store if needed        |

## **2. Important issue: Context API and unnecessary re-renders**

Your current provider:

```typescript
<CartContext.Provider
  value={{
    cart,
    addToCart,
    removeItem,
    updateQuantity,
  }}
>
  {children}
</CartContext.Provider>
```

Creates a new object on every provider render.

When `cart` changes, all components consuming this context are notified, even if a component only needs `addToCart`.

For a small machine-coding application, this is acceptable. For a larger application, consider separating state and actions.

For example:

```typescript
const CartStateContext = createContext<CartItem[] | null>(null);

const CartActionsContext = createContext<CartActions | null>(null);
```

This allows components that only consume stable actions to avoid rerendering because the cart state changed, provided the actions object itself remains stable.

Do not add Redux just because the application has a cart. Context is sufficient for this small example.

## **3. Corrected TypeScript Cart Context**

Here is a cleaner implementation using `useReducer`. This also makes the cart operations easier to test.

### **CartContext.tsx**

```typescript
import {
  createContext,
  useContext,
  useMemo,
  useReducer,
  type ReactNode
} from "react";

export interface Product {
  id: number;
  name: string;
  price: number; // Price in paise
}

export interface CartItem extends Product {
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: "ADD_ITEM"; product: Product }
  | { type: "REMOVE_ITEM"; id: number }
  | { type: "UPDATE_QUANTITY"; id: number; quantity: number }
  | { type: "CLEAR_CART" };

interface CartContextValue {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
}

const initialState: CartState = {
  items: []
};

function cartReducer(
  state: CartState,
  action: CartAction
): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.items.find(
        item => item.id === action.product.id
      );

      if (existing) {
        return {
          items: state.items.map(item =>
            item.id === action.product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }

      return {
        items: [
          ...state.items,
          { ...action.product, quantity: 1 }
        ]
      };
    }

    case "REMOVE_ITEM":
      return {
        items: state.items.filter(
          item => item.id !== action.id
        )
      };

    case "UPDATE_QUANTITY":
      if (action.quantity <= 0) {
        return {
          items: state.items.filter(
            item => item.id !== action.id
          )
        };
      }

      return {
        items: state.items.map(item =>
          item.id === action.id
            ? { ...item, quantity: action.quantity }
            : item
        )
      };

    case "CLEAR_CART":
      return initialState;

    default:
      return state;
  }
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({
  children
}: {
  children: ReactNode;
}) {
  const [state, dispatch] = useReducer(
    cartReducer,
    initialState
  );

  const contextValue = useMemo<CartContextValue>(() => ({
    cart: state.items,

    addToCart: product =>
      dispatch({ type: "ADD_ITEM", product }),

    removeItem: id =>
      dispatch({ type: "REMOVE_ITEM", id }),

    updateQuantity: (id, quantity) =>
      dispatch({ type: "UPDATE_QUANTITY", id, quantity }),

    clearCart: () =>
      dispatch({ type: "CLEAR_CART" })
  }), [state.items]);

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used inside CartProvider"
    );
  }

  return context;
}
```

**Why useReducer here?**

* Cart operations are centralized.
* Each operation is represented by an explicit action.
* State transitions are predictable.
* Reducer logic can be unit tested independently.
* Adding coupon, inventory, or bulk-update actions is easier.

One nuance: `useMemo` stabilizes the context value while the cart is unchanged, but consumers of the combined context still rerender when the cart changes. Separate contexts or selector subscriptions are needed for finer-grained updates.

## **4. Correct monetary calculations**

Your current calculation is:

```typescript
const tax = subtotal * 0.18;
const shipping = subtotal > 50000 ? 0 : 500;
const total = subtotal + tax + shipping;
```

There are two concerns:

1. JavaScript floating-point arithmetic can produce unexpected decimal results.
2. Your shipping threshold and tax rate are business rules, not universal checkout rules.

For a commerce application, store money in integer minor units. Since your example uses Indian rupees, use paise.

For example:

```typescript
const product = {
  id: 1,
  name: "Laptop",
  price: 8000000 // ₹80,000 in paise
};
```

### **Extract total calculation**

```typescript
interface CartTotals {
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
}

function calculateCartTotals(
  cart: CartItem[]
): CartTotals {
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Illustrative rate only. Real tax rules are configurable.
  const taxRate = 0.18;

  const tax = Math.round(subtotal * taxRate);

  // Free shipping above ₹50,000.
  const freeShippingThreshold = 5000000;
  const shippingCharge = 50000;

  const shipping =
    subtotal === 0 || subtotal > freeShippingThreshold
      ? 0
      : shippingCharge;

  return {
    subtotal,
    tax,
    shipping,
    total: subtotal + tax + shipping
  };
}
```

Format amounts for display:

```typescript
const formatINR = (amountInPaise: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR"
  }).format(amountInPaise / 100);
```

Usage:

```typescript
const totals = calculateCartTotals(cart);

<p>Subtotal: {formatINR(totals.subtotal)}</p>
<p>Tax: {formatINR(totals.tax)}</p>
<p>Shipping: {formatINR(totals.shipping)}</p>
<h3>Total: {formatINR(totals.total)}</h3>
```

The backend must independently calculate and validate the final amount. Never trust a total sent by the browser.

## **5. Improve the Checkout component**

The current component allows the user to click Place Order even when the cart is empty.

A better version handles empty state and uses a semantic form:

```typescript
import { useCart } from "../context/CartContext";

interface Props {
  onCheckout: () => void;
}

export default function Checkout({ onCheckout }: Props) {
  const { cart } = useCart();

  const totals = calculateCartTotals(cart);

  const isCartEmpty = cart.length === 0;

  return (
    <section aria-labelledby="checkout-heading">
      <h2 id="checkout-heading">Order Summary</h2>

      {isCartEmpty ? (
        <p>Your cart is empty. Add products to continue.</p>
      ) : (
        <>
          <p>Subtotal: {formatINR(totals.subtotal)}</p>
          <p>Tax: {formatINR(totals.tax)}</p>
          <p>Shipping: {formatINR(totals.shipping)}</p>

          <h3>Total: {formatINR(totals.total)}</h3>

          <button
            type="button"
            onClick={onCheckout}
            disabled={isCartEmpty}
          >
            Continue to Checkout
          </button>
        </>
      )}
    </section>
  );
}
```

This is still only the order-summary stage. The actual checkout should collect the necessary customer and shipping information, handle payment through a provider, and create an order through the backend.

## **6. Fix the order confirmation flow**

Your current `App.tsx` uses:

```typescript
onCheckout={() => setOrderPlaced(true)}
```

This changes the UI but does not create an order.

The real flow should be:

```plaintext
User clicks Place Order
        |
        v
Validate cart and checkout data
        |
        v
Submit order request
        |
        v
Backend validates prices and inventory
        |
        v
Payment processing
        |
        v
Backend confirms order
        |
        v
Return order ID and status
        |
        v
Show OrderSuccess
```

A successful API response could look like:

```typescript
interface OrderResponse {
  orderId: string;
  status: "confirmed" | "pending";
  total: number;
}
```

Your success page should display the actual returned order information, not a locally generated confirmation.

## **7. Important senior-level edge cases**

These are useful machine-coding follow-up questions.

| Scenario                                       | Expected solution                                         |
| ---------------------------------------------- | --------------------------------------------------------- |
| User clicks Add to Cart five times             | Increment quantity consistently                           |
| User decreases quantity from 1 to 0            | Remove item or prevent decrement, based on defined UX     |
| Product price changes after adding to cart     | Refresh authoritative price and recalculate               |
| Product becomes out of stock                   | Validate inventory before checkout                        |
| User adds same product with different variants | Identify cart lines by product and variant IDs            |
| User refreshes browser                         | Restore cart from persistence if required                 |
| Two browser tabs update the cart               | Synchronize state or reconcile with backend               |
| Coupon expires during checkout                 | Revalidate coupon on the server                           |
| Payment succeeds but response is lost          | Reconcile using the same checkout attempt/idempotency key |
| User submits the order twice                   | Backend idempotency prevents duplicate orders             |
| Cart changes during checkout                   | Recalculate totals and require confirmation if necessary  |
| Backend rejects a product quantity             | Display the updated available quantity                    |

### **Important: product ID versus cart item ID**

Your current implementation identifies an item using:

```typescript
item.id === product.id
```

This is sufficient when a product can have only one configuration.

But consider:

```plaintext
T-Shirt
  Size: S
  Color: Blue

T-Shirt
  Size: L
  Color: Blue
```

These are two different cart lines, even though they share the same product ID.

A production cart should use a unique cart-line identifier or a composite identity such as:

```typescript
const cartLineKey = `${productId}-${size}-${color}`;
```

The backend should also validate that identity and the selected variant.

## **8. LocalStorage persistence**

For a simple machine-coding round, localStorage is a reasonable way to demonstrate cart persistence.

```typescript
const STORAGE_KEY = "shopping-cart";

function loadCart(): CartItem[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    return stored ? JSON.parse(stored) as CartItem[] : [];
  } catch {
    return [];
  }
}
```

Initialize the reducer with the restored cart:

```typescript
const [state, dispatch] = useReducer(
  cartReducer,
  undefined,
  () => ({
    items: loadCart()
  })
);
```

Persist changes:

```typescript
useEffect(() => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(state.items)
  );
}, [state.items]);
```

This requires importing `useEffect`.

**Production caveat:** localStorage data is user-controlled and may be stale or manipulated. Treat it as a convenience cache, not as the source of truth for product prices, inventory, discounts, tax, or order totals. Also, this initialization approach assumes browser execution; use a server-safe persistence strategy if rendering on the server.

## **9. Complexity analysis**

Your complexity section is broadly correct.

| Operation                  | Current array implementation | Explanation              |
| -------------------------- | ---------------------------- | ------------------------ |
| Add new item               | O(n)                         | Search for existing item |
| Increase existing quantity | O(n)                         | Search and map           |
| Remove item                | O(n)                         | Filter array             |
| Update quantity            | O(n)                         | Map array                |
| Calculate subtotal         | O(n)                         | Reduce through cart      |
| Find an item by ID         | O(n)                         | Linear search            |

For a normal shopping cart containing a small number of products, arrays are perfectly reasonable.

For a very large cart or frequent updates, a normalized structure such as a `Map` or object keyed by cart-line ID can make lookups faster. However, immutable updates and rendering costs still need consideration.

## **10. Recommended architecture**

I would organize the application like this:

**Product Listing**

Browse products and add to cart

**Cart Store**

Cart items, quantities, coupons

**Checkout**

Customer details, address, order review

**Payment Provider**

Secure payment tokenization and payment processing

**Order Service**

Validate inventory, prices, payment and create order

**Order Confirmation**

Backend-generated order ID and actual status

## **11. Senior React interview questions**

Try answering these without looking at the code.

**Practice questions**

8/8 revealed

1\. Why useReducer instead of useState for cart management?

useReducer centralizes related state transitions and makes actions explicit and testable. useState is still perfectly suitable for a small cart.

2\. Why should totals not be stored separately in state?

They are derived from cart items and pricing rules. Storing both creates synchronization problems. Calculate them from the source state, optionally using useMemo when profiling justifies it.

3\. Why can Context cause unnecessary rerenders?

Every consumer of a changed context value is notified. Split contexts or use selector-based subscriptions when granular updates are needed.

4\. How do you prevent duplicate orders?

Use a client-side submission lock for UX and backend idempotency for correctness.

5\. How do you handle product price changes?

Fetch authoritative pricing from the backend and recalculate before order creation.

6\. How would you persist the cart?

Use localStorage for a simple anonymous cart, or a server-side cart for cross-device and authenticated experiences.

7\. How would you optimize a cart with thousands of products?

Normalize data, use efficient selectors, profile rendering, and virtualize long lists.

8\. What happens if payment succeeds but the order response is lost?

Reconcile the existing payment and order attempt with the backend using a stable idempotency key; don't create a new order blindly.

Hide all answers

## **12. Interview-ready explanation**

> I would implement the shopping cart using a centralized state management approach, such as Context API with useReducer.
>
> The cart state contains normalized product information and quantities. Actions such as ADD_ITEM, REMOVE_ITEM, UPDATE_QUANTITY, and CLEAR_CART are handled through the reducer.
>
> Subtotal, tax, shipping, and total are derived from the cart rather than maintained as separate state variables. I would handle monetary values using integer minor units to avoid floating-point precision issues.
>
> For checkout, I would validate inventory and pricing on the backend, integrate a payment provider, and use idempotency keys to prevent duplicate orders. After the backend confirms the order, I would display the order confirmation.

**Final assessment:** This is a good machine-coding exercise because it tests React fundamentals and opens the door to senior-level discussions about state ownership, derived data, performance, persistence, and distributed transaction reliability.

One particularly important interview distinction: **a cart is frontend state; an order is a backend business transaction.**
