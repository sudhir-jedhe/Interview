### **Solution 4: Profile first**

Use React DevTools Profiler to identify which components are rendering unnecessarily.

**Important interview distinction:** `React.memo` does not block updates caused by a Context value that the component consumes.

## **5. A render-prop component creates a new callback on every render. Is this necessarily a performance problem?**

**Answer: No. A new function reference does not automatically mean expensive rendering.**

Example:

```javascript
function DataProvider({ children }) {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount((prev) => prev + 1)}>
        Increment
      </button>

      {children(count)}
    </div>
  );
}
```

Usage:

```javascript
<DataProvider>
  {(count) => <h2>{count}</h2>}
</DataProvider>
```

The callback executes during rendering and creates a React element.

However:

- Creating a React element is generally inexpensive.
- A new element doesn't necessarily create a new component instance.
- React can reconcile the new element with the previous one.
- Actual DOM changes depend on the resulting UI.

If profiling identifies expensive work, consider memoization or a custom Hook.

**Example with **`useCallback`**:**

```javascript
const renderContent = useCallback(
  (count) => <ExpensiveComponent count={count} />,
  []
);
```

But remember: `useCallback` only stabilizes the function reference. Calling it still creates a new React element.

**Senior answer:** Optimize only when the callback's identity or rendering work creates a measurable problem.

## **6. A component needs both reusable UI structure and reusable business logic. Would you use composition, a Hook, or both?**

Best answer: Both

Composition handles UI structure, while custom Hooks handle reusable behavior.

Example: Product card with reusable cart logic.

**Custom Hook:**

```javascript
function useCart() {
  const [cart, setCart] = useState([]);

  const addToCart = useCallback((product) => {
    setCart((prev) => [...prev, product]);
  }, []);

  return { cart, addToCart };
}
```

**Reusable UI component:**

```javascript
function ProductCard({ product, actions }) {
  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p>{product.price}</p>

      {actions}
    </div>
  );
}
```

**Combining them:**

```javascript
function ProductList({ products }) {
  const { addToCart } = useCart();

  return products.map((product) => (
    <ProductCard
      key={product.id}
      product={product}
      actions={
        <button onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      }
    />
  ));
}
```

Responsibilities:

| Technique   | Responsibility                       |
| ----------- | ------------------------------------ |
| Custom Hook | Cart state and business logic        |
| ProductCard | Reusable UI                          |
| Composition | Combines product content and actions |

This separation improves testability and reuse.

## **7. A generic Button has many specialized versions. How would you avoid prop conflicts and duplicated styling?**

**Answer: Create a generic Button with controlled variants, then build specialized wrappers.**

```javascript
const buttonVariants = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  danger: "btn-danger",
  outline: "btn-outline",
};

function Button({
  variant = "primary",
  children,
  className = "",
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      className={`${buttonVariants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
```

Specialized components:

```javascript
function DeleteButton(props) {
  return (
    <Button
      {...props}
      variant="danger"
    >
      Delete
    </Button>
  );
}

function SaveButton(props) {
  return (
    <Button
      {...props}
      variant="primary"
    >
      Save
    </Button>
  );
}
```

**Production improvements:**

- Validate variants with TypeScript or PropTypes.
- Use design tokens.
- Keep sizes and variants consistent.
- Support disabled and loading states.
- Use native button semantics.
- Ensure specialized components don't accidentally allow conflicting children or styling.

For example, with TypeScript, you can use discriminated unions to restrict incompatible combinations of props.

## **8. A parent re-renders frequently, but its JSX slot content remains unchanged. Can the child still render?**

**Answer: Yes, but it depends on element identity, props, state, and Context.**

Example:

```javascript
function Parent() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount((prev) => prev + 1)}>
        {count}
      </button>

      <Layout content={<ExpensiveComponent />} />
    </>
  );
}
```

Whenever `Parent` renders, it creates a new `ExpensiveComponent` element and a new `content` prop.

The `Layout` may render again, and the child may also render.

### **Alternative: Pass stable JSX from a component above**

```javascript
function App() {
  return (
    <Parent content={<ExpensiveComponent />} />
  );
}

function Parent({ content }) {
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount((prev) => prev + 1)}>
        {count}
      </button>

      <Layout content={content} />
    </>
  );
}
```

Here, the `content` element is created by `App`, not by `Parent`.

If `App` does not re-render, its `content` prop reference remains stable.

React can reuse that subtree during reconciliation.

**Another option:**

```javascript
const Layout = React.memo(function Layout({ content }) {
  return <main>{content}</main>;
});
```

With stable props, `React.memo` can skip the Layout's render.

**Important:** Stable JSX references can help React bail out, but they don't guarantee that the entire subtree will never render. Context updates, child state updates, and other scheduled updates still matter.

## **9. When would you choose an HOC instead of a custom Hook?**

**Answer: Choose an HOC when the requirement is to wrap or enhance a component as a whole. Choose a custom Hook when you only need reusable logic.**

Example requirement: Add permission checking.

### **Custom Hook approach**

```javascript
function usePermission(permission) {
  const permissions = usePermissions();

  return permissions.includes(permission);
}

