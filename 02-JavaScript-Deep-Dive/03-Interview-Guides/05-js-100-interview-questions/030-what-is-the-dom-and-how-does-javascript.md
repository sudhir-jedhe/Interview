# Question 30: What is the DOM, and how does JavaScript interact with a web page through it?

### Question 30: What is the DOM, and how does JavaScript interact with a web page through it?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** The Document Object Model (DOM) is the browser's live, tree-structured object representation of an HTML document that JavaScript can query, modify, and listen to via Web APIs.
- **Detailed Explanation:**
- **Querying:** `document.querySelector()` (first match) and `document.querySelectorAll()` (static `NodeList`).
- **Updating:** `textContent`, `classList.add/toggle()`, `setAttribute()`, and `style`.
- **Creating/Removing:** `document.createElement()`, `parent.append()`, and `element.remove()`.
- **Events:** `element.addEventListener('click', handler)` reacts to user input and browser lifecycle events.

- **Example:**

```javascript
const btn = document.querySelector("#save-btn");
btn.textContent = "Saved!";
btn.classList.add("active");
btn.addEventListener("click", () => console.log("Clicked"));
```

- **Interview Progression:** Event bubbling, capturing, delegation, and minimizing layout thrashing belong in intermediate/advanced discussions.

---

