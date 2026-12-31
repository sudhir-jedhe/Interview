# **Senior React Developer Interview – Complete Coding & System Design Solutions**

We'll use a **Swiggy-style restaurant application** as the common project so that the coding-round questions connect to the system-design round.

**Technology stack**

- React 19 + TypeScript
- Vite
- CSS Grid and Flexbox
- React Hooks
- TanStack Query for server state
- WebSockets for live order updates
- React Error Boundaries
- Virtualization for large lists

## **Round 1 – React coding**

## **1. Implement infinite scroll with API fetching and error handling**

**Requirements:**

- Load the first page automatically.
- Fetch more data when the user reaches the bottom.
- Show loading and error states.
- Prevent duplicate requests.
- Stop when there is no more data.
- Clean up observers and requests.

### **Implementation**

```typescript
import {
  useCallback,
  useEffect,
  useRef,
  useState
} from "react";

type Restaurant = {
  id: number;
  name: string;
};

export default function InfiniteRestaurants() {
  const [items, setItems] = useState<Restaurant[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasMore, setHasMore] = useState(true);

  const loaderRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<AbortController | null>(null);

  const fetchRestaurants = useCallback(async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    setError("");

    controllerRef.current?.abort();

    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      const response = await fetch(
        `/api/restaurants?page=${page}&limit=10`,
        { signal: controller.signal }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch restaurants");
      }

      const data = await response.json();

      setItems(previous => [
        ...previous,
        ...data.items
      ]);

      setHasMore(data.hasMore);
      setPage(previous => previous + 1);
    } catch (err) {
      if (
        err instanceof Error &&
        err.name !== "AbortError"
      ) {
        setError(err.message);
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, [page, loading, hasMore]);

  useEffect(() => {
    fetchRestaurants();

    return () => {
      controllerRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    const element = loaderRef.current;

    if (!element || !hasMore || error) return;

    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          fetchRestaurants();
        }
      },
      { rootMargin: "300px" }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [fetchRestaurants, hasMore, error]);

  return (
    <div>
      <div className="restaurant-list">
        {items.map(item => (
          <article key={item.id}>
            {item.name}
          </article>
        ))}
      </div>

      {loading && <p>Loading restaurants...</p>}

      {error && (
        <div>
          <p>{error}</p>
          <button onClick={fetchRestaurants}>
            Retry
          </button>
        </div>
      )}

      {!hasMore && <p>No more restaurants.</p>}

      <div ref={loaderRef} />
    </div>
  );
}
```

**Important interview discussion:** This is an illustrative implementation. In production, use a synchronous in-flight ref to prevent two observer callbacks from starting duplicate requests before React updates `loading`. Also use request IDs or cancellation to prevent stale results after filters change.

For APIs, cursor-based pagination is often preferable to large page offsets.

Example response:

```json
{
  "items": [
    { "id": 1, "name": "Pizza House" },
    { "id": 2, "name": "Burger Point" }
  ],
  "nextCursor": "restaurant_2",
  "hasMore": true
}
```

**Complexity:** Appending a page of \\(k\\) records costs approximately \\(O(k)\\), excluding React rendering and data processing.

## **2. Create debounced search functionality**

**Requirement:** Wait until the user stops typing before sending an API request.

