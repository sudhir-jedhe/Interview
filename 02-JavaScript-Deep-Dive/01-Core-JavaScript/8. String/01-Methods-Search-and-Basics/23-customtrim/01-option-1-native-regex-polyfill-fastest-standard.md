# Option 1: Native RegEx Polyfill (Fastest & Standard-Compliant)

#### Option 1: Native RegEx Polyfill (Fastest & Standard-Compliant)

To write a robust `String.prototype.trim` polyfill, use ECMAScript's native whitespace regex token `\s`:

```javascript
if (!String.prototype.trim) {
  String.prototype.trim = function () {
    // Strips leading and trailing ES spec whitespace & line terminators
    return this.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
  };
}

// Verification
console.log("   Hello World!   ".trim()); // "Hello World!"

```

---

