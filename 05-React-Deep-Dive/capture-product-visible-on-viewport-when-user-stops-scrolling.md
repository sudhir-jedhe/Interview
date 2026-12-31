***capture-product-visible-on-viewport-when-user-stops-scrolling.md***

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Document</title>
    <style>
      .wrapper{
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
      }

      .blocks{
          flex: 1 300px;
          height: 300px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin: 5px;
          background: red;s
          font-size: 40px;
          color: #fff;
      }
    </style>
  </head>
  <body>
    <div class="wrapper">
      <div class="blocks">1</div>
      <div class="blocks">2</div>
      <div class="blocks">3</div>
      <div class="blocks">4</div>
      <div class="blocks">5</div>
      <div class="blocks">6</div>
      <div class="blocks">7</div>
      <div class="blocks">8</div>
      <div class="blocks">9</div>
      <div class="blocks">10</div>
      <div class="blocks">11</div>
      <div class="blocks">12</div>
      <div class="blocks">13</div>
      <div class="blocks">14</div>
      <div class="blocks">15</div>
      <div class="blocks">16</div>
      <div class="blocks">17</div>
      <div class="blocks">18</div>
      <div class="blocks">19</div>
      <div class="blocks">20</div>
      <div class="blocks">21</div>
      <div class="blocks">22</div>
      <div class="blocks">23</div>
      <div class="blocks">24</div>
      <div class="blocks">25</div>
      <div class="blocks">26</div>
      <div class="blocks">27</div>
    </div>

    <script>
      // Helper function to check if element is in viewport
      const isInViewport = function (elem) {
        const bounding = elem.getBoundingClientRect();
        return (
          bounding.top >= 0 &&
          bounding.left >= 0 &&
          bounding.bottom <=
            (window.innerHeight || document.documentElement.clientHeight) &&
          bounding.right <=
            (window.innerWidth || document.documentElement.clientWidth)
        );
      };

      // Debounce a function call
      const debounce = (func, delay) => {
        let inDebounce;
        return function () {
          const context = this;
          const args = arguments;
          clearTimeout(inDebounce);
          inDebounce = setTimeout(() => func.apply(context, args), delay);
        };
      };

      // Function which will make the API call
      const getBlocks = function () {
        blocks.forEach((block) => {
          if (isInViewport(block)) {
            console.log(block.innerText);
          }
        });

        console.log(" ");
      };

      // Get all the products
      const blocks = document.querySelectorAll(".blocks");

      // Assign the event listener
      window.addEventListener("scroll", debounce(getBlocks, 1000), false);
    </script>
  </body>
</html>
```

# **Capture products visible in the viewport after the user stops scrolling**

Your approach is valid: use a **debounced scroll event** to wait until scrolling stops, then identify the products currently visible and process them.

This is a common real-world e-commerce scenario, such as:

- Tracking which products a user has viewed.
- Sending product impressions to an analytics API.
- Recording visible product IDs for recommendations.
- Triggering lazy loading or other visibility-based actions.

However, your implementation has a few issues worth correcting for a senior React/JavaScript interview.

## **1. Issues in the current code**

| Area           | Issue                                                   | Improvement                                     |
| -------------- | ------------------------------------------------------- | ----------------------------------------------- |
| CSS            | `background: red;s` contains an invalid extra `s`       | Change to `background: red;`                    |
| Viewport check | Requires the entire element to fit inside the viewport  | Check whether any part intersects the viewport  |
| Scroll event   | Debounce is created directly inside `addEventListener`  | Keep a reference so it can be removed           |
| Initial load   | Doesn't capture visible products until the user scrolls | Run once after page initialization              |
| Performance    | Checks all 27 products after scrolling                  | Consider `IntersectionObserver` for large lists |
| Analytics      | May log the same product repeatedly                     | Track already-reported product IDs              |
| Cleanup        | Doesn't remove the event listener or pending timer      | Clean up both                                   |

**Important distinction:** Your current `isInViewport()` checks whether the entire product is visible. If a product is only partially visible, it returns `false`.

For product impression tracking, partial visibility is often sufficient, although a minimum visibility threshold is usually better.

## **2. Improved JavaScript implementation**

This version captures products that are at least 50% visible after the user stops scrolling for 500 milliseconds.

```html
<style>
  .wrapper {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
  }

  .blocks {
    flex: 1 300px;
    height: 300px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin: 5px;
    background: red;
    font-size: 40px;
    color: white;
  }
</style>

<div class="wrapper">
  <div class="blocks" data-product-id="1">Product 1</div>
  <div class="blocks" data-product-id="2">Product 2</div>
  <div class="blocks" data-product-id="3">Product 3</div>
  <div class="blocks" data-product-id="4">Product 4</div>
  <div class="blocks" data-product-id="5">Product 5</div>
  <div class="blocks" data-product-id="6">Product 6</div>
</div>

