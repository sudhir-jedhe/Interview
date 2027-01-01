# TypeScript Generics — Complete Practical Guide

## 1. Mental Model
Generics let functions, interfaces, and classes work across **multiple types while preserving exact type relationships** (instead of throwing away safety with `any`).

## 2. Essential Patterns

```ts
// 1. Generic function (infers T from input!)
function first<T>(items: readonly T[]): T | undefined {
  return items[0];
}
const n = first([1, 2, 3]); // number | undefined

// 2. Generic constraint with `extends keyof`
function getProp<T extends object, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

// 3. Generic API response wrapper
interface ApiResponse<TData> {
  data: TData;
  status: number;
  error?: string;
}

// 4. Generic React list component
interface ListProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
}
```

## 3. Interview Q&A

**Q1. Why use `<T>(x: T): T` instead of `(x: unknown): unknown`?**

> **Answer:** `unknown` forgets the caller's exact type and forces manual narrowing on every return value. Generics preserve the input-to-output relationship automatically.

**Q2. What does `K extends keyof T` prevent?**

> **Answer:** It stops callers from passing non-existent property names at compile time and accurately infers the return type `T[K]`.
