# Top-Level Fetch with Async/Await (9.01.50 PM.png)

### 8. Top-Level Fetch with Async/Await (`9.01.50 PM.png`)

```javascript
const url = "https://dummyjson.com/todos/1";
const res = await fetch(url);
const data = await res.json();
console.log(data);

```

* **Concept:** In an ES Module environment, top-level `await` pauses execution until the HTTP request completes and JSON is parsed.
* **Output:** An object containing the todo item:

```javascript
{ id: 1, todo: "Do something nice for someone I care about", completed: true, userId: 26 }

```

---

