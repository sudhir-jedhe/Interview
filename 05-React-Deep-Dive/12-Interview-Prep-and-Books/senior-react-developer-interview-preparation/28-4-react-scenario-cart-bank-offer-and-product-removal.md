# **4. React Scenario: Cart, Bank Offer and Product Removal**

## **1️⃣1️⃣ A customer adds a phone to the cart, applies a bank offer, and then removes the product. How would you manage these actions across components?**

This is a state-management and business-logic question.

### **Requirement**

Imagine an e-commerce application:

1. Customer adds a phone to the cart.
2. Customer applies a bank offer.
3. Discount is calculated.
4. Customer removes the phone.
5. The applied offer must be recalculated or removed if no longer eligible.

### **Recommended architecture**

Use a shared cart state, such as Redux Toolkit, Context with `useReducer`, or another centralized store.

For a larger e-commerce application, Redux Toolkit is a reasonable choice because cart actions and business rules can be managed centrally.

**Cart State Store**

Products · Offer · Discount · Total

Product List

Offer Section

Cart Summary

Checkout

All components read from and dispatch actions to the shared store.

### **Step 1: Define the state**

```javascript
const initialState = {
  items: [],
  appliedOffer: null,
};
```

### **Step 2: Create a Redux Toolkit slice**

```javascript
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    appliedOffer: null,
  },

  reducers: {
    addToCart(state, action) {
      const product = action.payload;

      const existing = state.items.find((item) => item.id === product.id);

      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({
          ...product,
          quantity: 1,
        });
      }
    },

    removeFromCart(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);

      // Clear the offer if the cart becomes empty.
      if (state.items.length === 0) {
        state.appliedOffer = null;
      }
    },

    applyOffer(state, action) {
      state.appliedOffer = action.payload;
    },

    removeOffer(state) {
      state.appliedOffer = null;
    },
  },
});

export const { addToCart, removeFromCart, applyOffer, removeOffer } =
  cartSlice.actions;

export default cartSlice.reducer;
```

Redux Toolkit uses Immer internally, so these apparent mutations are converted into immutable state updates.

### **Step 3: Calculate the total using selectors**

```javascript
export const selectSubtotal = (state) =>
  state.cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

export const selectDiscount = (state) => {
  const subtotal = selectSubtotal(state);
  const offer = state.cart.appliedOffer;

  if (!offer || subtotal < offer.minimumSpend) {
    return 0;
  }

  return Math.min(
    (subtotal * offer.discountPercentage) / 100,
    offer.maximumDiscount,
  );
};

export const selectFinalTotal = (state) =>
  selectSubtotal(state) - selectDiscount(state);
```

### **Step 4: Use actions in components**

```javascript
function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <button onClick={() => dispatch(addToCart(product))}>Add to Cart</button>
  );
}
```

```javascript
function Cart() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  return items.map((item) => (
    <div key={item.id}>
      {item.name}

      <button onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
    </div>
  ));
}
```

### **Senior-level considerations**

- Keep cart state in one shared store.
- Derive totals and discounts instead of duplicating them in state.
- Revalidate offers whenever relevant cart data changes.
- Handle quantity changes and offer eligibility.
- Avoid trusting frontend discount calculations during checkout.
- The backend must validate the offer, product price, eligibility and final order amount.
- Use an idempotency key for order submission to prevent duplicate orders.

**Interview answer:** I would keep cart and offer state in a centralized store, dispatch actions from individual components, and derive subtotal, discount and final amount through selectors. The backend would independently validate all pricing and offer rules before creating the order.

## **1️⃣6️⃣ Can Context be used to manage global application state?**

**Yes.** React Context can share values across components without manually passing props through every level.

### **Example**

```javascript
import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart }}>
      {children}
    </CartContext.Provider>
  );
}

function Product() {
  const { addToCart } = useContext(CartContext);

  return (
    <button
      onClick={() =>
        addToCart({
          id: 1,
          name: "Phone",
        })
      }
    >
      Add to Cart
    </button>
  );
}
```

Wrap the application:

```javascript
function App() {
  return (
    <CartProvider>
      <Product />
    </CartProvider>
  );
}
```

### **When should you use Context?**

Good use cases:

- Theme.
- Language.
- Authentication session.
- User preferences.
- Small or moderately complex shared state.

### **When should you consider Redux Toolkit or another store?**

- Large shared state.
- Frequent updates.
- Complex business workflows.
- Advanced selectors.
- Middleware and action tracking.
- More structured debugging requirements.

| Context API                         | Redux Toolkit                          |
| ----------------------------------- | -------------------------------------- |
| Built into React                    | External library                       |
| Shares values                       | Provides state management architecture |
| Simple setup                        | More structured                        |
| No built-in selector subscriptions  | Supports selectors                     |
| Good for low-frequency shared state | Useful for complex application state   |

**Important:** Context is not inherently slow. But when a provider's value changes, consumers that read that Context are updated. Splitting Context by responsibility and update frequency can reduce unnecessary work.

## **1️⃣7️⃣ Does Context support two-way communication?**

Context is not just a one-way value mechanism. It can provide both shared state and functions that update that state.

However, Context itself does not implement a special two-way binding mechanism.

### **Example**

```javascript
const ThemeContext = createContext(null);

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
```

Consumer:

```javascript
function ThemeButton() {
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
      Current theme: {theme}
    </button>
  );
}
```

### **Communication flow**

**Provider**

Owns state and update functions

**Consumer reads Context value**

**Consumer calls update function**

Provider state changes and consumers receive the updated value.

**Interview answer:** Context provides shared values to consumers. If we include setter functions or dispatch functions in the Context value, consumers can request updates to the shared state. Therefore, it supports bidirectional data flow through state and actions, but it is not two-way data binding.

