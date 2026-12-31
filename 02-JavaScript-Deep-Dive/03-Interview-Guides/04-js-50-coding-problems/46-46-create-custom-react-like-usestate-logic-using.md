# Create custom React-like useState logic using closures

## **46. Create custom React-like useState logic using closures**

**Problem:** Understand how React can retain state between component renders.

A very simplified example:

```javascript
function createRenderer() {
  const hooks = [];
  let cursor = 0;

  function useState(initialValue) {
    const index = cursor++;

    if (!(index in hooks)) {
      hooks[index] = initialValue;
    }

    function setState(value) {
      hooks[index] = typeof value === "function" ? value(hooks[index]) : value;
    }

    return [hooks[index], setState];
  }

  function render(Component) {
    cursor = 0;
    return Component();
  }

  return {
    useState,
    render,
  };
}
```

Example:

```javascript
const renderer = createRenderer();

function Counter() {
  const [count, setCount] = renderer.useState(0);

  return {
    count,
    increment: () => setCount((c) => c + 1),
  };
}

let result = renderer.render(Counter);

console.log(result.count); // 0

result.increment();

result = renderer.render(Counter);

console.log(result.count); // 1
```

**Important:** This educational model doesn't automatically schedule rerenders. The caller invokes `render()` again.

Real React has:

- Hook state associated with component Fiber.
- Update queues.
- Scheduling and prioritization.
- Render and commit phases.
- Effects and cleanup.
- Component-specific state isolation.

**Interview takeaway:** Hooks rely on stable call order so React can associate each hook call with the correct position in a component's hook list.

