# Approach 1: Using the URL constructor (built-in JavaScript method)

### **Approach 1: Using the `URL` constructor (built-in JavaScript method)**

```javascript
function isValidURL(url) {
  try {
    new URL(url); // Attempt to create a URL object.
    return true; // If the URL is valid, the constructor will not throw an error.
  } catch (error) {
    return false; // If an error occurs, it's an invalid URL.
  }
}

console.log(isValidURL("https://www.geeksforgeeks.org/")); // true
console.log(isValidURL("https://ide.geeksforgeeks.org/online-html-editor")); // true
console.log(isValidURL("invalid-url")); // false
```

### **Explanation**

- This approach uses the **`URL` constructor** to attempt to parse the given URL string.
- If the string is a valid URL, the `URL` constructor will not throw an error, and the function returns `true`.
- If the string is invalid (e.g., "invalid-url"), it will throw an error, and the function will catch it, returning `false`.

### **Advantages**

- It leverages the built-in URL validation functionality provided by the browser or Node.js environment.
- The `URL` constructor automatically checks for a well-formed URL with protocol (e.g., `https://` or `ftp://`).

---

