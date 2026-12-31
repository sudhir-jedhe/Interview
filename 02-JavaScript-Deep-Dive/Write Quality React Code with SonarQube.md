# **Write Quality React Code with SonarQube — Complete Guide**

This article explains how to use **SonarQube to detect React bugs, deprecated APIs, bad coding practices, and accessibility problems** before they reach production.

For senior React developers, this topic is important because writing code that works is not enough. Production-quality React code should also be:

- Maintainable.
- Accessible.
- Predictable.
- Secure.
- Consistent.
- Easy to test and upgrade.

## **1. What is SonarQube?**

SonarQube is a static code analysis platform.

It analyzes source code without needing to execute the application.

It can detect issues such as:

- Bugs.
- Code smells.
- Security vulnerabilities.
- Duplicated code.
- Deprecated APIs.
- Accessibility problems.
- Maintainability problems.

**Typical React code-quality workflow**

**React + TypeScript code**

**SonarQube static analysis**

Bugs

Code smells

Security

**CI/CD quality gate**

Passed

**Merge and deployment**

### **SonarQube products**

| Product           | Purpose                                 |
| ----------------- | --------------------------------------- |
| SonarQube for IDE | Feedback while writing code             |
| SonarQube Server  | Self-hosted code analysis               |
| SonarQube Cloud   | Cloud-based analysis and CI integration |

The article discusses SonarQube Server 10.4, released in February 2024. Its specific rule set and product capabilities are version-dependent.

## **2. Deprecated React APIs**

Deprecated APIs are old patterns that should be replaced with supported alternatives.

Why?

- They can be removed in future versions.
- They may not work correctly with newer React features.
- They make applications harder to maintain.
- They encourage outdated architecture.

Let's understand the important examples.

### **A. findDOMNode()**

Old approach:

```typescript
import ReactDOM from "react-dom";

class MyComponent extends React.Component {
  componentDidMount() {
    const node = ReactDOM.findDOMNode(this);

    console.log(node);
  }

  render() {
    return <div>Hello React</div>;
  }
}
```

Problem:

`findDOMNode()` searches for the underlying DOM element associated with a component instance.

This is deprecated and is not supported in modern React usage.

Use a ref instead:

```typescript
import { Component, createRef } from "react";

class MyComponent extends Component {
  private elementRef = createRef<HTMLDivElement>();

  componentDidMount() {
    console.log(this.elementRef.current);
  }

  render() {
    return (
      <div ref={this.elementRef}>
        Hello React
      </div>
    );
  }
}
```

**Interview point:** Prefer explicit DOM references over searching for a component's DOM representation.

### **B. isMounted()**

Old pattern:

```typescript
class MyComponent extends React.Component {
  isMountedFlag = false;

  componentDidMount() {
    this.isMountedFlag = true;
  }

  componentWillUnmount() {
    this.isMountedFlag = false;
  }

  async loadData() {
    const result = await fetch("/api/users");

    if (this.isMountedFlag) {
      console.log(result);
    }
  }

  render() {
    return <div>Users</div>;
  }
}
```

Using an `isMounted` check is not a reliable general solution to asynchronous cleanup.

Modern approach: cancel work when possible.

```typescript
import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      try {
        const response = await fetch("/api/users", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();

        setUsers(data);
      } catch (error) {
        if (
          error instanceof Error &&
          error.name !== "AbortError"
        ) {
          console.error(error);
        }
      }
    }

    void loadUsers();

    return () => {
      controller.abort();
    };
  }, []);

  return <div>{users.length} users</div>;
}
```

This cancels the request when the effect is cleaned up.

### **C. String refs**

Old approach:

```typescript
class Example extends React.Component {
  render() {
    return (
      <input ref="username" />
    );
  }
}
```

Modern approach:

```typescript
class Example extends React.Component {
  private usernameRef =
    React.createRef<HTMLInputElement>();

  render() {
    return (
      <input ref={this.usernameRef} />
    );
  }
}
```

