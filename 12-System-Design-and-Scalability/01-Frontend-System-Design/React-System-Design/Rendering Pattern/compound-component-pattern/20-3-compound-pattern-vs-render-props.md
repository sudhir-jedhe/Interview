# 3. Compound Pattern vs Render Props

Both patterns solve reuse and shared state.

But they solve it very differently.

Let’s break the differences.

---

## Render Props Pattern

Render props solve reuse by:

- Passing a function as a prop
- Function receives shared data
- Function decides how to render

Example:

```jsx
<Tabs>
  {({ activeTab, setActiveTab }) => (
    <>
      <button onClick={() => setActiveTab("home")}>Home</button>

      {activeTab === "home" && <p>Home Content</p>}
    </>
  )}
</Tabs>
```

Consumer has full control.

Very flexible.

But…

---

## Downsides of Render Props

❌ Verbose

❌ Nested pyramids of functions

❌ Hard to compose

❌ Poor readability

❌ Reusability decreases as tree grows

❌ Not aligned with hooks era

---

## Compound Component Pattern

Compound uses:

- Context for state sharing
- Children as slots
- Consumer composes declaratively

Example:

```jsx
<Tabs>
  <Tabs.List>
    <Tabs.Tab tabKey="home">Home</Tabs.Tab>
  </Tabs.List>

  <Tabs.Panels>
    <Tabs.Panel tabKey="home">Home Content</Tabs.Panel>
  </Tabs.Panels>
</Tabs>
```

Clean and scalable.

---

## Feature-by-Feature Comparison

| Feature                   | Compound     | Render Props      |
| ------------------------- | ------------ | ----------------- |
| Consumer API              | Declarative  | Imperative        |
| Layout Flexibility        | ✅           | ✅                |
| Encapsulates state        | ✅           | ⚠️ Manual         |
| Uses Context              | ✅           | ❌                |
| Great for UI libraries    | ✅           | ⚠️                |
| Verbose                   | ❌           | ✅                |
| Composable                | ✅           | ⚠️                |
| Nested logic              | ❌           | ✅                |
| Modern React style        | ✅           | ❌                |
| Enterprise design systems | ✅           | ❌                |
| Uncontrolled/Controlled   | ✅           | ✅                |
| Reusability               | ✅           | Medium            |
| Access to shared state    | Via children | Via function args |
| Type safety               | Easier       | Complex           |

Compound pattern generally wins for modern React apps.

---

## Analogy

### Render Props

Like giving a customer a **recipe book**:

- Customer decides how to cook.
- Full flexibility.
- Very manual.

### Compound Pattern

Like **buffet stations**:

- Chef sets up preloaded stations.
- Customer just picks what they want.
- Fast, clean, flexible.

---

## When to Use Render Props

- Highly custom UI logic
- Deep flexibility for one-off use cases
- Pre-hooks code
- Legacy codebases

Rare in modern React.

---

## When to Use Compound Pattern

- UI libraries
- Design systems
- Reusable interactive components
- Modals, tabs, menus
- Cross-app consistency

Modern default choice.

---

