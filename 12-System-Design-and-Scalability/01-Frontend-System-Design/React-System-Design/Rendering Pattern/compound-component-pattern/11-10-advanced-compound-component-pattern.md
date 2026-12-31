# 10. Advanced Compound Component Pattern

Modern React libraries use variants for even more flexibility.

## 1. Controlled + Uncontrolled Mode

Consumer can control tabs manually.

```jsx
<Tabs activeTab={active} onChange={setActive}>
  ...
</Tabs>
```

Great for enterprise apps.

---

## 2. Slot-Based Compound

React 18 allows slot components:

```jsx
<Tabs.Tab as="a" href="/home">
  Home
</Tabs.Tab>
```

For customization.

---

## 3. Nested Compound

Deep nested APIs like:

```jsx
<Menu>
  <Menu.Items>
    <Menu.Item>
      <Menu.Icon />
      <Menu.Label />
    </Menu.Item>
  </Menu.Items>
</Menu>
```

Used in Radix UI.

---

## 4. Polymorphic Compound

Change underlying HTML tag:

```jsx
<Tabs.Tab as="button">Home</Tabs.Tab>
```

Enterprise-grade libraries do this heavily.

---

