# 3. Maintainability

## innerHTML

```javascript
container.innerHTML = `
  <div class="card">
    <h3>Profile</h3>
    <button>Edit</button>
  </div>
`;
```

Pros:

✅ Short

✅ Readable for templates

✅ Easy for static markup

---

Cons:

```javascript
container.innerHTML += ...
```

can become difficult to maintain as complexity grows.

Large templates often become:

```text
String Concatenation
+
Dynamic Values
+
Conditional Logic
```

which can be harder to debug. [3](https://stackoverflow.com/questions/2946656/advantages-of-createelement-over-innerhtml)

---

## createElement

```javascript
const card = document.createElement("div");

card.className = "card";

const title = document.createElement("h3");

title.textContent = "Profile";

card.appendChild(title);
```

Pros:

✅ Strong structure

✅ Easier dynamic manipulation

✅ Better separation of concerns

✅ Less string-based logic

---

Cons:

❌ More verbose

❌ More code

---

