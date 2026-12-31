# Problem Statement

````js
const onClickOutside = (element, callback) => {
document.addEventListener('click', e => {
if (!element.contains(e.target)) callback();
});
};

onClickOutside('#my-element', () => console.log('Hello'));
// Will log 'Hello' whenever the user clicks outside of #my-element
```
Here are the two clean ways to handle **clicking outside an element** in React: as a custom hook (`useOnClickOutside`) or using a container component wrapper.

---

