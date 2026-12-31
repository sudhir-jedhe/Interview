# Tobe Or Not Tobe

**161. `toBe()` or `not.toBe()**`

```javascript
function myExpect(input) {
  const match = (isNot) => (target) => {
    const pass = Object.is(input, target);
    if (isNot ? pass : !pass) throw new Error();
    return true;
  };
  return {
    toBe: match(false),
    not: { toBe: match(true) },
  };
}
```

