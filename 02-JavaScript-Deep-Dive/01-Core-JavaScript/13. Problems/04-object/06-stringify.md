# stringify

```js
export const stringify = (value) => {
  if (value === null) {
    return "null";
  }

  if (
    typeof value === "undefined" ||
    typeof value === "function" ||
    typeof value === "symbol"
  ) {
    return undefined;
  }

  if (typeof value === "string") {
    return '"' + value + '"';
  }

  if (Array.isArray(value)) {
    return "[" + value.map(stringify).join(",") + "]";
  }

  if (typeof value === "object") {
    let serializedEntries = "";
    let propertyKeys = Object.keys(value);
    propertyKeys.forEach((propertyKey, propertyIndex) => {
      let serializedPropertyValue = stringify(value[propertyKey]);
      if (serializedPropertyValue !== undefined) {
        serializedEntries +=
          '"' + propertyKey + '":' + serializedPropertyValue + ",";
      }
    });
    return "{" + serializedEntries.slice(0, -1) + "}";
  }

  return value.toString();
};

// 42 => '42'
// true => 'true'

// null => 'null'
// undefined => undefined
// [1, 'two', true] => '[1, 'two', true]'
```
