# Question 77: How do Transitions interact with Suspense when already visible content suspen

### Question 77: How do Transitions interact with `Suspense` when already visible content suspends again?

- **Category:** Concept | **Level:** Advanced
- **Direct Answer:** When a Transition triggers a suspend on already-revealed UI, React **keeps the existing UI visible** (preventing jarring fallback spinner flashes) while preparing the new view in the background, revealing it only once ready.
- **Detailed Explanation:**
- Conversely, an urgent (non-Transition) update immediately replaces existing content with the nearest `<Suspense fallback>`.
- Newly mounted nested `<Suspense>` boundaries introduced during the Transition _will_ show their fallbacks progressively.

- **Example:**

```js
function App() {
  const [tab, setTab] = useState("home");
  const [isPending, startTransition] = useTransition();

  return (
    <Suspense fallback={<FullScreenSpinner />}>
      {/* Switching tabs via Transition keeps current tab visible instead of FullScreenSpinner */}
      <TabView tab={tab} onSelect={(t) => startTransition(() => setTab(t))} />
    </Suspense>
  );
}
```

- **UX Principle:** Use Transitions for route and tab navigation to preserve current context rather than flashing full-page spinners.

---
