# Key Features Implemented

Here is a complete, production-structured **Full-Stack Shopping Cart Application** built with **Node.js + Express** (Backend API) and **React + TypeScript + Redux Toolkit** (Frontend), following clean **Atomic Design** and state management patterns.

### Key Features Implemented

- **Product Catalog & Discovery:** Category filtering, live text search, sorting (Price Low–High, High–Low, Top Rated), and stock status tracking.
- **Redux Toolkit Cart Engine (`cartSlice.ts`):**
- Add to cart, increment/decrement quantity (clamped to available stock), remove item, and clear cart.
- **Promo Code Engine:** Apply discount codes (`SAVE10` for 10% off, `WELCOME200` for ₹200 flat off).
- **Automatic Price Breakdown:** Subtotal, promo discount, dynamic shipping (free above ₹999), 18% GST calculation, and grand total.
- **Cart Persistence:** Automatically syncs cart state to `localStorage` so items survive page reloads.

- **Slide-Over Cart Drawer & Checkout Flow:** Real-time badge counter in the header, slide-over drawer, shipping address checkout form, server-side stock validation & inventory deduction (`POST /api/orders`), and order confirmation receipt.

---

### Project Structure

```text
shopping-cart-app/
├── backend/
│   ├── package.json
│   └── server.js                  # Express Products, Promo & Order Checkout API
└── frontend/
    ├── package.json
    ├── tsconfig.json
    └── src/
        ├── types/
        │   └── index.ts           # Product, CartItem & Order TypeScript interfaces
        ├── store/
        │   ├── store.ts           # Redux Toolkit store
        │   ├── productsSlice.ts   # Catalog fetching & filter/sort selectors
        │   └── cartSlice.ts       # Cart mutations, promo codes & localStorage sync
        ├── components/
        │   ├── Navbar.tsx         # Search bar + live cart badge counter
        │   ├── ProductCard.tsx    # Product tile with stock & quick-add controls
        │   ├── CartDrawer.tsx     # Slide-over cart with quantity stepper & promo input
        │   └── CheckoutModal.tsx  # Shipping form & order confirmation view
        └── App.tsx

```

---

### Part 1: Backend (`backend/`)

#### 1. `backend/package.json`

```json
{
  "name": "shopswift-cart-api",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node server.js"
  },
  "dependencies": {
    "cors": "^2.8.5",
    "express": "^4.21.2"
  }
}
```

#### 2. `backend/server.js`

