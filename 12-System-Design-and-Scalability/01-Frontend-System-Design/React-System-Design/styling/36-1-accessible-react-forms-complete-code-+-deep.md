# 1. Accessible React Forms — Complete Code + Deep Explanation

Accessible forms are a **must-have** in enterprise React apps.

Poor form accessibility is:

- The #1 accessibility failure
- Legally risky
- Affects users with:
  - Screen readers
  - Keyboard-only devices
  - Motor impairments
  - Cognitive impairments

An accessible form must include:

✅ Proper labels

✅ Descriptive help text

✅ Error announcements

✅ Keyboard support

✅ Focus management

✅ WCAG-compliant contrast

✅ ARIA where needed

Let’s cover all in detail with code.

---

## 1.1 Rule 1 — Every Field Must Have a Label

Never rely on placeholder as label.

Wrong:

```jsx
<input placeholder="Email" />
```

Screen readers may not announce placeholders.

Correct:

```jsx
<label htmlFor="email">
  Email
</label>

<input
  id="email"
  type="email"
/>
```

Or wrap inside label:

```jsx
<label>
  Email
  <input type="email" />
</label>
```

---

## 1.2 Rule 2 — Provide Description When Needed

Use `aria-describedby` for helper text:

```jsx
<label htmlFor="password">
  Password
</label>

<input
  id="password"
  type="password"
  aria-describedby="password-help"
/>

<p id="password-help">
  Must be at least 8 characters
</p>
```

Screen readers announce:

- Label
- Field type
- Help text

Perfect for password rules, hints, and requirements.

---

## 1.3 Rule 3 — Show Errors Accessibly

Errors must be:

✅ Text-based

✅ Announced by screen readers

✅ Linked to input via `aria-describedby`

Example — Accessible Error Field:

```jsx
function EmailField() {
  const [value, setValue] = useState("");

  const [error, setError] = useState("");

  function validate(v) {
    if (!/^\S+@\S+\.\S+$/.test(v)) {
      setError("Enter a valid email");

      return false;
    }

    setError("");
    return true;
  }

  return (
    <div>
      <label htmlFor="email">Email</label>

      <input
        id="email"
        value={value}
        type="email"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "email-error" : undefined}
        onChange={(e) => setValue(e.target.value)}
        onBlur={() => validate(value)}
      />

      {error && (
        <p id="email-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
```

This is fully WCAG 2.2 compliant:

- Error is announced
- Input marked invalid
- Screen readers auto-notify

Used in enterprise design systems like Polaris, Salesforce Lightning, and Fluent UI.

---

## 1.4 Rule 4 — Handle Required Fields Correctly

Correct:

```jsx
<input required aria-required="true" />
```

Do not rely only on asterisks.

Announce visually:

```jsx
<label htmlFor="name">
  Name <span aria-hidden>*</span>
</label>

<span
  className="sr-only"
>
  Required
</span>
```

Reason:

Screen readers may not announce asterisk.

---

## 1.5 Rule 5 — Provide Focus Management on Errors

If the form has errors:

- Move focus to the first error
- Or announce all errors via `aria-live`

Example — Focus first invalid input:

```jsx
useEffect(() => {
  if (errors.email) {
    document.getElementById("email").focus();
  }
}, [errors.email]);
```

Used in enterprise forms like:

- Airbnb signup
- Shopify checkout
- Amazon registration

---

## 1.6 Rule 6 — Use Fieldsets For Grouped Inputs

Wrong:

```jsx
<div>
  <input type="radio" name="plan" value="free" />
  <input type="radio" name="plan" value="pro" />
</div>
```

Screen readers cannot identify the group.

Correct:

```jsx
<fieldset>
  <legend>Select a plan</legend>

  <input type="radio" id="free" name="plan" value="free" />
  <label htmlFor="free">Free</label>

  <input type="radio" id="pro" name="plan" value="pro" />
  <label htmlFor="pro">Pro</label>
</fieldset>
```

Fieldsets + legends improve accessibility drastically.

Used in Salesforce Lightning + Ant Design forms.

---

## 1.7 Rule 7 — Provide Accessible Submit States

Loading state:

```jsx
<button type="submit" disabled={submitting} aria-busy={submitting}>
  {submitting ? "Saving..." : "Save"}
</button>
```

Screen readers announce:

- "Saving, busy"
- Prevents user confusion

---

## 1.8 Rule 8 — Use React Aria / React Hook Form / Formik

React ecosystem includes accessible form libraries:

### React Hook Form + accessible label pattern

```jsx
import { useForm } from "react-hook-form";

function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  return (
    <form onSubmit={handleSubmit((data) => console.log(data))}>
      <label htmlFor="name">Name</label>

      <input
        id="name"
        aria-invalid={Boolean(errors.name)}
        aria-describedby={errors.name ? "name-error" : undefined}
        {...register("name", {
          required: "Name is required",
        })}
      />

      {errors.name && (
        <p id="name-error" role="alert">
          {errors.name.message}
        </p>
      )}

      <button type="submit">Submit</button>
    </form>
  );
}
```

Fully accessible and used in most modern enterprise React apps.

---

## 1.9 Rule 9 — Provide Skip Links + Focus Outline

Skip link:

```jsx
#form
```

Focus outline:

```css
:focus-visible {
  outline: 2px solid #2563eb;
}
```

Never remove focus outlines.

Enterprise apps enforce this via linting.

---

## 1.10 Rule 10 — Use Accessible Compound Components (Radix / Chakra)

Modern React libraries provide accessible primitives.

Example — Radix Compound Form:

```jsx
<Form.Root>
  <Form.Field name="email">
    <Form.Label>Email</Form.Label>

    <Form.Control asChild>
      <input type="email" />
    </Form.Control>

    <Form.Message>Required</Form.Message>
  </Form.Field>
</Form.Root>
```

Handles:

✅ Focus

✅ ARIA attributes

✅ Error messaging

Used in Vercel, Linear, Cal.com.

---

