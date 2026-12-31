# 1. Compound Component With Controlled Tabs

Compound components are best when they support **controlled + uncontrolled** modes.

**Controlled mode** = Parent state controls the tabs.

**Uncontrolled mode** = Tabs manage their own state internally.

Real UI libraries always support both.

---

## Why Controlled Mode?

✅ Sync tab state with:

- URL
- Route
- LocalStorage
- Persisted state
- Server state
- Redux/Zustand

✅ Cross-tab interactions

✅ Global state management

✅ Better testability

---

## Consumer API — Uncontrolled

```jsx
<Tabs defaultTab="home">
  <Tabs.List>
    <Tabs.Tab tabKey="home">Home</Tabs.Tab>

    <Tabs.Tab tabKey="profile">Profile</Tabs.Tab>
  </Tabs.List>

  <Tabs.Panels>
    <Tabs.Panel tabKey="home">Welcome!</Tabs.Panel>

    <Tabs.Panel tabKey="profile">Profile Content</Tabs.Panel>
  </Tabs.Panels>
</Tabs>
```

Tabs component controls itself.

---

## Consumer API — Controlled

Parent controls the active tab:

```jsx
const [activeTab, setActiveTab] = useState("home");
```

Then pass to Tabs:

```jsx
<Tabs activeTab={activeTab} onChange={setActiveTab}>
  <Tabs.List>
    <Tabs.Tab tabKey="home">Home</Tabs.Tab>

    <Tabs.Tab tabKey="profile">Profile</Tabs.Tab>
  </Tabs.List>

  <Tabs.Panels>
    <Tabs.Panel tabKey="home">Home Content</Tabs.Panel>

    <Tabs.Panel tabKey="profile">Profile Content</Tabs.Panel>
  </Tabs.Panels>
</Tabs>
```

Great for:

- Sync with URL
- Analytics
- Enterprise apps

---

## Implementation Update — Support Both

```jsx
function Tabs({ children, defaultTab, activeTab: controlledTab, onChange }) {
  const isControlled = controlledTab !== undefined;

  const [internalTab, setInternalTab] = useState(defaultTab);

  const currentTab = isControlled ? controlledTab : internalTab;

  function setTab(tab) {
    if (!isControlled) {
      setInternalTab(tab);
    }

    onChange?.(tab);
  }

  const value = {
    activeTab: currentTab,
    setActiveTab: setTab,
  };

  return <TabsContext.Provider value={value}>{children}</TabsContext.Provider>;
}
```

Now Tabs supports:

- Uncontrolled: `defaultTab`
- Controlled: `activeTab + onChange`

Same pattern used by React `<input>`.

---

## Advanced Controlled Example

Persist tab in URL:

```jsx
const [searchParams, setSearchParams] = useSearchParams();

const activeTab = searchParams.get("tab") || "home";

function handleChange(tab) {
  setSearchParams({
    tab,
  });
}

<Tabs activeTab={activeTab} onChange={handleChange}>
  ...
</Tabs>;
```

Now:

- URL changes on tab change
- User can share links
- Refresh preserves selection
- Enterprise-grade experience

Used in Notion, LinkedIn, Amazon dashboards.

---

