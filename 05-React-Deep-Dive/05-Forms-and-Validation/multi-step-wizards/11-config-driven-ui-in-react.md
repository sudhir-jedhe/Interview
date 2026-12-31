Got it! You mean **Configuration-Driven UI (Config-Driven UI) in React**, not Google Drive UI.

## **1. What is Config-Driven UI in React?**

Config-Driven UI is an approach where the UI is generated dynamically based on a configuration object (usually JSON), instead of hardcoding every component in JSX.

In simple words:

- **Traditional UI:** Write JSX for every field, button, table, and form.
- **Config-Driven UI:** Define the UI structure and properties in JSON, and React renders components based on that configuration.

## **2. Real-world example**

Imagine a dynamic employee registration form.

Instead of writing each input manually, define the form in JSON.

### **Step 1: Create the configuration**

```javascript
const formConfig = [
  {
    type: "text",
    name: "firstName",
    label: "First Name",
    placeholder: "Enter first name",
    required: true
  },
  {
    type: "email",
    name: "email",
    label: "Email",
    placeholder: "Enter email",
    required: true
  },
  {
    type: "select",
    name: "department",
    label: "Department",
    options: [
      { label: "IT", value: "IT" },
      { label: "HR", value: "HR" },
      { label: "Finance", value: "Finance" }
    ]
  },
  {
    type: "checkbox",
    name: "active",
    label: "Active Employee"
  }
];
```

### **Step 2: Create a reusable dynamic renderer**

```javascript
function DynamicForm({ config, values, onChange }) {
  return (
    <form>
      {config.map((field) => (
        <div key={field.name}>
          <label>{field.label}</label>

          {field.type === "select" ? (
            <select
              value={values[field.name] ?? ""}
              onChange={(e) =>
                onChange(field.name, e.target.value)
              }
            >
              <option value="">Select</option>

              {field.options.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                >
                  {option.label}
                </option>
              ))}
            </select>
          ) : field.type === "checkbox" ? (
            <input
              type="checkbox"
              checked={values[field.name] ?? false}
              onChange={(e) =>
                onChange(field.name, e.target.checked)
              }
            />
          ) : (
            <input
              type={field.type}
              name={field.name}
              placeholder={field.placeholder}
              required={field.required}
              value={values[field.name] ?? ""}
              onChange={(e) =>
                onChange(field.name, e.target.value)
              }
            />
          )}
        </div>
      ))}
    </form>
  );
}
```

### **Step 3: Use it in the parent component**

```javascript
import { useState } from "react";

function EmployeeForm() {
  const [values, setValues] = useState({});

  const handleChange = (name, value) => {
    setValues((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(values);
  };

  return (
    <>
      <h2>Employee Registration</h2>

      <DynamicForm
        config={formConfig}
        values={values}
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>Submit</button>
    </>
  );
}
```

## **3. How does it work?**

**JSON Configuration**

Field type, label, validation, options

**Dynamic Component Renderer**

Maps configuration to React components

**Rendered UI**

Input, Select, Checkbox, Button

**User Interaction**

State updates and form submission

## **4. Real-world applications**

| Application       | Config-driven use case                  |
| ----------------- | --------------------------------------- |
| Banking           | Customer onboarding forms               |
| Insurance         | Policy creation forms                   |
| E-commerce        | Dynamic product filters                 |
| Admin dashboard   | Dynamic tables and menus                |
| Wealth management | Investment and financial planning forms |
| CRM               | Custom customer registration forms      |

## **5. Senior React interview questions**

1. What is config-driven UI, and why would you use it?
2. How do you render different components based on JSON configuration?
3. How do you handle conditional fields?
4. How do you implement dependent dropdowns?
5. How do you handle dynamic validation?
6. How do you manage nested form configurations?
7. How do you handle API-driven configuration?
8. How do you prevent unnecessary re-renders?
9. How do you handle permissions and role-based UI?
10. How would you design a reusable config-driven form engine?

