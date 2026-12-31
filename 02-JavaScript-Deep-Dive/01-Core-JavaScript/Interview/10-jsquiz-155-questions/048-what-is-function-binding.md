# Question 47. What is Function binding ?

## Question 47. What is Function binding ?

<details><summary><b>Answer</b></summary>

Function binding falls in advance JavaScript category and this is very popular technique to use in conjunction with event handler and callback function to preserve code execution context while passing function as a parameter.

Let's consider the following example:

```javascript
var clickHandler = {
  message: "click event handler",
  handleClick: function (event) {
    console.log(this.message);
  },
};

var btn = document.getElementById("myBtn");
// Add click event to btn
btn.addEventListener("click", clickHandler.handleClick);
```

Here in this example clickHandler object is created which contain message properties and handleClick method.

We have assigned handleClick method to a DOM button, which will be executed in response of click. When the button is clicked, then handleClick method is being called and console message. Here console.log should log the `click event handler` message but it actually log `undefined`.

The problem of displaying `undefined` is because of the execution context of clickHandler.handleClick method is not being saved hence `this` pointing to button `btn` object. We can fix this issue using bind method.

```javascript
var clickHandler = {
  message: "click event handler",
  handleClick: function (event) {
    console.log(this.message);
  },
};

var btn = document.getElementById("myBtn");
// Add click event to btn and bind the clickHandler object
btn.addEventListener("click", clickHandler.handleClick.bind(clickHandler));
```

`bind` method is available to all the function similar to call and apply method which take argument value of `this`.

</details>

