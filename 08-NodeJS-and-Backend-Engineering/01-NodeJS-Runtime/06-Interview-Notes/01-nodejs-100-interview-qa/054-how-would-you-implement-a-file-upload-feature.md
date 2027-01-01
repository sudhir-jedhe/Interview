# How would you implement a file upload feature in Node.js?

### 54. How would you implement a file upload feature in Node.js?

Use `multer` middleware to intercept `multipart/form-data` requests and store file streams safely to disk or cloud object storage.

```javascript
const express = require('express');
const multer = require('multer');
const upload = multer({ dest: 'uploads/', limits: { fileSize: 5 * 1024 * 1024 } }); // 5MB limit

const app = express();

app.post('/api/upload', upload.single('avatar'), (req, res) => {
  if (!req.file) return res.status(400).send('No file uploaded.');
  res.json({ filename: req.file.filename, size: req.file.size });
});

```

---