```javascript
import express from "express";
import cors from "cors";
import crypto from "crypto";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Seeded Product Catalog
const products = [
  {
    id: "prod-1",
    name: "Keychron K2 Pro Wireless Mechanical Keyboard",
    category: "Electronics",
    price: 8499,
    rating: 4.8,
    stock: 12,
    image:
      "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=600&q=80",
    description:
      "Hot-swappable QMK/VIA wireless mechanical keyboard with tactile switches and aluminum frame.",
  },
  {
    id: "prod-2",
    name: "Sony WH-1000XM5 Noise Cancelling Headphones",
    category: "Audio",
    price: 26990,
    rating: 4.9,
    stock: 7,
    image:
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=600&q=80",
    description:
      "Industry-leading dual-processor ANC headphones with 30-hour battery life.",
  },
  {
    id: "prod-3",
    name: "Ergonomic Aluminum Laptop Stand",
    category: "Workspace",
    price: 1499,
    rating: 4.5,
    stock: 25,
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80",
    description:
      "Anodized CNC aluminum riser for 13–17 inch laptops with ventilated cooling base.",
  },
  {
    id: "prod-4",
    name: "Minimalist Matte Insulated Flask (750ml)",
    category: "Lifestyle",
    price: 899,
    rating: 4.6,
    stock: 30,
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80",
    description:
      "Double-wall vacuum stainless steel bottle keeping drinks cold for 24h or hot for 12h.",
  },
  {
    id: "prod-5",
    name: "USB-C 8-in-1 Multiport Hub (4K HDMI + 100W PD)",
    category: "Electronics",
    price: 2799,
    rating: 4.7,
    stock: 15,
    image:
      "https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=600&q=80",
    description:
      "Compact aluminum dock featuring Gigabit Ethernet, SD/TF slots, and 4K@60Hz HDMI.",
  },
  {
    id: "prod-6",
    name: "Desk Mat — Vegan Microfiber Leather (90x40cm)",
    category: "Workspace",
    price: 1199,
    rating: 4.4,
    stock: 3,
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80",
    description:
      "Water-resistant smooth desk pad with anti-slip suede backing.",
  },
];

const PROMO_CODES = {
  SAVE10: { type: "percent", value: 10, minSubtotal: 1000 },
  WELCOME200: { type: "flat", value: 200, minSubtotal: 800 },
};

const orders = [];

// GET all products
app.get("/api/products", (_req, res) => {
  res.json(products);
});

// POST validate promo code
app.post("/api/promos/validate", (req, res) => {
  const code = (req.body.code || "").toUpperCase().trim();
  const subtotal = Number(req.body.subtotal || 0);
  const promo = PROMO_CODES[code];

  if (!promo) {
    return res
      .status(404)
      .json({ message: "Invalid promo code. Try SAVE10 or WELCOME200." });
  }
  if (subtotal < promo.minSubtotal) {
    return res.status(400).json({
      message: `Minimum order of ₹${promo.minSubtotal} required for ${code}.`,
    });
  }

  res.json({ code, ...promo });
});

// POST create order (validates stock, recalculates totals, deducts inventory)
app.post("/api/orders", (req, res) => {
  const { items, customer, promoCode } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: "Cart cannot be empty." });
  }
  if (
    !customer?.fullName?.trim() ||
    !customer?.address?.trim() ||
    !customer?.phone?.trim()
  ) {
    return res
      .status(400)
      .json({
        message: "Full name, phone, and shipping address are required.",
      });
  }

  let subtotal = 0;
  const lineItems = [];

  for (const cartItem of items) {
    const product = products.find((p) => p.id === cartItem.productId);
    if (!product) {
      return res
        .status(404)
        .json({ message: `Product ${cartItem.productId} not found.` });
    }
    if (cartItem.quantity < 1 || cartItem.quantity > product.stock) {
      return res.status(400).json({
        message: `Insufficient stock for "${product.name}" (Available: ${product.stock}).`,
      });
    }

    subtotal += product.price * cartItem.quantity;
    lineItems.push({
      productId: product.id,
      name: product.name,
      unitPrice: product.price,
      quantity: cartItem.quantity,
      lineTotal: product.price * cartItem.quantity,
    });
  }

  // Apply promo discount if eligible
  let discount = 0;
  const promo = promoCode ? PROMO_CODES[promoCode.toUpperCase()] : null;
  if (promo && subtotal >= promo.minSubtotal) {
    discount =
      promo.type === "percent"
        ? Math.round((subtotal * promo.value) / 100)
        : promo.value;
  }

  const discountedSubtotal = Math.max(0, subtotal - discount);
  const shipping =
    discountedSubtotal >= 999 || discountedSubtotal === 0 ? 0 : 79;
  const tax = Math.round(discountedSubtotal * 0.18);
  const grandTotal = discountedSubtotal + shipping + tax;

  // Deduct stock
  for (const item of lineItems) {
    const product = products.find((p) => p.id === item.productId);
    product.stock -= item.quantity;
  }

  const order = {
    orderId: `ORD-${Date.now().toString().slice(-6)}`,
    trackingId: crypto.randomUUID().slice(0, 8).toUpperCase(),
    customer,
    items: lineItems,
    summary: { subtotal, discount, shipping, tax, grandTotal },
    createdAt: new Date().toISOString(),
  };

  orders.unshift(order);
  res.status(201).json(order);
});

app.listen(PORT, () =>
  console.log(`ShopSwift Cart API running on http://localhost:${PORT}`),
);
```

---

### Part 2: Frontend (`frontend/`)

#### 1. `frontend/package.json`

```json
{
  "name": "shopswift-cart-frontend",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build"
  },
  "dependencies": {
    "@reduxjs/toolkit": "^2.16.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "react-redux": "^9.2.0"
  },
  "devDependencies": {
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@vitejs/plugin-react": "^4.3.4",
    "typescript": "^5.7.2",
    "vite": "^6.0.0"
  }
}
```

#### 2. TypeScript Types (`src/types/index.ts`)

```typescript
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  stock: number;
  image: string;
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface AppliedPromo {
  code: string;
  type: "percent" | "flat";
  value: number;
  minSubtotal: number;
}