For function components:

```typescript
function Example() {
  const usernameRef =
    React.useRef<HTMLInputElement>(null);

  return (
    <input ref={usernameRef} />
  );
}
```

### **D. Legacy lifecycle methods**

Avoid old lifecycle patterns such as:

- `componentWillMount`
- `componentWillReceiveProps`
- `componentWillUpdate`

For example, instead of deriving state using legacy lifecycle methods, use props directly, state where appropriate, or a carefully designed effect.

```typescript
function UserProfile({ userId }: { userId: string }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUser() {
      const response = await fetch(
        `/api/users/${userId}`,
        { signal: controller.signal }
      );

      if (!response.ok) {
        throw new Error("User request failed");
      }

      const data = await response.json();

      setUser(data);
    }

    void loadUser();

    return () => controller.abort();
  }, [userId]);

  return <div>{user ? "User loaded" : "Loading..."}</div>;
}
```

In a real application, add explicit error state and consider a query library for caching and request lifecycle management.

## **3. React bad practices detected by SonarQube**

The article lists 16 JavaScript rules and one TypeScript-specific rule.

Let's examine the most important ones with practical examples.

### **A. Never mutate this.state directly**

Incorrect:

```typescript
class Counter extends React.Component {
  state = {
    count: 0,
  };

  increment = () => {
    this.state.count++;

    this.setState(this.state);
  };

  render() {
    return (
      <button onClick={this.increment}>
        {this.state.count}
      </button>
    );
  }
}
```

Why is this problematic?

- State is mutated outside React's update mechanism.
- React may not correctly detect the intended update.
- It makes state transitions unpredictable.

Correct:

```typescript
class Counter extends React.Component {
  state = {
    count: 0,
  };

  increment = () => {
    this.setState((previousState) => ({
      count: previousState.count + 1,
    }));
  };

  render() {
    return (
      <button onClick={this.increment}>
        {this.state.count}
      </button>
    );
  }
}
```

### **B. setState should use a callback when referencing previous state**

Incorrect:

```typescript
increment = () => {
  this.setState({
    count: this.state.count + 1,
  });
};
```

Suppose multiple updates are queued before React processes them. Each update may read the same previous state.

Correct:

```typescript
increment = () => {
  this.setState((previousState) => ({
    count: previousState.count + 1,
  }));
};
```

Functional updates ensure that each update calculates from the latest queued state.

The same principle applies to function components.

Incorrect:

```typescript
setCount(count + 1);
```

When the update depends on previous state, prefer:

```typescript
setCount((previousCount) => previousCount + 1);
```

### **C. JSX should not use unknown properties**

Incorrect:

```typescript
function UserCard() {
  return (
    <div class="user-card">
      User details
    </div>
  );
}
```

Correct:

```typescript
function UserCard() {
  return (
    <div className="user-card">
      User details
    </div>
  );
}
```

Other common JSX differences:

| HTML       | React JSX   |
| ---------- | ----------- |
| `class`    | `className` |
| `for`      | `htmlFor`   |
| `tabindex` | `tabIndex`  |
| `readonly` | `readOnly`  |
| `onclick`  | `onClick`   |

### **D. React children should not be passed as a prop**

Incorrect:

```typescript
function Card(props: {
  children: React.ReactNode;
}) {
  return (
    <div>
      {props.children}
    </div>
  );
}

<Card children={<p>Hello</p>} />
```

Prefer the normal JSX composition pattern:

```typescript
function Card({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="card">
      {children}
    </div>
  );
}

<Card>
  <p>Hello</p>
</Card>
```

This is easier to read and follows the conventional React composition model.

### **E. Remove redundant fragments**

Unnecessary:

```typescript
function User() {
  return (
    <>
      <div>Hello</div>
    </>
  );
}
```

Simpler:

```typescript
function User() {
  return <div>Hello</div>;
}
```

Fragments are useful when multiple siblings must be returned without adding a DOM wrapper.

