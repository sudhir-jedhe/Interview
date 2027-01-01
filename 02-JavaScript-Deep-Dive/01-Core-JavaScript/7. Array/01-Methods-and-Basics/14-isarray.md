Your explanation is understandable, but there is an important correction: `Object.prototype.toString.call(value)`**&#x20;is not a reliable replacement for&#x20;**`Array.isArray()`**&#x20;in modern JavaScript.**

It can be fooled by `Symbol.toStringTag`.

## **1. Your implementation**

```javascript
function customIsArray(value) {
  return Object.prototype.toString.call(value) === "[object Array]";
}
```

It works for ordinary arrays:

```javascript
console.log(customIsArray([1, 2, 3])); // true
console.log(customIsArray("hello")); // false
console.log(customIsArray({})); // false
console.log(customIsArray(null)); // false
```

However, consider this:

```javascript
const obj = {
  [Symbol.toStringTag]: "Array",
};

console.log(Object.prototype.toString.call(obj));
// "[object Array]"

console.log(Array.isArray(obj));
// false
```

Your implementation incorrectly returns `true`.

## **2. Why is&#x20;**`Array.isArray()`**&#x20;better?**

`Array.isArray()` checks whether an object has the internal Array brand rather than relying on its displayed type tag.

```javascript
console.log(Array.isArray([])); // true
console.log(Array.isArray({})); // false
console.log(Array.isArray(null)); // false
console.log(Array.isArray("hello")); // false
console.log(Array.isArray(new Array())); // true
```

## **3. Cross-realm array detection**

This is one of the most important interview questions.

An array created inside an iframe belongs to a different JavaScript realm.

```javascript
const iframeArray = iframe.contentWindow.Array(1, 2, 3);
```

Compare:

```javascript
iframeArray instanceof Array; // false
Array.isArray(iframeArray); // true
```

Why?

- `instanceof` checks the prototype chain against the current realm's `Array.prototype`.
- `Array.isArray()` checks the object's internal array identity.
- Therefore, `Array.isArray()` works across realms.

## **4. Can we implement a reliable custom version?**

In modern JavaScript, the best approach is to use the native method:

```javascript
function customIsArray(value) {
  return Array.isArray(value);
}
```

If you're specifically implementing a historical polyfill, the `Object.prototype.toString` approach is commonly seen, but it is not fully equivalent to the native method.

There is no straightforward pure-JavaScript replacement that perfectly reproduces the native internal array-brand check.

## **5. Important edge cases**

| Input                            | `typeof` | `Array.isArray()` |
| -------------------------------- | -------- | ----------------- |
| `[]`                             | object   | true              |
| `{}`                             | object   | false             |
| `null`                           | object   | false             |
| `"hello"`                        | string   | false             |
| `new Array(3)`                   | object   | true              |
| `new Uint8Array(3)`              | object   | false             |
| `arguments`                      | object   | false             |
| `Object.create(Array.prototype)` | object   | false             |

## **6. Senior-level interview questions**

Try predicting the results:

**Question 1:&#x20;**`Symbol.toStringTag`**&#x20;spoofing**

```javascript
const obj = {
  [Symbol.toStringTag]: "Array",
};

console.log(Object.prototype.toString.call(obj));
console.log(Array.isArray(obj));
```

**Question 2: Prototype manipulation**

```javascript
const obj = Object.create(Array.prototype);

console.log(obj instanceof Array);
console.log(Array.isArray(obj));
```

**Question 3: Cross-realm arrays**

```javascript
const iframe = document.createElement("iframe");
document.body.appendChild(iframe);

const arr = new iframe.contentWindow.Array(1, 2, 3);

console.log(arr instanceof Array);
console.log(Array.isArray(arr));
```

**Question 4: Revoked Proxy**

```javascript
const { proxy, revoke } = Proxy.revocable([], {});

revoke();

console.log(Array.isArray(proxy));
```

Expected result: `TypeError`.

**Question 5: Typed arrays**

```javascript
console.log(Array.isArray(new Uint8Array(3)));
console.log(Array.isArray(new Int32Array(3)));
console.log(Array.isArray(new Float64Array(3)));
```

All three return `false`.

**Final interview takeaway:**

- `typeof` cannot distinguish arrays from ordinary objects.
- `instanceof Array` can fail across realms.
- `Object.prototype.toString.call()` can be spoofed.
- `Array.isArray()` is the reliable built-in array detection method.
