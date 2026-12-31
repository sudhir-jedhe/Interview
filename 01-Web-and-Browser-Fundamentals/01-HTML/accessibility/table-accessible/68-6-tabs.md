# 6. Tabs

Attributes:

```text
role="tablist"
role="tab"
role="tabpanel"
aria-selected
```

```jsx
function Tabs() {
  const [tab, setTab] =
    React.useState(0);

  return (
    <>
      <div role="tablist">
        <button
          role="tab"
          aria-selected={tab === 0}
          onClick={() =>
            setTab(0)
          }
        >
          Profile
        </button>

        <button
          role="tab"
          aria-selected={tab === 1}
          onClick={() =>
            setTab(1)
          }
        >
          Settings
        </button>
      </div>

      <div role="tabpanel">
        {tab === 0
          ? "Profile Content"
          : "Settings Content"}
      </div>
    </>
  );
}
```

***

