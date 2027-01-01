# The Three Architectures Compared

![alt text](image-3.png)

**Title:** What Happens When You Turn JavaScript Off (Progressive Enhancement Explained)

The infographic illustrates a real-world experiment where a developer disabled JavaScript in their browser for a full month and found that **close to 150 websites** broke so badly that JavaScript had to be switched back on. It uses a three-layer web architecture stack—**HTML** (structure), **CSS** (presentation/looks), and **JS** (behavior)—to compare how three common frontend architectures degrade when JavaScript is unavailable, slow to download, or fails to execute.

---

### The Three Architectures Compared

#### 1. Built in the Browser (Client-Side Rendering / SPA)

- **How the stack is divided:**
- **HTML:** `empty` (just a bare `<div id="root"></div>` shell).

- **CSS:** `looks` (styling rules, with nothing rendered to style yet).

- **JS:** `content` + `clicks` (JavaScript is responsible for fetching data, building the DOM, _and_ handling user interactions).

- **What happens when JS is off (or fails):**
- **Result:** Complete failure (indicated by the red arrow). Because the initial HTML document is empty, the user sees a blank white screen—neither the product ("Sneakers $80") nor the "Add to Cart / Added" button ever appears.

- **Code example of this pattern:**

```html
<!-- index.html sent by server -->
<body>
  <div id="root"></div>
  <script src="/bundle.js"></script>
</body>
```

```js
// Without bundle.js, nothing renders at all
function ProductCard() {
  const [added, setAdded] = useState(false);
  return (
    <div>
      <h2>Sneakers $80</h2>
      <button onClick={() => setAdded(true)}>
        {added ? "Added ✓" : "Add to Cart"}
      </button>
    </div>
  );
}
```

---

#### 2. Server Rendered (SSR + Client-Side Hydration)

- **How the stack is divided:**
- **HTML:** `content` (the server pre-renders the product text and markup into the initial HTML response).

- **CSS:** `looks` (the browser immediately styles the server-rendered HTML).

- **JS:** `clicks` (JavaScript attaches event listeners during hydration to make controls interactive).

- **What happens when JS is off (or still hydrating):**
- **Result:** Partial degradation (indicated by the amber/brown arrow). The user can **read** the content ("Sneakers $80") and see the styled layout immediately, **but** clicking the button does nothing because interactivity relies entirely on JavaScript event handlers (`onClick`).

- **Code example of this pattern:**

```html
<!-- HTML arrives populated from the server, so content is visible -->
<div class="product-card">
  <h2>Sneakers $80</h2>
  <!-- Dead button if JS is disabled or hydration hasn't finished -->
  <button type="button">Add to Cart</button>
</div>
```

---

#### 3. Plain HTML (Progressive Enhancement)

- **How the stack is divided:**
- **HTML:** `content` + `clicks` (semantic HTML delivers both the content and native browser interactions like `<form>` submissions and `<a>` navigation).

- **CSS:** `looks` (enhances visual layout and styling).

- **JS:** `extras` (enhances the baseline experience with instant UI updates, optimistic states, or animations—without being a single point of failure).

- **What happens when JS is off:**
- **Result:** Full core functionality (indicated by the green arrow). The user sees "Sneakers $80", clicks the submit button inside a native `<form>`, sends a standard HTTP `POST` request to the server, and receives the updated "Added ✓" state. When JS _is_ enabled, JavaScript intercepts the form submission (`e.preventDefault()`) to make the update instantaneous without a full page reload.

- **Code example of this pattern:**

```html
<!-- Works 100% natively without JavaScript -->
<form action="/cart/add" method="post" id="add-to-cart-form">
  <h2>Sneakers $80</h2>
  <input type="hidden" name="productId" value="sneakers-80" />
  <button type="submit">Add to Cart</button>
</form>

<script>
  // JavaScript layers "extras" on top for an instant SPA-like feel
  const form = document.getElementById("add-to-cart-form");
  form.addEventListener("submit", async (e) => {
    e.preventDefault(); // Intercept native reload when JS is available
    const button = form.querySelector("button");
    button.textContent = "Adding...";

    await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
    });

    button.textContent = "Added ✓";
  });
</script>
```

---

### Core Takeaway: _"Start with HTML that works. Add JavaScript on top."_

Even though most users don't manually disable JavaScript in their browser settings, **every user temporarily browses with JavaScript "off"** whenever:

- They are on a flaky mobile connection, subway tunnel, or rural network where large JS bundles time out or stall.
- A third-party CDN, browser extension, or corporate firewall blocks a script.
- A runtime JavaScript exception crashes the main thread before hydration completes.

Building with **Progressive Enhancement**—putting `content` and `clicks` in semantic HTML first, styling with CSS, and layering JS as `extras`—ensures your core user flows never break under real-world network conditions.
