# Explain the purpose of the package.json file

### 9. Explain the purpose of the `package.json` file

`package.json` is the root manifest of a Node.js project. It defines project metadata, direct dependencies (`dependencies`), developer-only dependencies (`devDependencies`), lifecycle scripts, and module resolution type (`"type": "commonjs"` or `"module"`).

```json
{
  "name": "api-service",
  "version": "1.0.0",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js"
  },
  "dependencies": {
    "express": "^4.19.2"
  },
  "devDependencies": {
    "nodemon": "^3.1.0"
  }
}

```

---