<script>
  const products = document.querySelectorAll(".blocks");

  // Prevent duplicate impression tracking.
  const capturedProducts = new Set();

  // Check whether at least 50% of an element is visible.
  function isProductVisible(element) {
    const rect = element.getBoundingClientRect();

    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    const visibleWidth = Math.max(
      0,
      Math.min(rect.right, viewportWidth) - Math.max(rect.left, 0)
    );

    const visibleHeight = Math.max(
      0,
      Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0)
    );

    const totalArea = rect.width * rect.height;

    if (totalArea === 0) return false;

    const visibleArea = visibleWidth * visibleHeight;

    return visibleArea / totalArea >= 0.5;
  }

  // Capture visible products.
  function captureVisibleProducts() {
    const visibleProducts = [];

    products.forEach((product) => {
      const productId = product.dataset.productId;

      if (
        productId &&
        !capturedProducts.has(productId) &&
        isProductVisible(product)
      ) {
        capturedProducts.add(productId);
        visibleProducts.push(productId);
      }
    });

    if (visibleProducts.length > 0) {
      console.log("Visible product IDs:", visibleProducts);

      // Send impressions to analytics API.
      // fetch("/api/product-impressions", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ productIds: visibleProducts })
      // });
    }
  }

  // Debounce implementation.
  function debounce(callback, delay) {
    let timer;

    const debouncedFunction = function (...args) {
      clearTimeout(timer);

      timer = setTimeout(() => {
        callback.apply(this, args);
      }, delay);
    };

    debouncedFunction.cancel = () => clearTimeout(timer);

    return debouncedFunction;
  }

  // Wait until scrolling stops.
  const handleScroll = debounce(captureVisibleProducts, 500);

  window.addEventListener("scroll", handleScroll, {
    passive: true
  });

  // Capture products visible on initial page load.
  captureVisibleProducts();

  // Cleanup when the page is unloaded.
  window.addEventListener("pagehide", () => {
    handleScroll.cancel();
  });
</script>
```

**Why use a 50% visibility threshold?**

Suppose a product card is 300px high:

- 30px visible: 10% visibility — don't capture.
- 150px visible: 50% visibility — capture.
- 300px visible: 100% visibility — capture.

The threshold is a business decision. It isn't a universal rule.

## **3. Debounce vs throttle vs IntersectionObserver**

These are important interview concepts.

| Technique            | Behaviour                                                      | Suitable use case                      |
| -------------------- | -------------------------------------------------------------- | -------------------------------------- |
| Debounce             | Executes after events stop for a specified duration            | Capture products after scrolling stops |
| Throttle             | Executes at most once within a specified interval              | Update scroll position periodically    |
| IntersectionObserver | Notifies when an element intersects a defined observation area | Product visibility and lazy loading    |

**How the three approaches behave**

Illustrative scroll-event timeline

Debounce (500ms)

1

2

3

4

5

Waits until scrolling stops, then executes once.

Throttle (500ms)

Run

—

—

Run

—

Run

Runs periodically while scrolling continues.

IntersectionObserver

Outside

Entering

Visible

Leaving

Reports visibility changes without manually checking every element on every scroll event.

## **4. Senior-level alternative: IntersectionObserver**

For an e-commerce page with thousands of product cards, `IntersectionObserver` is generally a better choice than checking every product on every scroll event.

```javascript
const capturedProducts = new Set();

const observer = new IntersectionObserver(
  (entries) => {
    const visibleProductIds = [];

    entries.forEach((entry) => {
      const productId = entry.target.dataset.productId;

      if (
        entry.isIntersecting &&
        entry.intersectionRatio >= 0.5 &&
        !capturedProducts.has(productId)
      ) {
        capturedProducts.add(productId);
        visibleProductIds.push(productId);
      }
    });

    if (visibleProductIds.length > 0) {
      console.log("Captured:", visibleProductIds);
    }
  },
  {
    threshold: [0, 0.5, 1]
  }
);

document.querySelectorAll(".blocks").forEach((product) => {
  observer.observe(product);
});

// When no longer needed:
function cleanup() {
  observer.disconnect();
}
```

One important difference: this observer captures products when they cross the visibility threshold. It does **not** wait for scrolling to stop.

If the requirement specifically says "capture after scrolling stops", combine IntersectionObserver with a debounce or maintain the latest visibility state and process it after the scroll debounce.

## **5. Senior React interview considerations**

If implementing this in React, consider these additional cases:

1. **Duplicate impressions:** Don't send the same product impression repeatedly unless the business wants to count separate viewing sessions.
2. **Fast scrolling:** A product may briefly enter the viewport. Decide whether it must remain visible for a minimum duration.
3. **Dynamic products:** Observe newly rendered products and unobserve removed products.
4. **API failures:** Retry failed analytics requests without duplicating successful events.
5. **Large product lists:** Avoid scanning thousands of DOM elements on every scroll.
6. **Component cleanup:** Remove event listeners, disconnect observers, and clear timers in `useEffect` cleanup.
7. **Virtualized lists:** Track products as they mount and unmount; don't assume all products exist in the DOM.

### **Interview-ready answer**

"I would use a debounced scroll listener if the requirement is to capture products only after scrolling stops. I would calculate the intersection between each product's bounding rectangle and the viewport, apply a visibility threshold, and send the product IDs to an analytics API. For large product lists, I would prefer IntersectionObserver because it avoids manually checking every element during every scroll event. I would also handle duplicate impressions, dynamic elements, API failures, and cleanup."

**Key takeaway:** Debounce is appropriate for detecting scroll completion. IntersectionObserver is usually better for detecting element visibility. They solve related but different problems.
