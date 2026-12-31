**Composition** is a core design pattern in React where you build complex user interfaces by combining smaller, independent, and specialized components.

React famously favors composition over class inheritance for code reuse. Instead of creating massive components that try to do everything, or using rigid inheritance hierarchies, React encourages you to nest and assemble components together.

---

### Core Composition Techniques

#### 1. Containment (`props.children`)

Some components don't know their children ahead of time—such as generic layout containers like sidebars, dialog boxes, cards, or modals.

- You can use the special **`props.children`** property to pass arbitrary JSX children directly into your wrapper components.

```jsx
// 1. Generic Container Component
function Card({ children, title }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <div className="card-body">
        {children} {/* Renders whatever is nested inside <Card> */}
      </div>
    </div>
  );
}

// 2. Using it via Composition
function App() {
  return (
    <Card title="User Profile">
      <p>Name: Jane Doe</p>
      <button>Edit Profile</button>
    </Card>
  );
}
```

#### 2. Specialization

Sometimes you want a component to be a "specialized" version of a more general component. For example, a `WelcomeDialog` is a specific type of general `Dialog`.

- You achieve this through composition by having the generic component render a more specific one, passing configuration via props.

```jsx
function Dialog({ title, message }) {
  return (
    <div className="dialog-box">
      <h1>{title}</h1>
      <p>{message}</p>
    </div>
  );
}

// Specialized component built via composition
function WelcomeDialog() {
  return (
    <Dialog
      title="Welcome!"
      message="Thank you for visiting our website today."
    />
  );
}
```

#### 3. Passing JSX as Custom Props (Slots)

If a component needs multiple placeholder areas (like a header, body, and footer), you aren't restricted to just `props.children`. You can pass any JSX element into custom prop names.

```jsx
function SplitPane({ left, right }) {
  return (
    <div className="split-pane">
      <div className="pane-left">{left}</div>
      <div className="pane-right">{right}</div>
    </div>
  );
}

// Usage
function App() {
  return <SplitPane left={<SidebarNavigation />} right={<MainContentArea />} />;
}
```

---

### Why Composition is Powerful

- **Maximum Reusability:** Because components like `Card` or `SplitPane` don't care *what* is inside them, you can reuse them across entirely different parts of your application with different content.
- **Flatter Component Trees:** Composition avoids "wrapper hell" (excessive nesting of HOCs or render props) by keeping relationships explicit and declarative.
- **Easier Maintenance:** Bugs are easier to isolate because each component has a single, well-defined responsibility.

**The composition pattern** in React is the practice of building UIs by combining smaller, reusable components instead of extending them through inheritance. The most common forms are: passing children (props.children), passing components as named props (slots), specialization (a more specific component that wraps a generic one and fixes some props), render props / "children as a function", and compound components (a parent component that exposes a set of related sub-components, e.g. <Tabs> with <Tabs.List> and <Tabs.Panel>). Composition is React's main reuse mechanism, alongside custom hooks for behavior.

**Composition pattern in React**
What is composition?
Composition is a design principle that involves combining smaller, reusable components to build more complex components. In React, this is preferred over inheritance for creating complex UIs.

**How to use composition in React**
**Passing components as children**
One common way to use composition is by passing components as children to other components. This allows you to nest components and create a hierarchy.

```js
function Dialog(props) {
  return <div className="dialog">{props.children}</div>;
}

function WelcomeDialog() {
  return (
    <Dialog>
      <h1>Welcome</h1>
      <p>Thank you for visiting our spacecraft!</p>
    </Dialog>
  );
}
```

**Passing components as props**
Another way to achieve composition is by passing components as props. This allows for more flexibility and customization.

```js
function SplitPane(props) {
  return (
    <div className="split-pane">
      <div className="split-pane-left">{props.left}</div>
      <div className="split-pane-right">{props.right}</div>
    </div>
  );
}

function App() {
  return <SplitPane left={<Contacts />} right={<Chat />} />;
}
```

