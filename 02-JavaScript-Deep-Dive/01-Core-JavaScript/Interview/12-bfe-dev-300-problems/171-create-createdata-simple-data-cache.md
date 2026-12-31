# Create createData() / Simple Data Cache

### 171. Create `createData()` / Simple Data Cache

Creates a basic data cache system that fetches via asynchronous loader functions and caches results.

```javascript
function createData(loader) {
  let status = 'pending';
  let result;
  let promise = null;

  return {
    read() {
      if (status === 'pending') {
        if (!promise) {
          promise = loader()
            .then((res) => {
              status = 'fulfilled';
              result = res;
            })
            .catch((err) => {
              status = 'rejected';
              result = err;
            });
        }
        throw promise;
      }

      if (status === 'rejected') {
        throw result;
      }

      return result;
    }
  };
}

```

---