```typescript
import { useEffect, useState } from "react";

export default function RestaurantSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `/api/restaurants?search=${encodeURIComponent(query)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Search failed");
        }

        const data = await response.json();
        setResults(data.items);
      } catch (err) {
        if (
          err instanceof Error &&
          err.name !== "AbortError"
        ) {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 400);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  return (
    <div>
      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search restaurants..."
      />

      {loading && <p>Searching...</p>}
      {error && <p role="alert">{error}</p>}

      {results.map(item => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  );
}
```

**Why use both debounce and AbortController?**

- Debounce prevents unnecessary requests from starting.
- AbortController cancels a request that has already started.
- A request ID or query check can provide additional protection against stale results.

## **3. Design a responsive grid layout**

Restaurant cards should automatically adjust to available screen width.

**Responsive restaurant grid**

[Zorko Brand of food lovers in KRC Road,Kumarpara ,Bharalumukh,Guwahati Assam Guwahati | Order Food Online | Swiggy](https://images.openai.com/static-rsc-4/ia1EYguHD03oAeHEZbBUOJ4mfpQaatTOwX0n123-t50-akwH78E6Un35ggX-Y5AR2vCrlC9L9WKrT2AROgrBUN5liAgPamkAg1-OdoUenBx9K_Wq25_C-pjf1uA4mWyzGngTBSzYNU-tCqqvrZxcu-7svGIf-YxdDuMFOeOtyMQ?purpose=inline)

**Pizza House**

Pizza · 30 min

[Burgers paneer tikki épicés sauce verte - Belappetit](https://images.openai.com/static-rsc-4/vQo-uQgW87_vIOyJCi7N6HpOb05Sotv7WfC0IGkkeDz_OYcFO9dKoufASrETMDjPsBkMBjlHVSkLt_eXKY93Q-s182GSXAyLFpmic7vzWFprNjgyztGcPgiP1BgpZmAmjBCNfrj5asEaCWxERxkjugMFsS-Dsl_Sd9H2kkN261o?purpose=inline)

**Burger Point**

Burgers · 25 min

[Order Food Online from Rajkamal Dal Bafle in Chhoti Gwaltoli, Indore | Swiggy](https://images.openai.com/static-rsc-4/nrl4EWKpE3WBV8qZ63HFe_S19G3JQa3XZmUHEhT9veVWeNOmFZHczp3rFB6gPiVb_lPPyoU-j1GycEYwG5ErGePzT36MYdGJXDZAGJaOXezsCsv7EHlk8SIglQhxFh-ONBz7ZaxaNd4LMPdGZc8NlgrbrUVFEu117DFvjK61_3A?purpose=inline)

**Thali Corner**

Indian · 35 min

[Cafe IDlish - Idli Dosa Relish in Goregaon East Mumbai | Order Food Online | Swiggy](https://images.openai.com/static-rsc-4/iMKDlBfAXlsXaeSR5xheVEw7Am85E1pMUscI7CX6ME8w2_bE38-ZaWdBKyTMXkn31wwwyXM4HAf4t2mQ1-H3lXJJl83AWElY_ysjRBqrY1kjm-D4IsDXyzVBBgAaSmnM6hij6wsW7UnvOfy0b8tdPgKTUCQi2igOHuGVdvnQDBk?purpose=inline)

**Dosa Express**

South Indian · 20 min

Illustrative restaurant cards.

### **CSS Grid implementation**

```css
.restaurant-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 20px;
  padding: 20px;
}

.restaurant-card {
  min-width: 0;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #ddd;
}

.restaurant-card img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}

@media (max-width: 600px) {
  .restaurant-grid {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 12px;
  }
}
```

Why `auto-fill` and `minmax()`?

- `auto-fill` creates as many columns as fit.
- `minmax(240px, 1fr)` maintains a minimum card width while distributing extra space.

# **Round 2 – Advanced React coding**

## **4. Implement custom&#x20;**`useDebounce`**&#x20;hook**

The purpose of this hook is to return a value only after it has remained unchanged for a specified duration.

```typescript
import { useEffect, useState } from "react";

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;
```

### **Usage**

```typescript
function Search() {
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(
    search,
    500
  );

  useEffect(() => {
    if (!debouncedSearch.trim()) return;

    console.log("API call:", debouncedSearch);
  }, [debouncedSearch]);

  return (
    <input
      value={search}
      onChange={e => setSearch(e.target.value)}
      placeholder="Search..."
    />
  );
}
```

### **Interview follow-up questions**

| Question                  | Answer                                      |
| ------------------------- | ------------------------------------------- |
| Why return cleanup?       | Clears previous timer                       |
| Why use generics?         | Supports string, number, objects, etc.      |
| Why useEffect?            | Synchronizes the timer with the value       |
| Can it work with objects? | Yes, but object identity affects triggering |
| Does it cancel API calls? | No, it only delays value updates            |

## **5. Optimize rendering for 10,000+ items**

Rendering 10,000 DOM elements at once can cause expensive layout, paint, and memory usage.

### **Optimization strategy**

1. Server-side pagination.
2. Virtual scrolling.
3. React.memo for expensive rows where useful.
4. Stable keys.
5. Avoid unnecessary state updates.
6. Move expensive computations outside rendering or into workers.
7. Use deferred updates for expensive filtering.

### **Virtualization example**

Install:

```bash
npm install react-window
```

A fixed-height list using the familiar `react-window` v1 API:

```typescript
import { FixedSizeList } from "react-window";