**Senior-level point:** Keep configuration separate from rendering logic. Use a component registry rather than a large chain of `if/else` statements as the application grows. Validate external configuration and never execute arbitrary JavaScript supplied through JSON.

I can next build a **complete senior-level config-driven form engine in React** with conditional rendering, dependent dropdowns, validation, reusable components, and API-driven JSON configuration.

# **10 Senior React Interview Questions: Config-Driven UI**

These questions are especially relevant when building enterprise applications such as banking portals, insurance platforms, wealth-management systems, and admin dashboards.

## **1. What is config-driven UI, and why would you use it?**

<details><summary>Show Answer</summary>


Config-driven UI is a design pattern in which the UI is generated dynamically using configuration data, usually JSON, rather than hardcoding every component in JSX.

The configuration defines:

- Component type
- Label and placeholder
- Validation rules
- Visibility conditions
- Field dependencies
- Permissions
- Default values

**Traditional approach:**

```javascript
function EmployeeForm() {
  return (
    <>
      <input placeholder="Employee Name" />
      <input placeholder="Email" />
      <select>
        <option>IT</option>
        <option>HR</option>
      </select>
    </>
  );
}
```

**Config-driven approach:**

```javascript
const config = [
  {
    type: "text",
    name: "employeeName",
    label: "Employee Name"
  },
  {
    type: "email",
    name: "email",
    label: "Email"
  },
  {
    type: "select",
    name: "department",
    label: "Department",
    options: ["IT", "HR"]
  }
];
```

**Why use it?**

1. Reusability: Same renderer can generate multiple forms.
2. Maintainability: Change configuration without rewriting components.
3. Scalability: Easily add new fields and sections.
4. Flexibility: Support API-driven forms.
5. Consistency: Standardized UI and validation.

**Real-world scenario:**

In an insurance application, different insurance products require different customer information. Instead of creating separate React forms for every insurance product, we can generate the forms from product-specific JSON configurations.


</details>

## **2. How do you render different components based on JSON configuration?**

<details><summary>Show Answer</summary>


I would create a component registry that maps configuration types to reusable React components.

This avoids writing a large number of `if/else` conditions or switch statements inside the main renderer.


</details>

### **Step 1: Define configuration**

```javascript
const fields = [
  {
    type: "text",
    name: "firstName",
    label: "First Name"
  },
  {
    type: "select",
    name: "country",
    label: "Country",
    options: ["India", "USA"]
  },
  {
    type: "checkbox",
    name: "isActive",
    label: "Active"
  }
];
```

### **Step 2: Create reusable components**

```javascript
function TextField(props) {
  return <input {...props} />;
}

function SelectField({ options, ...props }) {
  return (
    <select {...props}>
      <option value="">Select</option>

      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}

function CheckboxField(props) {
  return <input type="checkbox" {...props} />;
}
```

### **Step 3: Create component registry**

```javascript
const componentRegistry = {
  text: TextField,
  select: SelectField,
  checkbox: CheckboxField
};
```

### **Step 4: Dynamic renderer**

```javascript
function DynamicRenderer({ fields, values, onChange }) {
  return (
    <>
      {fields.map((field) => {
        const Component = componentRegistry[field.type];

        if (!Component) {
          return null;
        }

        return (
          <div key={field.name}>
            <label>{field.label}</label>

            <Component
              options={field.options}
              value={values[field.name] ?? ""}
              onChange={(e) =>
                onChange(field.name, e.target.value)
              }
            />
          </div>
        );
      })}
    </>
  );
}
```

**Senior-level point:** Use a component registry to make the renderer extensible. Adding a new component type should not require modifying the entire rendering engine.

For production, handle checkbox values as booleans, support custom event adapters, and display a configuration error for unknown component types rather than silently hiding them.

## **3. How do you handle conditional fields?**

<details><summary>Show Answer</summary>


