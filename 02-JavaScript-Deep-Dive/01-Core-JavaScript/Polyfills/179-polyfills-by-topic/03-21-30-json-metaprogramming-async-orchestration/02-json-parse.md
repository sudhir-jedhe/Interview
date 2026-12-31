# Json Parse

**22. `JSON.parse()**`

```javascript
function parse(str) {
  if (str === "") throw new SyntaxError();
  if (str[0] === "'") throw new SyntaxError();
  let i = 0;
  const skip = () => {
    while (i < str.length && /\s/.test(str[i])) i++;
  };
  const val = () => {
    skip();
    const c = str[i];
    if (c === "{") return obj();
    if (c === "[") return arr();
    if (c === '"') return s();
    if (c === "t" || c === "f") return bool();
    if (c === "n") {
      i += 4;
      return null;
    }
    if (c === "-" || /\d/.test(c)) return num();
    throw new SyntaxError();
  };
  const s = () => {
    i++;
    let res = "";
    while (str[i] !== '"') ((res += str[i] === "\\" ? str[++i] : str[i]), i++);
    i++;
    return res;
  };
  const num = () => {
    let raw = "";
    while (i < str.length && /[\d.eE+-]/.test(str[i])) raw += str[i++];
    return Number(raw);
  };
  const bool = () => {
    if (str.startsWith("true", i)) {
      i += 4;
      return true;
    }
    if (str.startsWith("false", i)) {
      i += 5;
      return false;
    }
  };
  const arr = () => {
    i++;
    const res = [];
    skip();
    if (str[i] === "]") {
      i++;
      return res;
    }
    while (i < str.length) {
      res.push(val());
      skip();
      if (str[i] === "]") {
        i++;
        break;
      }
      if (str[i] === ",") i++;
    }
    return res;
  };
  const obj = () => {
    i++;
    const res = {};
    skip();
    if (str[i] === "}") {
      i++;
      return res;
    }
    while (i < str.length) {
      skip();
      const k = s();
      skip();
      i++; // skip :
      res[k] = val();
      skip();
      if (str[i] === "}") {
        i++;
        break;
      }
      if (str[i] === ",") i++;
    }
    return res;
  };
  return val();
}
```

