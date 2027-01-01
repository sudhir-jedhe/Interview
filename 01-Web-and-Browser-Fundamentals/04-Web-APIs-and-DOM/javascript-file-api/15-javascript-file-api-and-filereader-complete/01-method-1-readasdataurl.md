# Method 1: readAsDataURL()

### **Method 1: readAsDataURL()**

```javascript
function previewImage(file) {
  const reader = new FileReader();

  reader.onload = () => {
    document.querySelector("img").src = reader.result;
  };

  reader.readAsDataURL(file);
}
```

Output:

```plaintext
data:image/png;base64,iVBORw0KGgo...
```

The file contents are encoded into a Base64 data URL.

