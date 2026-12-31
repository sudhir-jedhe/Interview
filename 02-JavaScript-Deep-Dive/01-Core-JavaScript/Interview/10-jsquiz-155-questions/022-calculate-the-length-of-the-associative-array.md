# Question 21. Calculate the length of the associative array

## Question 21. Calculate the length of the associative array

```javascript
var counterArray = {
  A: 3,
  B: 4,
};
counterArray["C"] = 1;
```

<details><summary><b>Answer</b></summary>

First of all, in the case of JavaScript an associative array is the same as an object. Secondly, even though there is no built-in function or property available to calculate the length/size an object, we can write such function ourselves.

#### Method 1

`Object` has `keys` method which can be used to calculate the length of object.

```javascript
Object.keys(counterArray).length; // Output 3
```

#### Method 2

We can also calculate the length of object by iterating through the object and by doing a count of own property of object. This way we will ignoge the properties that came from the object's prototype chain:

```javascript
function getLength(object) {
  var count = 0;
  for (key in object) {
    // hasOwnProperty method check own property of object
    if (object.hasOwnProperty(key)) count++;
  }
  return count;
}
```

#### Method 3

All modern browsers (including IE9+) support the [`getOwnPropertyNames`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyNames) method, so we can calculate the length using the following code:

```javascript
Object.getOwnPropertyNames(counterArray).length; // Output 3
```

#### Method 4

[Underscore](https://underscorejs.org/#size) and [lodash](https://lodash.com/docs/4.17.10#size) libraries have the method `size` dedicated to calculate the object length. We don't recommend to include one of these libraries just to use the `size` method, but if it's already used in your project - why not?

```javascript
_.size({one: 1, two: 2, three: 3});
=> 3
```

</details>

