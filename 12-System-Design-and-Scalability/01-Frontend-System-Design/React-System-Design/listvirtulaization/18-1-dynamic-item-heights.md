# 1. Dynamic Item Heights

## Problem

Our previous virtualizer assumed:

```txt
Item 1 = 40px
Item 2 = 40px
Item 3 = 40px
```

Reality:

```txt
Comment 1 = 30px
Comment 2 = 120px
Comment 3 = 70px
Comment 4 = 200px
```

The formula:

```js
scrollTop / ITEM_HEIGHT;
```

no longer works.

---

## Solution: Store Measured Heights

```js
const itemHeights = [];

items.forEach((item, index) => {
  itemHeights[index] = estimateHeight(item);
});
```

Example:

```js
[40, 80, 120, 60, 150];
```

---

## Create Prefix Sum Array

```js
const offsets = [];

offsets[0] = 0;

for (let i = 1; i < itemHeights.length; i++) {
  offsets[i] = offsets[i - 1] + itemHeights[i - 1];
}
```

Result:

```txt
Index  Height Offset

0       40      0
1       80      40
2       120     120
3       60      240
4       150     300
```

---

## Find Visible Start Index

Instead of:

```js
scrollTop / ITEM_HEIGHT;
```

Use Binary Search.

```js
function findStartIndex(scrollTop) {
  let left = 0;
  let right = offsets.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (offsets[mid] <= scrollTop) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return right;
}
```

---

## Complexity

Without binary search:

```txt
O(n)
```

With binary search:

```txt
O(log n)
```

---

