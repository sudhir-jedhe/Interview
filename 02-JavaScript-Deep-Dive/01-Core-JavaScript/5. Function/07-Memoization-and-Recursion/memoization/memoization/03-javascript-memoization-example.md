# JavaScript Memoization Example

## Without Memoization

```javascript
function square(num) {

  console.log("Computing...");

  return num * num;
}

square(5);
square(5);
```

Output:

```text
Computing...
Computing...
```

***

## With Memoization

```javascript
function memoize(fn) {

  const cache = {};

  return function(num) {

    if (cache[num]) {

      console.log(
        "From Cache"
      );

      return cache[num];
    }

    console.log(
      "Calculating"
    );

    const result =
      fn(num);

    cache[num] = result;

    return result;
  };
}

const square =
  memoize(num =>
    num * num
  );

square(5);
square(5);
square(5);
```

Output:

```text
Calculating
From Cache
From Cache
```

***

