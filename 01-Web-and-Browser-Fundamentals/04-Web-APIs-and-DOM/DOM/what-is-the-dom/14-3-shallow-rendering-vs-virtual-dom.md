# 3. Shallow Rendering vs Virtual DOM

Many developers confuse these.

***

## Virtual DOM

### Purpose

```text
Improve UI Rendering Performance
```

### Used By

```text
React Runtime
```

### How It Works

```text
State Change
      ↓
Virtual DOM
      ↓
Diffing
      ↓
Real DOM Update
```

Example:

```jsx
const [count,
       setCount] =
  useState(0);
```

React internally updates the Virtual DOM.

***

## Shallow Rendering

### Purpose

```text
Unit Testing
```

### Used By

```text
React Tests
```

### How It Works

Render only:

```text
Current Component
```

without rendering children.

***

### Example

```jsx
function UserCard() {
  return (
    <div>
      <Avatar />
      <UserInfo />
    </div>
  );
}
```

### Shallow Render

```jsx
const renderer =
  new ShallowRenderer();

renderer.render(
  <UserCard />
);
```

Only:

```jsx
<div>
  <Avatar />
  <UserInfo />
</div>
```

is tested.

The child components are not actually rendered.

***

