***What does the dependency array of useEffect affect?.md***

The dependency array of `useEffect` determines **when** the effect function runs. By passing an array of values (variables, props, or state), you tell React to re-run the effect whenever any of those tracked values change between renders.

---

### The Three Ways to Use the Dependency Array

#### 1. No Dependency Array (Runs on Every Render)

If you omit the dependency array entirely, the effect runs after **every single render** (initial mount and every subsequent re-render).

```javascript
useEffect(() => {
  console.log("I run after every render!");
}); // ❌ Missing dependency array
```

#### 2. An Empty Dependency Array `[]` (Runs Once on Mount)

If you pass an empty array, the effect runs **only once** when the component first mounts (appears on the screen), and its cleanup function runs when the component unmounts.

```javascript
useEffect(() => {
  console.log("I run only once when the component mounts!");
}, []); // ✅ Empty array
```

#### 3. An Array with Values `[prop, state, variable]` (Runs on Change)

If you include specific values in the array, React runs the effect on the initial mount, and then re-runs it **only if one or more of those dependencies have changed** since the last render.

```javascript
const [count, setCount] = useState(0);

useEffect(() => {
  console.log(`Count changed to: ${count}`);
}, [count]); // ✅ Runs on mount AND whenever 'count' changes
```

---

### What Does React Actually Compare?

React determines whether a dependency has "changed" by performing a **shallow comparison** (using `Object.is`) between the value from the previous render and the value on the current render.

### Common Pitfalls to Avoid

- **Stale Closures / Missing Dependencies:** If your effect uses a variable, function, or prop from outside its scope, you must include it in the dependency array. Leaving it out can lead to bugs where your effect reads outdated ("stale") values.
- **Objects/Arrays as Dependencies:** Because objects and arrays are reference types in JavaScript, creating a new object or array inline on every render (e.g., `[ { id: 1 } ]`) changes its memory reference every time, causing the effect to run on **every render** even if the data looks identical.

Introduction to useEffect
The useEffect hook in React is used to perform side effects in functional components. These side effects can include data fetching, subscriptions, or manually changing the DOM. The useEffect hook takes two arguments: a function that contains the side effect logic and an optional dependency array.

Dependency array
The dependency array is the second argument to the useEffect hook. It is an array of values that the effect depends on. React uses this array to determine when to re-run the effect.

```js
useEffect(() => {
  // Side effect logic here
}, [dependency1, dependency2]);
```

How the dependency array affects useEffect
Empty dependency array ([]):

The effect runs once after the initial render and its cleanup runs once on unmount.
This is roughly analogous to componentDidMount plus componentWillUnmount, but with an important caveat: in development with Strict Mode, React intentionally mounts, unmounts, and remounts each component to surface bugs in effect cleanup. Your effect (and its cleanup) will run twice on the initial mount in development. Production runs the effect once.

```js
useEffect(() => {
  // This code runs after the initial render
  return () => {
    // Cleanup runs on unmount
  };
}, []);
```

Dependency array with variables:

The effect runs after the initial render and whenever any of the specified dependencies change.
React compares each dependency with its previous value using Object.is (reference equality, not a deep or shallow object comparison). Inline objects, arrays, or functions therefore change identity on every render unless memoized.

```js
useEffect(() => {
  // This code runs after the initial render and whenever dependency1 or dependency2 changes
}, [dependency1, dependency2]);
```

No dependency array:

The effect runs after every render.
This can lead to performance issues if the effect is expensive.

```js
useEffect(() => {
  // This code runs after every render
});
```

Cleanup behavior on dependency change
When dependencies change, React first runs the previous effect's cleanup function (if any) before running the effect again with the new values. The same is true on unmount. This means dependency changes effectively perform a tear-down/set-up cycle, which matters for subscriptions, intervals, and event listeners.

```js
useEffect(() => {
  const subscription = source.subscribe(id);
  return () => subscription.unsubscribe(); // runs before next effect or on unmount
}, [id]);
```

