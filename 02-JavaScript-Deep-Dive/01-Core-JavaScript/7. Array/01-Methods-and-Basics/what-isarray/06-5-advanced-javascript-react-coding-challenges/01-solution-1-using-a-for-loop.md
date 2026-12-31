# Solution 1: Using a for loop

### **Solution 1: Using a for loop**

```javascript
function removeHoles(array) {
    const result = [];

    for (let i = 0; i < array.length; i++) {
        if (Object.hasOwn(array, i)) {
            result.push(array[i]);
        }
    }

    return result;
}
```

### **Testing**

```javascript
const arr = [10, , undefined, 20, , 30];

const result = removeHoles(arr);

console.log(result);
// [10, undefined, 20, 30]

console.log(arr.length);
// 6

console.log(result.length);
// 4
```

### **Dry run**

| Index | Value     | Own property exists? | Action |
| ----- | --------- | -------------------- | ------ |
| 0     | 10        | Yes                  | Keep   |
| 1     | Hole      | No                   | Skip   |
| 2     | undefined | Yes                  | Keep   |
| 3     | 20        | Yes                  | Keep   |
| 4     | Hole      | No                   | Skip   |
| 5     | 30        | Yes                  | Keep   |

