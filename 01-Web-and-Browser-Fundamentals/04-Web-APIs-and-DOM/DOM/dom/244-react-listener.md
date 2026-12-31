# React Listener

```jsx
useEffect(() => {
  const element = ref.current;

  const handler = (e) => {
    console.log(e.detail);
  };

  element.addEventListener("user-selected", handler);

  return () => element.removeEventListener("user-selected", handler);
}, []);
```

---

# Angular Listener

```html
<user-card (user-selected)="onUserSelected($event)"> </user-card>
```

or

```typescript
element.addEventListener(...)
```

---

# Vue Listener

```html
<user-card @user-selected="handleUser"> </user-card>
```

---

