# TypeScript `interface` vs `type` — Complete Guide

## 1. Side-by-Side Comparison

| Capability | `interface` | `type` |
| :--- | :---: | :---: |
| Describe object shapes | Yes | Yes |
| Extend / combine | `extends` | `&` intersection |
| Unions, tuples, primitives | No | **Yes** |
| Mapped & conditional types | No | **Yes** |
| Declaration merging (`declare module`) | **Yes** | No |
| React component props | Great | Great |

## 2. Examples

```ts
interface User {
  readonly id: string;
  name: string;
  email?: string;
}

interface Admin extends User {
  permissions: string[];
}

// Only `type` can express unions & discriminated states:
type AsyncState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };
```

## 3. Interview Q&A

**Q1. Which should you default to in a team codebase?**

> **Answer:** Either works for object props — pick one consistent team convention (commonly `interface` for public extensible object contracts/library APIs and `type` for unions, tuples, utility compositions, and component state).
