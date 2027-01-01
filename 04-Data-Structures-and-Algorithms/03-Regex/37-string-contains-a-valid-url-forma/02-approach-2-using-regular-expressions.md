# Approach 2: Using Regular Expressions

### **Approach 2: Using Regular Expressions**

```javascript
function isValidURL(url) {
  const urlPattern = /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i;
  return urlPattern.test(url);
}

console.log(isValidURL("https://www.geeksforgeeks.org/")); // true
console.log(isValidURL("https://ide.geeksforgeeks.org/online-html-editor")); // true
console.log(isValidURL("invalid-url")); // false
```

### **Explanation**

- This approach uses a **regular expression** to validate the URL.
- The regex checks:
  - The URL must start with `http://` or `https://` (or `ftp://`).
  - After the protocol, there should be a valid domain or path.
  - The regex ensures that the URL contains valid characters and structure.

### **Advantages**

- You have full control over the pattern, and can tailor it to be more or less strict.
- Faster for simple use cases when you want to validate only the basic structure of a URL.

### **Disadvantages**

- It doesn't fully cover all the possible edge cases that `URL` constructor handles, such as specific domain extensions, query parameters, or URL encoding.
- Writing and maintaining complex regex for URL validation can be cumbersome and error-prone.

---

