# **3. YAGNI – You Aren't Gonna Need It**

## **What is YAGNI?**

YAGNI stands for **You Aren't Gonna Need It**.

It means:

> Don't implement functionality until it is actually needed.

Developers sometimes build features for hypothetical future requirements. This can increase complexity, development time, and maintenance costs.

### **Real-world scenario**

Imagine a requirement to build a simple user profile page.

The current requirements are:

- Display user name.
- Display email.
- Display mobile number.
- Edit profile information.

A developer decides to introduce:

- A configurable plugin system.
- Multiple theme engines.
- A dynamic schema engine.
- A reusable workflow engine.
- A custom permission framework.

These features are not required by the current business requirement.

### **Example 1: Without YAGNI**

```text
class UserProfile {
  constructor(config) {
    this.plugins = [];
    this.themes = [];
    this.workflowEngine = {};
    this.schemaRegistry = {};
    this.permissionManager = {};
    this.config = config;
  }

  registerPlugin(plugin) {
    this.plugins.push(plugin);
  }

  registerTheme(theme) {
    this.themes.push(theme);
  }

  registerWorkflow(workflow) {
    this.workflowEngine[workflow.name] = workflow;
  }

  render() {
    // Complex implementation
  }
}
```

Most of this architecture is unnecessary for a simple profile page.

### **Example 2: With YAGNI**

```js
function UserProfile({ user }) {
  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
      <p>{user.mobile}</p>
    </div>
  );
}
```

Start with the actual requirement.

When new requirements arise, extend the implementation appropriately.

### **YAGNI vs Overengineering**

| YAGNI                            | Overengineering                          |
| -------------------------------- | ---------------------------------------- |
| Build what is needed now.        | Build unnecessary flexibility.           |
| Avoid speculative features.      | Add features for hypothetical scenarios. |
| Prefer simple architecture.      | Introduce unnecessary abstractions.      |
| Extend when requirements arrive. | Build too much upfront.                  |

### **When should we prepare for future requirements?**

YAGNI does not mean ignoring architectural quality.

For example, you should still:

- Keep business logic separate from UI.
- Use clear interfaces at genuine integration boundaries.
- Write testable code.
- Follow security requirements.
- Consider known scalability and performance constraints.

**Senior-level point:** Avoid speculative functionality, but don't ignore requirements that are already known or reasonably established.

