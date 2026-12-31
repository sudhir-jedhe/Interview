# 1. What is the Compound Component Pattern?

## Definition

A Compound Component is a **parent-child pattern** where:

- Parent controls state
- Children behave like slots
- Consumers compose them freely

The API feels declarative:

```jsx
<Tabs>
  <Tabs.List>
    <Tabs.Tab>Home</Tabs.Tab>
    <Tabs.Tab>Profile</Tabs.Tab>
  </Tabs.List>

  <Tabs.Panels>
    <Tabs.Panel>Welcome!</Tabs.Panel>
    <Tabs.Panel>Profile Content</Tabs.Panel>
  </Tabs.Panels>
</Tabs>
```

Just like HTML’s `<ul><li>` structure.

Consumers **do not manually pass props** for internal state — the parent handles it.

---

## Analogy

A `<select>` and its `<option>` elements are a compound component in HTML:

&lt;select&gt;&nbsp; &lt;option&gt;Red&lt;/option&gt;&nbsp; &lt;option&gt;Blue&lt;/option&gt;&lt;/select&gt;![Visualization](../../../../../Assets/images/extracted/02-1-what-is-the-compound-component-pattern-0dba8cc3-01.png)

Children behave in a way controlled by the parent (`<select>`), but consumers just declare them.

React Compound Components mimic this.

---

