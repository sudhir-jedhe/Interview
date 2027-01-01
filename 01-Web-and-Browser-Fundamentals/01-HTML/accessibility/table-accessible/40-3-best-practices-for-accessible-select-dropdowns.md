# 3. Best Practices for Accessible Select Dropdowns

## ✅ Always Provide a Label

### Good

```js
<label htmlFor="country">
  Country
</label>

<select id="country">
  <option>
    India
  </option>

  <option>
    UK
  </option>
</select>
```

### Bad

```js
<select>
```

Screen readers won't know what the dropdown represents.

---

## ✅ Use `optgroup` for Large Lists

```js
<select>
  <optgroup label="Frontend">
    <option>React</option>
    <option>Angular</option>
  </optgroup>

  <optgroup label="Backend">
    <option>Node.js</option>
    <option>Java</option>
  </optgroup>
</select>
```

### Screen Reader

```text
Frontend group
React
Angular

Backend group
Node.js
Java
```

---

## ✅ Include a Placeholder Option

```js
<select>
  <option value="">Select Country</option>

  <option value="in">India</option>

  <option value="uk">United Kingdom</option>
</select>
```

---

## ✅ Indicate Required Fields

```js
<label htmlFor="country">
  Country
</label>

<select
  id="country"
  required
  aria-required="true"
>
  ...
</select>
```

---

## ✅ Connect Error Messages

```js
<label htmlFor="country">
  Country
</label>

<select
  id="country"
  aria-describedby="country-error"
>
  ...
</select>

<span id="country-error">
  Please select a country
</span>
```

Screen readers read the error automatically.

---

## ✅ Use Native `<select>` When Possible

Prefer:

```js
<select>
```

over custom dropdowns.

Native selects already provide:

✅ Keyboard support

✅ Mobile support

✅ Screen reader support

✅ Focus management

---

## Keyboard Support Checklist

Users should be able to:

```text
TAB      -> focus dropdown
SPACE    -> open
ENTER    -> select
ARROW UP -> previous option
ARROW DOWN -> next option
ESC      -> close
```

Native `<select>` supports this automatically.

---
