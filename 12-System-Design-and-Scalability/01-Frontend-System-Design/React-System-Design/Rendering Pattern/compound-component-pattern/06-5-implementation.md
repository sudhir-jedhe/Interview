# 5. Implementation

## Step 1 — Create Context

```jsx
import { createContext, useContext, useState } from "react";

const TabsContext = createContext();
```

---

## Step 2 — Parent Tabs Component

```jsx
function Tabs({ children, defaultTab }) {
  const [activeTab, setActiveTab] = useState(defaultTab);

  const value = {
    activeTab,
    setActiveTab,
  };

  return <TabsContext.Provider value={value}>{children}</TabsContext.Provider>;
}
```

---

## Step 3 — Tabs.List

```jsx
function TabsList({ children }) {
  return <div className="tab-list">{children}</div>;
}
```

---

## Step 4 — Tabs.Tab

```jsx
function TabsTab({ tabKey, children }) {
  const { activeTab, setActiveTab } = useContext(TabsContext);

  const isActive = activeTab === tabKey;

  return (
    <button
      className={`tab ${isActive ? "active" : ""}`}
      onClick={() => setActiveTab(tabKey)}
    >
      {children}
    </button>
  );
}
```

---

## Step 5 — Tabs.Panels

```jsx
function TabsPanels({ children }) {
  return <div className="panels">{children}</div>;
}
```

---

## Step 6 — Tabs.Panel

```jsx
function TabsPanel({ tabKey, children }) {
  const { activeTab } = useContext(TabsContext);

  return activeTab === tabKey ? <div className="panel">{children}</div> : null;
}
```

---

## Step 7 — Attach as Namespaced Compound

```jsx
Tabs.List = TabsList;
Tabs.Tab = TabsTab;
Tabs.Panels = TabsPanels;
Tabs.Panel = TabsPanel;

export default Tabs;
```

Now consumers can use `<Tabs.List>`, `<Tabs.Tab>`, `<Tabs.Panels>`, `<Tabs.Panel>` cleanly.

---