**Specialization via props**
A specialized component wraps a generic one and fixes some of its props. This is React's preferred alternative to subclassing.

```js
function Dialog({ title, children }) {
  return (
    <div className="dialog">
      <h2>{title}</h2>
      {children}
    </div>
  );
}

function WelcomeDialog() {
  return (
    <Dialog title="Welcome">
      <p>Thank you for visiting our spacecraft!</p>
    </Dialog>
  );
}
```

WelcomeDialog is a Dialog with a fixed title — no inheritance required.

**Render props / children as a function**
Sometimes the parent owns state but wants the consumer to decide how to render it. Passing a function as children (or as a named prop) gives the consumer full control:

```js
function MouseTracker({ children }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  return (
    <div onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}>
      {children(pos)}
    </div>
  );
}

function App() {
  return (
    <MouseTracker>
      {({ x, y }) => (
        <p>
          Mouse at {x}, {y}
        </p>
      )}
    </MouseTracker>
  );
}
```

In modern React, custom hooks usually replace the render-prop pattern for behavior reuse, but it remains useful when the shared piece is a piece of JSX layout, not just a value.

**Compound components**
Compound components let a parent expose a set of related sub-components that share implicit state via context. The consumer composes them in whatever structure they need:

```js
<Tabs defaultValue="account">
  <Tabs.List>
    <Tabs.Trigger value="account">Account</Tabs.Trigger>
    <Tabs.Trigger value="billing">Billing</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Panel value="account">Account settings</Tabs.Panel>
  <Tabs.Panel value="billing">Billing details</Tabs.Panel>
</Tabs>
```

This is the API style used by libraries like Radix UI and Headless UI, and by HTML itself (<select> with <option>).

**Benefits of composition**
Reusability: Smaller components can be reused across different parts of the application.
Maintainability: Easier to manage and update smaller components.
Flexibility: Components can be combined in many ways to create complex UIs without each combination needing its own component.
No inheritance traps: Avoids the tight coupling of class hierarchies and the diamond problem.
Composition vs HOCs vs hooks
Before hooks, behavior reuse often went through higher-order components (HOCs like withRouter, connect) or render props. Both work but tend to introduce wrapper components that show up in the tree and make types and refs awkward to forward. Custom hooks (introduced in React 16.8) cover most of those use cases more cleanly. Today the rule of thumb is:

Reuse a piece of UI structure with composition (children, slots, compound components).
Reuse a piece of behavior or state with a custom hook.
Reach for HOCs only when wrapping is genuinely what you need (e.g. integrating with a library that expects them).
When to use composition
When you need to build complex UIs from smaller, reusable components.
When you want a generic component (e.g. Dialog, Card) to support arbitrary content via children or slots.
When you want to avoid inheritance, which React explicitly recommends against for component reuse.

Your notes provide a strong overview of the **Composition Pattern in React**. They cover the main techniques correctly: `props.children`, named slots, specialization, render props, and compound components.

For a senior React interview, I would strengthen the explanation in a few areas: component ownership, API design, rendering behavior, performance, and when to choose composition over Hooks or HOCs.

# **1. What is Composition in React?**

Composition means building complex UI components by combining smaller, independent components.

Instead of creating one large component that handles everything, we divide responsibilities into reusable components.

For example, an e-commerce dashboard:

```plaintext
Dashboard
 ├── Header
 ├── Sidebar
 ├── ProductSection
 │    ├── ProductFilters
 │    └── ProductList
 │         └── ProductCard
 └── Footer
```

Each component has a specific responsibility.

**Important:** Composition is not just about nesting components. It is about designing flexible component APIs that allow consumers to control the structure and content.

# **2. Five important composition techniques**

## **A. Containment – **`props.children`

Use this when a component needs to display arbitrary content inside a predefined layout.

