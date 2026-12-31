# Event Delegation and Event Propagation in JavaScript

### 15. **Event Delegation and Event Propagation in JavaScript**

Event delegation involves using a single event listener on a parent element to manage events for child elements, reducing the number of listeners.

#### Example

```javascript
document.querySelector('#parent').addEventListener('click', function(event) {
  if (event.target && event.target.matches('button.classname')) {
    console.log('Button clicked!');
  }
});

// In HTML:
<div id="parent">
  <button class="classname">Click me</button>
</div>
```

Event propagation (bubbling/capturing) defines the order in which events are handled. By default, events bubble up from the target element to the root, but you can prevent this with `event.stopPropagation()`.

---