```typescript
function User() {
  return (
    <>
      <h2>User</h2>
      <p>User details</p>
    </>
  );
}
```

### **F. Destructure and name useState symmetrically**

Incorrect:

```typescript
const [user, updateUser] = useState(null);
```

The setter name is not necessarily invalid, but it makes the conventional state relationship less obvious.

Recommended:

```typescript
const [user, setUser] = useState<User | null>(null);
```

Another example:

```typescript
const [isLoading, setIsLoading] = useState(false);
```

The naming convention improves readability and consistency.

### **G. Don't use this inside function components**

Incorrect:

```typescript
function User() {
  const user = this.props.user;

  return <div>{user.name}</div>;
}
```

Function components don't receive props through `this`.

Correct:

```typescript
type UserProps = {
  user: {
    name: string;
  };
};

function User({ user }: UserProps) {
  return <div>{user.name}</div>;
}
```

### **H. Don't combine children and dangerouslySetInnerHTML**

Incorrect:

```typescript
function Article() {
  return (
    <div
      dangerouslySetInnerHTML={{
        __html: "<p>Article content</p>",
      }}
    >
      Extra content
    </div>
  );
}
```

`children` and `dangerouslySetInnerHTML` represent conflicting ways of supplying an element's content.

Correct for ordinary React content:

```typescript
function Article() {
  return (
    <div>
      <p>Article content</p>
      <p>Extra content</p>
    </div>
  );
}
```

If HTML insertion is genuinely required, sanitize untrusted HTML with a maintained sanitizer such as DOMPurify and use a carefully controlled HTML insertion boundary. Never assume that a string is safe simply because it comes from an API.

### **I. Don't define shouldComponentUpdate in PureComponent**

Incorrect:

```typescript
class User extends React.PureComponent {
  shouldComponentUpdate(nextProps: any) {
    return nextProps.name !== this.props.name;
  }

  render() {
    return <div>{this.props.name}</div>;
  }
}
```

`PureComponent` already implements shallow comparison of props and state.

Use either:

```typescript
class User extends React.PureComponent {
  render() {
    return <div>{this.props.name}</div>;
  }
}
```

Or use `Component` if you need a custom `shouldComponentUpdate`.

Remember: shallow comparison does not detect mutations inside nested objects. Immutable updates are important.

### **J. Escape JSX special characters**

Incorrect when literal text is intended:

```typescript
function Example() {
  return <p>5 < 10</p>;
}
```

Correct:

```typescript
function Example() {
  return <p>5 {"<"} 10</p>;
}
```

For example, user-facing text containing special HTML characters should be represented safely in JSX rather than constructing raw HTML strings.

### **K. Use PascalCase for custom components**

Incorrect:

```typescript
function userProfile() {
  return <div>User</div>;
}

function App() {
  return <userProfile />;
}
```

JSX treats lowercase names as HTML/custom elements.

Correct:

```typescript
function UserProfile() {
  return <div>User</div>;
}

function App() {
  return <UserProfile />;
}
```

### **L. Explicit spacing between inline elements**

Potentially confusing:

```typescript
function User() {
  return (
    <p>
      <span>Sudhir</span>
      <span>Developer</span>
    </p>
  );
}
```

Correct:

```typescript
function User() {
  return (
    <p>
      <span>Sudhir</span>{" "}
      <span>Developer</span>
    </p>
  );
}
```

The explicit whitespace ensures the text is separated.

### **M. PropTypes and defaultProps**

For JavaScript projects, PropTypes can provide runtime prop validation.

```javascript
import PropTypes from "prop-types";

function UserCard({ name, age }) {
  return (
    <div>
      {name} - {age}
    </div>
  );
}

UserCard.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.number,
};

UserCard.defaultProps = {
  age: 18,
};
```

In TypeScript projects, use interfaces or type aliases for compile-time checking:

