# Question 33. How to check whether a key exist in a JavaScript object or not

## Question 33. How to check whether a key exist in a JavaScript object or not

<details><summary><b>Answer</b></summary>

Let say we have `person` object with property **name** and **age**

```javascript
var person = {
  name: "Nishant",
  age: 24,
};
```

Now we want to check whether `name` property exist in `person` object or not ?

In JavaScript object can have own property, in above example name and age is own property of person object. Object also have some of inherited property of base object like toString is inherited property of person object.

So how we will check whether property is own property or inherited property.

Method 1: We can use `in` operator on objet to check own property or inherited property.

```javascript
console.log("name" in person); // checking own property print true
console.log("salary" in person); // checking undefined property print false
```

`in` operator also look into inherited property if it doesn't find property defined as own property. For instance If I check existence of toString property as we know that we haven't declared this property on person object so `in` operator look into there base property.

Here

```javascript
console.log("toString" in person); // Will print true
```

If we want to test property of object instance not inherited properties then we will use `hasOwnProperty` method of object instance.

```javascript
console.log(person.hasOwnProperty("toString")); // print false
console.log(person.hasOwnProperty("name")); // print true
console.log(person.hasOwnProperty("salary")); // print false
```

</details>

