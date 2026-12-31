# Communication Pattern 1: Data Into Web Components

Use:

```text
Properties
Attributes
Methods
```

---

## Web Component

```javascript
class UserCard extends HTMLElement {
  set user(value) {
    this.render(value);
  }
}
```

---

## React

```jsx
<user-card user-id="101" />
```

or

```jsx
ref.current.user = user;
```

---

## Angular

```html
<user-card [user-id]="userId"> </user-card>
```

Angular supports custom elements through the Custom Elements API. [2](https://bing.com/search?q=Web+Components+communicate+React+Angular+Vue+CustomEvent)

---

## Vue

```html
<user-card :user-id="userId"> </user-card>
```

All frameworks can pass data through standard DOM properties and attributes.

---

