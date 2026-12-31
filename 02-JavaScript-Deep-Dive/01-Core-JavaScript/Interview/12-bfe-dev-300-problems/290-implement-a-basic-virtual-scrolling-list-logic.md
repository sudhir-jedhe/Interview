# Implement a Basic Virtual Scrolling List Logic

### 290. Implement a Basic Virtual Scrolling List Logic

Computes the visible item window slice, top buffer offset, and total container height given container height and uniform item heights.

```javascript
function calculateVirtualWindow({
  totalItems,
  itemHeight,
  containerHeight,
  scrollTop,
  buffer = 2
}) {
  const totalHeight = totalItems * itemHeight;

  // Calculate visible index range
  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - buffer);
  const visibleCount = Math.ceil(containerHeight / itemHeight);
  const endIndex = Math.min(totalItems - 1, startIndex + visibleCount + 2 * buffer);

  const offsetY = startIndex * itemHeight;

  return {
    startIndex,
    endIndex,
    offsetY,
    totalHeight,
    visibleItemsCount: endIndex - startIndex + 1
  };
}

```

