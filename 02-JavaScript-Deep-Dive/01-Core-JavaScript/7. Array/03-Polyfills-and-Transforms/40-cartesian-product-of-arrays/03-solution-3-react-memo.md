# Solution 3 – React.memo

### **Solution 3 – React.memo**

Memoize individual product rows when their props remain unchanged.

```javascript
const ProductRow = React.memo(function ProductRow({ product }) {
    return (
        <div>
            {product.name} - {product.price}
        </div>
    );
});
```

This can prevent unnecessary row re-renders when the parent renders again, provided the relevant props retain their references or values.

