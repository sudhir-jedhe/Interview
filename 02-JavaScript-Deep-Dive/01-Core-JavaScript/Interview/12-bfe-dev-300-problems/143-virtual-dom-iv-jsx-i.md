# Virtual DOM IV - JSX I

### 143. Virtual DOM IV - JSX I

Creates virtual elements from template strings or transpiled JSX configurations.

```javascript
function jsx(type, props, ...children) {
  const normalizedChildren = children
    .flat(Infinity)
    .filter(child => child !== null && child !== undefined && typeof child !== 'boolean');

  return {
    type,
    props: {
      ...props,
      children: normalizedChildren.length === 1 ? normalizedChildren[0] : normalizedChildren
    }
  };
}

```

---

