# Is an attribute similar to a property?

### 3. Is an attribute similar to a property?

They are related but distinctly different concepts:

* **Attribute (`getAttribute` / `setAttribute`)**:
* Exists in the **raw HTML markup**.
* Values are always strings.
* Represents the **initial/default** state of an element.

* **Property (DOM Object Property)**:
* Exists on the **JavaScript DOM node object** in memory.
* Can be of any JavaScript type (boolean, object, number, string).
* Represents the **live, current runtime** state.

*Example of divergence:*

```html
<input id="user" type="text" value="Alice">

```

```javascript
const input = document.getElementById('user');
input.value = "Bob"; // User changes the text

console.log(input.getAttribute('value')); // "Alice" (initial attribute)
console.log(input.value);                // "Bob"   (current live property)

```

Another common divergence is boolean attributes: `<input type="checkbox" checked>` has attribute `'checked' = ""` or `'checked'`, while the property `input.checked` evaluates to boolean `true` or `false`.

---

