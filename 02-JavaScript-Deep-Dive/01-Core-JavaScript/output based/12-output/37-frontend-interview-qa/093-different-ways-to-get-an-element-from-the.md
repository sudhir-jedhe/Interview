# Different ways to get an element from the DOM

### 4. Different ways to get an element from the DOM

* **Traditional Methods (Return Live Collections or direct elements):**
* `document.getElementById('id')` — returns a single `Element` (fastest ID lookup).
* `document.getElementsByTagName('tag')` — returns a live `HTMLCollection`.
* `document.getElementsByClassName('class')` — returns a live `HTMLCollection`.
* `document.getElementsByName('name')` — returns a live `NodeList` (useful for radio/form inputs).

* **Modern Selector API (Return Static Collections or single elements):**
* `document.querySelector('selector')` — returns the first matching `Element` or `null`.
* `document.querySelectorAll('selector')` — returns a static `NodeList` of all matches.

---

