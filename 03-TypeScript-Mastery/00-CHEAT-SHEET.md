# TypeScript Mastery — Quick Cheat Sheet

> **Back to Track:** [README.md](README.md) · **Searchable Index:** [INDEX.md](INDEX.md) · **Start Lesson 1 →** [01-Advanced-TypeScript/](01-Advanced-TypeScript/README.md)

---

## 1. Special Types Compared

| Type | Assignable TO | Assignable FROM | Use When |
| :--- | :--- | :--- | :--- |
| `any` | Everything | Everything | Escape hatch (avoid!) |
| `unknown` | Only `unknown`/`any` (narrow first) | Everything | Untrusted API/JSON input |
| `never` | Everything (bottom type) | Nothing | Exhaustive `switch` checks / throwing fns |
| `void` | Function return ignored | `undefined` | Side-effect callbacks |
| `object` | Non-primitives | `{ }`, `[]`, `fn` | Rare; prefer `Record<string, unknown>` |

---

## 2. Essential Utility Types

| Utility | Effect | Example |
| :--- | :--- | :--- |
| `Partial<T>` | All props optional | Patch payload |
| `Required<T>` | All props required | Normalized config |
| `Pick<T, K>` | Keep selected keys | `Pick<User, "id" \| "name">` |
| `Omit<T, K>` | Drop selected keys | `Omit<User, "password">` |
| `Record<K, V>` | Map key union → value type | `Record<Status, string>` |
| `Readonly<T>` | Shallow immutable props | Props / constants |
| `ReturnType<F>` | Infer function return type | Store/selector typing |
| `Awaited<P>` | Unwrap nested `Promise` | Async helper return |
| `Extract<U, T>` / `Exclude<U, T>` | Filter union members | Event narrowing |

---

## 3. Generics, Conditional Types & Variance Cheat Pattern

```ts
// Exhaustiveness check using `never`
function assertNever(x: never): never {
  throw new Error(`Unhandled case: ${String(x)}`);
}

// Conditional + infer
type UnwrapArray<T> = T extends (infer U)[] ? U : T;

// Mapped + template literal keys
type Getters<T> = {
  [K in keyof T & string as `get${Capitalize<K>}`]: () => T[K];
};
```

---

## 4. Self-Check Quiz (Try Before Expanding!)

### Q1. Why does `type` work better than `interface` for unions, and when is `interface` preferred?
<details><summary>Show Answer</summary>

`type` handles unions, tuples, intersections, conditional/mapped types. `interface` supports **declaration merging** (`declare module`) and slightly faster compiler caching for large object hierarchies.
</details>

### Q2. What does `T extends U ? X : Y` do when `T` is a union `A | B`?
<details><summary>Show Answer</summary>

It **distributes** over naked type parameters: `(A extends U ? X : Y) | (B extends U ? X : Y)`. Wrap in a tuple `[T] extends [U]` to disable distribution.
</details>

### Q3. What is the difference between `satisfies` and a type annotation `: Type`?
<details><summary>Show Answer</summary>

`: Type` **widens** the variable to `Type` (losing literal keys). `satisfies Type` **validates** compatibility while preserving the narrowest inferred literal type.
</details>
