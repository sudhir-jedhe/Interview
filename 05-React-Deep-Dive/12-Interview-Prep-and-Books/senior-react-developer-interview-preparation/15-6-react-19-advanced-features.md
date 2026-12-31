# **6. React 19 & Advanced Features**

## **21. What are React Server Components, and how do they work?**

React Server Components (RSC) allow components to render on the server without sending their component implementation to the browser.

They are particularly useful for applications that need server-side data access and reduced client-side JavaScript.

### **Traditional Client Component**

```javascript
function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then(setProducts);
  }, []);

  return (
    <ul>
      {products.map((product) => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
}
```

The browser loads the component, then requests the data.

### **Server Component example**

In a React Server Components-compatible framework:

```javascript
// Server Component
export default async function Products() {
  const response = await fetch("https://example.com/api/products");

  const products = await response.json();

  return (
    <ul>
      {products.map((product) => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
}
```

The server fetches the data and renders the component.

### **Server vs Client Components**

| Server Components                                   | Client Components                           |
| --------------------------------------------------- | ------------------------------------------- |
| Render on the server                                | Hydrate and run in the browser              |
| Can access server-side resources                    | Handle browser interactions                 |
| Cannot use state/effect hooks                       | Can use React hooks                         |
| Component implementation isn't shipped as client JS | Component JavaScript is sent to the browser |
| Suitable for data-heavy rendering                   | Suitable for interactive UI                 |

In frameworks such as Next.js, components are Server Components by default unless marked with `"use client"`.

```javascript
"use client";

import { useState } from "react";

export default function AddToCart() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount((c) => c + 1)}>Add to cart: {count}</button>
  );
}
```

### **Important considerations**

- Server Components can render Client Components.
- Client Components can receive rendered Server Component content through composition.
- Server Components cannot use browser APIs, event handlers or interactive state hooks.
- Server-only credentials and database access must stay on the server.
- Props crossing the server/client boundary must be serializable according to React's supported serialization rules.
- RSC requires a compatible framework or bundler integration; ordinary client-side Vite React applications don't automatically gain RSC support.

**Senior-level answer:**

"I use Server Components to move data access and non-interactive rendering to the server, reducing client JavaScript. I use Client Components for interactions such as forms, menus, state and browser APIs. I choose the boundary based on where the functionality needs to execute."

## **22. What is the difference between **`useActionState`** and **`useTransition`**?**

Both help manage asynchronous UI updates, but their responsibilities are different.

| `useActionState`                             | `useTransition`                                  |
| -------------------------------------------- | ------------------------------------------------ |
| Manages state associated with an Action      | Marks updates as non-urgent                      |
| Returns action state and pending status      | Returns pending status and a transition function |
| Useful for forms and submissions             | Useful for expensive UI transitions              |
| Supports previous state passed to the action | Can wrap state updates and Actions               |

### **Example: useActionState**

```javascript
import { useActionState } from "react";

async function submitForm(previousState, formData) {
  const name = formData.get("name");

  if (!name) {
    return {
      success: false,
      message: "Name is required",
    };
  }

  await saveUser({ name });

  return {
    success: true,
    message: "User saved successfully",
  };
}

function UserForm() {
  const [state, formAction, isPending] = useActionState(submitForm, {
    success: false,
    message: "",
  });

  return (
    <form action={formAction}>
      <input name="name" placeholder="Enter name" />

      <button disabled={isPending}>{isPending ? "Saving..." : "Save"}</button>

      <p>{state.message}</p>
    </form>
  );
}
```

Here:

- `state` contains the latest action result.
- `formAction` is passed to the form.
- `isPending` indicates that the action is pending.

### **Example: useTransition**

```javascript
import { useState, useTransition } from "react";

function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isPending, startTransition] = useTransition();

  function handleChange(event) {
    const value = event.target.value;

    setQuery(value);

    startTransition(() => {
      setResults(searchLargeDataset(value));
    });
  }

  return (
    <>
      <input value={query} onChange={handleChange} />

      {isPending && <p>Updating results...</p>}

      <SearchResults results={results} />
    </>
  );
}
```

The input update remains urgent, while the results update is marked as a transition.

**Important:** `useTransition` doesn't make expensive JavaScript calculations execute on another thread. A sufficiently expensive synchronous calculation can still block the main thread. Use a Web Worker for CPU-intensive work.

**Interview answer:**

"I use `useActionState` when I need to manage the result and pending status of a form or Action. I use `useTransition` when I want to mark UI updates as non-urgent so React can prioritize more important interactions."

## **23. What is the purpose of React's **`use()`** API?**

React's `use()` API lets a component read a resource such as a Promise or Context during rendering.

It is particularly useful for reading asynchronous data with Suspense.

### **Example: Reading a Promise**

```javascript
import { use, Suspense } from "react";

function UserDetails({ userPromise }) {
  const user = use(userPromise);

  return <h2>{user.name}</h2>;
}

function App({ userPromise }) {
  return (
    <Suspense fallback={<p>Loading user...</p>}>
      <UserDetails userPromise={userPromise} />
    </Suspense>
  );
}
```

If the Promise is pending, React suspends rendering of that component and displays the Suspense fallback.

If it resolves, React renders the result.

If it rejects, the error can be handled by an Error Boundary.

### **Reading Context**

```javascript
import { use, createContext } from "react";

const ThemeContext = createContext("light");

function ThemeLabel() {
  const theme = use(ThemeContext);

  return <p>Current theme: {theme}</p>;
}
```

### **How is **`use()`** different from ordinary hooks?**

- `use()` can be called conditionally and inside loops.
- Ordinary hooks must follow the Rules of Hooks.
- `use()` must still be called while React is rendering a component or Hook.
- Promises should have stable identity and should generally be created or cached outside the component's repeated render path.

**Important:** `use()` does not replace `useEffect` for all API calls. It is designed for reading resources during rendering and works with React's Suspense model.

## **24. How does concurrent rendering help improve application responsiveness?**

Concurrent rendering allows React to work on rendering updates without requiring every render to block the UI until completion.

React can:

- Prioritize urgent updates.
- Pause and resume interruptible rendering work.
- Abandon outdated rendering work.
- Coordinate rendering with Suspense.
- Keep interactions responsive during expensive UI updates.

### **Example: Urgent vs non-urgent updates**

```javascript
import { useState, useTransition } from "react";

function ProductSearch({ products }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleChange(event) {
    const value = event.target.value;

    // Urgent update: keep input responsive.
    setQuery(value);

    // Non-urgent update: filter the results.
    startTransition(() => {
      setFilter(value);
    });
  }

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(filter.toLowerCase()),
  );

  return (
    <>
      <input
        value={query}
        onChange={handleChange}
        placeholder="Search products"
      />

      {isPending && <p>Updating results...</p>}

      <ProductList products={filteredProducts} />
    </>
  );
}
```

React can prioritize the input update over the transition update.

### **What concurrent rendering does NOT mean**

- It doesn't automatically run JavaScript on multiple CPU threads.
- It doesn't make every component faster.
- It doesn't eliminate the need for performance optimization.
- It doesn't mean every render is interrupted.

It is a rendering capability that allows React to schedule work more flexibly.

**Senior-level answer:**

"Concurrent rendering improves responsiveness by allowing React to prioritize urgent updates and interrupt or abandon non-urgent rendering work. Features like transitions and Suspense use these capabilities. I still profile expensive calculations and use workers when CPU-heavy work needs to run off the main thread."

