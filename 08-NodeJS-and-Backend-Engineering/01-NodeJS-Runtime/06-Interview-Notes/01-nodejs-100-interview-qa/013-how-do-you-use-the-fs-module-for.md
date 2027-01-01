# How do you use the fs module for File System operations?

### 13. How do you use the `fs` module for File System operations?

The `fs` module provides synchronous, callback-based, and promise-based APIs to read, write, append, and inspect files.

```javascript
const fs = require('fs/promises');
const path = require('path');

async function handleFiles() {
  const target = path.join(__dirname, 'log.txt');
  
  // Write file
  await fs.writeFile(target, 'Log Entry 1\n', { encoding: 'utf8' });
  
  // Append file
  await fs.appendFile(target, 'Log Entry 2\n');
  
  // Read file
  const contents = await fs.readFile(target, 'utf8');
  console.log('File Content:\n' + contents);
}
handleFiles();

```

---

