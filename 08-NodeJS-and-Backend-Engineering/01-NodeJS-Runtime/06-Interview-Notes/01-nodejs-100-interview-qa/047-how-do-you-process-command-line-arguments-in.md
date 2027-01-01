# How do you process command-line arguments in Node.js?

### 47. How do you process command-line arguments in Node.js?

Arguments are exposed in the `process.argv` string array (`[0]` is the Node runtime path, `[1]` is the script path, `[2+]` are user arguments). For production applications, use libraries like `yargs` or `commander`.

```javascript
// CLI: node script.js --port=4000 --env=prod
const args = process.argv.slice(2);
const portArg = args.find(a => a.startsWith('--port='));
const port = portArg ? portArg.split('=')[1] : 3000;

console.log(`Running on port: ${port}`);

```

---

