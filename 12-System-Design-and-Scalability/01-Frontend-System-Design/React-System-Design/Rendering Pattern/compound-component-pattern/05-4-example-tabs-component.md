# 4. Example — Tabs Component

Let's build a **Tabs Compound Component** from scratch.

## Goal

Consumer should write:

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

Very declarative.

---