**The react-hooks/exhaustive-deps lint rule**
The official eslint-plugin-react-hooks ships an exhaustive-deps rule that warns when reactive values used inside an effect are missing from the dependency array. Treat its warnings as bugs — silencing the rule is almost always the wrong fix and a common source of stale closures.

Common pitfalls
**Stale closures:**

If you use state or props inside the effect without including them in the dependency array, you might end up with stale values.
Always include all state and props that the effect depends on in the dependenc

# **What does the dependency array of&#x20;**`useEffect`**&#x20;affect?**

Your notes are correct. The dependency array controls **when React cleans up and re-runs an effect based on changes to its reactive dependencies.**

For a senior React interview, remember three things:

1. It determines when an effect should re-synchronize.
2. React compares dependencies using `Object.is`.
3. Cleanup runs before the effect runs again and when the component unmounts.

## **1. Three dependency-array scenarios**

**Case 1: No dependency array**

After every commit

```javascript
useEffect(() => {
  console.log("Effect executed");
});
```

Runs after every committed render where the component's effect is processed.

**Case 2: Empty dependency array**

Mount synchronization

```javascript
useEffect(() => {
  console.log("Effect executed");

  return () => {
    console.log("Cleanup");
  };
}, []);
```

Runs after the initial mount. Cleanup runs on unmount.

**Case 3: Dependencies provided**

When dependencies change

```javascript
useEffect(() => {
  console.log("Count:", count);
}, [count]);
```

Runs after the initial mount and again when `count` changes.

**Important Strict Mode clarification:** In development, React Strict Mode performs an additional setup → cleanup → setup cycle for effects on initial mount to help identify missing cleanup logic. This is not the normal production behavior.

## **2. How does React compare dependencies?**

React compares each dependency using `Object.is`.

```javascript
useEffect(() => {
  console.log("Effect executed");
}, [count, userId]);
```

React checks:

```javascript
Object.is(previousCount, currentCount);
Object.is(previousUserId, currentUserId);
```

If at least one dependency is different, React runs the previous cleanup (if present), then runs the new effect.

This is identity/value comparison, **not deep comparison of objects**.

## **3. What happens when dependencies change?**

Consider a real-world subscription example.

```javascript
function UserProfile({ userId }) {
  useEffect(() => {
    console.log("Subscribe:", userId);

    const subscription = subscribeToUser(userId);

    return () => {
      console.log("Unsubscribe:", userId);
      subscription.unsubscribe();
    };
  }, [userId]);

  return <h2>User Profile</h2>;
}
```

Suppose `userId` changes from 101 to 202.

**Initial render**

userId = 101

Subscribe to user 101

**userId changes to 202**

1\. Cleanup: unsubscribe from 101

2\. Setup: subscribe to 202

**Component unmounts**

3\. Cleanup: unsubscribe from 202

This is called the effect's **cleanup and re-synchronization cycle**.

## **4. Common pitfalls**

### **A. Missing dependencies and stale closures**