Conditional fields are displayed based on another field's value or a business rule.

For example, if the user selects `India` as the country, display the State dropdown. If the user selects `USA`, display the State/Province field with different options.


</details>

### **Configuration**

```javascript
const fields = [
  {
    type: "select",
    name: "country",
    label: "Country",
    options: ["India", "USA"]
  },
  {
    type: "select",
    name: "state",
    label: "State",
    visibleWhen: {
      field: "country",
      operator: "equals",
      value: "India"
    },
    options: ["Maharashtra", "Gujarat", "Karnataka"]
  }
];
```

### **Visibility evaluator**

```javascript
function evaluateCondition(condition, values) {
  if (!condition) return true;

  const actualValue = values[condition.field];

  switch (condition.operator) {
    case "equals":
      return actualValue === condition.value;

    case "notEquals":
      return actualValue !== condition.value;

    case "includes":
      return Array.isArray(actualValue) &&
        actualValue.includes(condition.value);

    default:
      return false;
  }
}
```

### **Rendering**

```javascript
{fields.map((field) => {
  if (!evaluateCondition(field.visibleWhen, values)) {
    return null;
  }

  return (
    <FieldRenderer
      key={field.name}
      field={field}
    />
  );
})}
```

**Real-world scenario:**

In a loan application:

- If employment type is `Salaried`, show monthly salary and employer name.
- If employment type is `Self-employed`, show business name and annual turnover.

**Senior-level consideration:**

What happens when a field becomes hidden after the user has entered a value?

You should define a clear policy:

- Preserve the hidden value.
- Clear the hidden value.
- Exclude it from submission.

The correct choice depends on business requirements and data privacy rules.

## **4. How do you implement dependent dropdowns?**

<details><summary>Show Answer</summary>


Dependent dropdowns are dropdowns in which the options of one field depend on the selected value of another field.

Example:

\- Country → State → City.


</details>

### **Configuration**

```javascript
const config = {
  country: {
    type: "select",
    options: ["India", "USA"]
  },

  state: {
    type: "select",
    dependsOn: "country",
    options: {
      India: ["Maharashtra", "Gujarat"],
      USA: ["California", "Texas"]
    }
  },

  city: {
    type: "select",
    dependsOn: "state",
    options: {
      Maharashtra: ["Pune", "Mumbai"],
      Gujarat: ["Ahmedabad", "Surat"],
      California: ["Los Angeles", "San Francisco"],
      Texas: ["Austin", "Dallas"]
    }
  }
};
```

### **React implementation**

```javascript
import { useState } from "react";

function LocationForm() {
  const [values, setValues] = useState({
    country: "",
    state: "",
    city: ""
  });

  const handleCountryChange = (country) => {
    setValues({
      country,
      state: "",
      city: ""
    });
  };

  const handleStateChange = (state) => {
    setValues((prev) => ({
      ...prev,
      state,
      city: ""
    }));
  };

  const states = config.state.options[values.country] || [];

  const cities = config.city.options[values.state] || [];

  return (
    <>
      <select
        value={values.country}
        onChange={(e) => handleCountryChange(e.target.value)}
      >
        <option value="">Select Country</option>
        {config.country.options.map((country) => (
          <option key={country} value={country}>
            {country}
          </option>
        ))}
      </select>

      <select
        value={values.state}
        disabled={!values.country}
        onChange={(e) => handleStateChange(e.target.value)}
      >
        <option value="">Select State</option>
        {states.map((state) => (
          <option key={state} value={state}>
            {state}
          </option>
        ))}
      </select>

      <select
        value={values.city}
        disabled={!values.state}
        onChange={(e) =>
          setValues((prev) => ({
            ...prev,
            city: e.target.value
          }))
        }
      >
        <option value="">Select City</option>
        {cities.map((city) => (
          <option key={city} value={city}>
            {city}
          </option>
        ))}
      </select>
    </>
  );
}
```

