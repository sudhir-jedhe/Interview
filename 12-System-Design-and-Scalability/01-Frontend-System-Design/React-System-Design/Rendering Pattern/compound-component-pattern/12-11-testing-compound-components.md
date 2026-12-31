# 11. Testing Compound Components

Tests focus on:

✅ Rendering

✅ Interaction between parent + children

✅ State transitions

✅ Accessibility

Example test:

```jsx
render(
  <Tabs defaultTab="home">
    <Tabs.List>
      <Tabs.Tab tabKey="home">Home</Tabs.Tab>
    </Tabs.List>

    <Tabs.Panels>
      <Tabs.Panel tabKey="home">Content</Tabs.Panel>
    </Tabs.Panels>
  </Tabs>,
);

expect(screen.getByText("Content")).toBeInTheDocument();
```

Simple and behavior-driven.

---

