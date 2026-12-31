# What would be the output of following code ?

### 7. What would be the output of following code ?

```javascript
function getName1() {
  console.log(this.name);
}

Object.prototype.getName2 = () => {
  console.log(this.name);
};

let personObj = {
  name: "Tony",
  print: getName1,
};

personObj.print();
personObj.getName2();
```

1. undefined undefined
2. Tony undefined
3. undefined Tony
4. Tony Tony

<details><summary><b>Answer</b></summary>

1. Tony undefined

Explaination: **getName1()** function works fine because it's being called from ***personObj***, so it has access to *this.name* property. But when while calling **getnName2** which is defined under *Object.prototype* doesn't have any proprty named *this.name*. There should be *name* property under prototype. Following is the code:

```javascript
function getName1() {
  console.log(this.name);
}

Object.prototype.getName2 = () => {
  console.log(Object.getPrototypeOf(this).name);
};

let personObj = {
  name: "Tony",
  print: getName1,
};

personObj.print();
Object.prototype.name = "Steve";
personObj.getName2();
```

</details>

### 8 . What would be the output of the following code ?

```javascript
let a = true;
let c = 0;

setTimeout(() => {
  a = false;
}, 2000);

while (a) {
  console.log("Hello");
}
```

<details><summary><b>Answer</b></summary>
The above program will print Hello infinitely. Since, Javascript is a single threaded language the actual execution happens only on the main thread. So, setTimeout will wailt for 2000 milliseconds on a seperate thread as while loop has occupied the main thread. The exit condition for the loop is to set the variable a as fasle. But as the loop continously running on the main thread , it a cannot be set false.
</details>

### 9 . What would be the output of the following code ?

```javascript
let c = 0;

let id = setInterval(() => {
  console.log(c++);
}, 200);

setTimeout(() => {
  clearInterval(id);
}, 2000);
```

<details><summary><b>Answer</b></summary>
The above program will print 0 to 9 sequentially.
</details>

## Contributing

We always appreciate your feedback on how the book can be improved, and more questions can be added. If you think you have some question then please add that and open a pull request.

## License

Here’s an in-depth explanation of the JavaScript concepts you mentioned:

---