**Senior-level considerations:**

- Reset child dropdown values when parent values change.
- Disable dependent fields until their parent is selected.
- Handle API loading and error states.
- Cancel outdated API requests.
- Handle large dropdown datasets using server-side search.

For example, changing the country from India to USA must clear the previously selected Maharashtra and Pune values.

## **5. How do you handle dynamic validation?**

<details><summary>Show Answer</summary>


Dynamic validation means validation rules are generated from configuration rather than being hardcoded inside each component.


</details>

### **Configuration**

```javascript
const formConfig = [
  {
    name: "name",
    type: "text",
    label: "Name",
    validation: {
      required: true,
      minLength: 3
    }
  },
  {
    name: "email",
    type: "email",
    label: "Email",
    validation: {
      required: true,
      pattern: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$"
    }
  },
  {
    name: "age",
    type: "number",
    label: "Age",
    validation: {
      required: true,
      min: 18,
      max: 60
    }
  }
];
```

### **Validation engine**

```javascript
function validateField(field, value) {
  const rules = field.validation || {};

  if (
    rules.required &&
    (value === undefined || value === null || value === "")
  ) {
    return `${field.label} is required`;
  }

  if (value === undefined || value === null || value === "") {
    return "";
  }

  if (rules.minLength && value.length < rules.minLength) {
    return `Minimum ${rules.minLength} characters required`;
  }

  if (rules.min !== undefined && Number(value) < rules.min) {
    return `Minimum value is ${rules.min}`;
  }

  if (rules.max !== undefined && Number(value) > rules.max) {
    return `Maximum value is ${rules.max}`;
  }

  if (rules.pattern && !new RegExp(rules.pattern).test(value)) {
    return "Invalid format";
  }

  return "";
}
```

### **Validate the complete form**

```javascript
function validateForm(fields, values) {
  const errors = {};

  fields.forEach((field) => {
    const error = validateField(field, values[field.name]);

    if (error) {
      errors[field.name] = error;
    }
  });

  return errors;
}
```

**Real-world scenario:**

In a banking application:

- Savings account: minimum balance validation.
- Current account: business registration validation.
- Fixed deposit: tenure and interest-rate validation.

The validation rules can change depending on the selected product.

**Senior-level point:** For complex forms, use libraries such as React Hook Form with Zod or Yup. Keep client-side validation and backend validation aligned. Client-side validation alone is not a security boundary.

## **6. How do you manage nested form configurations?**

<details><summary>Show Answer</summary>


Nested configurations are useful when forms contain sections, groups, and repeating fields.

Example: Employee registration with personal details, address, and employment details.


</details>

### **Nested configuration**

```javascript
const formConfig = [
  {
    type: "section",
    title: "Personal Details",
    fields: [
      {
        type: "text",
        name: "firstName",
        label: "First Name"
      },
      {
        type: "email",
        name: "email",
        label: "Email"
      }
    ]
  },
  {
    type: "section",
    title: "Address Details",
    fields: [
      {
        type: "text",
        name: "address.city",
        label: "City"
      },
      {
        type: "text",
        name: "address.zipCode",
        label: "Zip Code"
      }
    ]
  }
];
```

### **Recursive renderer**

```javascript
function FormRenderer({ config }) {
  return config.map((item) => {
    if (item.type === "section") {
      return (
        <section key={item.title}>
          <h3>{item.title}</h3>

          <FormRenderer config={item.fields} />
        </section>
      );
    }

    return (
      <div key={item.name}>
        <label>{item.label}</label>
        <input type={item.type} />
      </div>
    );
  });
}
```

**Real-world scenario:**

A wealth-management application might have:

- Personal Information
- Investment Details
- Financial Goals
- Risk Assessment
- Tax Information
- Beneficiary Details

Each section can have its own nested configuration.

**Senior-level considerations:**