export interface OrderReceipt {
  orderId: string;
  trackingId: string;
  customer: {
    fullName: string;
    phone: string;
    address: string;
  };
  items: {
    productId: string;
    name: string;
    unitPrice: number;
    quantity: number;
    lineTotal: number;
  }[];
  summary: {
    subtotal: number;
    discount: number;
    shipping: number;
    tax: number;
    grandTotal: number;
  };
  createdAt: string;
}
```

#### 3. Redux Store & Slices (`src/store/productsSlice.ts`, `src/store/cartSlice.ts`, `src/store/store.ts`)

```typescript
// src/store/productsSlice.ts
import {
  createSlice,
  createAsyncThunk,
  createSelector,
  PayloadAction,
} from "@reduxjs/toolkit";
import { Product } from "../types";

export type SortOption = "featured" | "price-asc" | "price-desc" | "rating";

interface ProductsState {
  items: Product[];
  loading: boolean;
  error: string | null;
  search: string;
  category: string;
  sortBy: SortOption;
}

const initialState: ProductsState = {
  items: [],
  loading: false,
  error: null,
  search: "",
  category: "All",
  sortBy: "featured",
};

export const fetchProducts = createAsyncThunk("products/fetchAll", async () => {
  const res = await fetch("http://localhost:5000/api/products");
  if (!res.ok) throw new Error("Failed to load product catalog");
  return (await res.json()) as Product[];
});

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
    },
    setCategory: (state, action: PayloadAction<string>) => {
      state.category = action.payload;
    },
    setSortBy: (state, action: PayloadAction<SortOption>) => {
      state.sortBy = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Error loading products";
      });
  },
});

export const { setSearch, setCategory, setSortBy } = productsSlice.actions;

export const selectFilteredProducts = createSelector(
  [
    (state: { products: ProductsState }) => state.products.items,
    (state: { products: ProductsState }) => state.products.search,
    (state: { products: ProductsState }) => state.products.category,
    (state: { products: ProductsState }) => state.products.sortBy,
  ],
  (items, search, category, sortBy) => {
    const q = search.toLowerCase().trim();
    const filtered = items.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.description.toLowerCase().includes(q)
      )
        return false;
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });
  },
);

export default productsSlice.reducer;
```

```typescript
// src/store/cartSlice.ts
import {
  createSlice,
  createAsyncThunk,
  createSelector,
  PayloadAction,
} from "@reduxjs/toolkit";
import { CartItem, Product, AppliedPromo, OrderReceipt } from "../types";

const CART_STORAGE_KEY = "shopswift_cart_v1";

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  promo: AppliedPromo | null;
  promoError: string | null;
  checkingOut: boolean;
  checkoutError: string | null;
  lastOrder: OrderReceipt | null;
}

const loadPersistedCart = (): CartItem[] => {
  try {
    return JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
};

const saveCart = (items: CartItem[]) => {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
};

const initialState: CartState = {
  items: loadPersistedCart(),
  isOpen: false,
  promo: null,
  promoError: null,
  checkingOut: false,
  checkoutError: null,
  lastOrder: null,
};

export const applyPromoCode = createAsyncThunk(
  "cart/applyPromo",
  async (
    { code, subtotal }: { code: string; subtotal: number },
    { rejectWithValue },
  ) => {
    const res = await fetch("http://localhost:5000/api/promos/validate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, subtotal }),
    });
    const data = await res.json();
    if (!res.ok) return rejectWithValue(data.message);
    return data as AppliedPromo;
  },
);

