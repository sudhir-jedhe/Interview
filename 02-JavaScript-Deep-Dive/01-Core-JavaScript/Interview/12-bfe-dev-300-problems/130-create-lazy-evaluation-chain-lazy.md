# Create Lazy Evaluation Chain (Lazy())

### 130. Create Lazy Evaluation Chain (`Lazy()`)

Implements a lazy computation wrapper that chains transformations (`map`, `filter`) and only evaluates when elements are pulled.

```javascript
function Lazy() {
  const operations = [];

  return {
    add(fn) {
      operations.push({ type: 'map', fn });
      return this;
    },
    filter(predicate) {
      operations.push({ type: 'filter', fn: predicate });
      return this;
    },
    value(list) {
      return list.filter((item) => {
        let current = item;
        for (const op of operations) {
          if (op.type === 'map') {
            current = op.fn(current);
          } else if (op.type === 'filter' && !op.fn(current)) {
            return false;
          }
        }
        return true;
      }).map((item) => {
        let current = item;
        for (const op of operations) {
          if (op.type === 'map') {
            current = op.fn(current);
          }
        }
        return current;
      });
    }
  };
}

```