- Support recursive sections.
- Support nested object values.
- Support dynamic arrays such as multiple beneficiaries.
- Use stable IDs for repeated fields.
- Avoid overly deep configuration structures.
- Consider schema validation for the configuration itself.

## **7. How do you handle API-driven configuration?**

<details><summary>Show Answer</summary>


In API-driven UI, the backend sends the UI configuration, and the React application renders the components dynamically.

This is especially useful when different customers, products, or user roles need different forms.


</details>

### **Example API response**

```json
{
  "formId": "customer-registration",
  "version": 1,
  "fields": [
    {
      "type": "text",
      "name": "customerName",
      "label": "Customer Name",
      "required": true
    },
    {
      "type": "email",
      "name": "email",
      "label": "Email",
      "required": true
    }
  ]
}
```

### **React implementation**

```javascript
import { useEffect, useState } from "react";

function DynamicForm() {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchConfig() {
      try {
        const response = await fetch("/api/form-config", {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error("Failed to load configuration");
        }

        const data = await response.json();

        setConfig(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchConfig();

    return () => controller.abort();
  }, []);

  if (loading) return <p>Loading form...</p>;
  if (error) return <p>{error}</p>;
  if (!config) return <p>No configuration available</p>;

  return <FormRenderer config={config.fields} />;
}
```

**Senior-level considerations:**

1. Validate API configuration before rendering.
2. Handle loading, empty, and error states.
3. Version configurations to support backward compatibility.
4. Cache configuration when appropriate.
5. Use feature flags for gradual rollout.
6. Never execute JavaScript received from the API.
7. Keep sensitive business rules enforced by the backend.

## **8. How do you prevent unnecessary re-renders?**

<details><summary>Show Answer</summary>


In config-driven applications, unnecessary rendering can happen when configuration objects, callback functions, or derived values are recreated on every render.

I would optimize using:

- `React.memo`
- `useMemo`
- `useCallback`
- Stable keys
- State isolation
- Component-level subscriptions where appropriate


</details>

### **Example**

**Without optimization:**

```javascript
function Parent() {
  const [count, setCount] = useState(0);

  const config = [
    { name: "firstName", type: "text" }
  ];

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        {count}
      </button>

      <DynamicForm config={config} />
    </>
  );
}
```

Here, a new configuration array is created every time the parent renders.

**Optimized version:**

```javascript
import { memo, useMemo, useState } from "react";

const DynamicForm = memo(function DynamicForm({ config }) {
  console.log("DynamicForm rendered");

  return config.map((field) => (
    <input key={field.name} type={field.type} />
  ));
});

function Parent() {
  const [count, setCount] = useState(0);

  const config = useMemo(
    () => [
      { name: "firstName", type: "text" }
    ],
    []
  );

  return (
    <>
      <button onClick={() => setCount((prev) => prev + 1)}>
        {count}
      </button>

      <DynamicForm config={config} />
    </>
  );
}
```

Now the config reference remains stable, allowing `React.memo` to skip unnecessary rendering when its props are unchanged.

**Senior-level point:** Don't blindly use memoization everywhere. First identify performance bottlenecks using React DevTools Profiler. For very large forms, consider splitting fields into independently subscribed components rather than passing the entire form state to every field.

## **9. How do you handle permissions and role-based UI?**

<details><summary>Show Answer</summary>


Role-based UI means displaying or hiding components depending on the permissions assigned to the logged-in user.

For example:

- Admin: Can create, edit, and delete.
- Manager: Can view and approve.
- Employee: Can view their own information.


</details>

### **Configuration**

```javascript
const config = [
  {
    type: "button",
    name: "createUser",
    label: "Create User",
    permissions: ["ADMIN"]
  },
  {
    type: "button",
    name: "approveLoan",
    label: "Approve Loan",
    permissions: ["ADMIN", "MANAGER"]
  },
  {
    type: "button",
    name: "viewProfile",
    label: "View Profile",
    permissions: ["ADMIN", "MANAGER", "EMPLOYEE"]
  }
];
```

