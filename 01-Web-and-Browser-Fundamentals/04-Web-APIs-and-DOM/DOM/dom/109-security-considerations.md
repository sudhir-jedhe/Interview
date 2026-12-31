# Security Considerations

## Direct DOM Updates

### Safe

```javascript
element.textContent = userInput;
```

User input becomes text.

### Dangerous

```javascript
element.innerHTML = userInput;
```

Can introduce:

```text
XSS
HTML Injection
Script Injection
```

if input is not sanitised.

---

## DocumentFragment

### Safe Pattern

```javascript
const div = document.createElement("div");

div.textContent = userInput;

fragment.appendChild(div);
```

Since nodes are created programmatically, the attack surface is smaller.

However:

```javascript
div.innerHTML = userInput;
```

inside a fragment is still vulnerable.

### Security Rating

```text
High
```

when used with:

```javascript
createElement();
textContent;
setAttribute();
```

---

## Virtual DOM

### React Example

```jsx
<div>{userInput}</div>
```

Frameworks typically escape content before rendering.

Example:

```jsx
<script>alert(1)</script>
```

renders as text rather than executable code in normal React rendering.

### Dangerous Exception

```jsx
dangerouslySetInnerHTML;
```

This bypasses protections and requires sanitisation.

### Security Rating

```text
Very High
```

when using normal component rendering.

---