export const submitOrder = createAsyncThunk(
  "cart/submitOrder",
  async (
    payload: {
      items: { productId: string; quantity: number }[];
      customer: { fullName: string; phone: string; address: string };
      promoCode?: string;
    },
    { rejectWithValue },
  ) => {
    const res = await fetch("http://localhost:5000/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) return rejectWithValue(data.message);
    return data as OrderReceipt;
  },
);

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    toggleCartDrawer: (state, action: PayloadAction<boolean | undefined>) => {
      state.isOpen =
        action.payload !== undefined ? action.payload : !state.isOpen;
    },
    addToCart: (state, action: PayloadAction<Product>) => {
      const product = action.payload;
      if (product.stock <= 0) return;

      const existing = state.items.find((i) => i.product.id === product.id);
      if (existing) {
        if (existing.quantity < product.stock) {
          existing.quantity += 1;
        }
      } else {
        state.items.push({ product, quantity: 1 });
      }
      saveCart(state.items);
    },
    updateQuantity: (
      state,
      action: PayloadAction<{ productId: string; quantity: number }>,
    ) => {
      const { productId, quantity } = action.payload;
      const idx = state.items.findIndex((i) => i.product.id === productId);
      if (idx === -1) return;

      if (quantity <= 0) {
        state.items.splice(idx, 1);
      } else {
        const maxStock = state.items[idx].product.stock;
        state.items[idx].quantity = Math.min(quantity, maxStock);
      }
      saveCart(state.items);
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((i) => i.product.id !== action.payload);
      saveCart(state.items);
    },
    clearCart: (state) => {
      state.items = [];
      state.promo = null;
      state.promoError = null;
      saveCart([]);
    },
    removePromo: (state) => {
      state.promo = null;
      state.promoError = null;
    },
    clearLastOrder: (state) => {
      state.lastOrder = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(applyPromoCode.fulfilled, (state, action) => {
        state.promo = action.payload;
        state.promoError = null;
      })
      .addCase(applyPromoCode.rejected, (state, action) => {
        state.promo = null;
        state.promoError = action.payload as string;
      })
      .addCase(submitOrder.pending, (state) => {
        state.checkingOut = true;
        state.checkoutError = null;
      })
      .addCase(submitOrder.fulfilled, (state, action) => {
        state.checkingOut = false;
        state.lastOrder = action.payload;
        state.items = [];
        state.promo = null;
        state.isOpen = false;
        saveCart([]);
      })
      .addCase(submitOrder.rejected, (state, action) => {
        state.checkingOut = false;
        state.checkoutError = action.payload as string;
      });
  },
});

export const {
  toggleCartDrawer,
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
  removePromo,
  clearLastOrder,
} = cartSlice.actions;

// Memoized Cart Totals Selector
export const selectCartTotals = createSelector(
  [
    (state: { cart: CartState }) => state.cart.items,
    (state: { cart: CartState }) => state.cart.promo,
  ],
  (items, promo) => {
    const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = items.reduce(
      (sum, i) => sum + i.product.price * i.quantity,
      0,
    );

    let discount = 0;
    if (promo && subtotal >= promo.minSubtotal) {
      discount =
        promo.type === "percent"
          ? Math.round((subtotal * promo.value) / 100)
          : promo.value;
    }

    const discountedSubtotal = Math.max(0, subtotal - discount);
    const shipping =
      discountedSubtotal >= 999 || discountedSubtotal === 0 ? 0 : 79;
    const tax = Math.round(discountedSubtotal * 0.18);
    const grandTotal = discountedSubtotal + shipping + tax;

    return { totalCount, subtotal, discount, shipping, tax, grandTotal };
  },
);

export default cartSlice.reducer;
```

```typescript
// src/store/store.ts
import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./productsSlice";
import cartReducer from "./cartSlice";

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

---

#### 4. UI Components (`src/components/`)

