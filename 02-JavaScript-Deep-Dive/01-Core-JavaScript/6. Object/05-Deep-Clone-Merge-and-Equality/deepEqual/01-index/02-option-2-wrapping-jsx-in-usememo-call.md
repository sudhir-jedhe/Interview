# Option 2: Wrapping JSX in useMemo (Call-Site / Parent Boundary)

#### Option 2: Wrapping JSX in `useMemo` (Call-Site / Parent Boundary)

Instead of wrapping the child definition, the parent component caches the **JSX element tree** (`<Child/>`) using `useMemo`.

```jsx
// Standard, un-memoized child component
function ExpensiveChild({ user, count }) {
  console.log('[ExpensiveChild Rendered]');
  return (
    <div>
      <h3>{user.name}</h3>
      <p>Count: {count}</p>
    </div>
  );
}

function Parent() {
  const [theme, setTheme] = useState('dark');
  const [count, setCount] = useState(0);

  const user = useMemo(() => ({ name: 'Alice' }), []);

  // Cache the JSX element output directly in the parent
  const memoizedChild = useMemo(() => {
    return <ExpensiveChild user={user} count={count} />;
  }, [user, count]);

  return (
    <div>
      <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
        Toggle Theme
      </button>

      {/* Skips rendering ExpensiveChild unless 'user' or 'count' change */}
      {memoizedChild}
    </div>
  );
}

```

---

### Key Structural Differences

| Feature / Metric             | `React.memo`                                                                      | `useMemo` (Wrapping JSX)                                                                |
| ---------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| **Where Optimization Lives** | Inside the **Child definition file**.                                             | Inside the **Parent component file** (at the call site).                                |
| **Scope of Protection**      | **Global.** Protects the child wherever it is used across the entire application. | **Local.** Protects the child **only inside this specific parent** component instance.  |
| **How Diffing Works**        | Runs a **shallow prop comparison** loop over all incoming props on every render.  | Checks if dependencies in the **`useMemo` array** (`[a, b]`) changed using `Object.is`. |
| **Child Definition Control** | Requires modifying or wrapping the exported component (`React.memo(...)`).        | Works with **third-party components** whose source code you cannot edit.                |
| **Ergonomics & Cleanup**     | Clean, standard React pattern.                                                    | Verbose; clutters parent render scope with JSX variables.                               |

---

### Detailed Comparison

#### 1. Reusability and Encapsulation

- **`React.memo` wins for shared components:** If `ExpensiveChild` is used in 10 different parent components, wrapping it in `React.memo` once protects all 10 usage sites automatically.
- **`useMemo` JSX wrapping is single-use:** If you use `useMemo` for JSX, every parent component that renders `ExpensiveChild` must manually write its own `useMemo` wrapper and dependency array.

#### 2. Working with Third-Party Libraries

- **`useMemo` wins when you don't own the code:** If you are using an expensive third-party component (e.g., a heavy data grid or map widget from an npm package) that isn't wrapped in `React.memo`, you cannot edit its definition. Wrapping its JSX invocation in `useMemo` inside your parent component solves the re-render issue without needing fork or patch the library.

#### 3. How React Reconciles the Two Options

Under the hood, both techniques take advantage of React's fiber reconciliation mechanism:

1. **`React.memo` Mechanism:** React calls the memoized component's shallow comparison function. If props haven't changed, React returns the previously rendered Fiber node output.
2. **`useMemo` JSX Mechanism:** When a component returns JSX (e.g., `<Child/>`), it creates a plain JavaScript object representing a **React Element**. During reconciliation, React checks if `oldElement === newElement` by reference equality. Because `useMemo` returns the exact same object reference, **React skips calling `ExpensiveChild` entirely**.

---

### Summary Checklist: Which Should You Use?

1. **Use `React.memo` (Default Choice) when:**

- You own the child component definition and want consistent re-render prevention across the entire application.

- The child is a reusable UI component that receives frequent parent updates.

1. **Use JSX `useMemo` wrapping when:**

- You need to optimize a **third-party component** or legacy component whose export you cannot modify with `React.memo`.

