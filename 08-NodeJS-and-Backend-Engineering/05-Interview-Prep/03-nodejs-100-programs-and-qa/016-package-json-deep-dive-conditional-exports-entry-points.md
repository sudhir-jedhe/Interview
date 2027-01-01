# package.json Deep Dive: Conditional Exports & Entry Points

### 16. `package.json` Deep Dive: Conditional Exports & Entry Points

**Deep Dive:**
Modern `package.json` uses the `"exports"` field (introduced in Node 12.7+) over `"main"` because `"exports"` **encapsulates** internal files—preventing consumers from importing unexported internal paths—and supports **conditional exports** for dual ESM/CJS packages and TypeScript types.

```json
{
  "name": "@org/shared-kit",
  "version": "1.2.0",
  "type": "module",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.mjs",
      "require": "./dist/index.cjs"
    },
    "./package.json": "./package.json"
  },
  "sideEffects": false
}

```

---