```js
// src/components/Navbar.tsx
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import { setSearch } from '../store/productsSlice';
import { toggleCartDrawer, selectCartTotals } from '../store/cartSlice';

export const Navbar: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const search = useSelector((state: RootState) => state.products.search);
  const { totalCount } = useSelector(selectCartTotals);

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 30,
        backgroundColor: '#0f172a',
        color: '#fff',
        padding: '0.9rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        flexWrap: 'wrap',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <strong style={{ fontSize: '1.3rem', letterSpacing: '-0.02em' }}>ShopSwift</strong>
        <span style={{ fontSize: '0.75rem', backgroundColor: '#2563eb', padding: '0.15rem 0.5rem', borderRadius: '999px' }}>
          Store
        </span>
      </div>

      <input
        aria-label="Search products"
        value={search}
        onChange={(e) => dispatch(setSearch(e.target.value))}
        placeholder="Search keyboards, headphones, accessories..."
        style={{
          flex: 1,
          maxWidth: '480px',
          padding: '0.55rem 0.9rem',
          borderRadius: '8px',
          border: 'none',
          fontSize: '0.9rem',
          outline: 'none',
        }}
      />

      <button
        onClick={() => dispatch(toggleCartDrawer(true))}
        aria-label="Open shopping cart"
        style={{
          backgroundColor: '#2563eb',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          padding: '0.55rem 1rem',
          fontWeight: 600,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
        }}
      >
        <span>🛒 Cart</span>
        <span
          style={{
            backgroundColor: '#fff',
            color: '#0f172a',
            borderRadius: '999px',
            padding: '0.1rem 0.5rem',
            fontSize: '0.8rem',
            fontWeight: 700,
          }}
        >
          {totalCount}
        </span>
      </button>
    </header>
  );
};

```

```js
// src/components/ProductCard.tsx
import React from 'react';
import { Product } from '../types';

interface Props {
  product: Product;
  inCartQty: number;
  onAdd: (product: Product) => void;
  onUpdateQty: (productId: string, qty: number) => void;
}

export const ProductCard: React.FC<Props> = React.memo(({ product, inCartQty, onAdd, onUpdateQty }) => {
  const outOfStock = product.stock <= 0;

  return (
    <article
      style={{
        backgroundColor: '#fff',
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div>
        <div style={{ position: 'relative', height: '190px', backgroundColor: '#f1f5f9' }}>
          <img
            src={product.image}
            alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <span
            style={{
              position: 'absolute',
              top: '0.65rem',
              left: '0.65rem',
              backgroundColor: 'rgba(15, 23, 42, 0.8)',
              color: '#fff',
              fontSize: '0.72rem',
              padding: '0.2rem 0.55rem',
              borderRadius: '999px',
            }}
          >
            {product.category}
          </span>
        </div>

        <div style={{ padding: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#64748b' }}>
            <span>★ {product.rating}</span>
            <span style={{ color: product.stock <= 5 ? '#dc2626' : '#16a34a', fontWeight: 600 }}>
              {outOfStock ? 'Out of stock' : `${product.stock} in stock`}
            </span>
          </div>

          <h3 style={{ margin: '0.35rem 0', fontSize: '1rem', color: '#0f172a' }}>{product.name}</h3>
          <p style={{ margin: 0, fontSize: '0.83rem', color: '#64748b', lineHeight: 1.4 }}>
            {product.description}
          </p>
        </div>
      </div>

      <div
        style={{
          padding: '0.85rem 1rem',
          borderTop: '1px solid #f1f5f9',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <strong style={{ fontSize: '1.15rem', color: '#0f172a' }}>
          ₹{product.price.toLocaleString('en-IN')}
        </strong>

        {inCartQty === 0 ? (
          <button
            disabled={outOfStock}
            onClick={() => onAdd(product)}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: outOfStock ? '#cbd5e1' : '#2563eb',
              color: '#fff',
              fontWeight: 600,
              cursor: outOfStock ? 'not-allowed' : 'pointer',
            }}
          >
            + Add to Cart
          </button>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              aria-label="Decrease quantity"
              onClick={() => onUpdateQty(product.id, inCartQty - 1)}
              style={{ width: '30px', height: '30px', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#fff', cursor: 'pointer', fontWeight: 700 }}
            >
              −
            </button>
            <strong style={{ minWidth: '20px', textAlign: 'center' }}>{inCartQty}</strong>
            <button
              aria-label="Increase quantity"
              disabled={inCartQty >= product.stock}
              onClick={() => onUpdateQty(product.id, inCartQty + 1)}
              style={{ width: '30px', height: '30px', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#fff', cursor: 'pointer', fontWeight: 700 }}
            >
              +
            </button>
          </div>
        )}
      </div>
    </article>
  );
});

```