```typescript
type UserCardProps = {
  name: string;
  age?: number;
};

function UserCard({
  name,
  age = 18,
}: UserCardProps) {
  return (
    <div>
      {name} - {age}
    </div>
  );
}
```

A TypeScript type does not replace runtime validation for untrusted external data. Validate API responses at the boundary when necessary.

### **N. React props should be read-only**

This is particularly important in TypeScript.

Incorrect:

```typescript
type UserProps = {
  user: {
    name: string;
  };
};

function UserCard({ user }: UserProps) {
  user.name = "Updated";

  return <div>{user.name}</div>;
}
```

The child component should not mutate data owned by its parent.

Correct:

```typescript
type UserProps = {
  user: Readonly<{
    name: string;
  }>;
};

function UserCard({ user }: UserProps) {
  return <div>{user.name}</div>;
}
```

For nested objects, `Readonly` is shallow. Use nested readonly types or immutable data structures when deep immutability is required.

## **4. React list keys**

SonarQube also detects missing React keys.

Incorrect:

```typescript
function Users({ users }: { users: User[] }) {
  return (
    <ul>
      {users.map((user) => (
        <li>{user.name}</li>
      ))}
    </ul>
  );
}
```

Correct:

```typescript
function Users({ users }: { users: User[] }) {
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          {user.name}
        </li>
      ))}
    </ul>
  );
}
```

Why do keys matter?

React uses keys to identify elements between renders.

Imagine this list:

```plaintext
Before:
A
B
C

After inserting X:
X
A
B
C
```

With stable IDs, React can identify which item was inserted and preserve the correct component identity.

Avoid array indexes as keys when items can be inserted, deleted, reordered, or filtered.

```typescript
// Avoid for dynamic lists
users.map((user, index) => (
  <UserRow key={index} user={user} />
));
```

Prefer:

```typescript
users.map((user) => (
  <UserRow key={user.id} user={user} />
));
```

## **5. React Rules of Hooks**

The article also refers to Sonar's existing React rules.

React Hooks must follow two fundamental rules:

1. Call Hooks at the top level of function components or custom Hooks.
2. Don't call Hooks inside loops, conditions, or nested functions.

Incorrect:

```typescript
function User({ isLoggedIn }: Props) {
  if (isLoggedIn) {
    const [user, setUser] = useState(null);
  }

  return <div>User</div>;
}
```

Correct:

```typescript
function User({ isLoggedIn }: Props) {
  const [user, setUser] = useState(null);

  if (!isLoggedIn) {
    return <div>Please log in</div>;
  }

  return <div>User</div>;
}
```

Another common mistake:

```typescript
function Users({ users }: Props) {
  users.forEach((user) => {
    useEffect(() => {
      console.log(user);
    }, []);
  });

  return null;
}
```

Hooks cannot be called inside loops.

Instead, move the Hook into a child component:

```typescript
function UserItem({ user }: { user: User }) {
  useEffect(() => {
    console.log(user.id);
  }, [user.id]);

  return <li>{user.name}</li>;
}

function Users({ users }: { users: User[] }) {
  return (
    <ul>
      {users.map((user) => (
        <UserItem key={user.id} user={user} />
      ))}
    </ul>
  );
}
```

This also illustrates why component composition is preferable to trying to create Hooks dynamically.

## **6. Accessibility rules in React**

This is one of the most valuable sections of the article.

Accessibility means making an application usable by people with different abilities, including people using:

- Screen readers.
- Keyboard navigation.
- Voice control.
- Magnification.
- Alternative input devices.

SonarQube can identify many common JSX accessibility problems.

However, static analysis cannot prove that an application is fully accessible. Combine it with tools such as axe-core and manual testing.

### **A. Mouse events should have keyboard equivalents**

Incorrect:

```typescript
function Menu() {
  return (
    <div onClick={() => console.log("Opened")}>
      Open menu
    </div>
  );
}
```

A keyboard user cannot interact with this ordinary `div` as a button.

Correct:

