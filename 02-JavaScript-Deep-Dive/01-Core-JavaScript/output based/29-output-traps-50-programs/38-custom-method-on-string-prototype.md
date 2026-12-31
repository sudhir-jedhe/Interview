# Custom Method on String.prototype (4.24.32 AM.png)

### 9. Custom Method on `String.prototype` (`4.24.32 AM.png`)

```javascript
String.prototype.youAreAmazing = () => {
  return "You're amazing my friend.";
};

const who = "viewer";
console.log(who.youAreAmazing());

```

* **Explanation:** The method is attached to `String.prototype`, making it callable on all primitive strings (via auto-boxing).
* **Output:** `"You're amazing my friend."`

---

