# TypeScript Enums vs. Union Types vs. `as const`

## 1. Core Comparison

| Feature | `enum` | `const enum` | String Union / `as const` |
| :--- | :---: | :---: | :--- |
| **Runtime JS emitted?** | Yes (IIFE object) | No (inlined) | **No** (zero runtime!) |
| **Tree-shakeable?** | Poorly | Yes (inlined) | **Yes** |
| **Reverse mapping?** | Numeric only | No | No |
| **Works with `isolatedModules` / Vite / esbuild / SWC?** | Yes | **Risky / breaks!** | **Always ✅** |

## 2. Examples

```ts
// Traditional numeric enum (emits runtime code + reverse mapping!)
enum Direction {
  Up,
  Down,
}

// Recommended modern TypeScript pattern (zero runtime bloat!)
export const STATUS = {
  Idle: "idle",
  Loading: "loading",
  Success: "success",
  Error: "error",
} as const;

export type Status = (typeof STATUS)[keyof typeof STATUS];
// "idle" | "loading" | "success" | "error"
```

## 3. Interview Q&A

**Q1. Why do many senior TypeScript teams prefer `as const` objects + union types over `enum`?**

> **Answer:** `enum` emits extra runtime JavaScript, breaks easily under `isolatedModules` (`const enum`), and permits surprising numeric assignments in older TS versions. `as const` gives full autocomplete, runtime object iteration, and zero hidden codegen.
