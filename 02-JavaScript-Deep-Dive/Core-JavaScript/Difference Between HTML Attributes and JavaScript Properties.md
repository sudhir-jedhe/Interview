# **Difference Between HTML Attributes and JavaScript Properties**

This is a frequently asked JavaScript and frontend interview question.

Although **HTML attributes and DOM properties** are related, they are not the same thing.

- **Attribute:** A value specified in the HTML markup.
- **Property:** A value that exists on the JavaScript DOM object representing an element.

## **1. HTML Attribute**

An attribute is defined in HTML markup.

Example:

```html
<input id="username" type="text" value="John" class="user-input" />
```

Here, the following are HTML attributes:

- `id`
- `type`
- `value`
- `class`

JavaScript can access them using:

```javascript
const input = document.querySelector("input");

console.log(input.getAttribute("value"));
console.log(input.getAttribute("type"));
console.log(input.getAttribute("class"));
```

## **2. DOM Property**

A property belongs to the DOM element object and can be accessed or modified using JavaScript.

```javascript
const input = document.querySelector("input");

console.log(input.value);
console.log(input.type);
console.log(input.id);
console.log(input.className);
```

Properties represent the current state or configuration of the DOM element.

## **3. Main Difference**

| HTML Attribute                                                        | DOM Property                        |
| --------------------------------------------------------------------- | ----------------------------------- |
| Defined in HTML markup                                                | Exists on DOM object                |
| Represents markup/configuration                                       | Represents DOM object state         |
| Access using `getAttribute()`                                         | Access using dot notation           |
| Set using `setAttribute()`                                            | Set using assignment                |
| Often represents initial/default values                               | Can represent current values        |
| Always represented as strings when retrieved through `getAttribute()` | Can have different JavaScript types |

## **4. Important Example: Attribute vs Property**

This is one of the most important interview examples.

HTML:

```html
<input id="username" value="John" />
```

JavaScript:

```javascript
const input = document.querySelector("#username");

console.log(input.getAttribute("value"));
// John

console.log(input.value);
// John
```

Now change the input:

```javascript
input.value = "David";
```

Check both:

```javascript
console.log(input.getAttribute("value"));
// John

console.log(input.value);
// David
```

**What happened?**

HTML attribute

John

Original value specified in HTML.

DOM property

David

Current value after JavaScript modified the input.

**Interview takeaway:** For an input, the `value` attribute generally represents its default value, while the `value` property represents its current value.

## **5. Example: Checked Attribute vs Checked Property**

HTML:

```html
<input type="checkbox" checked />
```

JavaScript:

```javascript
const checkbox = document.querySelector("input[type='checkbox']");

console.log(checkbox.getAttribute("checked"));
// ""

console.log(checkbox.checked);
// true
```

Now:

```javascript
checkbox.checked = false;
```

Check:

```javascript
console.log(checkbox.getAttribute("checked"));
// ""

console.log(checkbox.checked);
// false
```

The attribute still represents the original checked markup, while the property represents the current checked state.

## **6. Can We Modify Attributes and Properties?**

Yes.

**Modify attribute:**

```javascript
input.setAttribute("value", "Alex");
```

**Read attribute:**

```javascript
input.getAttribute("value");
```

**Modify property:**

```javascript
input.value = "David";
```

**Read property:**

```javascript
input.value;
```

Note that changing an attribute does not necessarily update every related property in the same way. The behavior depends on the specific DOM element and attribute.

## **7. Real-World React Example**

In React, you generally work with DOM properties through controlled components.

```javascript
function Username() {
  const [name, setName] = useState("John");

  return (
    <input value={name} onChange={(event) => setName(event.target.value)} />
  );
}
```

Here:

- `value` is a React JSX prop.
- React updates the underlying DOM input property.
- `event.target.value` reads the current input value.
- `name` is the React state value.

Remember that JSX props are not all necessarily HTML attributes. React handles them according to its DOM rendering rules.

## **8. Senior-Level Interview Questions**

Test your understanding of these scenarios:

1. What is the difference between `getAttribute()` and `getAttributeNode()`?
2. What is the difference between `setAttribute()` and direct property assignment?
3. Why does changing `input.value` not necessarily change `getAttribute("value")`?
4. What is the difference between `defaultValue` and `value`?
5. What is the difference between HTML attributes and custom `data-*` attributes?
6. What is the difference between `element.className` and `element.classList`?
7. Why does `getAttribute("checked")` sometimes return an empty string instead of `true`?
8. Are all HTML attributes available as DOM properties?

### **Quick knowledge check**

**1. Where is the original value of an HTML input generally represented?**

value property

value attribute

innerHTML

textContent

**2. Which represents the current value of an input?**

getAttribute('value')

input.value

input.outerHTML

input.tagName

**3. What does getAttribute() return for a present boolean checked attribute?**

true

false

An empty string

undefined

**4. Which is the correct way to modify an input's current value?**

input.value = 'David'

input.attribute.value = 'David'

input.getAttribute('value') = 'David'

input.innerHTML = 'David'

Submit answers

**One-line interview answer:**

An HTML attribute defines an element's markup-level configuration, whereas a DOM property is part of the JavaScript object representing that element. Attributes often describe initial values, while properties can represent the element's current runtime state.
