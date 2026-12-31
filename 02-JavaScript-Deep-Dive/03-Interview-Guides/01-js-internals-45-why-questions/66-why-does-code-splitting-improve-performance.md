# Why does code splitting improve performance?

## **21. Why does code splitting improve performance?**

Code splitting divides a large JavaScript bundle into smaller chunks.

Instead of downloading every feature initially, the application loads only the required code.

```javascript
const CartPage = lazy(() => import("./CartPage"));
```

Benefits:

- Smaller initial JavaScript.
- Reduced parsing and compilation.
- Faster initial loading.
- Features can load on demand.