const Row = ({ index, style, data }: any) => {
  const restaurant = data[index];

  return (
    <div style={style}>
      {restaurant.name}
    </div>
  );
};

function RestaurantList({ restaurants }: any) {
  return (
    <FixedSizeList
      height={500}
      width="100%"
      itemCount={restaurants.length}
      itemSize={60}
      itemData={restaurants}
    >
      {Row}
    </FixedSizeList>
  );
}
```

Only the visible rows and a small overscan range are rendered.

**10,000 records vs virtualization**

Normal rendering

**10,000 DOM rows**

Virtualization example

**\~20–40 visible rows**

Illustrative numbers; actual rendered rows depend on viewport, row height, and overscan.

**Senior interview answer:** I would first profile the application, then use server-side filtering and pagination to reduce data transfer, virtualization to reduce DOM nodes, and memoization only where profiling identifies expensive repeated rendering.

## **6. Build a real-time order tracker using WebSockets**

**Requirement:** When an order status changes on the backend, the React application should update without refreshing the page.

Example order lifecycle:

1. **Order Placed**

   Completed

2. **Restaurant Accepted**

   Completed

3. **Preparing Food**

   In progress

4. **Out for Delivery**

   Pending

5. **Delivered**

   Pending

### **Architecture**

```plaintext
Restaurant / Delivery Partner
             |
             v
        Node.js API
             |
             v
       PostgreSQL
             |
             v
      WebSocket Server
             |
             v
        React Client
             |
             v
    Live Order Status UI
```

### **Node.js WebSocket server**

Install:

```bash
npm install express ws
npm install -D @types/ws
```

```typescript
import express from "express";
import { createServer } from "http";
import { WebSocketServer, WebSocket } from "ws";

const app = express();
const server = createServer(app);

const wss = new WebSocketServer({
  server,
  path: "/ws",
});

const clients = new Map<string, Set<WebSocket>>();

wss.on("connection", (ws, req) => {
  // In production, authenticate the connection
  // and authorize access to each order.

  const orderId = new URL(req.url!, "http://localhost").searchParams.get(
    "orderId",
  );

  if (!orderId) {
    ws.close(1008, "Order ID required");
    return;
  }

  const group = clients.get(orderId) ?? new Set();

  group.add(ws);
  clients.set(orderId, group);

  ws.on("close", () => {
    group.delete(ws);

    if (group.size === 0) {
      clients.delete(orderId);
    }
  });
});

function broadcastOrderUpdate(orderId: string, status: string) {
  const group = clients.get(orderId);

  if (!group) return;

  const message = JSON.stringify({
    type: "ORDER_STATUS",
    orderId,
    status,
    updatedAt: new Date().toISOString(),
  });

  for (const client of group) {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  }
}

server.listen(4000);
```

In production, the WebSocket connection must be authenticated, and the server must verify that the connected user is allowed to see that order. Never trust an arbitrary `orderId` supplied by the browser.

### **React WebSocket client**

```typescript
import { useEffect, useState } from "react";

function OrderTracker({ orderId }: {
  orderId: string;
}) {
  const [status, setStatus] = useState("PLACED");
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const socket = new WebSocket(
      `ws://localhost:4000/ws?orderId=${orderId}`
    );

    socket.onopen = () => setConnected(true);

    socket.onmessage = event => {
      const message = JSON.parse(event.data);

      if (
        message.type === "ORDER_STATUS" &&
        message.orderId === orderId
      ) {
        setStatus(message.status);
      }
    };

    socket.onclose = () => setConnected(false);

    return () => socket.close();
  }, [orderId]);

  return (
    <div>
      <p>Connection: {connected ? "Live" : "Disconnected"}</p>
      <h2>Order Status: {status}</h2>
    </div>
  );
}
```

### **Senior-level improvements**

The example above demonstrates the basic connection. A production tracker also needs:

- Reconnection with exponential backoff and jitter.
- Heartbeats and stale connection detection.
- Sequence numbers or version numbers to reject out-of-order updates.
- Initial status fetched from the REST API.
- Recovery after reconnect using the latest order version.
- Redis Pub/Sub or Kafka-backed fan-out across multiple WebSocket servers.
- Authentication and per-order authorization.
- A fallback polling strategy if WebSockets are unavailable.

**Important:** WebSockets provide a live communication channel, not durable message delivery. PostgreSQL remains the source of truth.

# **Round 3 – Application coding**

## **7. Display restaurants with filtering and sorting**

Requirements:

- Display restaurant cards.
- Search by name.
- Filter by cuisine.
- Sort by rating.
- Sort by delivery time.
- Show empty state.

### **Restaurant data**

```typescript
type Restaurant = {
  id: number;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: number;
  priceForTwo: number;
};

