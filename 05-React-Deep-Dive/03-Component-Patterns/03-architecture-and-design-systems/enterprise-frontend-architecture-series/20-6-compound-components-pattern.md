# **6. Compound Components Pattern**

Compound Components are a React design pattern where multiple related components work together to provide a flexible API.

A parent component coordinates shared state and behavior, while child components control individual parts of the UI.

Common examples:

- Tabs
- Accordion
- Dropdown
- Select
- Modal
- Menu

## **6.1 Real-world Example: Tabs**

Desired API:

```jsx
<Tabs defaultValue="profile">
  <Tabs.List>
    <Tabs.Trigger value="profile">
      Profile
    </Tabs.Trigger>

    <Tabs.Trigger value="settings">
      Settings
    </Tabs.Trigger>
  </Tabs.List>

  <Tabs.Content value="profile">
    Profile Information
  </Tabs.Content>

  <Tabs.Content value="settings">
    Account Settings
  </Tabs.Content>
</Tabs>
```

The parent manages the selected tab. Child components consume that state.

### **Implementation**

```jsx
import {
  createContext,
  useContext,
  useState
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
      value={{
        activeTab,
        setActiveTab
      }}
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

  return (
    <button
      role="tab"
      aria-selected={activeTab === value}
      onClick={() => setActiveTab(value)}
    >
      {children}
    </button>
  );
}

function Content({ value, children }) {
  const { activeTab } = useTabsContext();

  if (activeTab !== value) {
    return null;
  }

  return (
    <div role="tabpanel">
      {children}
    </div>
  );
}

Tabs.List = List;
Tabs.Trigger = Trigger;
Tabs.Content = Content;

export default Tabs;
```

### **Usage**

```jsx
function AccountSettings() {
  return (
    <Tabs defaultValue="profile">
      <Tabs.List>
        <Tabs.Trigger value="profile">
          Profile
        </Tabs.Trigger>

        <Tabs.Trigger value="security">
          Security
        </Tabs.Trigger>
      </Tabs.List>

      <Tabs.Content value="profile">
        <h2>Profile Details</h2>
      </Tabs.Content>

      <Tabs.Content value="security">
        <h2>Security Settings</h2>
      </Tabs.Content>
    </Tabs>
  );
}
```

### **Advantages**

- Flexible component composition.
- Shared state management.
- Clean and readable API.
- Consumers control layout.
- Reusable UI behavior.
- Useful for design systems.

### **Disadvantages**

- More complex implementation.
- Requires context or another coordination mechanism.
- Accessibility needs careful implementation.
- Child components must be used in the expected parent context.

**Production note:** The example demonstrates the pattern, not a complete accessible tabs implementation. A production tabs component should support keyboard navigation, focus management, correct ARIA relationships, and controlled/uncontrolled modes.

