Both JavaScript approaches correctly remove the **first and last characters** from a string.

## 1. Using `slice()`

```js
function removeFirstAndLastCharacters(inputText) {
  return inputText.slice(1, -1);
}

const inputText = "GeeksforGeeks";

console.log(removeFirstAndLastCharacters(inputText));
```

**Output:**

```text
eeksforGeek
```

- `1` starts extraction from the second character.
- `-1` stops extraction before the last character.

## 2. Using `substring()`

```js
function removeFirstAndLastCharacters(inputText) {
  return inputText.substring(1, inputText.length - 1);
}

const inputText = "GeeksforGeeks";

console.log(removeFirstAndLastCharacters(inputText));
```

**Output:**

```text
eeksforGeek
```

- `1` starts from the second character.
- `inputText.length - 1` excludes the last character.

## Difference between `slice()` and `substring()`

| Feature | `slice()` | `substring()` |
| --- | --- | --- |
| Supports negative indexes | Yes | No |
| Supports start and end indexes | Yes | Yes |
| Returns a new string | Yes | Yes |
| Modifies original string | No | No |

## Which approach is better?

I recommend using **`slice()`** because it is shorter and more readable.

```js
const removeFirstAndLastCharacters = (inputText) => inputText.slice(1, -1);
```

**Note:** Both approaches return an empty string for a one-character input. For an empty string, they also return an empty string.