const restaurants: Restaurant[] = [
  {
    id: 1,
    name: "Pizza House",
    cuisine: "Italian",
    rating: 4.5,
    deliveryTime: 30,
    priceForTwo: 400,
  },
  {
    id: 2,
    name: "Burger Point",
    cuisine: "American",
    rating: 4.2,
    deliveryTime: 25,
    priceForTwo: 350,
  },
  {
    id: 3,
    name: "Thali Corner",
    cuisine: "Indian",
    rating: 4.7,
    deliveryTime: 35,
    priceForTwo: 300,
  },
];
```

### **Component implementation**

```typescript
import { useMemo, useState } from "react";

function RestaurantPage() {
  const [search, setSearch] = useState("");
  const [cuisine, setCuisine] = useState("All");
  const [sort, setSort] = useState("rating");

  const filteredRestaurants = useMemo(() => {
    let result = restaurants.filter(restaurant => {
      const matchesSearch = restaurant.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCuisine =
        cuisine === "All" ||
        restaurant.cuisine === cuisine;

      return matchesSearch && matchesCuisine;
    });

    result = [...result].sort((a, b) => {
      if (sort === "rating") {
        return b.rating - a.rating;
      }

      if (sort === "delivery") {
        return a.deliveryTime - b.deliveryTime;
      }

      return a.priceForTwo - b.priceForTwo;
    });

    return result;
  }, [search, cuisine, sort]);

  return (
    <div>
      <input
        placeholder="Search restaurant"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <select
        value={cuisine}
        onChange={e => setCuisine(e.target.value)}
      >
        <option>All</option>
        <option>Italian</option>
        <option>American</option>
        <option>Indian</option>
      </select>

      <select
        value={sort}
        onChange={e => setSort(e.target.value)}
      >
        <option value="rating">Rating</option>
        <option value="delivery">Delivery time</option>
        <option value="price">Price</option>
      </select>

      <div className="restaurant-grid">
        {filteredRestaurants.map(restaurant => (
          <article key={restaurant.id}>
            <h3>{restaurant.name}</h3>
            <p>{restaurant.cuisine}</p>
            <p>Rating: {restaurant.rating}</p>
            <p>{restaurant.deliveryTime} min</p>
            <p>₹{restaurant.priceForTwo} for two</p>
          </article>
        ))}
      </div>

      {filteredRestaurants.length === 0 && (
        <p>No restaurants found.</p>
      )}
    </div>
  );
}
```

**Complexity:** Filtering takes \\(O(n)\\); sorting takes \\(O(n \log n)\\).

For large restaurant datasets, move filtering, sorting, and pagination to the backend.

## **8. Implement cart system with real-time price updates**

Requirements:

- Add items.
- Remove items.
- Increase/decrease quantity.
- Automatically calculate subtotal.
- Apply discount.
- Recalculate total whenever cart changes.

### **Cart data structure**

```typescript
type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  discountPercent: number;
};
```

### **Reducer implementation**

```typescript
import { useMemo, useReducer } from "react";

type Action =
  | { type: "ADD"; item: Omit<CartItem, "quantity"> }
  | { type: "REMOVE"; id: number }
  | { type: "INCREMENT"; id: number }
  | { type: "DECREMENT"; id: number }
  | { type: "DISCOUNT"; value: number };

const initialState: CartState = {
  items: [],
  discountPercent: 0
};

