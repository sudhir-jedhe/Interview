## **10. Why does virtualization improve performance?**

Virtualization renders only the visible items plus a small overscan region.

**Normal list**

All 10,000 records represented in the DOM

**Virtualized list**

Only visible rows and overscan rendered

Illustrative visualization: green represents the visible region.

Popular libraries:

- `react-window`
- TanStack Virtual

Virtualization reduces DOM and rendering work, but it doesn't automatically reduce the amount of data fetched from the server.

Use server-side pagination and virtualization together for very large datasets.

# **3. Browser Rendering and Animation**

