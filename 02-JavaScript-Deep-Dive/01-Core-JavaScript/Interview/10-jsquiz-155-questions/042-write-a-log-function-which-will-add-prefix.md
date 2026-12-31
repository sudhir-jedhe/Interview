# Question 41. Write a log function which will add prefix (your message) to every message yo

## Question 41. Write a log function which will add prefix `(your message)` to every message you log using console.log ?

For example, If you log `console.log("Some message")` then output should be **(your message) Some message**

 <details><summary><b>Answer</b></summary>

Logging error message or some informative message is always required when you dealing with client side JavaScript using console.log method. Some time you want to add some prefix to identify message generated log from your application hence you would like to prefix your app name in every console.log.

A general way to do this keep adding your app name in every console.log message like

```javascript
console.log("your app name" + "some error message");
```

But doing in this way you have to write your app name everytime when you log message using console.

There are some best way we can achieve this

```javascript
function appLog() {
  var args = Array.prototype.slice.call(arguments);
  args.unshift("your app name");
  console.log.apply(console, args);
}

appLog("Some error message");
//output of above console: 'your app name Some error message'
```

</details>