function cartReducer(
  state: CartState,
  action: Action
): CartState {
  switch (action.type) {
    case "ADD": {
      const existing = state.items.find(
        item => item.id === action.item.id
      );

      if (existing) {
        return {
          ...state,
          items: state.items.map(item =>
            item.id === action.item.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }

      return {
        ...state,
        items: [
          ...state.items,
          { ...action.item, quantity: 1 }
        ]
      };
    }

    case "REMOVE":
      return {
        ...state,
        items: state.items.filter(
          item => item.id !== action.id
        )
      };

    case "INCREMENT":
    case "DECREMENT":
      return {
        ...state,
        items: state.items
          .map(item => {
            if (item.id !== action.id) return item;

            const change =
              action.type === "INCREMENT" ? 1 : -1;

            return {
              ...item,
              quantity: item.quantity + change
            };
          })
          .filter(item => item.quantity > 0)
      };

    case "DISCOUNT":
      return {
        ...state,
        discountPercent: Math.min(
          100,
          Math.max(0, action.value)
        )
      };

    default:
      return state;
  }
}

function Cart() {
  const [state, dispatch] = useReducer(
    cartReducer,
    initialState
  );

  const subtotal = useMemo(
    () =>
      state.items.reduce(
        (sum, item) =>
          sum + item.price * item.quantity,
        0
      ),
    [state.items]
  );

  const discount =
    subtotal * state.discountPercent / 100;

  const total = subtotal - discount;

  return (
    <div>
      <h2>Shopping Cart</h2>

      {state.items.map(item => (
        <div key={item.id}>
          {item.name} - ₹{item.price}

          <button
            onClick={() =>
              dispatch({
                type: "DECREMENT",
                id: item.id
              })
            }
          >
            -
          </button>

          {item.quantity}

          <button
            onClick={() =>
              dispatch({
                type: "INCREMENT",
                id: item.id
              })
            }
          >
            +
          </button>

          <button
            onClick={() =>
              dispatch({
                type: "REMOVE",
                id: item.id
              })
            }
          >
            Remove
          </button>
        </div>
      ))}

      <p>Subtotal: ₹{subtotal}</p>
      <p>Discount: ₹{discount}</p>
      <h3>Total: ₹{total}</h3>
    </div>
  );
}
```

**Senior-level considerations:**

- Use integer paise rather than floating-point rupees for money calculations.
- The server must calculate and validate final prices.
- Never trust client-side discounts or product prices.
- Revalidate inventory and offer eligibility at checkout.
- Use an idempotency key for order creation and payment.
- Derive totals from cart state rather than storing duplicate subtotal and total state.

## **9. Add Error Boundaries and loading states**

React Error Boundaries catch errors during rendering and lifecycle processing in their descendant component tree.

They do not automatically catch event-handler errors or ordinary asynchronous errors.

### **Error Boundary**

```typescript
import React from "react";

type Props = {
  children: React.ReactNode;
};

type State = {
  hasError: boolean;
};

class ErrorBoundary extends React.Component<
  Props,
  State
> {
  state: State = {
    hasError: false
  };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error("Component error:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div>
          <h2>Something went wrong.</h2>
          <button
            onClick={() =>
              this.setState({ hasError: false })
            }
          >
            Try again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
```

### **Suspense loading state**

```typescript
import { lazy, Suspense } from "react";

const RestaurantMenu = lazy(
  () => import("./RestaurantMenu")
);

function RestaurantPage() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<p>Loading menu...</p>}>
        <RestaurantMenu />
      </Suspense>
    </ErrorBoundary>
  );
}
```

Note that `Suspense` displays a fallback only when a descendant suspends. It does not automatically handle ordinary fetch calls made inside `useEffect`.

For data fetching, use a library such as TanStack Query or an explicit loading/error state.

**Production improvement:** Place separate boundaries around independently failing sections such as restaurant details, menu, recommendations, and order tracking. A menu error should not bring down the entire page.

## **10. Make the application responsive**

Use mobile-first styling.

```css
.page {
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  gap: 24px;
  padding: 24px;
}

.sidebar {
  display: block;
}

.content {
  min-width: 0;
}

.restaurant-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

@media (max-width: 1024px) {
  .restaurant-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .page {
    grid-template-columns: 1fr;
    padding: 12px;
  }

  .sidebar {
    display: none;
  }

  .restaurant-grid {
    grid-template-columns: 1fr;
  }
}
```

Also consider:

- Touch-friendly buttons.
- Accessible navigation.
- Responsive images.
- Avoiding horizontal overflow.
- Keyboard accessibility.
- Reduced-motion preferences.
- Testing at real device widths.

# **Round 4 – System Design**

## **11. Design Swiggy's Restaurant Page architecture with real-time order updates**

Let's design a scalable restaurant application.

### **High-level architecture**

**React Application**

Restaurant page · Menu · Cart · Order tracker

**API Gateway**

Authentication · Routing · Rate limiting

**Restaurant Service**

Details · Search

**Menu Service**

Items · Availability

**Cart Service**

Items · Pricing

**Order Service**

Order lifecycle

**Payment Service**

Payment processing

**Delivery Service**

Assignment · Tracking

**Kafka / Event Streaming**

OrderCreated · PaymentCompleted · OrderUpdated

PostgreSQL

Redis

WebSocket

### **Restaurant page component architecture**

```plaintext
App
│
├── Header
│   ├── Logo
│   ├── LocationSelector
│   ├── SearchBar
│   └── CartIcon
│
├── RestaurantPage
│   │
│   ├── RestaurantInfo
│   │   ├── RestaurantName
│   │   ├── Rating
│   │   └── DeliveryTime
│   │
│   ├── RestaurantFilters
│   │   ├── SearchMenu
│   │   └── CuisineFilters
│   │
│   ├── MenuSection
│   │   ├── CategoryList
│   │   └── MenuItems
│   │
│   ├── Recommendations
│   │
│   └── CartPanel
│
└── OrderTrackingPage
    ├── OrderStatus
    ├── DeliveryPartner
    ├── LiveMap
    └── EstimatedArrival
```

### **Real-time order update flow**

```plaintext
Restaurant accepts order
          |
          v
     Order Service
          |
          v
    Update PostgreSQL
          |
          v
    Publish OrderUpdated
          |
          v
        Kafka
          |
          v
    WebSocket Gateway
          |
          v
      React Client
          |
          v
    Update Order UI
```

Use the database transaction and transactional outbox pattern to ensure that committed order changes are eventually published.

### **Order status model**

```typescript
type OrderStatus =
  | "PLACED"
  | "ACCEPTED"
  | "PREPARING"
  | "READY"
  | "PICKED_UP"
  | "DELIVERED"
  | "CANCELLED";
```

The backend should enforce valid state transitions. For example, a delivered order must not unexpectedly return to preparing.

## **12. Component architecture and code-splitting strategy**

For a large-scale application, organize code by feature rather than putting everything into a single components folder.

### **Recommended folder structure**

```plaintext
src/
│
├── app/
│   ├── App.tsx
│   ├── router.tsx
│   └── providers.tsx
│
├── components/
│   ├── Button/
│   ├── Modal/
│   ├── Loader/
│   └── ErrorBoundary/
│
├── features/
│   ├── restaurant/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   └── RestaurantPage.tsx
│   │
│   ├── cart/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── cartReducer.ts
│   │   └── CartPage.tsx
│   │
│   ├── order/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── OrderTracking.tsx
│   │
│   └── auth/
│       ├── components/
│       ├── services/
│       └── AuthProvider.tsx
│
├── hooks/
├── services/
├── utils/
├── types/
└── styles/
```

### **Route-based lazy loading**

```typescript
import { lazy, Suspense } from "react";
import {
  createBrowserRouter,
  RouterProvider
} from "react-router-dom";

const RestaurantPage = lazy(
  () => import("./features/restaurant/RestaurantPage")
);

const CartPage = lazy(
  () => import("./features/cart/CartPage")
);

const OrderTracking = lazy(
  () => import("./features/order/OrderTracking")
);

const router = createBrowserRouter([
  {
    path: "/restaurant/:id",
    element: <RestaurantPage />
  },
  {
    path: "/cart",
    element: <CartPage />
  },
  {
    path: "/orders/:orderId",
    element: <OrderTracking />
  }
]);

export default function App() {
  return (
    <Suspense fallback={<p>Loading page...</p>}>
      <RouterProvider router={router} />
    </Suspense>
  );
}
```

**Code splitting strategy:**

- Route-level splitting for restaurant, cart, and tracking pages.
- Component-level splitting for heavy maps, charts, and recommendation modules.
- Keep commonly used UI components in the shared bundle.
- Analyze bundle size before splitting everything.
- Preload likely next routes when appropriate.

## **13. State management, data fetching and caching**

A senior developer should not put every application value into Redux or Context.

Choose state management according to the type of data.

| State                    | Recommended approach    |
| ------------------------ | ----------------------- |
| Modal open/close         | Local `useState`        |
| Selected menu category   | Local state or URL      |
| Cart shared across pages | Redux Toolkit / Context |
| Restaurant API data      | TanStack Query          |
| User authentication      | Auth provider / session |
| Order tracking           | WebSocket + query cache |
| Search filters           | URL search parameters   |
| Form values              | React Hook Form         |

### **Example: TanStack Query**

Install:

```bash
npm install @tanstack/react-query
```

Fetch restaurant data:

```typescript
import { useQuery } from "@tanstack/react-query";

function useRestaurant(id: string) {
  return useQuery({
    queryKey: ["restaurant", id],
    queryFn: async () => {
      const response = await fetch(`/api/restaurants/${id}`);

      if (!response.ok) {
        throw new Error("Failed to fetch restaurant");
      }

      return response.json();
    },
    staleTime: 60_000,
  });
}
```

Usage:

```typescript
function RestaurantDetails({ id }: { id: string }) {
  const {
    data,
    isPending,
    isError,
    refetch
  } = useRestaurant(id);

  if (isPending) return <p>Loading...</p>;

  if (isError) {
    return (
      <button onClick={() => refetch()}>
        Retry
      </button>
    );
  }

  return <h1>{data.name}</h1>;
}
```

### **Caching strategy**

| Data               | Caching strategy                 |
| ------------------ | -------------------------------- |
| Restaurant details | Short-lived cache                |
| Menu               | Cache with invalidation          |
| Restaurant images  | CDN                              |
| User profile       | User-scoped cache                |
| Cart               | Client state + server validation |
| Order status       | Query cache updated by WebSocket |
| Payment status     | Authoritative server lookup      |

For order tracking, WebSocket events can update the TanStack Query cache:

```typescript
queryClient.setQueryData(["order", orderId], (previous: any) => ({
  ...previous,
  status: message.status,
  version: message.version,
}));
```

Before applying an event, compare its version with the cached version. This prevents older events from overwriting newer order status.

## **14. Performance optimization and error handling**

### **Performance checklist**

| Area                   | Technique                           |
| ---------------------- | ----------------------------------- |
| Initial load           | Code splitting                      |
| Large lists            | Virtualization                      |
| API calls              | Debouncing and caching              |
| Re-rendering           | React.memo where useful             |
| Expensive calculations | useMemo where justified             |
| Images                 | Lazy loading and responsive formats |
| Search                 | Server-side filtering               |
| Rendering              | Keep state local                    |
| Real-time updates      | Batch/coalesce frequent events      |
| Network                | CDN and compression                 |

### **Core Web Vitals**

| Metric | What it measures           | Good target   |
| ------ | -------------------------- | ------------- |
| LCP    | Main content loading       | ≤ 2.5 seconds |
| INP    | Interaction responsiveness | ≤ 200 ms      |
| CLS    | Visual layout stability    | ≤ 0.1         |

These are Google's commonly used good thresholds, measured at the 75th percentile.

### **Error handling strategy**

Use different handling mechanisms for different failures.

| Failure                  | Handling                          |
| ------------------------ | --------------------------------- |
| API returns 500          | Error UI and retry                |
| Network unavailable      | Offline message                   |
| API returns 404          | Not-found page                    |
| Invalid form data        | Inline validation                 |
| Component render crashes | Error Boundary                    |
| WebSocket disconnects    | Reconnect                         |
| Payment timeout          | Reconciliation                    |
| Session expired          | Controlled authentication refresh |

### **Production monitoring**

- React errors: Sentry.
- API latency: OpenTelemetry/APM.
- Web Vitals: Browser monitoring.
- Backend logs: Pino.
- Infrastructure metrics: Prometheus and Grafana.
- Distributed tracing: OpenTelemetry.

# **Final interview preparation checklist**

Here are the concepts you should be able to implement independently.

**Coding preparation progress**

# **0%**

0 of 15 completed

Infinite scrolling with IntersectionObserver

Debounced search with AbortController

Custom useDebounce hook

Responsive CSS Grid

Virtualized list of 10,000 items

WebSocket order tracker

Restaurant filtering and sorting

Cart using useReducer

Error Boundary and Suspense

Route-based code splitting

TanStack Query caching

Real-time query cache updates

Responsive mobile layout

API error and retry handling

Production monitoring and Web Vitals

Reset progress

**My recommendation:** Build one complete restaurant application rather than 15 disconnected coding exercises. Start with restaurant listing and search, add infinite scrolling, implement the cart, and finish with live order tracking. This demonstrates React coding, architecture, state management, performance, and real-time communication in one interview-ready project.
