### **Custom Hooks in React**

A **custom hook** is a JavaScript function that allows you to reuse stateful logic across multiple components. Custom hooks provide a way to encapsulate logic that can be shared between different components without the need for higher-order components or render props.

Custom hooks leverage **React hooks** (like `useState`, `useEffect`, `useContext`, etc.) to extract logic and make it reusable, making your component code cleaner, more modular, and easier to maintain.

#### **Key Characteristics of Custom Hooks:**

1. **Starts with `use`**: Custom hooks must follow the naming convention of starting with the word `use` (e.g., `useFetch`, `useForm`), as React expects hooks to follow this convention to ensure proper validation of hooks rules.
2. **Encapsulates logic**: They are used to encapsulate complex logic or state management, which can be reused across different components.

3. **Returns state or functions**: Custom hooks can return any combination of state, functions, or other hooks, which can then be consumed by components.

### **Benefits of Using Custom Hooks:**

1. **Reusability**: Custom hooks help you share logic across multiple components without duplicating code.
2. **Separation of concerns**: By isolating specific functionality into hooks, you can separate concerns and make your components easier to read.
3. **Maintainability**: Custom hooks can help you maintain large applications by centralizing logic into small, manageable pieces.

---

### **Example of a Custom Hook**

Let’s consider an example where you want to create a custom hook for **fetching data from an API**.

#### **1. Custom Hook to Fetch Data (useFetch)**

```javascript
import { useState, useEffect } from "react";

// Custom Hook: useFetch
const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const result = await response.json();
        setData(result);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]); // Re-fetch when the URL changes

  return { data, loading, error };
};

export default useFetch;
```

#### **How it Works:**

- **State**: The hook manages three states: `data`, `loading`, and `error`.
- **Effect**: It uses `useEffect` to fetch data asynchronously when the component using the hook mounts (or when the `url` changes).
- **Return**: It returns the state (`data`, `loading`, and `error`), which the component can use to render the UI.

#### **Using the Custom Hook in a Component**

Now, you can use the `useFetch` hook in a component:

```javascript
import React from "react";
import useFetch from "./useFetch"; // Import the custom hook

const DataFetchingComponent = () => {
  const { data, loading, error } = useFetch("https://api.example.com/data");

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      <h1>Fetched Data:</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};

export default DataFetchingComponent;
```

In this example:

- The component **uses** the `useFetch` hook to fetch data.
- It **displays** loading text while waiting for the data, and an error message if the fetch fails.
- Once the data is fetched, it displays the result.

### **Another Example: Custom Hook for Form Handling (useForm)**

A custom hook can be used to manage the state of a form input.

#### **2. Custom Hook for Form Handling (useForm)**

```javascript
import { useState } from "react";

// Custom Hook: useForm
const useForm = (initialValues) => {
  const [values, setValues] = useState(initialValues);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues({
      ...values,
      [name]: value,
    });
  };

  const handleSubmit = (event, callback) => {
    event.preventDefault();
    callback(values); // Pass form data to callback
  };

  return {
    values,
    handleChange,
    handleSubmit,
  };
};

export default useForm;
```

#### **Using the Custom Hook in a Component**

```javascript
import React from "react";
import useForm from "./useForm";

const MyForm = () => {
  const { values, handleChange, handleSubmit } = useForm({
    name: "",
    email: "",
  });

  const submitForm = (formData) => {
    console.log("Form submitted:", formData);
  };

  return (
    <form onSubmit={(e) => handleSubmit(e, submitForm)}>
      <div>
        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={values.name}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={values.email}
          onChange={handleChange}
        />
      </div>
      <button type="submit">Submit</button>
    </form>
  );
};

export default MyForm;
```

#### **How it Works:**

- **useForm** initializes form values (`name` and `email`).
- The `handleChange` function updates the state whenever an input changes.
- The `handleSubmit` function calls the passed `callback` with form data when the form is submitted.

---

### **When to Use Custom Hooks**

- **Shared Logic**: Use custom hooks when you have logic that is used in multiple components and needs to be reused (e.g., fetching data, form management, event listeners).
- **State Management**: If you need to manage complex state logic that doesn’t belong directly inside a component.
- **Effect Handling**: To handle side effects like data fetching, subscriptions, or timers in a reusable way.

### **Common Use Cases for Custom Hooks**