- The child needs to be skipped based on a complex subset of parent state that is inconvenient to pass as explicit props.
- You are isolating a specific section of a large JSX template in a single parent component without creating a new sub-component file.

Passing `children` as a prop—a core pattern in **Component Composition**—naturally prevents unwanted re-renders because of how React handles **React Element reference equality**.

When a component renders, React checks if the returned React Elements (`JSX`) are new objects in memory. If a JSX element reference is identical to the previous render, **React completely skips rendering that child subtree**.

---

### The Problem: Re-renders in Monolithic Components

In a standard parent component, state updates force everything declared inside the render method to re-evaluate, including all children defined inline:

```jsx
function BadContainer() {
  const [count, setCount] = useState(0); // State defined in parent

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      
      {/* ❌ EVERY TIME count updates, <ExpensiveChild /> is re-created as a NEW 
          React Element reference and forced to re-render! */}
      <ExpensiveChild /> 
    </div>
  );
}

```

---

### The Solution: Composition via `children`

By moving the state into a wrapper component and passing `<ExpensiveChild/>` as `children`, the child component is instantiated **outside** the wrapper's render scope.

```jsx
// 1. Wrapper component that owns the state and accepts `children`
function ColorPickerWrapper({ children }) {
  const [color, setColor] = useState('#ff0000'); // State isolated here

  return (
    <div style={{ backgroundColor: color }}>
      <input 
        type="color" 
        value={color} 
        onChange={(e) => setColor(e.target.value)} 
      />
      
      {/* Renders whatever JSX element reference was passed into it */}
      {children}
    </div>
  );
}

// 2. Parent component that constructs the tree
function App() {
  return (
    <ColorPickerWrapper>
      {/* ✅ Created in App's render scope, NOT in ColorPickerWrapper! */}
      <ExpensiveChild /> 
    </ColorPickerWrapper>
  );
}

```

---

### How It Works Under the Hood

To understand why `<ExpensiveChild/>` skips re-rendering when `color` changes, look at how React evaluates the JSX transformation:

#### 1. Where the JSX Element Is Created

In the composition setup above, `<ExpensiveChild/>` is compiled to `React.createElement(ExpensiveChild, null)`.

Crucially, this element creation happens inside `App()`, **not** inside `ColorPickerWrapper()`.

#### 2. What Happens During State Updates

1. User changes the color input $\rightarrow$ `ColorPickerWrapper`'s `color` state updates.
2. `ColorPickerWrapper` schedules a re-render.
3. `App` **does NOT re-render** because `App`'s state/props haven't changed!
4. Because `App` doesn't re-render, `children` retains the **exact same object reference** in memory that it had on the previous render (`prevProps.children === nextProps.children`).
5. During reconciliation, React inspects `ColorPickerWrapper`'s output. It sees that `children` is reference-equal to the last render, so it **bailed out of rendering `ExpensiveChild` entirely**.

---

### Component Composition vs. `React.memo`

| Feature                   | `React.memo`                                                                    | Composition via `children`                                             |
| ------------------------- | ------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| **Mechanism**             | Shallow prop comparison loop on every render                                    | **Reference Equality** check ($O(1)$ object memory pointer comparison) |
| **Performance Overhead**  | Small prop-diffing loop execution                                               | **Zero overhead** (Direct memory reference match)                      |
| **Refactoring Needed**    | Requires modifying the child definition (`React.memo(...)`)                     | Requires restructuring parent component layout/JSX                     |
| **Dependencies Handling** | Fails if parent passes inline objects/callbacks without `useMemo`/`useCallback` | Immunized against parent state changes regardless of callbacks         |

---

### When to Use Composition for Performance

- **Layout Containers:** Modals, Sidebars, Tabs, Accordions, and Scroll Listeners that maintain local state (open/closed, scroll position, theme) but wrap arbitrary child content.
- **Provider Wrappers:** Context providers or state management wrappers that update frequently (e.g., mouse position, theme toggles, input forms).

By separating **state management components** from **content components** via `children`, you achieve zero-cost re-render prevention without writing a single `useMemo`, `useCallback`, or `React.memo`.