### **Permission evaluator**

```javascript
function hasPermission(field, userPermissions) {
  if (!field.permissions) return true;

  return field.permissions.some((permission) =>
    userPermissions.includes(permission)
  );
}
```

### **Dynamic rendering**

```javascript
function ActionRenderer({ config, userPermissions }) {
  return config
    .filter((field) => hasPermission(field, userPermissions))
    .map((field) => (
      <button key={field.name}>
        {field.label}
      </button>
    ));
}
```

**Real-world scenario:**

In a banking portal:

- Relationship Manager can view customer investment details.
- Compliance Officer can review KYC information.
- Administrator can manage user permissions.

**Important security point:**

Hiding a button in React does not provide security. A user can modify frontend code or call an API directly.

Always enforce authorization on the backend for every protected operation and resource.

## **10. How would you design a reusable config-driven form engine?**

<details><summary>Show Answer</summary>


For a large enterprise application, I would separate the form engine into independent layers instead of putting everything into a single component.


</details>

### **Proposed architecture**

**Configuration Layer**

JSON schema, field definitions, conditions, permissions

**Configuration Parser**

Schema validation, defaults, normalization

**Renderer**

Component registry, recursive rendering

**Form Engine**

State, validation, dependencies

**Reusable UI Components**

Input, Select, Checkbox, DatePicker, Table, Button

**API / Backend Integration**

Load configuration, submit values, server validation

### **Suggested folder structure**

```plaintext
src/
 ├── config/
 │    └── formSchema.js
 │
 ├── engine/
 │    ├── ConfigParser.js
 │    ├── FormRenderer.jsx
 │    ├── ValidationEngine.js
 │    ├── ConditionEngine.js
 │    └── PermissionEngine.js
 │
 ├── components/
 │    ├── TextField.jsx
 │    ├── SelectField.jsx
 │    ├── CheckboxField.jsx
 │    ├── DateField.jsx
 │    └── Section.jsx
 │
 ├── hooks/
 │    ├── useFormEngine.js
 │    └── useFieldDependencies.js
 │
 ├── services/
 │    └── formService.js
 │
 └── App.jsx
```

### **My implementation strategy**

I would build the engine in these stages:

1. Create a standard JSON schema for all supported field types.
2. Build a component registry.
3. Build a dynamic renderer.
4. Implement centralized form state management.
5. Add conditional rendering.
6. Add dependent dropdowns.
7. Implement dynamic validation.
8. Add nested sections and repeating fields.
9. Integrate API-driven configuration.
10. Add role-based permissions, performance optimization, and automated tests.

### **Important senior-level design decisions**

| Concern           | Recommended approach                      |
| ----------------- | ----------------------------------------- |
| Configuration     | Versioned JSON schema                     |
| Rendering         | Component registry                        |
| State management  | React Hook Form or custom Hook            |
| Validation        | Zod or Yup                                |
| Conditional logic | Declarative condition evaluator           |
| Dependencies      | Dependency graph                          |
| Permissions       | Backend-enforced RBAC                     |
| API integration   | Service layer                             |
| Performance       | Memoization and field-level subscriptions |
| Testing           | Unit, integration, and schema tests       |

## **Final interview scenario**

**Interviewer asks:**

"You are building a banking application. There are 20 different account-opening forms. Each form has different fields, validations, dependent dropdowns, and permissions. How would you design it?"

**Strong answer:**

"I would implement a reusable configuration-driven form engine. The backend would provide a versioned JSON configuration based on the selected banking product and user permissions. On the frontend, I would validate the configuration and use a component registry to dynamically render reusable form components.

I would maintain form state centrally, use a condition engine for conditional fields, and a dependency mechanism for dependent dropdowns. For validation, I would use a schema-based approach with React Hook Form and Zod. I would also handle API loading states, cancellation, error handling, and configuration versioning.

