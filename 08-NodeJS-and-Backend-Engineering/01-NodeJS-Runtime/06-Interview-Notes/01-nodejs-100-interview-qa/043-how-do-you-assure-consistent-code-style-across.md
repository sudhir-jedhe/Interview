# How do you assure consistent code style across a team using a linter?

### 43. How do you assure consistent code style across a team using a linter?

Set up **ESLint** with **Prettier** and enforce them using Git hooks via **Husky** and **lint-staged**.

```json
// package.json configuration
{
  "scripts": {
    "lint": "eslint . --ext .js,.ts --fix"
  },
  "lint-staged": {
    "*.{js,ts}": ["eslint --fix", "prettier --write"]
  }
}

```

---

