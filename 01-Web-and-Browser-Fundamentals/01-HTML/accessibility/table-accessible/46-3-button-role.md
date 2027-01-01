# 3. Button Role

If you must use a div as a button:

```js
<div role="button" tabIndex="0" onClick={handleClick} onKeyDown={handleKeyDown}>
  Save
</div>
```

✅ Better:

```js
<button>Save</button>
```

---