For performance, I would use field-level subscriptions and memoization where profiling indicates a need. Finally, I would enforce all security and authorization rules on the backend rather than relying only on frontend visibility."

## **Test your senior-level understanding**

**Interview practice**

0/4 answered

**1. The backend sends a new field type called currency. What should you change?**

Rewrite the entire form renderer

Register a reusable CurrencyField component

Add a separate page for that field

**2. A user changes Country from India to USA. What should happen to State and City?**

Keep their old values

Reset dependent values and load relevant options

Hide the entire form

**3. An employee cannot see the Delete button. Is the record protected?**

Yes, because React hides the button

No, the backend must authorize the delete request

Yes, if React.memo is used

**4. A large form renders slowly. What should you do first?**

Add useMemo to every component

Measure with React Profiler and identify bottlenecks

Move everything into one component

Submit answers

# **Complete senior-level config-driven form engine in React**

We'll build an enterprise-style form engine that can render different forms from JSON configuration, without hardcoding individual forms.

The example will be a **bank customer onboarding form** with:

- Dynamic fields generated from JSON.
- Reusable text, email, number, select, checkbox, and date components.
- Conditional fields based on user selections.
- Dependent Country → State → City dropdowns.
- Dynamic validation using Zod.
- API-driven configuration loading.
- Form submission and server error handling.
- Nested form sections.
- Role-based field visibility.
- Loading, error, and configuration validation states.

## **1. Architecture**

**Backend JSON configuration**

Fields, rules, conditions, options, permissions

**Configuration loader and validator**

Fetch, validate, normalize, version

**Form renderer**

Registry and nested sections

**Form engine**

State, validation, dependencies

**Reusable field components**

Text, Select, Checkbox, Date, Number

**API submission**

Server validation and persistence

## **2. Project structure**

Project created

## **3. Download the complete React project**

**config-driven-form-engine.zip**

13 project files · Vite + React

Download complete React project

## **4. Run the project**

Extract the ZIP and open the project folder in VS Code.

Run:

```bash
npm install
npm run dev
```

Open the local URL shown in your terminal, usually:

```plaintext
http://localhost:5173
```

To create a production build:

```bash
npm run build
```

## **5. Important files to understand**

| File                      | Responsibility                              |
| ------------------------- | ------------------------------------------- |
| `customerOnboarding.json` | Form configuration                          |
| `FormRenderer.jsx`        | Dynamic form rendering                      |
| `FieldRenderer.jsx`       | Reusable component registry                 |
| `validation.js`           | Dynamic Zod validation                      |
| `config.js`               | Configuration validation and conditions     |
| `formApi.js`              | Configuration, dropdown and submission APIs |
| `App.jsx`                 | Application initialization and API loading  |

## **6. How to test the features**

Try these scenarios in the running application:

1. Select **Salaried** → Employer Name appears.
2. Select **Self-employed** → Business Name appears.
3. Select **Student** → Student ID appears.
4. Select **India** → Indian states load.
5. Select **Maharashtra** → Pune and Mumbai load.
6. Change the country → dependent selections are reset.
7. Submit without required fields → validation errors appear.
8. Enter invalid email or age → validation rejects the values.
9. Submit valid information → application reference is displayed.

## **7. Production considerations**

This is a runnable starter project with mocked API responses. Before using it in a real enterprise application:

- Replace mock APIs with authenticated backend endpoints.
- Enforce permissions and validation on the backend.
- Add formal JSON Schema validation and configuration version compatibility.
- Add cross-field and asynchronous validation.
- Add automated tests and accessibility support.
- Define whether hidden field values should be preserved, cleared, or excluded from submission.

**My recommendation for interview preparation:** Understand `FormRenderer.jsx`, `FieldRenderer.jsx`, `validation.js`, and `formApi.js` particularly well. Together, they demonstrate the core architecture and design decisions expected in a senior React config-driven UI implementation.
