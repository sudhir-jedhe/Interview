# Virtual DOM IV - JSX 1 Parser

**143. Virtual DOM IV - JSX 1 Parser**

```javascript
function parseJSX(jsxStr) {
  const match = jsxStr.trim().match(/^<(\w+)(.*?)>(.*)<\/\1>$/s);
  if (!match) return jsxStr;
  const [, type, propsStr, inner] = match;
  const props = {};
  const propMatches = propsStr.matchAll(/(\w+)="([^"]*)"/g);
  for (const m of propMatches) props[m[1]] = m[2];
  props.children = inner ? [parseJSX(inner.trim())] : [];
  return { type, props };
}
```

