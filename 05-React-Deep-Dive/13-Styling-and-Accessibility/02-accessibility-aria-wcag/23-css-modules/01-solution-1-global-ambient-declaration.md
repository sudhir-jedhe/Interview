# Solution 1: Global Ambient Declaration

### Solution 1: Global Ambient Declaration

Add a declaration file `src/vite-env.d.ts` or `src/react-app-env.d.ts`:

```typescript
declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
}

declare module '*.module.scss' {
  const classes: { [key: string]: string };
  export default classes;
}

```