1. **Data Fetching**: A custom hook like `useFetch` to encapsulate the logic of making API requests and handling responses.
2. **Form Management**: A custom hook like `useForm` to manage form state and validation.
3. **Local Storage**: A custom hook to manage storing and retrieving data from `localStorage` or `sessionStorage`.
4. **Media Queries**: A custom hook like `useMediaQuery` to handle different screen sizes and update the UI based on window width.
5. **Event Listeners**: A custom hook to manage adding/removing event listeners, like `useWindowWidth`.

---

### **Summary**

- **Custom Hooks** allow you to extract and reuse component logic in a clean and modular way.
- They are just JavaScript functions that use other hooks like `useState`, `useEffect`, `useContext`, etc.
- Custom hooks help reduce redundancy and improve the maintainability of your codebase.

Your notes are a good introduction to Custom Hooks. Both examples (`useFetch` and `useForm`) demonstrate the basic concept correctly.

For a Senior React Developer interview, however, I would improve three areas:

1. **API fetching:** Handle request cancellation, race conditions, and loading/error state correctly.
2. **Form handling:** Avoid stale state updates and support validation and reset.
3. **Architecture:** Understand that Custom Hooks reuse logic, not state between component instances.

Below is a technical review and an improved version.

## **1. Key concepts**

| Concept           | Explanation                                                              |
| ----------------- | ------------------------------------------------------------------------ |
| Custom Hook       | Function that reuses stateful React logic                                |
| Naming convention | Starts with `use`, e.g. `useFetch`                                       |
| State             | Can use `useState` or `useReducer`                                       |
| Side effects      | Can use `useEffect`                                                      |
| Context           | Can consume Context using `useContext`                                   |
| Reusability       | Multiple components can use the same Hook logic                          |
| State sharing     | Each component gets independent Hook state unless a shared store is used |

**Important:** Custom Hooks do not create a separate React component. They allow components to reuse logic while keeping their own Hook state.

## **2. Review of your **`useFetch`** implementation**

Your original implementation works for a basic API request, but it has some production-level limitations.

| Problem                                        | Improvement                          |
| ---------------------------------------------- | ------------------------------------ |
| Request continues after unmount                | Use `AbortController`                |
| Old response can overwrite new response        | Cancel previous request              |
| Loading remains true if URL becomes empty      | Handle empty URL explicitly          |
| Old error remains after a new request          | Reset error                          |
| No distinction between HTTP and network errors | Check `response.ok`                  |
| No protection against stale updates            | Use cancellation or request identity |

## **3. Improved **`useFetch`** implementation**

This version handles cancellation, HTTP errors, and loading state.

```javascript

import { useEffect, useState } from 'react';

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(url));
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) {
      setData(null);
      setError(null);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    async function fetchData() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(url, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            `HTTP error: ${response.status}`
          );
        }

        const result = await response.json();
        setData(result);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      controller.abort();
    };
  }, [url]);

  return { data, loading, error };
}

export default useFetch;

```

### **Why is this better?**

- `AbortController` cancels the previous request when the URL changes or the component unmounts.
- `response.ok` checks HTTP errors such as 404 and 500.
- `finally` resets loading after success or failure.
- Error state is cleared when a new request starts.
- The abort check prevents an obsolete request from updating loading state.

**Senior-level consideration:** This is a basic reusable fetching Hook, not a complete server-state management solution. For caching, request deduplication, background refetching, retries, and cache invalidation, consider TanStack Query or RTK Query.

## **4. Review of your **`useForm`** implementation**

Your original form Hook works, but this line can be improved:

```javascript
setValues({
  ...values,
  [name]: value,
});
```

Use a functional state update instead:

```javascript
setValues(prev => ({
  ...prev,
  [name]: value,
}));
```

This ensures the update is based on the latest state.

### **Improved **`useForm`** Hook**

```javascript

import { useState } from 'react';

function useForm(initialValues) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;

    setValues(prev => ({
      ...prev,
      [name]: value,
    }));

    setErrors(prev => ({
      ...prev,
      [name]: '',
    }));
  };

  const handleSubmit = (callback) => {
    return (event) => {
      event.preventDefault();
      callback(values);
    };
  };

  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
  };

  return {
    values,
    errors,
    setErrors,
    handleChange,
    handleSubmit,
    resetForm,
  };
}

export default useForm;

```

### **Using the improved Hook**

