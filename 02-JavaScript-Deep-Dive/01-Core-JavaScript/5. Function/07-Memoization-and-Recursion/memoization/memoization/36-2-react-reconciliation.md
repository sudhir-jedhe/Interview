# **2. React Reconciliation**

Reconciliation is the process React uses to determine how the previous React element tree differs from the next React element tree.

React uses the result to determine what changes need to be committed to the host environment, such as the browser DOM.

### **Example**

Initial UI:

```javascript
function App() {
  return (
    <div>
      <h1>Hello</h1>
      <p>Welcome</p>
    </div>
  );
}
```

Updated UI:

```javascript
function App() {
  return (
    <div>
      <h1>Hello React</h1>
      <p>Welcome</p>
    </div>
  );
}
```

React compares the old and new element descriptions.

**Previous React tree**

**div**

h1: "Hello"

p: "Welcome"

**Reconciliation**

**Next React tree**

**div**

h1: "Hello React" – changed

p: "Welcome" – unchanged

Only the necessary text update is committed

## **2.1 Important reconciliation rules**

### **Rule 1: Different element types**

Previous:

```javascript
<div>
  Hello
</div>
```

Next:

```javascript
<span>
  Hello
</span>
```

React treats these as different element types.

It generally replaces the old host element with the new one. Relevant component state and DOM state associated with the replaced subtree are not preserved.

### **Rule 2: Same element type**

Previous:

```javascript
<div className="old">
  Hello
</div>
```

Next:

```javascript
<div className="new">
  Hello
</div>
```

React can reuse the existing DOM element and update the changed attribute.

### **Rule 3: Component type changes**

Previous:

```javascript
<UserProfile />
```

Next:

```javascript
<AdminProfile />
```

These are different component types.

React replaces the component subtree, and its component state is reset.

### **Rule 4: Keys in lists**

Consider:

```javascript
function UserList({ users }) {
  return users.map(user => (
    <UserCard key={user.id} user={user} />
  ));
}
```

Keys help React match children between renders.

For example:

Previous:

```plaintext
A
B
C
```

Next:

```plaintext
C
A
B
```

With stable keys, React can identify that the same logical items have moved.

Without stable keys, React may associate component state with the wrong list items or perform unnecessary work.

**Important:** Keys are not just performance hints. They help React preserve the correct identity of list items.

Avoid array indexes as keys when items can be reordered, inserted, or deleted.

## **2.2 Why keys are important: Real-world example**

Imagine a shopping cart:

```javascript
const products = [
  { id: 101, name: "Laptop" },
  { id: 102, name: "Phone" },
  { id: 103, name: "Tablet" }
];
```

Incorrect:

```javascript
products.map((product, index) => (
  <ProductCard key={index} product={product} />
));
```

If the first product is removed, React may reuse the component previously associated with another product.

If each card has local state, such as an expanded description or input value, that state may appear attached to the wrong product.

Correct:

```javascript
products.map(product => (
  <ProductCard key={product.id} product={product} />
));
```

