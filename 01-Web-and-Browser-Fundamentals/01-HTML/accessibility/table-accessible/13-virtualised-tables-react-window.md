# Virtualised Tables (React Window)

If using:

```javascript
react-window
```

or

```javascript
react-virtualized
```

ensure rows expose accessibility roles:

```jsx
<div role="row">
  ...
</div>
```

```jsx
<div role="cell">
  ...
</div>
```

Custom virtualisation often breaks native table semantics if not handled correctly.

***

