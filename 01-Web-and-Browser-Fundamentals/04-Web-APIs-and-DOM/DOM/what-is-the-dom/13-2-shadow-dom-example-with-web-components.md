# 2. Shadow DOM Example with Web Components

Shadow DOM provides:

```text
DOM Isolation
CSS Isolation
Encapsulation
```

***

## Custom Web Component

```javascript
class UserCard
  extends HTMLElement {

  constructor() {
    super();

    const shadow =
      this.attachShadow({
        mode: "open"
      });

    shadow.innerHTML = `
      <style>
        .card {
          border: 1px solid black;
          padding: 10px;
        }

        button {
          background: blue;
          color: white;
        }
      </style>

      <div class="card">
        <h3>Sudhir</h3>
        <button>
          Save
        </button>
      </div>
    `;
  }
}

customElements.define(
  "user-card",
  UserCard
);
```

***

## Usage

&lt;user-card&gt;&lt;/user-card&gt;![Visualization](../../../../Assets/images/extracted/13-2-shadow-dom-example-with-web-components-a3bba6d2-01.png)

Browser creates:

```text
user-card
   ↓
#shadow-root
   ↓
card
   ↓
button
```

***

## Why Shadow DOM?

Without Shadow DOM:

```css
button {
  color: red;
}
```

affects every button.

With Shadow DOM:

```css
button {
  color: blue;
}
```

stays inside that component only.

***

