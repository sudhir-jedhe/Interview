# **JavaScript File API and FileReader – Complete Interview Guide**

The **File API** allows JavaScript applications to access files selected by users through an HTML file input or drag-and-drop.

The **FileReader API** allows JavaScript to asynchronously read the contents of those files.

These APIs are important for React applications involving:

- Image uploads and previews.
- PDF and document uploads.
- CSV and Excel processing.
- Large file uploads.
- File validation.
- Drag-and-drop interfaces.
- Resumable uploads.

## **1. What is the File API?**

The File API provides access to files selected by the user.

Example:

```html
<input type="file" id="fileInput" />
```

JavaScript:

```javascript
const input = document.getElementById("fileInput");

input.addEventListener("change", (event) => {
  const file = event.target.files[0];

  console.log(file.name);
  console.log(file.size);
  console.log(file.type);
  console.log(file.lastModified);
});
```

### **Important File properties**

| Property           | Description                 |
| ------------------ | --------------------------- |
| `name`             | File name                   |
| `size`             | File size in bytes          |
| `type`             | MIME type, if known         |
| `lastModified`     | Last modification timestamp |
| `lastModifiedDate` | Deprecated legacy property  |

Example:

```javascript
const file = input.files[0];

console.log({
  name: file.name,
  size: file.size,
  type: file.type,
  lastModified: new Date(file.lastModified),
});
```

## **2. What is the difference between File and Blob?**

This is a frequently asked interview question.

**Blob (Binary Large Object)** represents immutable raw data.

**File** is a specialized Blob that also provides file-related metadata, such as its name and modification time.

**Blob**

Binary data

File extends Blob

**File**

Binary data + name + lastModified

### **Blob example**

```javascript
const blob = new Blob(["Hello World"], { type: "text/plain" });

console.log(blob.size);
console.log(blob.type);
```

### **File example**

```javascript
const file = new File(["Hello World"], "hello.txt", {
  type: "text/plain",
  lastModified: Date.now(),
});

console.log(file.name);
console.log(file.size);
console.log(file.type);
```

**Interview answer:** Every File is a Blob, but not every Blob is a File.

## **3. What is FileList?**

When a user selects multiple files:

```html
<input type="file" id="files" multiple />
```

JavaScript:

```javascript
const input = document.getElementById("files");

input.addEventListener("change", (event) => {
  const files = event.target.files;

  console.log(files);
});
```

`files` returns a `FileList` object.

It is array-like but is not a normal JavaScript Array.

### **Convert FileList into an Array**

```javascript
const files = Array.from(input.files);

files.forEach((file) => {
  console.log(file.name);
});
```

Or:

```javascript
const files = [...input.files];
```

Why convert?

- Use `map()`.
- Use `filter()`.
- Use `reduce()`.
- Use other array methods.
- Integrate more easily with React state.

## **4. What is FileReader?**

`FileReader` reads the contents of a File or Blob asynchronously.

It supports four important reading methods:

| Method                 | Output          | Typical use        |
| ---------------------- | --------------- | ------------------ |
| `readAsText()`         | String          | Text and CSV files |
| `readAsDataURL()`      | Base64 data URL | Image previews     |
| `readAsArrayBuffer()`  | ArrayBuffer     | Binary processing  |
| `readAsBinaryString()` | Binary string   | Deprecated; avoid  |

### **Example: Read text file**

```javascript
function readTextFile(file) {
  const reader = new FileReader();

  reader.onload = () => {
    console.log(reader.result);
  };

  reader.onerror = () => {
    console.error(reader.error);
  };

  reader.readAsText(file);
}
```

### **FileReader lifecycle**

**Create FileReader**

**Start reading**

readAsText / readAsDataURL / readAsArrayBuffer

**Progress events**

Optional progress reporting

load

Success

error

Failure

abort

Cancelled

Important events:

- `loadstart`: reading begins.
- `progress`: reading progress.
- `load`: reading completes successfully.
- `error`: reading fails.
- `abort`: reading is cancelled.
- `loadend`: reading finishes, whether successful, failed, or aborted.

## **5. Difference between readAsDataURL() and URL.createObjectURL()**

This is a very common interview question.

Both can be used to preview images.

