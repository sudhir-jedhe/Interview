# HTMLCollection vs. NodeList

In JavaScript, **DOM Collections** are array-like objects that contain groups of DOM nodes or elements returned by browser selection methods.

The two primary types of DOM Collections are **`HTMLCollection`** and **`NodeList`**. While both allow index access and property reading, they behave differently in terms of **liveness** and available **array methods**.

---

## 1. `HTMLCollection` vs. `NodeList`

| Feature                | `HTMLCollection`                                                          | `NodeList`                                                              |
| ---------------------- | ------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| **Contains**           | Only **Element nodes** (e.g., `<div>`, `<p>`).                            | **Any Node type** (Elements, text nodes, comments).                     |
| **Liveness**           | **Always Live** (updates automatically when DOM changes).                 | **Usually Static** (from `querySelectorAll`), but `childNodes` is live. |
| **Direct `forEach()**` | ❌ No (requires array conversion).                                         | ✅ Yes (`nodeList.forEach()` is built-in).                               |
| **Item Access**        | By index (`col[0]`) or by name/id (`col["myId"]`).                        | By index (`list[0]`).                                                   |
| **Returned By**        | `getElementsByClassName()`, `getElementsByTagName()`, `element.children`. | `querySelectorAll()`, `node.childNodes`.                                |

---

## 2. Understanding "Live" vs. "Static" Collections

### A. Live Collection (`HTMLCollection`)

A live collection automatically synchronizes with the DOM. If elements are added or removed from the document, the collection's `.length` and contents update instantly.

```html
<div class="box">Box 1</div>
<div class="box">Box 2</div>

<script>
  // Returns a LIVE HTMLCollection
  const boxes = document.getElementsByClassName("box");
  console.log(boxes.length); // 2

  // Dynamically create and append a new box
  const newBox = document.createElement("div");
  newBox.className = "box";
  document.body.append(newBox);

  // The collection updated automatically!
  console.log(boxes.length); // 3
</script>

```

---

### B. Static Collection (`NodeList` from `querySelectorAll`)

A static collection captures a **snapshot** of the DOM at the exact moment the query was executed. Future DOM additions or removals do not alter the static `NodeList`.

```html
<div class="card">Card 1</div>
<div class="card">Card 2</div>

<script>
  // Returns a STATIC NodeList
  const cards = document.querySelectorAll(".card");
  console.log(cards.length); // 2

  // Dynamically create and append a new card
  const newCard = document.createElement("div");
  newCard.className = "card";
  document.body.append(newCard);

  // The static snapshot remains unchanged!
  console.log(cards.length); // 2
</script>

```

---

## 3. How to Iterate Through DOM Collections

Because `HTMLCollection` and `NodeList` are **array-like objects** (they have a `.length` and indexed properties) rather than true JavaScript `Array` instances, standard array methods like `.map()`, `.filter()`, or `.reduce()` are not directly available on them.