```javascript
function MyForm() {
  const {
    values,
    handleChange,
    handleSubmit,
    resetForm,
  } = useForm({
    name: '',
    email: '',
  });

  const submitForm = (formData) => {
    console.log('Submitted:', formData);
  };

  return (
    <form onSubmit={handleSubmit(submitForm)}>
      <input
        name="name"
        value={values.name}
        onChange={handleChange}
        placeholder="Name"
      />

      <input
        name="email"
        type="email"
        value={values.email}
        onChange={handleChange}
        placeholder="Email"
      />

      <button type="submit">Submit</button>
      <button type="button" onClick={resetForm}>
        Reset
      </button>
    </form>
  );
}
```

This is still a basic form Hook. For production forms, you would additionally consider:

- Required-field validation.
- Email and field-level validation.
- Async submission and API errors.
- Dirty and touched states.
- Resetting to updated initial values.
- Preventing duplicate submissions.

For complex forms, React Hook Form is often a better choice.

## **5. Important Rules of Custom Hooks**

These are frequently asked in senior interviews.

1. Custom Hook names must start with `use`.
2. Call Hooks only at the top level.
3. Do not call Hooks inside conditions, loops, or nested functions.
4. Call Hooks only from React components or other Custom Hooks.
5. One Custom Hook can call another Custom Hook.
6. Custom Hooks can return objects, arrays, functions, or other values.
7. Each component calling a Custom Hook gets independent state unless state is explicitly shared.

Example:

```javascript
function useCounter() {
  const [count, setCount] = useState(0);

  return { count, setCount };
}

function ComponentA() {
  const counter = useCounter();
}

function ComponentB() {
  const counter = useCounter();
}
```

Component A and Component B have separate counter states.

## **6. Custom Hooks vs other React patterns**

| Pattern         | Main purpose                           | Example        |
| --------------- | -------------------------------------- | -------------- |
| Custom Hook     | Reuse stateful logic                   | `useFetch()`   |
| Context API     | Share values across a component tree   | `AuthContext`  |
| HOC             | Reuse behavior by wrapping components  | `withAuth()`   |
| Render Props    | Share behavior through a function prop | `DataProvider` |
| Redux / Zustand | Shared application state               | Shopping cart  |
| TanStack Query  | Server-state management                | API caching    |

## **7. Common real-world Custom Hooks**

**API and data management**

- `useFetch` — Fetch API data.
- `usePagination` — Manage pagination.
- `useDebounce` — Delay search execution.
- `useInfiniteScroll` — Load additional data while scrolling.

**Browser and UI**

- `useWindowSize` — Track viewport dimensions.
- `useMediaQuery` — Detect media-query changes.
- `useOutsideClick` — Detect clicks outside an element.
- `useLocalStorage` — Synchronize state with local storage.

**Application logic**

- `useAuth` — Access authentication state.
- `useForm` — Manage form state.
- `useToggle` — Manage boolean state.
- `usePrevious` — Track previous values.

## **8. Senior-level interview questions**

Here are additional questions worth practising:

1. How do you prevent duplicate API requests when multiple components use the same Custom Hook?
2. How would you implement caching inside a data-fetching Hook?
3. How do you handle API retries and exponential backoff?
4. How would you build a Custom Hook for infinite scrolling?
5. How do you prevent unnecessary re-renders in a Custom Hook?
6. What happens when a Custom Hook's dependencies change?
7. How do you handle dynamic initial values in `useForm`?
8. How would you combine `useReducer` and Context inside a Custom Hook?
9. How do you test asynchronous Custom Hooks?
10. When should you avoid creating a Custom Hook?

## **9. Final interview takeaway**

The most important distinction to remember:

- **Custom Hooks reuse logic.**
- **Context shares state across components.**
- `useState`** manages local component state.**
- `useReducer`** manages more complex state transitions.**
- **TanStack Query manages server state and caching.**

One final architectural point: don't create a Custom Hook simply to move code into another file. Create one when it represents reusable behavior or a meaningful unit of component logic.

# **Senior React Interview: 10 Advanced Custom Hook Questions**

These questions focus on real-world application architecture, API performance, state management, and reusable logic.

## **1. How do you prevent duplicate API requests when multiple components use the same Custom Hook?**

**Scenario:** Two components call `useFetch('/api/products')` at the same time.

```javascript
function ProductList() {
  const { data } = useFetch('/api/products');
}

function FeaturedProducts() {
  const { data } = useFetch('/api/products');
}
```

If `useFetch` contains its own `useEffect` and `fetch`, both components can trigger separate API requests.