```js
// src/components/CartDrawer.tsx
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import {
  toggleCartDrawer,
  updateQuantity,
  removeFromCart,
  clearCart,
  applyPromoCode,
  removePromo,
  selectCartTotals,
} from '../store/cartSlice';

export const CartDrawer: React.FC<{ onProceedCheckout: () => void }> = ({ onProceedCheckout }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, isOpen, promo, promoError } = useSelector((state: RootState) => state.cart);
  const { subtotal, discount, shipping, tax, grandTotal } = useSelector(selectCartTotals);

  const [promoInput, setPromoInput] = useState('');

  if (!isOpen) return null;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    dispatch(applyPromoCode({ code: promoInput, subtotal }));
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.45)',
        zIndex: 50,
        display: 'flex',
        justifyContent: 'flex-end',
      }}
    >
      <aside
        aria-label="Shopping Cart Drawer"
        style={{
          width: '100%',
          maxWidth: '430px',
          backgroundColor: '#fff',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '1.25rem',
          overflowY: 'auto',
        }}
      >
        {/* Drawer Header */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '0.85rem', borderBottom: '1px solid #e2e8f0' }}>
            <h2 style={{ margin: 0, fontSize: '1.2rem' }}>Your Cart ({items.length})</h2>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {items.length > 0 && (
                <button
                  onClick={() => dispatch(clearCart())}
                  style={{ background: 'none', border: 'none', color: '#dc2626', fontSize: '0.8rem', cursor: 'pointer' }}
                >
                  Clear All
                </button>
              )}
              <button
                onClick={() => dispatch(toggleCartDrawer(false))}
                aria-label="Close cart"
                style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>
          </div>

          {/* Cart Items */}
          {items.length === 0 ? (
            <p style={{ color: '#64748b', textAlign: 'center', marginTop: '3rem' }}>
              Your cart is empty. Add products from the catalog to begin.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '1rem' }}>
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  style={{
                    display: 'flex',
                    gap: '0.75rem',
                    paddingBottom: '0.85rem',
                    borderBottom: '1px solid #f1f5f9',
                    alignItems: 'center',
                  }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{ width: '58px', height: '58px', objectFit: 'cover', borderRadius: '8px' }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{product.name}</div>
                    <div style={{ fontSize: '0.82rem', color: '#64748b' }}>
                      ₹{product.price.toLocaleString('en-IN')} × {quantity} ={' '}
                      <strong>₹{(product.price * quantity).toLocaleString('en-IN')}</strong>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.4rem' }}>
                      <button
                        onClick={() => dispatch(updateQuantity({ productId: product.id, quantity: quantity - 1 }))}
                        style={{ width: '24px', height: '24px', borderRadius: '4px', border: '1px solid #cbd5e1', background: '#fff', cursor: 'pointer' }}
                      >
                        −
                      </button>
                      <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{quantity}</span>
                      <button
                        disabled={quantity >= product.stock}
                        onClick={() => dispatch(updateQuantity({ productId: product.id, quantity: quantity + 1 }))}
                        style={{ width: '24px', height: '24px', borderRadius: '4px', border: '1px solid #cbd5e1', background: '#fff', cursor: 'pointer' }}
                      >
                        +
                      </button>
                      <button
                        onClick={() => dispatch(removeFromCart(product.id))}
                        style={{ marginLeft: 'auto', border: 'none', background: 'none', color: '#dc2626', fontSize: '0.75rem', cursor: 'pointer' }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Promo & Summary Footer */}
        {items.length > 0 && (
          <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1rem', marginTop: '1rem' }}>
            {promo ? (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#dcfce7', color: '#166534', padding: '0.5rem 0.75rem', borderRadius: '6px', fontSize: '0.82rem', marginBottom: '0.75rem' }}>
                <span>Promo <strong>{promo.code}</strong> applied!</span>
                <button onClick={() => dispatch(removePromo())} style={{ border: 'none', background: 'none', color: '#166534', fontWeight: 700, cursor: 'pointer' }}>✕</button>
              </div>
            ) : (
              <form onSubmit={handleApplyPromo} style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.5rem' }}>
                <input
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (SAVE10 / WELCOME200)"
                  style={{ flex: 1, padding: '0.45rem 0.65rem', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
                />
                <button type="submit" style={{ padding: '0.45rem 0.85rem', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#f8fafc', fontWeight: 600, cursor: 'pointer', fontSize: '0.82rem' }}>
                  Apply
                </button>
              </form>
            )}
            {promoError && <div style={{ color: '#dc2626', fontSize: '0.78rem', marginBottom: '0.5rem' }}>{promoError}</div>}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.875rem', color: '#475569' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              {discount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#16a34a' }}>
                  <span>Discount</span>
                  <span>− ₹{discount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Shipping {subtotal >= 999 && '(Free ≥ ₹999)'}</span>
                <span>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Estimated GST (18%)</span>
                <span>₹{tax.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.05rem', fontWeight: 700, color: '#0f172a', paddingTop: '0.4rem', borderTop: '1px solid #e2e8f0' }}>
                <span>Grand Total</span>
                <span>₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              onClick={onProceedCheckout}
              style={{
                width: '100%',
                marginTop: '0.9rem',
                padding: '0.75rem',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#2563eb',
                color: '#fff',
                fontWeight: 700,
                fontSize: '0.95rem',
                cursor: 'pointer',
              }}
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};

```

