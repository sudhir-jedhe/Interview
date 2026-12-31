# Prevent Default Behavior of an Event

### 5. **Prevent Default Behavior of an Event**

In JavaScript, you can use `event.preventDefault()` to stop the default action of an event from occurring.

#### Example

```javascript
document.getElementById("myForm").addEventListener("submit", function(event) {
  event.preventDefault();  // Prevent form submission
  console.log("Form submission prevented");
});
```

This stops the form from being submitted to the server.

---

