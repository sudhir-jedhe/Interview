# Solution 1: Use an object to indicate an update

### **Solution 1: Use an object to indicate an update**

This is a clean approach for interview implementations.

```javascript
function* repeatGenerator(value) {
  while (true) {
    const input = yield value;

    if (input?.update === true) {
      value = input.value;
    }
  }
}

const gen = repeatGenerator(5);

console.log(gen.next().value); 
// 5

console.log(gen.next({ update: true, value: 10 }).value);
// 10

console.log(gen.next({ update: true, value: undefined }).value);
// undefined

console.log(gen.next().value);
// undefined
```

Now we can distinguish between an update and no update.

| Input                                  | Behavior            |
| -------------------------------------- | ------------------- |
| `next()`                               | Keep existing value |
| `next({update:true, value:10})`        | Update to 10        |
| `next({update:true, value:undefined})` | Update to undefined |
| `next({update:false})`                 | Keep existing value |

