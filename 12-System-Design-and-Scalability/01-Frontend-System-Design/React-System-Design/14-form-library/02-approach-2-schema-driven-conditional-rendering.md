## Approach 2: Schema-Driven Conditional Rendering

Preferred for enterprise use.

---

### Schema

```js
const schema = [
  {
    type: "select",
    name: "country",
    label: "Country",
    options: [
      {
        label: "India",
        value: "in",
      },
      {
        label: "USA",
        value: "us",
      },
    ],
  },

  {
    type: "text",
    name: "panCard",
    label: "PAN Card",
    when: (values) => values.country === "in",
  },

  {
    type: "text",
    name: "ssn",
    label: "SSN",
    when: (values) => values.country === "us",
  },
];
```

---

### Renderer

```jsx
function GenericForm({ schema }) {
  const { values } = useForm();

  return (
    <>
      {schema.map((field) => {
        if (field.when && !field.when(values)) {
          return null;
        }

        switch (field.type) {
          case "text":
            return (
              <TextField
                key={field.name}
                name={field.name}
                label={field.label}
              />
            );

          case "select":
            return (
              <SelectField
                key={field.name}
                name={field.name}
                label={field.label}
                options={field.options}
              />
            );

          default:
            return null;
        }
      })}
    </>
  );
}
```

---

### Result

If user picks:

```txt
Country = India
```

PAN Card field shows.

If user picks:

```txt
Country = USA
```

SSN field shows.

---

# 4. Enterprise-Level Extensions

Once we have:

```txt
✅ Async validation
✅ Nested fields
✅ Conditional rendering
```

We can extend it further:

---

## Field Arrays

```js
{
  education: [
    {
      degree: "BE",
      year: 2015,
    },
    {
      degree: "MTech",
      year: 2017,
    },
  ];
}
```

Add/remove entries.

---

## Wizard/Multi-Step Forms

```txt
Step 1: Personal
Step 2: Contact
Step 3: Preferences
Step 4: Payment
```

---

## Schema Validation

Combine with:

```txt
Yup
Zod
Joi
```

Example:

```js
const schema = Yup.object({
  email: Yup.string().required().email(),
});
```

---

## Server-Side Errors

Show global backend errors.

```jsx
setFieldError("email", serverError);
```

---

# Senior React Interview Answer

> I extended the form library with three enterprise-grade capabilities. First, async validation is implemented using debounced API calls, allowing rules like uniqueness checks or coupon validation. Second, nested field support is enabled by using dotted path names such as `user.address.city` and using immutable getter/setter helpers to update deeply nested state. Third, conditional field rendering is handled either directly using the `useForm` hook or through a schema-driven approach where each field defines a `when` predicate that determines its visibility based on form state. Together, these features form the foundation of a reusable enterprise-grade form engine similar to `react-hook-form`, `Formik`, and enterprise ERP frameworks.
