# Approach 1: Without separation

### **Approach 1: Without separation**

Everything is written in one file.

**server.js**

```javascript
const express = require("express");

const app = express();

app.use(express.json());

app.get("/users", (req, res) => {
  res.json({
    message: "Users fetched successfully"
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
```

This works, but it becomes difficult to test the Express application independently because importing this file also starts the server.