```js
// src/components/CheckoutModal.tsx
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import { submitOrder, selectCartTotals, clearLastOrder } from '../store/cartSlice';
import { fetchProducts } from '../store/productsSlice';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const CheckoutModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, promo, checkingOut, checkoutError, lastOrder } = useSelector((state: RootState) => state.cart);
  const { grandTotal } = useSelector(selectCartTotals);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  if (!isOpen && !lastOrder) return null;

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await dispatch(
      submitOrder({
        items: items.map((i) => ({ productId: i.product.id, quantity: i.quantity })),
        customer: { fullName, phone, address },
        promoCode: promo?.code,
      })
    );
    if (submitOrder.fulfilled.match(result)) {
      dispatch(fetchProducts()); // Refresh updated inventory counts
      onClose();
    }
  };

  // Order Confirmation Receipt View
  if (lastOrder) {
    return (
      <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.5)', zIndex: 60, display: 'grid', placeItems: 'center', padding: '1rem' }}>
        <div style={{ backgroundColor: '#fff', borderRadius: '14px', maxWidth: '460px', width: '100%', padding: '1.75rem' }}>
          <div style={{ color: '#16a34a', fontWeight: 700, fontSize: '0.9rem' }}>✓ ORDER CONFIRMED</div>
          <h2 style={{ margin: '0.25rem 0 0.75rem' }}>Thank you, {lastOrder.customer.fullName}!</h2>
          <p style={{ fontSize: '0.85rem', color: '#475569' }}>
            Order ID: <strong>{lastOrder.orderId}</strong> • Tracking: <strong>{lastOrder.trackingId}</strong>
          </p>

          <div style={{ backgroundColor: '#f8fafc', padding: '0.85rem', borderRadius: '8px', margin: '1rem 0', fontSize: '0.85rem' }}>
            {lastOrder.items.map((item) => (
              <div key={item.productId} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                <span>{item.name} × {item.quantity}</span>
                <strong>₹{item.lineTotal.toLocaleString('en-IN')}</strong>
              </div>
            ))}
            <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '0.5rem', marginTop: '0.5rem', display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
              <span>Total Paid</span>
              <span>₹{lastOrder.summary.grandTotal.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <button
            onClick={() => dispatch(clearLastOrder())}
            style={{ width: '100%', padding: '0.65rem', borderRadius: '8px', border: 'none', backgroundColor: '#2563eb', color: '#fff', fontWeight: 600, cursor: 'pointer' }}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.5)', zIndex: 60, display: 'grid', placeItems: 'center', padding: '1rem' }}>
      <form
        onSubmit={handlePlaceOrder}
        style={{ backgroundColor: '#fff', borderRadius: '14px', maxWidth: '440px', width: '100%', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ margin: 0, fontSize: '1.2rem' }}>Delivery Details</h2>
          <button type="button" onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '1.1rem', cursor: 'pointer' }}>✕</button>
        </div>

        {checkoutError && <div role="alert" style={{ color: '#dc2626', fontSize: '0.85rem' }}>{checkoutError}</div>}

        <input
          required
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          style={{ padding: '0.6rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
        />
        <input
          required
          type="tel"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={{ padding: '0.6rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
        />
        <textarea
          required
          rows={3}
          placeholder="Complete Shipping Address & PIN Code"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          style={{ padding: '0.6rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
        />

        <button
          type="submit"
          disabled={checkingOut}
          style={{
            padding: '0.75rem',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: '#16a34a',
            color: '#fff',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          {checkingOut ? 'Placing Order...' : `Place Order (₹${grandTotal.toLocaleString('en-IN')})`}
        </button>
      </form>
    </div>
  );
};

```

