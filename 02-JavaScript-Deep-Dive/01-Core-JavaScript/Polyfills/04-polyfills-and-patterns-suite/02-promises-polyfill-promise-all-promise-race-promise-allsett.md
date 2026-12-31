# Promises Polyfill (Promise.all, Promise.race, Promise.allSettled)

### 2. **Promises Polyfill (Promise.all, Promise.race, Promise.allSettled)**

Here’s how you could polyfill some promise-based methods.

#### `Promise.all`

```javascript
if (!Promise.all) {
  Promise.all = function(promises) {
    return new Promise((resolve, reject) => {
      let results = [];
      let completed = 0;
      promises.forEach((p, i) => {
        p.then(result => {
          results[i] = result;
          if (++completed === promises.length) resolve(results);
        }).catch(reject);
      });
    });
  };
}
```

#### `Promise.race`

```javascript
if (!Promise.race) {
  Promise.race = function(promises) {
    return new Promise((resolve, reject) => {
      promises.forEach(p => {
        p.then(resolve).catch(reject);
      });
    });
  };
}
```

#### `Promise.allSettled`

```javascript
if (!Promise.allSettled) {
  Promise.allSettled = function(promises) {
    return new Promise(resolve => {
      let results = [];
      let completed = 0;
      promises.forEach((p, i) => {
        p.then(value => {
          results[i] = { status: 'fulfilled', value };
        }).catch(reason => {
          results[i] = { status: 'rejected', reason };
        }).finally(() => {
          if (++completed === promises.length) resolve(results);
        });
      });
    });
  };
}
```

---