```javascript
function Card({ title, children }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <div className="card-body">
        {children}
      </div>
    </div>
  );
}

function App() {
  return (
    <Card title="User Profile">
      <p>Name: Alex</p>
      <p>Role: React Developer</p>
      <button>Edit Profile</button>
    </Card>
  );
}
```

**Real-world use cases:**

- Modal
- Card
- Dialog
- Drawer
- Layout
- Tooltip

The `Card` doesn't need to know whether its children are text, buttons, forms, or other components.

## **B. Named Slots – JSX as Props**

Use named slots when a component needs multiple customizable content areas.

```javascript
function DashboardLayout({ header, sidebar, content, footer }) {
  return (
    <div>
      <header>{header}</header>

      <div className="layout">
        <aside>{sidebar}</aside>
        <main>{content}</main>
      </div>

      <footer>{footer}</footer>
    </div>
  );
}

function App() {
  return (
    <DashboardLayout
      header={<Header />}
      sidebar={<Sidebar />}
      content={<ProductList />}
      footer={<Footer />}
    />
  );
}
```

**Real-world use cases:**

- Dashboard layouts
- Admin panels
- Modal header/body/footer
- Page templates

**Senior consideration:** Named slots provide an explicit API. Consumers can customize individual regions without changing the layout component.

## **C. Specialization**

Specialization means creating a specific component by configuring a more generic component.

```javascript
function Button({ variant = "primary", children, ...props }) {
  return (
    <button className={`btn btn-${variant}`} {...props}>
      {children}
    </button>
  );
}

function DeleteButton(props) {
  return (
    <Button variant="danger" {...props}>
      Delete
    </Button>
  );
}

function SaveButton(props) {
  return (
    <Button variant="primary" {...props}>
      Save
    </Button>
  );
}
```

Here:

- `Button` is generic.
- `DeleteButton` is specialized.
- `SaveButton` is specialized.

Benefits:

- Consistent design.
- Reusable behavior.
- Less duplicated code.
- Centralized styling.

One design consideration: decide which props consumers are allowed to override. For example, a `DeleteButton` should generally retain its destructive styling rather than allowing arbitrary variants.

## **D. Render Props / Function as Children**

Use render props when a component manages behavior or state but allows the consumer to decide how the UI should look.

```javascript
import { useState } from "react";

function MouseTracker({ children }) {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  return (
    <div
      onMouseMove={(event) =>
        setPosition({
          x: event.clientX,
          y: event.clientY,
        })
      }
    >
      {children(position)}
    </div>
  );
}

function App() {
  return (
    <MouseTracker>
      {({ x, y }) => (
        <h3>
          Mouse position: {x}, {y}
        </h3>
      )}
    </MouseTracker>
  );
}
```

The parent component manages mouse position, while the consumer controls the presentation.

**Modern alternative:** When only behavior needs to be reused, a custom Hook is often simpler.

```javascript
function useMousePosition() {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const handleMouseMove = (event) => {
      setPosition({
        x: event.clientX,
        y: event.clientY,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );
    };
  }, []);

  return position;
}
```

The difference:

| Render props                         | Custom Hook                  |
| ------------------------------------ | ---------------------------- |
| Shares behavior and rendering data   | Shares behavior and state    |
| Consumer provides rendering function | Consumer decides its own JSX |
| Can create nested function APIs      | Usually simpler composition  |
| Useful for flexible rendering        | Useful for reusable logic    |

## **E. Compound Components**

Compound components are a group of related components that work together and share state, usually through Context.

Example: Tabs.

```javascript
<Tabs defaultValue="profile">
  <Tabs.List>
    <Tabs.Trigger value="profile">
      Profile
    </Tabs.Trigger>

    <Tabs.Trigger value="settings">
      Settings
    </Tabs.Trigger>
  </Tabs.List>

  <Tabs.Panel value="profile">
    Profile content
  </Tabs.Panel>

  <Tabs.Panel value="settings">
    Settings content
  </Tabs.Panel>
</Tabs>
```

