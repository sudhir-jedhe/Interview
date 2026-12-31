# 1. Web Component

```javascript
class UserCard extends HTMLElement {
  constructor() {
    super();

    this.attachShadow({ mode: "open" });

    this.shadowRoot.innerHTML = `
      <button id="selectBtn">
        Select User
      </button>
    `;
  }

  connectedCallback() {
    this.shadowRoot
      .querySelector("#selectBtn")
      .addEventListener("click", () => {
        this.dispatchEvent(
          new CustomEvent("user-selected", {
            detail: {
              id: 101,
              name: "Sudhir",
            },
            bubbles: true,
            composed: true,
          }),
        );
      });
  }
}

customElements.define("user-card", UserCard);
```

> `composed: true` allows the event to cross Shadow DOM boundaries, while `detail` carries the payload.

---