```typescript
function Menu() {
  return (
    <button
      type="button"
      onClick={() => console.log("Opened")}
    >
      Open menu
    </button>
  );
}
```

Native buttons already support keyboard activation.

Don't add unnecessary keyboard handlers to native buttons.

### **B. Prefer semantic HTML over ARIA roles**

Incorrect:

```typescript
<div
  role="button"
  tabIndex={0}
  onClick={handleClick}
>
  Submit
</div>
```

Correct:

```typescript
<button type="button" onClick={handleClick}>
  Submit
</button>
```

Why?

A native button already provides:

- Keyboard support.
- Focus behavior.
- Button semantics.
- Accessibility API information.

Using a `div` with `role="button"` means you must implement much more behavior yourself.

### **C. Anchor tags should not be used as buttons**

Incorrect:

```typescript
<a href="#" onClick={handleDelete}>
  Delete
</a>
```

Correct:

```typescript
<button type="button" onClick={handleDelete}>
  Delete
</button>
```

Use anchors for navigation and buttons for actions.

```typescript
<a href="/transactions">
  View transactions
</a>

<button type="button" onClick={handleDelete}>
  Delete transaction
</button>
```

### **D. Images should have alternative text**

Incorrect:

```typescript
<img src="/images/profile.webp" />
```

Correct:

```typescript
<img
  src="/images/profile.webp"
  alt="User profile photograph"
  width={120}
  height={120}
/>
```

For decorative images:

```typescript
<img
  src="/images/decoration.svg"
  alt=""
/>
```

Avoid redundant alt descriptions.

For example, if a screen reader already announces a button's text, the image inside the button may need an empty alt if it adds no additional information.

### **E. Labels must be associated with form controls**

Incorrect:

```typescript
function LoginForm() {
  return (
    <>
      <label>Email</label>
      <input type="email" />
    </>
  );
}
```

Correct:

```typescript
function LoginForm() {
  return (
    <>
      <label htmlFor="email">
        Email
      </label>

      <input
        id="email"
        name="email"
        type="email"
        autoComplete="email"
      />
    </>
  );
}
```

You can also nest the control inside the label:

```typescript
<label>
  Email
  <input
    type="email"
    name="email"
    autoComplete="email"
  />
</label>
```

### **F. ARIA properties must have valid values**

Incorrect:

```typescript
<button aria-expanded="maybe">
  Menu
</button>
```

Correct:

```typescript
<button
  aria-expanded={isOpen}
  aria-controls="menu-content"
  onClick={() => setIsOpen((value) => !value)}
>
  Menu
</button>

{isOpen && (
  <div id="menu-content">
    Menu content
  </div>
)}
```

ARIA Boolean states generally use string values `"true"` and `"false"` in the rendered HTML. React converts Boolean values appropriately for ARIA attributes.

### **G. Don't use aria-hidden on focusable elements**

Incorrect:

```typescript
<button aria-hidden="true">
  Submit
</button>
```

The button can still receive keyboard focus even though it is hidden from the accessibility tree.

Correct: remove the element when it shouldn't exist, or manage its visibility and focus behavior appropriately.

### **H. Avoid positive tabIndex values**

Incorrect:

```typescript
<button tabIndex={5}>
  Submit
</button>
```

Prefer:

```typescript
<button tabIndex={0}>
  Submit
</button>
```

Or, for an element that should not participate in normal sequential keyboard navigation:

```typescript
<div tabIndex={-1}>
  Programmatically focusable content
</div>
```

Native interactive elements normally don't need an explicit `tabIndex={0}`.

### **I. Don't assign interactive roles to non-interactive elements**

Incorrect:

```typescript
<p
  role="button"
  onClick={handleClick}
>
  Click here
</p>
```

Correct:

```typescript
<button onClick={handleClick}>
  Click here
</button>
```

### **J. Use a valid language attribute**

At the root HTML document:

```html
<html lang="en"></html>
```

For a Hindi section within an English document:

```html
<p lang="hi">नमस्ते</p>
```

