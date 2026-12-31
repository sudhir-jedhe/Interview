# 2. Common JavaScript Higher-Order Functions

## map()

```javascript
const nums =
  [1, 2, 3];

const doubled =
  nums.map(
    num => num * 2
  );

console.log(doubled);
```

Output:

```javascript
[2, 4, 6]
```

***

## filter()

```javascript
const nums =
  [1, 2, 3, 4];

const even =
  nums.filter(
    num => num % 2 === 0
  );

console.log(even);
```

Output:

```javascript
[2, 4]
```

***

## reduce()

```javascript
const nums =
  [1, 2, 3, 4];

const sum =
  nums.reduce(
    (acc, num) =>
      acc + num,
    0
  );

console.log(sum);
```

Output:

```text
10
```

***

