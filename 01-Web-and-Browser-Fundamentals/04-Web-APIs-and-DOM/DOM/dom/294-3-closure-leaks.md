# 3. Closure Leaks

Closures retain variables from outer scopes.

Normally:

```javascript
function outer() {
  let count = 0;

  return function () {
    count++;
  };
}
```

This is fine.

---

## Leak Example

```javascript
function createLeak() {
  const hugeData = new Array(1000000).fill("data");

  return function () {
    console.log(hugeData.length);
  };
}

const fn = createLeak();
```

Problem:

```text
Closure Exists
↓
hugeData Exists
↓
GC Cannot Remove It
```

Closures can retain large objects or DOM references longer than intended. [1](https://medium.com/@rahul.jindal57/memory-leaks-in-dom-elements-and-closures-b3452f129dac)[6](https://dev.to/muhammadaqib86/javascript-memory-leaks-the-silent-killers-and-how-to-fix-them-ik2)[7](https://rune.codes/hub/javascript/how-to-prevent-memory-leaks-in-javascript-closures)

---

## DOM + Closure Leak

```javascript
function setup() {
  const element = document.getElementById("panel");

  return function () {
    console.log(element.innerHTML);
  };
}
```

Even if:

```javascript
element.remove();
```

the closure still retains:

```text
Detached Element
```

causing a leak.

---