The language helps assistive technology pronounce content correctly.

### **K. Give iframes a title**

Incorrect:

```typescript
<iframe src="https://example.com/report" />
```

Correct:

```typescript
<iframe
  src="https://example.com/report"
  title="Financial report"
/>
```

### **L. Accessible dialog example**

A modal is a good example of several accessibility requirements working together.

A production dialog should provide:

- An accessible name.
- Keyboard focus management.
- Escape-key behavior where appropriate.
- Focus restoration when closed.
- Background interaction management.

For example, use the native dialog element:

```typescript
import { useRef } from "react";

function ReportDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  function openDialog() {
    dialogRef.current?.showModal();
  }

  function closeDialog() {
    dialogRef.current?.close();
  }

  return (
    <>
      <button onClick={openDialog}>
        Open report
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="report-title"
      >
        <h2 id="report-title">
          Financial report
        </h2>

        <p>Report details</p>

        <button onClick={closeDialog}>
          Close
        </button>
      </dialog>
    </>
  );
}
```

The native dialog provides useful built-in modal behavior. For more complex cases, verify focus restoration and initial focus behavior against your requirements.

## **7. Accessibility rules — quick reference**

| Problem                          | Better approach                   |
| -------------------------------- | --------------------------------- |
| Clickable `div`                  | Native button                     |
| Anchor used for action           | Button                            |
| Image missing alt                | Meaningful alt or `alt=""`        |
| Unassociated label               | `htmlFor` and matching `id`       |
| Invalid ARIA value               | Valid ARIA state                  |
| Focusable `aria-hidden` element  | Correctly manage visibility/focus |
| Positive `tabIndex`              | `0` or `-1`                       |
| Missing iframe title             | Descriptive `title`               |
| Missing document language        | `<html lang="en">`                |
| Non-semantic interactive control | Native semantic element           |
| Mouse-only interaction           | Keyboard-accessible interaction   |

## **8. Set up SonarQube in a React + TypeScript project**

Let's integrate static analysis into a Vite React application.

### **Step 1: Install SonarQube for IDE**

Install the official SonarQube for IDE extension in VS Code.