The parent manages the selected tab, while child components consume that shared state.

A simplified implementation:

```javascript
import React, {
  createContext,
  useContext,
  useState,
} from "react";

const TabsContext = createContext(null);

function Tabs({ defaultValue, children }) {
  const [activeTab, setActiveTab] = useState(defaultValue);

  return (
    <TabsContext.Provider
      value={{ activeTab, setActiveTab }}
    >
      <div>{children}</div>
    </TabsContext.Provider>
  );
}

function List({ children }) {
  return <div role="tablist">{children}</div>;
}

function Trigger({ value, children }) {
  const context = useContext(TabsContext);

  if (!context) {
    throw new Error("Tabs.Trigger must be inside Tabs");
  }

  const { activeTab, setActiveTab } = context;

  return (
    <button
      type="button"
      role="tab"
      aria-selected={activeTab === value}
      onClick={() => setActiveTab(value)}
    >
      {children}
    </button>
  );
}

function Panel({ value, children }) {
  const context = useContext(TabsContext);

  if (!context) {
    throw new Error("Tabs.Panel must be inside Tabs");
  }

  return context.activeTab === value
    ? <div role="tabpanel">{children}</div>
    : null;
}

Tabs.List = List;
Tabs.Trigger = Trigger;
Tabs.Panel = Panel;

export default Tabs;
```

This is an illustrative implementation, not a complete accessible Tabs component. Production Tabs also need keyboard navigation, focus management, appropriate IDs, and ARIA relationships.

**Real-world examples:**

- Tabs
- Accordion
- Select
- Dropdown
- Radio Group
- Menu

# **3. Composition vs HOC vs Custom Hooks**

This is particularly important for senior interviews.

| Feature                | Composition          | HOC                           | Custom Hook               |
| ---------------------- | -------------------- | ----------------------------- | ------------------------- |
| Main purpose           | Reuse UI structure   | Wrap components with behavior | Reuse stateful logic      |
| API                    | Children / JSX props | Function returning component  | Function returning values |
| Adds wrapper component | Not necessarily      | Yes                           | No                        |
| Shares UI structure    | Yes                  | Can                           | No, not directly          |
| Shares behavior        | Through components   | Yes                           | Yes                       |
| Example                | Card, Modal, Tabs    | `withAuth()`                  | `useAuth()`               |

### **Example: Same requirement, three approaches**

Suppose we need to reuse authentication behavior.

**Composition:**

```javascript
function ProtectedPage({ children, isAuthenticated }) {
  if (!isAuthenticated) {
    return <p>Please log in</p>;
  }

  return children;
}
```

**HOC:**

```javascript
function withAuth(Component) {
  return function ProtectedComponent(props) {
    const isAuthenticated = useAuth();

    if (!isAuthenticated) {
      return <p>Please log in</p>;
    }

    return <Component {...props} />;
  };
}
```

**Custom Hook:**

```javascript
function Dashboard() {
  const isAuthenticated = useAuth();

  if (!isAuthenticated) {
    return <p>Please log in</p>;
  }

  return <h1>Dashboard</h1>;
}
```

In modern React, custom Hooks are generally preferable for sharing behavior, while composition is preferable for sharing UI structure.

# **4. Senior-level performance considerations**

Composition does not automatically make an application faster.

Consider:

```javascript
function Parent() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>
        {count}
      </button>

      <Card>
        <ExpensiveComponent />
      </Card>
    </div>
  );
}
```

If `Parent` re-renders, the behavior of `Card` and `ExpensiveComponent` depends on their props, element identity, and reconciliation.

Important distinctions:

- Creating a new React element does not necessarily create a new DOM node.
- A component render does not necessarily cause a DOM mutation.
- Passing `children` does not automatically prevent child renders.
- `React.memo` can skip rendering when its props are shallowly equal.
- Context updates can cause subscribed consumers to render even when wrapped in `React.memo`.

