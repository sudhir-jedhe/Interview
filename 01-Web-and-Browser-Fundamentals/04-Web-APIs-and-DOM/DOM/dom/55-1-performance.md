# 1. Performance

## Using `innerHTML`

```javascript
container.innerHTML = "<p>Hello</p>";
```

Browser workflow:

```text
String
 ↓
HTML Parser
 ↓
Create DOM Nodes
 ↓
Replace Existing Content
```

The browser must:

1. Parse the HTML string
2. Build nodes
3. Potentially destroy existing DOM nodes
4. Recreate the DOM subtree

This can be efficient when inserting a large block of static markup in one operation, but repeated updates may require reparsing and recreating nodes. [2](https://www.javascripttutorial.net/javascript-dom/javascript-innerhtml-vs-createelement/)[3](https://stackoverflow.com/questions/2946656/advantages-of-createelement-over-innerhtml)

---

## Using `createElement`

```javascript
const p = document.createElement("p");

p.textContent = "Hello";

container.appendChild(p);
```

Browser workflow:

```text
Create Node
 ↓
Append Node
```

Benefits:

- No HTML parsing
- Incremental DOM updates
- Existing DOM preserved

Repeated additions generally work better with DOM APIs than repeatedly modifying `innerHTML`. [2](https://www.javascripttutorial.net/javascript-dom/javascript-innerhtml-vs-createelement/)[3](https://stackoverflow.com/questions/2946656/advantages-of-createelement-over-innerhtml)

---

## Architect-Level Performance Insight

### Bad

```javascript
for (let i = 0; i < 1000; i++) {
  container.innerHTML += `<li>${i}</li>`;
}
```

This can repeatedly reparse content.

### Better

```javascript
const fragment = document.createDocumentFragment();

for (let i = 0; i < 1000; i++) {
  const li = document.createElement("li");

  li.textContent = i;

  fragment.appendChild(li);
}

container.appendChild(fragment);
```

Using `DocumentFragment` batches DOM insertion work. [2](https://www.javascripttutorial.net/javascript-dom/javascript-innerhtml-vs-createelement/)

---