[SonarQube IDEからServerに接続 | Tech Blog | CRESCO Tech Blog](https://images.openai.com/static-rsc-4/L1PCTHNK2iizv74bZ9z9NZAcUTAM9_l2qBn2YuD1aJdlZYkUujDp61Di_fSeRv3Ha1Qyy3WvSDDyYp_K80q9bM_bqXH673_xWzx3yx3Kd6zmk1bFbn5ylFULzhVE3UCsuMGqmp2FmyqlLPhwjsi-h0DaLiqzsiUsxctuWm6My7M?purpose=inline)

**SonarQube for IDE**

Real-time code quality feedback in your editor.

[Official VS Code documentation](https://docs.sonarsource.com/sonarqube-for-vs-code/?utm_source=chatgpt.com)

It can identify issues while you are writing code instead of waiting for CI.

### **Step 2: Configure project analysis**

For a SonarQube Server or Cloud project, add a `sonar-project.properties` file.

```properties
sonar.projectKey=react-typescript-app
sonar.projectName=React TypeScript App

sonar.sources=src

sonar.tests=src
sonar.test.inclusions=**/*.test.ts,**/*.test.tsx

sonar.exclusions=**/node_modules/**,**/dist/**

sonar.typescript.tsconfigPaths=tsconfig.json
sonar.sourceEncoding=UTF-8
```

This is a starting configuration. The project key, server connection, authentication, and coverage configuration depend on the SonarQube environment and scanner being used.

### **Step 3: Run analysis in CI/CD**

A simplified pipeline:

```plaintext
Developer pushes code
        |
        v
Install dependencies
        |
        v
Run TypeScript checks
        |
        v
Run ESLint
        |
        v
Run unit tests
        |
        v
Generate coverage report
        |
        v
SonarQube analysis
        |
        v
Quality Gate
        |
        +---- Passed ---> Merge
        |
        +---- Failed ---> Fix issues
```

Example commands:

```bash
npm ci

npx tsc --noEmit

npm run lint

npm run test -- --coverage

sonar-scanner
```

The exact test and scanner commands depend on your scripts and installed scanner version.

### **Step 4: Enforce a quality gate**

A Quality Gate defines whether the analysis meets your project's quality criteria.

For example, a team might require:

- No new critical bugs.
- No new blocker vulnerabilities.
- Acceptable coverage on new code.
- No new critical maintainability issues.

Don't blindly fail a build for every historical issue in a legacy project. A better migration strategy is to establish a baseline and enforce stricter rules on new or changed code.

## **9. SonarQube vs ESLint vs TypeScript**

A common senior interview question is whether SonarQube replaces ESLint.

It doesn't.

Each tool has a different responsibility.

| Tool                      | Main responsibility                                   |
| ------------------------- | ----------------------------------------------------- |
| TypeScript                | Static type checking                                  |
| ESLint                    | JavaScript/TypeScript coding rules                    |
| React Hooks ESLint plugin | Rules of Hooks                                        |
| SonarQube                 | Broader code quality, bugs, security, maintainability |
| axe-core                  | Runtime accessibility testing                         |
| Jest/Vitest               | Unit testing                                          |
| Playwright                | Browser and end-to-end testing                        |

A good production setup uses multiple tools together.

Example ESLint configuration:

```javascript
// eslint.config.js

import js from "@eslint/js";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";
import jsxA11y from "eslint-plugin-jsx-a11y";

export default [
  js.configs.recommended,

  ...tseslint.configs.recommended,

  {
    files: ["**/*.{js,jsx,ts,tsx}"],

    plugins: {
      "react-hooks": reactHooks,
      "jsx-a11y": jsxA11y,
    },

    rules: {
      ...reactHooks.configs.recommended.rules,
      ...jsxA11y.configs.recommended.rules,
    },
  },
];
```

This is a starting example; adjust it for your installed ESLint and plugin versions.

## **10. Complete quality strategy for a financial dashboard**

Imagine a financial dashboard containing:

- Login and authentication.
- Transaction tables.
- Charts.
- Payment forms.
- Reports.
- Admin functionality.

A senior developer should establish quality checks at multiple levels.

| Area               | What to validate                 | Tool                           |
| ------------------ | -------------------------------- | ------------------------------ |
| Type safety        | Invalid types, null handling     | TypeScript                     |
| React practices    | Hook usage, component patterns   | ESLint                         |
| Code quality       | Bugs, code smells                | SonarQube                      |
| Accessibility      | Labels, keyboard navigation      | axe-core                       |
| Component behavior | Rendering, events                | Vitest                         |
| Integration        | API interactions                 | Vitest                         |
| E2E                | Login, payments, navigation      | Playwright                     |
| Security           | Vulnerabilities, unsafe patterns | SonarQube and security testing |
| Performance        | LCP, INP, CLS                    | Lighthouse                     |

### **Example CI/CD workflow**

```yaml
name: React Quality Checks

on:
  pull_request:
  push:
    branches:
      - main

jobs:
  quality:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: TypeScript check
        run: npx tsc --noEmit

      - name: ESLint
        run: npm run lint

      - name: Unit tests
        run: npm run test -- --coverage

      - name: Build
        run: npm run build
```

SonarQube analysis can be added as a separate step using the appropriate SonarQube Cloud or Server integration.

For a production pipeline, pin third-party GitHub Actions to reviewed commit SHAs and configure authentication through repository secrets.

## **11. Hands-on React code quality exercises**

These exercises turn the article into practical interview preparation.

**React quality lab**

# **0/12**

**1. Fix deprecated findDOMNode usage**

Replace it with createRef or useRef.

**2. Fix direct state mutation**

Use immutable updates and functional state setters.

**3. Fix missing list keys**

Use stable unique identifiers.

**4. Fix incorrect JSX attributes**

Replace class with className and for with htmlFor.

**5. Fix Rules of Hooks violations**

Move Hooks to the component or custom Hook top level.

**6. Fix unsafe HTML rendering**

Avoid dangerouslySetInnerHTML or sanitize at a controlled boundary.

**7. Fix inaccessible clickable div**

Use a native button.

**8. Fix missing image alternative text**

Provide descriptive alt or an empty decorative alt.

**9. Fix form labels**

Associate labels with inputs.

**10. Fix incorrect ARIA properties**

Use valid roles, states and properties.

**11. Configure SonarQube**

Run analysis on your React TypeScript project.

**12. Add CI quality checks**

Run TypeScript, ESLint, tests and Sonar analysis.

Reset exercises

## **12. Senior React developer interview questions**

**Q1. What is SonarQube?**

A static code analysis platform that identifies bugs, code smells, security issues, and maintainability problems.

**Q2. Does SonarQube execute React code?**

No. Its static analysis examines source code without running the application. Runtime testing is still necessary.

**Q3. What is the difference between a bug and a code smell?**

- Bug: Potentially incorrect behavior.
- Code smell: A maintainability or design problem that may make future defects more likely.

**Q4. Why shouldn't we mutate React state directly?**

React relies on state update mechanisms and identity comparisons. Mutation can cause unpredictable rendering and break assumptions used by memoization.

**Q5. Why are stable keys important?**

They help React preserve the correct component identity when list items are added, removed, or reordered.

**Q6. Why is findDOMNode deprecated?**

Explicit refs provide more predictable DOM access and fit modern React patterns better.

**Q7. Why is using a button instead of a clickable div better?**

A native button provides built-in semantics, keyboard behavior, and accessibility support.

**Q8. Does adding ARIA roles make an application accessible?**

No. Semantic HTML should be preferred. ARIA supplements semantics when necessary but cannot automatically provide keyboard behavior or correct interaction.

**Q9. Can SonarQube detect all accessibility problems?**

No. Static analysis detects many coding patterns, but actual accessibility also depends on rendered behavior, visual presentation, focus management, and assistive technology. Manual testing is necessary.

**Q10. How would you integrate SonarQube into an existing React application?**

1. Establish the baseline.
2. Configure source and test paths.
3. Run initial analysis.
4. Review bugs, vulnerabilities, and code smells.
5. Fix high-priority issues.
6. Configure a Quality Gate.
7. Add analysis to CI/CD.
8. Enforce standards on new code.

**Q11. Does SonarQube replace ESLint?**

No. ESLint provides configurable JavaScript and TypeScript linting, while SonarQube provides broader code quality and security analysis. They complement each other.

**Q12. How would you introduce SonarQube into a large legacy React application?**

I would avoid trying to fix every existing issue immediately. First establish a baseline, prioritize critical defects and security problems, then enforce a Quality Gate on new code. This allows gradual improvement without blocking all development.

## **Final senior-level takeaway**

The biggest lesson from this article is that React code quality is not just about following syntax rules.

A production-ready React application needs four layers:

1. **Correctness:** Hooks, state updates, keys, and component behavior.
2. **Maintainability:** Consistent patterns, clean architecture, and removal of deprecated APIs.
3. **Accessibility:** Semantic HTML, keyboard support, ARIA, and screen-reader compatibility.
4. **Automation:** TypeScript, ESLint, SonarQube, testing, and CI/CD quality gates.

For an interview, remember this statement:

> I use TypeScript for type safety, ESLint for coding standards, SonarQube for broader code quality and security analysis, and automated accessibility and runtime tests to validate the actual application behavior.

Official documentation: [SonarQube Server](https://docs.sonarsource.com/sonarqube-server/?utm_source=chatgpt.com) · [React documentation](https://react.dev/reference/react?utm_source=chatgpt.com) · [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/?utm_source=chatgpt.com).