---

#### 5. Main Storefront & Entry Point (`src/App.tsx`)

```js
import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store, RootState, AppDispatch } from './store/store';
import {
  fetchProducts,
  setCategory,
  setSortBy,
  selectFilteredProducts,
  SortOption,
} from './store/productsSlice';
import { addToCart, updateQuantity, toggleCartDrawer } from './store/cartSlice';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { Product } from './types';

const Storefront: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items: allProducts, loading, category, sortBy } = useSelector((state: RootState) => state.products);
  const filteredProducts = useSelector(selectFilteredProducts);
  const cartItems = useSelector((state: RootState) => state.cart.items);

  const [checkoutOpen, setCheckoutOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const categories = useMemo(() => {
    return ['All', ...Array.from(new Set(allProducts.map((p) => p.category)))];
  }, [allProducts]);

  const cartQtyMap = useMemo(() => {
    const map: Record<string, number> = {};
    cartItems.forEach((i) => { map[i.product.id] = i.quantity; });
    return map;
  }, [cartItems]);

  const handleAdd = useCallback((p: Product) => dispatch(addToCart(p)), [dispatch]);
  const handleUpdateQty = useCallback(
    (productId: string, quantity: number) => dispatch(updateQuantity({ productId, quantity })),
    [dispatch]
  );

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: 'system-ui, sans-serif', color: '#0f172a' }}>
      <Navbar />

      <main style={{ maxWidth: '1240px', margin: '0 auto', padding: '1.5rem' }}>
        {/* Category Pills & Sorting Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => dispatch(setCategory(cat))}
                style={{
                  padding: '0.45rem 0.95rem',
                  borderRadius: '999px',
                  border: category === cat ? 'none' : '1px solid #cbd5e1',
                  backgroundColor: category === cat ? '#0f172a' : '#fff',
                  color: category === cat ? '#fff' : '#334155',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <select
            aria-label="Sort products"
            value={sortBy}
            onChange={(e) => dispatch(setSortBy(e.target.value as SortOption))}
            style={{ padding: '0.5rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#fff' }}
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Customer Rating</option>
          </select>
        </div>

        {/* Product Grid */}
        {loading ? (
          <p style={{ color: '#64748b' }}>Loading catalog...</p>
        ) : filteredProducts.length === 0 ? (
          <p style={{ color: '#64748b' }}>No products match your search or category filter.</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: '1.25rem' }}>
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                inCartQty={cartQtyMap[product.id] || 0}
                onAdd={handleAdd}
                onUpdateQty={handleUpdateQty}
              />
            ))}
          </div>
        )}
      </main>

      <CartDrawer
        onProceedCheckout={() => {
          dispatch(toggleCartDrawer(false));
          setCheckoutOpen(true);
        }}
      />

      <CheckoutModal isOpen={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </div>
  );
};

export default function App() {
  return (
    <Provider store={store}>
      <Storefront />
    </Provider>
  );
}

```

---

### Quick Start

1. **Start Backend:**

```bash
cd backend
npm install
npm start

```

1. **Start Frontend:**

```bash
cd frontend
npm install
npm run dev

```
