This is an excellent addition to your restaurant application project. Instead of just knowing Chrome DevTools features, let's use them to **debug and optimize the actual React restaurant application**.

# **Chrome DevTools – Practical debugging guide for our restaurant application**

## **1. Performance Panel – Find slow React rendering**

[Analiza el rendimiento del entorno de ejecución  |  Chrome DevTools  |  Chrome for Developers](https://images.openai.com/static-rsc-4/C6fHemX6dtOWOCYb8SKuKHa8hqiWgOxQ_W5m29HzdPPM8nvRG-Gul8d4eNyckGIzRJKl4AwZpwAOr4sg3X5fGgFjriJVDSU1FYO4YPI4_wD_PGsZhcqohmb4eJBsIIiqYPCFSlmE9ov1BocCXXOhrcTDAzhT0pN-3ey-3matmdU?purpose=inline)

[developer.chrome.com](https://developer.chrome.com/docs/devtools/performance?hl=es-419&utm_source=chatgpt.com)

**Scenario:** Restaurant listing takes 3 seconds to become interactive.

### **How to investigate**

1. Open Chrome DevTools.
2. Select the Performance tab.
3. Click Record.
4. Reload the restaurant page.
5. Stop recording.
6. Inspect the Main thread and flame chart.
7. Look for long tasks, scripting, layout and paint.

Example problem:

```typescript
function RestaurantList({ restaurants }) {
  const filtered = restaurants.filter(item =>
    item.name.toLowerCase().includes("pizza")
  );

  return filtered.map(item => (
    <RestaurantCard
      key={item.id}
      restaurant={item}
    />
  ));
}
```

If this filtering is expensive and runs on every render, investigate it with React Profiler.

```typescript
const filtered = useMemo(() => {
  return restaurants.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );
}, [restaurants, search]);
```

**Interview point:** Don't blindly add `useMemo`. First identify the expensive work and verify the improvement.

## **2. Memory Panel – Detect memory leaks**

[Fix memory problems  |  Chrome DevTools  |  Chrome for Developers](https://images.openai.com/static-rsc-4/cr69Xj9Zgd-dojdPNFQQVG7XA23QcdlQQyhOxi5lAvrvN3PIOCvme0E7JwyrgRYbjxdoyxSa415oI3VKX6WGnUtzmDMRnel5po3JLe-ppHKdHwLTij4Wj6_xk_j6UqPldSCUEijotIRIFISGtZ1BZ_3B2-1DW1t_aYaYzL21pZg?purpose=inline)

[developer.chrome.com](https://developer.chrome.com/docs/devtools/memory-problems?utm_source=chatgpt.com)

**Scenario:** The restaurant application becomes slower after navigating between pages repeatedly.

Possible causes:

- WebSocket connections not closed.
- Event listeners not removed.
- Timers not cleared.
- Detached DOM nodes retained.
- Unbounded caches.

Example bug:

```typescript
useEffect(() => {
  window.addEventListener("resize", handleResize);

  // Missing cleanup!
}, []);
```

Correct implementation:

```typescript
useEffect(() => {
  window.addEventListener("resize", handleResize);

  return () => {
    window.removeEventListener("resize", handleResize);
  };
}, []);
```

For the order tracker:

```typescript
useEffect(() => {
  const socket = new WebSocket(url);

  return () => {
    socket.close();
  };
}, [url]);
```

**How to investigate:**

1. Open Memory.
2. Take a heap snapshot.
3. Navigate between restaurant and order pages repeatedly.
4. Take another snapshot.
5. Compare retained objects.
6. Inspect retaining paths and detached DOM nodes.

## **3. Network Request Blocking – Test API failures**

[Request conditions: Test your site by blocking or throttling network requests  |  Chrome DevTools  |  Chrome for Developers](https://images.openai.com/static-rsc-4/OKx64RH2W7xkZthPcIPvId4OBR9cdEtlQc9J7Hd2M4Q-sAjyqN9gjatFzb4YRJvVrvJHoZuiM2FC21ydbKag9eOAfe8RMbUrYhXUK3nKjlXeRYV9l0Cqh_eXCeFmX9d9At6yt-YfiAlhg2LF35WvKwfmdf0p2Ri07y_BX0Vtbvw?purpose=inline)

[developer.chrome.com](https://developer.chrome.com/docs/devtools/request-conditions?utm_source=chatgpt.com)

**Scenario:** Restaurant API works normally, but what happens if it returns HTTP 500?

Steps:

1. Open Network.
2. Right-click the restaurant API request.
3. Select Block request URL.
4. Reload the page.
5. Observe the error UI.

Test these scenarios:

| Scenario                | Expected behavior |
| ----------------------- | ----------------- |
| API returns 500         | Error message     |
| API returns 404         | Not-found state   |
| Network disconnected    | Offline message   |
| Slow API                | Loading skeleton  |
| API returns empty array | Empty state       |
| Request timeout         | Retry option      |

Example:

```typescript
if (isPending) {
  return <RestaurantSkeleton />;
}

if (isError) {
  return (
    <div>
      <p>Unable to load restaurants.</p>
      <button onClick={() => refetch()}>
        Retry
      </button>
    </div>
  );
}

if (!data?.length) {
  return <p>No restaurants found.</p>;
}
```

## **4. Coverage Tab – Identify unused JavaScript and CSS**

[Coverage: Find unused JavaScript and CSS  |  Chrome DevTools  |  Chrome for Developers](https://images.openai.com/static-rsc-4/r_xb1sQUOm8iUxlJfzmTa9_wckB8eV6Ol6bbSzDFQ6FEIraF-exuTicUbvavUkslUTY0VP_XFRDOJ37XalIf91Kpu_7QP-J_NWDJUazDX_cBUikT2FYlLgne1GZ_nLMfbABFJRSaz2Sud-GSPifhRR9Xhf0a5Jvk5kAZw4TRAjE?purpose=inline)

[developer.chrome.com](https://developer.chrome.com/docs/devtools/coverage/?utm_source=chatgpt.com)

**Scenario:** Initial application bundle is 2 MB.

Steps:

1. Open Command Menu with `Cmd + Shift + P` on Mac or `Ctrl + Shift + P` on Windows/Linux.
2. Search for `Show Coverage`.
3. Open Coverage.
4. Start instrumenting coverage and reload.
5. Inspect unused code.

Potential solutions:

- Route-based lazy loading.
- Remove unused dependencies.
- Tree shaking.
- Dynamic imports.
- Split large third-party libraries.
- Optimize CSS.

Example:

```typescript
const OrderTracking = lazy(() => import("./OrderTracking"));
```

This allows order tracking code to be loaded separately instead of being included in the initial route bundle.

**Important:** Coverage shows code that wasn't executed during the recorded session, not necessarily code that is safe to delete.

## **5. Event Listener Breakpoints – Debug unexpected events**

[Debugowanie JavaScriptu  |  Chrome DevTools  |  Chrome for Developers](https://images.openai.com/static-rsc-4/rYr4F2OxJ737dpzSz2vPrtp47FzYvq2dW20ZvDB6sOz8Q0A3-EwfQnKyIwujHytvHhDTg1rpaWA206Vee5Uccpu7CiBoNz26juSMTzWoQzCf6_hxqSCwHpHADO_Cr32r0FUw5jzJpsGyvIRRUiuMa5tqXRf4zwfe6lA5wS0y83A?purpose=inline)

[developer.chrome.com](https://developer.chrome.com/docs/devtools/javascript?hl=pl&utm_source=chatgpt.com)

**Scenario:** Clicking Add to Cart unexpectedly triggers multiple updates.

Steps:

1. Open Sources.
2. Expand Event Listener Breakpoints.
3. Expand Mouse.
4. Select Click.
5. Click Add to Cart.
6. Inspect the call stack.

You can identify:

- Which event handler executed.
- Which component triggered the action.
- Whether event bubbling caused another handler to run.
- Whether duplicate event listeners exist.

Example:

```typescript
<div onClick={handleParentClick}>
  <button onClick={handleAddToCart}>
    Add to Cart
  </button>
</div>
```

If the parent should not react to the button click:

```typescript
function handleAddToCart(event: React.MouseEvent<HTMLButtonElement>) {
  event.stopPropagation();
  // Add item
}
```

Use event propagation deliberately; don't stop propagation everywhere.

## **6. Live Expressions – Monitor application state**

[Xem các giá trị JavaScript theo thời gian thực bằng biểu thức trực tiếp  |  Chrome DevTools  |  Chrome for Developers](https://images.openai.com/static-rsc-4/pjk_bKa63ka77H4cW16L0TrgVW_z_mRPDfYY2KxQ1gPJaZx4VCc_-6hmS-9WAJag-xmiWkb0g_Jp1dbqM22m2QmZhDMJZwfJulB15c_5lIEPGWYRtrNCCfXIjkgh_U0MW6xY_BsY2PSX5DKPpvFvAjGlaE_fvJCXqmvsMP5b4qU?purpose=inline)

[developer.chrome.com](https://developer.chrome.com/docs/devtools/console/live-expressions?hl=vi&utm_source=chatgpt.com)

**Scenario:** You want to monitor how many cart items exist while testing.

Open Console → Create Live Expression.

Examples:

```javascript
document.querySelectorAll("button").length;
```

```javascript
performance.memory?.usedJSHeapSize;
```

```javascript
document.activeElement;
```

Live Expressions are useful for observing browser-accessible values. React component state is not automatically exposed as a global variable; use React DevTools for component state and props.

## **7. Layers Panel – Debug CSS and z-index**

[“层”面板：浏览您网站的各个层  |  Chrome DevTools  |  Chrome for Developers](https://images.openai.com/static-rsc-4/2vnF2-W7XMLZjwTp3X-AtqrOGagOZIBv6zZk8uMUIVEs0KJ9cnhvYKSFlSKkeN418y1WCff9fzytDHvhhBJXQvqKiUjBjaWupsTOT7W1AMevC9mxYBiLuM7AwijxOOyBWH1ZGayhFFRBojQxxDwG-Egom8olK9-2ViJwv-nB5HQ?purpose=inline)

[developer.chrome.com](https://developer.chrome.com/docs/devtools/layers?hl=zh-cn&utm_source=chatgpt.com)

**Scenario:** Cart modal appears behind the navigation header.

Example:

```css
.header {
  position: relative;
  z-index: 100;
}

.modal {
  position: absolute;
  z-index: 9999;
}
```

Why might the modal still appear behind the header?

Because stacking contexts affect how `z-index` values interact.

Common stacking-context creators include:

- `transform`
- `opacity` less than 1
- Positioned elements with a non-auto `z-index`
- Certain `filter`, `isolation`, and containment properties

A portal is often a good solution:

```typescript
import { createPortal } from "react-dom";

function Modal({ children }: {
  children: React.ReactNode;
}) {
  return createPortal(
    <div className="modal-overlay">
      {children}
    </div>,
    document.body
  );
}
```

The Layers panel is useful for understanding composited layers, but it is not a complete visualization of every CSS stacking context.

# **Senior React developer: Practical debugging scenarios**

Try these using the restaurant application.

**Interview practice**

7/7 revealed

**1. Restaurant listing takes 4 seconds to render. Which tools do you inspect?**

**EXPECTED APPROACH**

Performance panel to find main-thread bottlenecks, React Profiler to identify expensive component renders, and Network to distinguish download/API latency from rendering.

Hide answer

**2. Memory increases every time you open order tracking.**

**EXPECTED APPROACH**

Take heap snapshots before and after repeated navigation. Inspect WebSocket instances, detached DOM nodes, listeners, timers and retaining paths.

Hide answer

**3. Search results show an older query after a newer query.**

**EXPECTED APPROACH**

Use Network to inspect request order. Cancel outdated requests with AbortController and protect state updates with request identity or query-keyed caching.

Hide answer

**4. Add to Cart fires twice.**

**EXPECTED APPROACH**

Use Event Listener Breakpoints and the call stack to find duplicate handlers. Also check duplicate submissions and enforce backend idempotency for order creation.

Hide answer

**5. Restaurant page downloads a huge JavaScript bundle.**

**EXPECTED APPROACH**

Use Coverage and a bundle analyzer. Introduce route-level lazy loading, remove unused dependencies and inspect duplicated packages.

Hide answer

**6. Cart modal appears behind the header.**

**EXPECTED APPROACH**

Inspect stacking contexts and composited layers. Check ancestor transforms and z-index; consider rendering the modal through a portal.

Hide answer

**7. Order tracker stops receiving live updates.**

**EXPECTED APPROACH**

Inspect the Network WebSocket connection, Frames/Messages, close codes, authentication, reconnect behavior and backend event publishing.

Hide answer

## **My recommended debugging workflow**

| Step | Tool           | Purpose                  |
| ---- | -------------- | ------------------------ |
| 1    | Network        | API and resource loading |
| 2    | Performance    | Main-thread bottlenecks  |
| 3    | React Profiler | Component rendering      |
| 4    | Memory         | Memory leaks             |
| 5    | Coverage       | Unused code              |
| 6    | Sources        | Event debugging          |
| 7    | Layers         | Visual rendering issues  |

**Senior-level takeaway:** Don't start debugging by adding console logs everywhere. First classify the problem: network, JavaScript execution, React rendering, memory, event handling, or CSS rendering. Then choose the tool that gives you evidence.

That is how you make debugging faster, more systematic, and easier to explain in a senior React interview.
