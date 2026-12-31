# 2. DocumentFragment

## Example

```javascript
const fragment = document.createDocumentFragment();

for (let i = 0; i < 1000; i++) {
  const li = document.createElement("li");

  li.textContent = i;

  fragment.appendChild(li);
}

list.appendChild(fragment);
```

---

## How It Works

```text
Create Nodes
       ↓
DocumentFragment
       ↓
Single DOM Insert
```

A `DocumentFragment` is not part of the active document tree, so changes to it do not affect the live DOM until appended. [4](https://developer.mozilla.org/en-US/docs/Web/API/DocumentFragment)

---

## Advantages

### Excellent for Batch Inserts

Instead of:

```text
1000 DOM Inserts
```

you get:

```text
1 DOM Insert
```

which reduces style/layout work significantly. [3](https://blog.carlosrojas.dev/performance-optimization-in-dom-manipulation-6669ae153847)[2](https://dev.to/alex_aslam/optimizing-dom-updates-in-javascript-for-better-performance-90k)

---

### No Additional Runtime

Browser-native feature.

No framework.

No diffing engine.

---

### Very Memory Efficient

Only temporary storage.

No virtual tree maintained.

---

## Disadvantages

### No Diffing

If 1 item changes:

```text
You manage updates manually
```

DocumentFragment does not determine what changed.

---

### Doesn't Help Ongoing Updates

Good for:

```text
Initial Render
Bulk Creation
```

Not for:

```text
100 updates per second
```

---

## Best For

```text
Large Lists
Table Generation
Dropdown Creation
HTML Templates
Bulk DOM Insertion
```

---

