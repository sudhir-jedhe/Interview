# Question 72: What does useTransition do in React?

### Question 72: What does `useTransition` do in React?

- **Category:** Concept | **Level:** Advanced
- **Direct Answer:** `useTransition()` returns `[isPending, startTransition]`, letting you mark state updates inside `startTransition` as low-priority, interruptible Transitions while exposing a boolean `isPending` flag for inline loading feedback.
- **Detailed Explanation:**
- If the user clicks another tab while a Transition is rendering in the background, React abandons the stale Transition render and immediately starts the latest one.
- React 19+ supports `async` functions inside `startTransition(async () => { ... })` (Actions).

- **Example:**

```js
function Tabs() {
  const [tab, setTab] = useState("overview");
  const [isPending, startTransition] = useTransition();

  return (
    <>
      <button onClick={() => startTransition(() => setTab("analytics"))}>
        Analytics {isPending && "⏳"}
      </button>
      <TabPanel tab={tab} />
    </>
  );
}
```

- **Interview Nuance:** Transitions improve perceived responsiveness by keeping the UI interactive; they do not make the underlying JavaScript computation execute in fewer CPU cycles.

---