**Senior principle:** Use composition for flexibility and separation of concerns. Use profiling and appropriate memoization when performance actually requires it.

# **5. When should you use each composition technique?**

| Requirement                          | Recommended pattern   |
| ------------------------------------ | --------------------- |
| Generic card with arbitrary content  | `props.children`      |
| Layout with header/sidebar/footer    | Named slots           |
| Reusable primary and danger buttons  | Specialization        |
| Share behavior with custom rendering | Render props          |
| Reuse stateful behavior              | Custom Hook           |
| Tabs sharing active state            | Compound components   |
| Add cross-cutting component behavior | HOC, when appropriate |

# **6. Ten senior-level interview scenarios**

These are useful extensions of your composition notes.

1. A reusable Modal needs customizable header, body, footer, and actions. Which pattern would you choose?
2. A DashboardLayout needs to support different sidebars and main content. How would you design its API?
3. A Tabs component has many nested children sharing active-tab state. How would you implement it?
4. A compound component has 50 Context consumers. How would you reduce unnecessary renders?
5. A render-prop component creates a new callback on every render. Is this necessarily a performance problem?
6. A component needs both reusable UI structure and reusable business logic. Would you use composition, a Hook, or both?
7. A generic Button has many specialized versions. How would you avoid prop conflicts and duplicated styling?
8. A parent re-renders frequently, but its JSX slot content remains unchanged. Can the child still render?
9. When would you choose an HOC instead of a custom Hook?
10. How would you design a reusable Select component with compound components, Context, keyboard navigation, and accessibility?

# **7. Interview-ready answer**

> Composition is React's primary approach for building reusable and flexible component architectures. Instead of using inheritance, I combine smaller components using `props.children`, named JSX slots, specialization, render props, and compound components.
>
> For example, I use children for generic containers, named slots for layouts with multiple regions, and compound components for coordinated components such as Tabs and Accordion.
>
> For sharing behavior, I generally prefer custom Hooks. HOCs are still useful for certain cross-cutting integrations. I also consider component ownership, API flexibility, Context subscriptions, accessibility, and rendering performance when designing reusable components.

**Key takeaway:** Composition is primarily about designing flexible UI APIs. Custom Hooks reuse logic, while composition reuses UI structure.

# **Senior React Interview: 10 Advanced Composition Scenarios**

These questions test component API design, composition, Context, rendering optimization, accessibility, and reusable architecture.

## **1. A reusable Modal needs customizable header, body, footer, and actions. Which pattern would you choose?**

**Answer: Named Slots combined with **`props.children`**.**

A Modal has multiple independent content areas, so named slots provide a clear and flexible API.

```javascript
function Modal({
  isOpen,
  title,
  header,
  children,
  footer,
  onClose,
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <header>
          {header || (
            <>
              <h2 id="modal-title">{title}</h2>
              <button onClick={onClose} aria-label="Close">
                ×
              </button>
            </>
          )}
        </header>

        <main>{children}</main>

        {footer && <footer>{footer}</footer>}
      </div>
    </div>
  );
}
```

Usage:

```javascript
<Modal
  isOpen={true}
  title="Delete Task"
  footer={
    <>
      <button onClick={onClose}>Cancel</button>
      <button onClick={deleteTask}>Delete</button>
    </>
  }
>
  <p>Are you sure you want to delete this task?</p>
</Modal>
```

**Why this pattern?**

- Header, body, and footer can be customized independently.
- Modal controls its layout.
- Consumers control the content.
- The same Modal works for confirmation, forms, and information dialogs.

**Senior consideration:** A production Modal also needs focus trapping, Escape handling, focus restoration, background scroll management, and appropriate portal behavior.

## **2. A DashboardLayout needs to support different sidebars and main content. How would you design its API?**