Incorrect:

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      console.log(count);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <button onClick={() => setCount(c => c + 1)}>
      Increment
    </button>
  );
}
```

The interval captures the initial `count` value, so it keeps logging `0`.

One solution is to include `count`:

```javascript
useEffect(() => {
  const timer = setInterval(() => {
    console.log(count);
  }, 1000);

  return () => clearInterval(timer);
}, [count]);
```

Now the interval is recreated whenever `count` changes.

Another solution, when you only need to update state based on its previous value, is a functional updater:

```javascript
useEffect(() => {
  const timer = setInterval(() => {
    setCount(prev => prev + 1);
  }, 1000);

  return () => clearInterval(timer);
}, []);
```

This avoids reading `count` inside the effect.

### **B. Objects and arrays as dependencies**

Problem:

```javascript
function ProductList() {
  const filters = { category: "Electronics" };

  useEffect(() => {
    fetchProducts(filters);
  }, [filters]);
}
```

Every render creates a new object reference. Therefore, React considers `filters` changed.

**Better solution:** Create the object inside the effect and depend on its actual reactive values.

```javascript
useEffect(() => {
  const filters = {
    category: selectedCategory
  };

  fetchProducts(filters);
}, [selectedCategory]);
```

This is often simpler than using `useMemo` just to stabilize an object.

### **C. Infinite re-render loop**

Consider:

```javascript
function Example() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(count + 1);
  }, [count]);

  return <h2>{count}</h2>;
}
```

What happens?

1. Initial count is 0.
2. Effect runs and sets count to 1.
3. Component renders again.
4. Dependency changes, so effect runs again.
5. Count becomes 2.
6. This continues indefinitely.

**Solution:** Avoid updating a dependency unconditionally inside an effect. If the value is derived from another value, calculate it during rendering instead of storing duplicate state.

## **5. Which values should be included in the dependency array?**

| Value used inside effect                           | Dependency requirement                                         |
| -------------------------------------------------- | -------------------------------------------------------------- |
| Props                                              | Include when used                                              |
| State variables                                    | Include when used                                              |
| Component-local variables derived during rendering | Include when used                                              |
| Functions declared inside component                | Include when used, unless the effect is restructured           |
| Module-level constants                             | Usually don't include                                          |
| `useRef` object                                    | Usually don't include; its identity is stable                  |
| `ref.current`                                      | Changes don't trigger renders and aren't reactive dependencies |

Use the `react-hooks/exhaustive-deps` ESLint rule to detect missing dependencies.

**Important:** Don't add dependencies mechanically or suppress lint warnings to force an effect to run a certain number of times. First understand which values the effect reads and whether the effect is needed at all.

## **6. Practical API example with cleanup**

Suppose a product page fetches products whenever the selected category changes.

```javascript
function ProductList({ category }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        setLoading(true);

        const response = await fetch(
          `/api/products?category=${category}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();
        setProducts(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      controller.abort();
    };
  }, [category]);

  if (loading) return <p>Loading...</p>;

  return (
    <ul>
      {products.map(product => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
}
```

When the category changes:

- The previous request is aborted.
- The effect runs with the new category.
- A new request starts.

This prevents an older request from unnecessarily continuing after the category changes.

## **7. Senior React interview questions**

**Test your understanding**

8/8

**Q1. Does an empty dependency array guarantee an effect executes exactly once?**

No. Strict Mode can run an additional setup and cleanup cycle in development. Effects can also run again if a component is remounted.

**Q2. What happens if we omit the dependency array?**

The effect runs after every committed render.

**Q3. Does React perform deep comparison of dependencies?**

No. It compares each dependency using Object.is.

**Q4. Why does an object dependency cause repeated effects?**

A newly created object has a different reference, even when its properties are identical.

**Q5. When does cleanup execute?**

Before the effect runs again with changed dependencies, and when the component unmounts.

**Q6. Can we use useEffect to calculate filtered data?**

Usually no. Calculate derived data during rendering, optionally using useMemo if the calculation is expensive.

**Q7. How do you avoid stale closures?**

Include the reactive values used by the effect, restructure the effect, or use functional state updates when appropriate.

**Q8. What happens if you update state inside an effect whose dependency is that same state?**

If the update continually changes the state, it can create an infinite effect/render loop.

Reset

## **Interview-ready answer**

"The dependency array of `useEffect` controls when an effect needs to re-synchronize. React compares each dependency with its previous value using `Object.is`. Without an array, the effect runs after every committed render; with an empty array, it runs after the initial mount; and with dependencies, it runs on mount and when any dependency changes. Before re-running an effect, React executes its previous cleanup. We should include all reactive values used by the effect to avoid stale closures."

**Senior-level tip:** Don't think of the dependency array as a mechanism to control how many times an effect runs. Think of it as a declaration of the reactive values that determine when an external system needs synchronization.
