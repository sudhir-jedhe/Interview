# Question 46. What is non-enumerable property in JavaScript and how you can create one?

## Question 46. What is non-enumerable property in JavaScript and how you can create one?

<details><summary><b>Answer</b></summary>

Object can have properties that don't show up when you iterate through object using for...in loop or using Object.keys() to get an array of property names. This properties is know as non-enumerable properties.

Let say we have following object

```javascript
var person = {
  name: "John",
};
person.salary = "10000$";
person["country"] = "USA";

console.log(Object.keys(person)); // ['name', 'salary', 'country']
```

As we know that person object properties `name`, `salary` ,`country` are enumerable hence it's shown up when we called Object.keys(person).

To create a non-enumerable property we have to use **Object.defineProperty()**. This is a special method for creating non-enumerable property in JavaScript.

```javascript
var person = {
  name: "John",
};
person.salary = "10000$";
person["country"] = "USA";

// Create non-enumerable property
Object.defineProperty(person, "phoneNo", {
  value: "8888888888",
  enumerable: false,
});

Object.keys(person); // ['name', 'salary', 'country']
```

In the example above `phoneNo` property didn't show up because we made it non-enumerable by setting **enumerable:false**

**Bonus**

Now let's try to change value of `phoneNo`

```javascript
person.phoneNo = "7777777777";
```

**Object.defineProperty()** also lets you create read-only properties as we saw above, we are not able to modify phoneNo value of a person object. This is because descriptor has **writable** property, which is `false` by default. Changing non-writable property value will return error in strict mode. In non-strict mode it won't through any error but it won't change the value of phoneNo.

</details>