**Answer: Use named slots with optional configuration props.**

```javascript
function DashboardLayout({
  header,
  sidebar,
  children,
  footer,
}) {
  return (
    <div className="dashboard">
      <header>{header}</header>

      <div className="dashboard-content">
        {sidebar && (
          <aside>{sidebar}</aside>
        )}

        <main>{children}</main>
      </div>

      {footer && <footer>{footer}</footer>}
    </div>
  );
}
```

Usage:

```javascript
function AdminDashboard() {
  return (
    <DashboardLayout
      header={<AdminHeader />}
      sidebar={<AdminSidebar />}
      footer={<AdminFooter />}
    >
      <AdminContent />
    </DashboardLayout>
  );
}

function CustomerDashboard() {
  return (
    <DashboardLayout
      header={<CustomerHeader />}
      sidebar={<CustomerSidebar />}
    >
      <CustomerContent />
    </DashboardLayout>
  );
}
```

Both dashboards reuse the same layout but supply different content.

**Senior-level considerations:**

- Make optional slots optional.
- Support responsive sidebar behavior.
- Avoid coupling the layout to a particular page's business logic.
- Use CSS Grid or Flexbox for layout.
- Consider whether the sidebar should be collapsible.

A good reusable layout owns structure, not page-specific business rules.

## **3. A Tabs component has many nested children sharing active-tab state. How would you implement it?**

**Answer: Compound Components with React Context.**

The parent owns the active tab, while nested components access it through Context.

```javascript
import React, {
  createContext,
  useContext,
  useState,
} from "react";

const TabsContext = createContext(null);

function useTabsContext() {
  const context = useContext(TabsContext);

  if (!context) {
    throw new Error(
      "Tabs components must be used inside Tabs"
    );
  }

  return context;
}

function Tabs({ defaultValue, children }) {
  const [activeTab, setActiveTab] = useState(defaultValue);

  return (
    <TabsContext.Provider
      value={{ activeTab, setActiveTab }}
    >
      <div>{children}</div>
    </TabsContext.Provider>
  );
}

function List({ children }) {
  return <div role="tablist">{children}</div>;
}

function Trigger({ value, children }) {
  const { activeTab, setActiveTab } = useTabsContext();

  const selected = activeTab === value;

  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      onClick={() => setActiveTab(value)}
    >
      {children}
    </button>
  );
}

function Panel({ value, children }) {
  const { activeTab } = useTabsContext();

  if (activeTab !== value) return null;

  return <div role="tabpanel">{children}</div>;
}

Tabs.List = List;
Tabs.Trigger = Trigger;
Tabs.Panel = Panel;

export default Tabs;
```

Usage:

```javascript
<Tabs defaultValue="profile">
  <Tabs.List>
    <Tabs.Trigger value="profile">
      Profile
    </Tabs.Trigger>

    <Tabs.Trigger value="settings">
      Settings
    </Tabs.Trigger>
  </Tabs.List>

  <Tabs.Panel value="profile">
    Profile content
  </Tabs.Panel>

  <Tabs.Panel value="settings">
    Settings content
  </Tabs.Panel>
</Tabs>
```

**Why Context?**

Without Context, every nested component would need to receive `activeTab` and `setActiveTab` through props.

Context makes the component API cleaner.

**Senior consideration:** This is a simplified implementation. Production Tabs need:

- Arrow-key navigation.
- Home and End support.
- Roving `tabIndex`.
- Focus management.
- Unique IDs and `aria-controls` relationships.
- Controlled and uncontrolled modes.

## **4. A compound component has 50 Context consumers. How would you reduce unnecessary renders?**

**Answer: Optimize Context subscriptions and state ownership.**

When a Context provider's value changes, its consumers are notified.

Consider:

```javascript
<TabsContext.Provider
  value={{ activeTab, setActiveTab }}
>
  {children}
</TabsContext.Provider>
```

A new object is created on each provider render.