function AdminDashboard() {
  const canView = usePermission("VIEW_DASHBOARD");

  if (!canView) {
    return <p>Access denied</p>;
  }

  return <h2>Admin Dashboard</h2>;
}
```

### **HOC approach**

```javascript
function withPermission(Component, permission) {
  return function ProtectedComponent(props) {
    const permissions = usePermissions();

    if (!permissions.includes(permission)) {
      return <p>Access denied</p>;
    }

    return <Component {...props} />;
  };
}
```

Usage:

```javascript
const ProtectedDashboard = withPermission(
  AdminDashboard,
  "VIEW_DASHBOARD"
);
```

Comparison:

| Requirement                                        | Better choice |
| -------------------------------------------------- | ------------- |
| Reuse stateful logic                               | Custom Hook   |
| Reuse API fetching logic                           | Custom Hook   |
| Reuse permission checking logic                    | Custom Hook   |
| Wrap an entire component with common behavior      | HOC           |
| Integrate with an API expecting component wrappers | HOC           |
| Share UI structure                                 | Composition   |

**Senior consideration:** HOCs can introduce wrapper nesting, prop-name conflicts, and ref-forwarding complexity. When using them, preserve display names and handle prop forwarding carefully.

Also, UI permission checks are not security enforcement. The backend must independently authorize protected operations.

## **10. How would you design a reusable Select component with compound components, Context, keyboard navigation, and accessibility?**

**Answer: Use Compound Components with Context, controlled/uncontrolled state, and an accessible keyboard interaction model.**

### **Desired API**

```javascript
<Select
  value={selectedValue}
  onValueChange={setSelectedValue}
>
  <Select.Trigger>
    <Select.Value placeholder="Select a country" />
  </Select.Trigger>

  <Select.Content>
    <Select.Option value="india">
      India
    </Select.Option>

    <Select.Option value="usa">
      United States
    </Select.Option>

    <Select.Option value="uk">
      United Kingdom
    </Select.Option>
  </Select.Content>
</Select>
```

### **Architecture**

**Select**

Owns selection and open state

**Trigger**

Opens / closes menu

**Value**

Displays selection

**Content**

**Option**

Keyboard navigation and selection

### **Important state**

```javascript
const [open, setOpen] = useState(false);
const [selectedValue, setSelectedValue] = useState("");
const [highlightedIndex, setHighlightedIndex] = useState(0);
```

These represent three different things:

- `open`: Is the menu visible?
- `selectedValue`: Which option has been selected?
- `highlightedIndex`: Which option currently has keyboard focus/navigation highlight?

Do not combine them into one state variable.

### **Keyboard behavior**

| Key               | Expected behavior                      |
| ----------------- | -------------------------------------- |
| Enter / Space     | Open menu or select highlighted option |
| Arrow Down        | Move to next enabled option            |
| Arrow Up          | Move to previous enabled option        |
| Home              | Move to first enabled option           |
| End               | Move to last enabled option            |
| Escape            | Close menu                             |
| Tab               | Move focus out normally                |
| Typing characters | Type-ahead option matching             |

Disabled options should be skipped during keyboard navigation.

### **Accessibility requirements**

- Use an appropriate accessible combobox/listbox pattern.
- Give the trigger an accessible name.
- Use `aria-expanded` and `aria-controls`.
- Expose selected state with `aria-selected`.
- Keep keyboard focus and highlighted option synchronized.
- Associate the popup with the trigger.
- Restore focus appropriately when the popup closes.
- Announce selection changes to assistive technology.
- Support screen readers and keyboard-only users.

**Senior-level consideration:** A custom Select is significantly more complicated than a native HTML `<select>`. For production, consider a mature accessible component library such as Radix UI rather than implementing the entire accessibility interaction model from scratch.

# **Final senior interview revision**

| #   | Scenario                  | Best concept                         |
| --- | ------------------------- | ------------------------------------ |
| 1   | Customizable Modal        | Named Slots + Children               |
| 2   | Flexible DashboardLayout  | Named Slots                          |
| 3   | Nested Tabs               | Compound Components + Context        |
| 4   | 50 Context consumers      | Split Context + Selectors            |
| 5   | New render-prop callback  | Identity vs actual rendering cost    |
| 6   | UI + business logic reuse | Composition + Custom Hook            |
| 7   | Specialized Buttons       | Variants + Specialization            |
| 8   | Stable JSX slot           | Element identity + Reconciliation    |
| 9   | HOC vs Hook               | Component enhancement vs logic reuse |
| 10  | Accessible Select         | Compound Components + Context + ARIA |

## **Five concepts to remember for senior interviews**

1. **Composition:** Reuse UI structure.
2. **Custom Hooks:** Reuse stateful logic.
3. **Context:** Share data across a component subtree.
4. **React.memo:** Skip rendering when props are shallowly equal, subject to other updates.
5. **Accessibility:** Reusable components must preserve keyboard and screen-reader behavior, not just visual appearance.

The strongest architectural answer is usually to combine these patterns rather than treating them as competing alternatives.
