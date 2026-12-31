# **React Rendering Lifecycle, Reconciliation, Fiber Architecture and Memoization**

These four concepts are closely connected and are frequently discussed in **Senior React Developer interviews**.

To understand them properly, think about a real-world React application:

**Example:** An e-commerce application has:

- A product listing with 5,000 products.
- A search box.
- A shopping cart.
- Product cards.
- A price filter.
- A checkout component.

When a user adds a product to the cart, React needs to determine:

1. Which component needs to render?
2. Which child components need to render?
3. Which parts of the UI actually need DOM updates?
4. Can React reuse previous calculations?
5. How does React prioritize rendering work?

Let's understand each concept step by step.

