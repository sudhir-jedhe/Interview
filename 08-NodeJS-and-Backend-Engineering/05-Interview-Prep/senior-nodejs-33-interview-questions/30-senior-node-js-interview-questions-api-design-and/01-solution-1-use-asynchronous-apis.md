# Solution 1: Use asynchronous APIs

### **Solution 1: Use asynchronous APIs**

If the work is I/O-bound, use asynchronous APIs rather than synchronous APIs.

Bad:

```javascript
const fs = require("node:fs");

app.get("/file", (req, res) => {
  const data = fs.readFileSync("./large.txt");

  res.send(data);
});
```

Better:

```javascript
const fs = require("node:fs");

app.get("/file", (req, res) => {
  fs.readFile("./large.txt", (error, data) => {
    if (error) {
      return res.status(500).send("File read failed");
    }

    res.send(data);
  });
});
```

This avoids blocking the event loop while waiting for the filesystem operation.