The **Slot composition pattern** is an extension of the `children` prop pattern. Instead of passing a single block of JSX as `children`, you pass multiple JSX elements as **named props** (e.g., `header`, `sidebar`, `footer`, `actionButton`).

Like the `children` pattern, it provides **built-in re-render optimization** through reference equality while giving parent components precise control over layout placement.

---

### Implementation Example

#### 1. The Layout Component (Defines "Slots")

The container component accepts JSX elements as props and places them directly into its layout structure:

```jsx
function AppLayout({ header, sidebar, content, footer }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="layout">
      <header>{header}</header>
      
      <div className="body">
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
          Toggle Sidebar
        </button>
        
        {isSidebarOpen && <aside>{sidebar}</aside>}
        <main>{content}</main>
      </div>

      <footer>{footer}</footer>
    </div>
  );
}

```

#### 2. The Consumer Component (Fills the "Slots")

The parent creates the UI components and assigns them to the layout's named slot props:

```jsx
function Dashboard() {
  return (
    <AppLayout
      header={<HeaderLogo user={currentUser} />}
      sidebar={<NavigationLinks />}
      content={<MainAnalyticsChart />}
      footer={<CopyrightFooter />}
    />
  );
}

```

---

### How Slot Composition Prevents Unwanted Re-renders

Slot composition leverages React's **React Element reference equality** mechanism across multiple prop slots simultaneously:

1. **Isolated State Updates:** If `AppLayout` updates its local state (e.g., toggling `isSidebarOpen`), `AppLayout` re-renders.
2. **Stable Slot References:** Because `Dashboard` did not re-render, the React Elements assigned to `header`, `sidebar`, `content`, and `footer` retain their **exact memory references** (`prevProps.content === nextProps.content`).
3. **Bailout Reconciliation:** During reconciliation, React detects that the JSX element references inside the slots are identical and **skips re-rendering `MainAnalyticsChart`, `HeaderLogo`, etc.**

---

### Key Advantages of Slot Composition

| Feature                       | Slot Composition (Named Props)            | Render Props Pattern (`() => JSX`)               | `React.memo`                  |
| ----------------------------- | ----------------------------------------- | ------------------------------------------------ | ----------------------------- |
| **Re-render Protection**      | **Automatic** (Reference equality)        | Requires careful `useCallback` wrapping          | Requires shallow prop diffing |
| **API Clarity**               | Explicit named slots (`header`, `footer`) | Dynamic, function-based injection                | N/A (Applies to component)    |
| **Performance Overhead**      | Zero ($O(1)$ pointer comparison)          | Small closure allocation overhead                | Prop keys iteration loop      |
| **Passing Dynamic Data Back** | Static elements (Parent provides data)    | **Dynamic** (Child passes arguments to callback) | N/A                           |

---

### Passing Data Back: Compound Slot Pattern vs Render Props

A limitation of basic slot composition is that slot elements are instantiated in the parent, meaning the slot cannot directly receive internal state from the layout container.

If a slot **needs internal data from the container**, combine slot composition with a function (Render Prop):

```jsx
function Modal({ title, body, actions }) {
  const [isOpen, setIsOpen] = useState(false);
  const closeModal = () => setIsOpen(false);

  if (!isOpen) return null;

  return (
    <div className="modal">
      <h3>{title}</h3>
      <div>{body}</div>
      {/* Pass container method to the slot function */}
      <div>{actions({ closeModal })}</div>
    </div>
  );
}

// Usage:
<Modal
  title="Confirm Action"
  body={<p>Are you sure you want to delete this item?</p>}
  actions={({ closeModal }) => (
    <button onClick={closeModal}>Cancel</button>
  )}
/>;

```

---

### Summary Checklist

- Use **`children`** when a component has a single primary content zone (e.g., `Card`, `Button`, `Modal`).
- Use **Slot Composition (Named Props)** when a layout component has **multiple distinct insertion zones** (e.g., `AppLayout`, `SplitPane`, `DataGridHeader`).
- Slots naturally protect nested subtrees from re-rendering when container state changes, providing clean architecture without relying on manual memoization hooks.
