# 1. Detached DOM Nodes

This is the most common DOM leak.

A detached node is:

```text
Removed From DOM
BUT
Still Referenced By JavaScript
```

Microsoft's DevTools documentation describes detached elements as DOM nodes no longer attached to the DOM tree but still retained by JavaScript references. [4](https://learn.microsoft.com/en-us/microsoft-edge/devtools/memory-problems/dom-leaks-memory-tool-detached-elements)[5](https://bing.com/search?q=DOM+memory+leaks+detached+DOM+nodes+event+listeners+closures+timers)

---

## Leaking Example

```javascript
let element = document.createElement("div");

document.body.appendChild(element);

document.body.removeChild(element);

// Still referenced
console.log(element);
```

Problem:

```text
DOM Node Removed
JS Reference Exists
```

GC cannot reclaim memory.

---

## Fix

```javascript
document.body.removeChild(element);

element = null;
```

Now the element becomes eligible for garbage collection. [6](https://dev.to/muhammadaqib86/javascript-memory-leaks-the-silent-killers-and-how-to-fix-them-ik2)[1](https://medium.com/@rahul.jindal57/memory-leaks-in-dom-elements-and-closures-b3452f129dac)

---

