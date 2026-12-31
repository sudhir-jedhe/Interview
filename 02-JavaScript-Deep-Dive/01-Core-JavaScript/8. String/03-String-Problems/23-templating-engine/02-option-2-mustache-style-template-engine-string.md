# Option 2: Mustache-Style Template Engine (String Parser)

### Option 2: Mustache-Style Template Engine (String Parser)

If you are receiving raw string templates from a server, database, or HTML file (using `{{variable}}` and `{{if condition}}...{{/if}}` syntax), build a regex-based parser:

```javascript
/**
 * Compiles a raw string template supporting Mustache-style variables and {{if}} blocks.
 *
 * Syntax:
 * - {{path.to.value}} -> Variable substitution
 * - {{if key}} content {{/if}} -> Simple conditionals
 */
function compileTemplate(templateString) {
  return function render(data) {
    let output = templateString;

    // Helper: Resolve nested keys like "user.address.city"
    const resolvePath = (path, context) => {
      return path.trim().split(".").reduce((acc, k) => acc?.[k], context);
    };

    // 1. Process {{if key}} ... {{/if}} Conditional Blocks
    const ifRegex = /\{\{\s*if\s+([\w.]+)\s*\}\}([\s\S]*?)\{\{\s*\/if\s*\}\}/g;
    output = output.replace(ifRegex, (_, conditionKey, blockContent) => {
      const conditionValue = resolvePath(conditionKey, data);
      // If condition evaluates to truthy, keep content; otherwise remove it
      return Boolean(conditionValue) ? blockContent : "";
    });

    // 2. Process {{variable}} Interpolations
    const varRegex = /\{\{\s*([\w.]+)\s*\}\}/g;
    output = output.replace(varRegex, (_, varPath) => {
      const val = resolvePath(varPath, data);
      return val !== undefined && val !== null ? val : "";
    });

    return output;
  };
}

// --- Example Usage ---

const rawTemplate = `
  <h1>Welcome, {{user.name}}!</h1>
  {{if user.isVIP}}
    <p class="badge">VIP Member Discount Applied!</p>
  {{/if}}
  <p>Your balance is \${{user.balance}}.</p>
`;

const renderFn = compileTemplate(rawTemplate);

// Render User 1 (VIP)
console.log(renderFn({
  user: { name: "Sarah", isVIP: true, balance: 150 }
}));

// Render User 2 (Standard User)
console.log(renderFn({
  user: { name: "John", isVIP: false, balance: 20 }
}));

```

---

### Comparison Matrix

| Approach                             | Template Definition         | Best Use Case                                                     |
| ------------------------------------ | --------------------------- | ----------------------------------------------------------------- |
| **Option 1: Tagged Literals**        | `template`Hello ${"name"}`` | In-code template definitions with full JS expression power.       |
| **Option 2: String Parser (`{{}}`)** | `'<h1>{{name}}</h1>'`       | External template files (HTML/Handlebars/Mustache style strings). |
