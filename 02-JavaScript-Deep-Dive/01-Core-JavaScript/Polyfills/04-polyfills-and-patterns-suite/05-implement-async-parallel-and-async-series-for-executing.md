# Implement Async.parallel and Async.series for Executing Async Tasks

### 5. **Implement Async.parallel and Async.series for Executing Async Tasks**

#### Async.parallel

```javascript
function parallel(tasks, callback) {
  let results = [];
  let completed = 0;
  tasks.forEach((task, index) => {
    task((err, result) => {
      if (err) return callback(err);
      results[index] = result;
      if (++completed === tasks.length) callback(null, results);
    });
  });
}
```

#### Async.series

```javascript
function series(tasks, callback) {
  let results = [];
  let index = 0;
  
  function next(err, result) {
    if (err) return callback(err);
    results.push(result);
    if (index === tasks.length) return callback(null, results);
    tasks[index++](next);
  }
  
  next();
}
```

---

