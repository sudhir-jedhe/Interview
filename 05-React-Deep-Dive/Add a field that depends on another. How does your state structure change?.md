***Add a field that depends on another. How does your state structure change?.md***

When a form field's existence, value, or validation rules depend on another field (e.g., selecting "Country = India" reveals a state dropdown, or selecting "ID Type = PAN" reveals a PAN input field), your state structure should shift from **flat independent state variables** to a **derived/computed state pattern** or a **discriminated union/normalized state object**.

Here is how your state architecture should evolve to handle field dependencies cleanly without introducing state synchronization bugs or unnecessary re-renders.

---

### 1. The Core Architectural Change: Prefer Derived State Over Duplicate State

The most common anti-pattern when introducing dependent fields is storing both the independent field, the dependent field, and the dependent field's *options or visibility status* separately in state, and then trying to keep them in sync using `useEffect`.

#### ❌ The Anti-Pattern: Duplicated / Sync-Heavy State

```tsx
// Anti-Pattern: Trying to keep dependent state in sync with useEffect
const [country, setCountry] = useState('');
const [statesList, setStatesList] = useState([]); // ❌ Unnecessary state
const [selectedState, setSelectedState] = useState('');

useEffect(() => {
  // Danger: Creates extra re-renders, race conditions, and out-of-sync state
  if (country === 'India') {
    setStatesList(['Maharashtra', 'Karnataka', 'Delhi']);
  } else {
    setStatesList([]);
  }
  setSelectedState(''); // Forgetting this leaves stale state behind!
}, [country]);

```

#### ✅ The Redesigned Architecture: Derived State

Do not store values in state if they can be calculated on the fly during rendering. Store only the minimal source of truth, and compute dependent values during the render pass (or memoize with `useMemo` if expensive).

```tsx
// Source of truth (minimal state)
const [country, setCountry] = useState<string>('');
const [selectedState, setSelectedState] = useState<string>('');

// Derived state (No useEffect required!)
const statesList = useMemo(() => {
  if (country === 'India') return ['Maharashtra', 'Karnataka', 'Delhi'];
  if (country === 'USA') return ['California', 'Texas', 'New York'];
  return [];
}, [country]);

const isStateFieldVisible = statesList.length > 0;

```

---

### 2. State Restructuring Patterns for Complex Dependencies

Depending on the nature of the dependency, use one of the following state structures:

---

#### Pattern A: Single Form Object with Reset Handlers

When fields are closely coupled inside a form, combine them into a single object and reset dependent values inside the primary change handler rather than in a `useEffect`.

```tsx
interface FormState {
  paymentMethod: 'CREDIT_CARD' | 'UPI' | 'NET_BANKING' | '';
  // Dependent fields:
  cardNumber: string;
  upiId: string;
  bankName: string;
}

const INITIAL_STATE: FormState = {
  paymentMethod: '',
  cardNumber: '',
  upiId: '',
  bankName: '',
};

export const DependentForm = () => {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);

  // Clean reset logic handled at the interaction boundary
  const handlePaymentMethodChange = (method: FormState['paymentMethod']) => {
    setForm({
      paymentMethod: method,
      // Clear all dependent fields when the parent field changes
      cardNumber: '',
      upiId: '',
      bankName: '',
    });
  };

  return (
    <div>
      <select 
        value={form.paymentMethod} 
        onChange={(e) => handlePaymentMethodChange(e.target.value as any)}
      >
        <option value="">Select Payment Method</option>
        <option value="CREDIT_CARD">Credit Card</option>
        <option value="UPI">UPI</option>
      </select>

      {/* Conditionally rendered dependent fields */}
      {form.paymentMethod === 'CREDIT_CARD' && (
        <input
          type="text"
          placeholder="Card Number"
          value={form.cardNumber}
          onChange={(e) => setForm(prev => ({ ...prev, cardNumber: e.target.value }))}
        />
      )}

      {form.paymentMethod === 'UPI' && (
        <input
          type="text"
          placeholder="UPI ID (e.g. user@upi)"
          value={form.upiId}
          onChange={(e) => setForm(prev => ({ ...prev, upiId: e.target.value }))}
        />
      )}
    </div>
  );
};

```

---

#### Pattern B: TypeScript Discriminated Unions (Strict Type Safety)

If selecting a field fundamentally changes the schema or shape of the remaining form payload, model your state as a **Discriminated Union**. This enforces that invalid field combinations cannot exist in your type system.

```tsx
// State definition enforcing mutually exclusive dependent fields
type IdentityState =
  | { type: 'NONE' }
  | { type: 'PAN'; panNumber: string }
  | { type: 'PASSPORT'; passportNumber: string; expiryDate: string };

export const IdentityVerification = () => {
  const [identity, setIdentity] = useState<IdentityState>({ type: 'NONE' });

  return (
    <div>
      <select
        value={identity.type}
        onChange={(e) => {
          const type = e.target.value as IdentityState['type'];
          if (type === 'PAN') setIdentity({ type: 'PAN', panNumber: '' });
          else if (type === 'PASSPORT') setIdentity({ type: 'PASSPORT', passportNumber: '', expiryDate: '' });
          else setIdentity({ type: 'NONE' });
        }}
      >
        <option value="NONE">Select Govt ID</option>
        <option value="PAN">PAN Card</option>
        <option value="PASSPORT">Passport</option>
      </select>

      {identity.type === 'PAN' && (
        <input
          placeholder="ABCDE1234F"
          value={identity.panNumber}
          onChange={(e) => setIdentity({ ...identity, panNumber: e.target.value.toUpperCase() })}
        />
      )}

      {identity.type === 'PASSPORT' && (
        <>
          <input
            placeholder="Passport Number"
            value={identity.passportNumber}
            onChange={(e) => setIdentity({ ...identity, passportNumber: e.target.value })}
          />
          <input
            type="date"
            value={identity.expiryDate}
            onChange={(e) => setIdentity({ ...identity, expiryDate: e.target.value })}
          />
        </>
      )}
    </div>
  );
};

```

---

### 3. Handling Dependent Validation Rules with Yup / Zod

When fields depend on each other, form validation libraries (like `yup` or `zod`) handle conditionally required fields using `.when()` or `.refine()`.

```typescript
import * as yup from 'yup';

// Dynamic Schema where validation changes based on 'idType'
export const dynamicIdSchema = yup.object().shape({
  idType: yup.string().required('Please select an ID type'),
  
  // Conditionally required field using yup.when
  idNumber: yup.string().when('idType', {
    is: 'PAN',
    then: (schema) =>
      schema
        .required('PAN Card number is required')
        .matches(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, 'Invalid PAN format'),
    otherwise: (schema) =>
      schema.when('idType', {
        is: 'PASSPORT',
        then: (schema) =>
          schema
            .required('Passport number is required')
            .min(8, 'Passport must be at least 8 characters'),
        otherwise: (schema) => schema.notRequired(),
      }),
  }),
});

```

---

### Summary Checklist for Dependent Fields

1. **Eliminate Sync Effects:** Never sync dependent options or fields using `useEffect`. Calculate them directly during render or with `useMemo`.
2. **Clear Stale Values:** When a parent field changes, immediately reset or prune dependent values so hidden inputs don't submit stale data.
3. **Use Discriminated Unions:** Represent mutually exclusive dependent fields using type unions to prevent impossible state combinations.
4. **Decouple Validation:** Use schema conditional validation (`yup.when` / `zod.discriminatedUnion`) so hidden dependent fields do not block form submission with validation errors.

*******************

Your approach is fundamentally correct. This is a strong senior-level React scenario because it tests **state normalization, derived state, dependent-field cleanup, TypeScript modeling, and form validation**.

I would make a few improvements before using this as an interview reference.

# **1. The core principle: Store the source of truth**

Suppose a form has:

- Country
- State
- City

The dependencies are:

```plaintext
Country
   ↓
State
   ↓
City
```

The mistake is storing everything independently and synchronizing it through multiple effects.

For example:

```typescript
const [country, setCountry] = useState("");
const [stateOptions, setStateOptions] = useState([]);
const [cityOptions, setCityOptions] = useState([]);
const [showState, setShowState] = useState(false);
const [showCity, setShowCity] = useState(false);
```

This creates unnecessary state synchronization.

Instead, store the actual user selections and derive everything else.

```typescript
const [form, setForm] = useState({
  country: "",
  state: "",
  city: "",
});

const stateOptions = countryStateMap[form.country] ?? [];

const cityOptions = cityMap[form.state] ?? [];

const showState = stateOptions.length > 0;
const showCity = cityOptions.length > 0;
```

One important distinction: `useMemo` is optional here. Looking up a small object or filtering a small array generally does not require memoization.

# **2. Production example: Country → State → City**

This is a practical implementation suitable for a senior React interview.

```typescript
import { useState } from "react";

const countryStateMap: Record<string, string[]> = {
  India: ["Maharashtra", "Karnataka"],
  USA: ["California", "Texas"],
};

const cityMap: Record<string, string[]> = {
  Maharashtra: ["Pune", "Mumbai"],
  Karnataka: ["Bangalore", "Mysore"],
  California: ["Los Angeles", "San Francisco"],
  Texas: ["Austin", "Dallas"],
};

interface FormState {
  country: string;
  state: string;
  city: string;
}

export default function LocationForm() {
  const [form, setForm] = useState<FormState>({
    country: "",
    state: "",
    city: "",
  });

  const stateOptions = countryStateMap[form.country] ?? [];
  const cityOptions = cityMap[form.state] ?? [];

  const handleCountryChange = (country: string) => {
    setForm({
      country,
      state: "",
      city: "",
    });
  };

  const handleStateChange = (state: string) => {
    setForm((prev) => ({
      ...prev,
      state,
      city: "",
    }));
  };

  const handleCityChange = (city: string) => {
    setForm((prev) => ({
      ...prev,
      city,
    }));
  };

  return (
    <form>
      <select
        value={form.country}
        onChange={(e) => handleCountryChange(e.target.value)}
      >
        <option value="">Select Country</option>
        <option value="India">India</option>
        <option value="USA">USA</option>
      </select>

      {stateOptions.length > 0 && (
        <select
          value={form.state}
          onChange={(e) => handleStateChange(e.target.value)}
        >
          <option value="">Select State</option>
          {stateOptions.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>
      )}

      {cityOptions.length > 0 && (
        <select
          value={form.city}
          onChange={(e) => handleCityChange(e.target.value)}
        >
          <option value="">Select City</option>
          {cityOptions.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      )}

      <pre>{JSON.stringify(form, null, 2)}</pre>
    </form>
  );
}
```

**Why this implementation is better:**

- One source of truth.
- No synchronization effects.
- Changing country clears state and city.
- Changing state clears city.
- Dependent options are derived.
- Hidden fields cannot accidentally retain old selections.

One production consideration: if options come from APIs, handle loading, errors, and stale responses. Use `AbortController` or request identity checks to prevent an older response from overwriting newer options.

# **3. When should you use a discriminated union?**

Your Pattern B is particularly useful when the selected option changes the actual shape of the data.

For example:

```plaintext
Identity Type
    |
    ├── PAN
    │    └── PAN Number
    |
    └── Passport
         ├── Passport Number
         └── Expiry Date
```

A discriminated union prevents invalid combinations.

```typescript
type IdentityState =
  | { type: "NONE" }
  | { type: "PAN"; panNumber: string }
  | {
      type: "PASSPORT";
      passportNumber: string;
      expiryDate: string;
    };
```

The important advantage is TypeScript narrowing:

```typescript
function submitIdentity(identity: IdentityState) {
  if (identity.type === "PAN") {
    console.log(identity.panNumber);
  }

  if (identity.type === "PASSPORT") {
    console.log(identity.passportNumber);
    console.log(identity.expiryDate);
  }
}
```

TypeScript knows which properties are available based on `identity.type`.

**Interview distinction:**

| Situation                       | Recommended approach          |
| ------------------------------- | ----------------------------- |
| Simple dependent dropdowns      | Form object + derived options |
| Fields that must reset together | Change handlers or reducer    |
| Mutually exclusive form schemas | Discriminated unions          |
| Complex multi-step forms        | useReducer or form library    |
| API-driven dependent options    | Async state + cancellation    |

# **4. When should you use useReducer?**

For a form with many dependencies, `useReducer` can be cleaner than multiple state setters.

For example, consider:

```plaintext
Payment Method
      |
      ├── Credit Card → Card Number
      ├── UPI → UPI ID
      └── Net Banking → Bank Name
```

A reducer centralizes the transition rules.

```typescript
type PaymentState = {
  method: "" | "CARD" | "UPI" | "BANK";
  cardNumber: string;
  upiId: string;
  bankName: string;
};

type Action =
  | { type: "CHANGE_METHOD"; method: PaymentState["method"] }
  | { type: "UPDATE_FIELD"; field: keyof PaymentState; value: string };

const initialState: PaymentState = {
  method: "",
  cardNumber: "",
  upiId: "",
  bankName: "",
};

function paymentReducer(
  state: PaymentState,
  action: Action
): PaymentState {
  switch (action.type) {
    case "CHANGE_METHOD":
      return {
        ...initialState,
        method: action.method,
      };

    case "UPDATE_FIELD":
      return {
        ...state,
        [action.field]: action.value,
      };

    default:
      return state;
  }
}
```

Usage:

```typescript
const [form, dispatch] = useReducer(
  paymentReducer,
  initialState
);

dispatch({
  type: "CHANGE_METHOD",
  method: "UPI",
});
```

This centralizes dependent-field reset logic and makes state transitions easier to test.

# **5. Important corrections to your summary**

There are three points worth refining.

**1. Don't say never use useEffect for dependent fields.**

Better statement:

Avoid using effects to synchronize state that can be derived or updated in the same event handler.

Effects are appropriate when synchronizing with external systems, such as fetching dependent dropdown options from an API.

**2. Hidden fields don't always need to be cleared.**

It depends on business requirements.

For example, if a user switches from PAN to Passport and then back to PAN, the application might intentionally preserve the previous PAN input.

The decision should be explicit:

- Clear hidden fields for mutually exclusive payloads.
- Preserve hidden fields when users should be able to switch back without losing work.

**3. Conditional validation must match the payload.**

A hidden field should not accidentally block submission. However, validation libraries and backend APIs should both enforce the correct selected schema.

# **6. Senior React interview follow-up questions**

**Test yourself**

6 of 6 answers revealed

**1. Why should we avoid storing derived state?**

It creates multiple sources of truth and introduces synchronization bugs. Compute values from existing state whenever practical.

Hide answer

**2. What happens if the country changes but the selected city is not reset?**

The form can contain an invalid combination, such as India with a city belonging to California.

Hide answer

**3. When would you choose useReducer over useState?**

When many related fields have complex transitions, reset rules, or conditional dependencies.

Hide answer

**4. Should dependent dropdown options always be stored in React state?**

No. Static options can be derived. API-fetched options need state because they represent asynchronous external data.

Hide answer

**5. What if the user changes the parent field while an API request for child options is running?**

Cancel the previous request with AbortController or use request identity checks so stale responses cannot overwrite current options.

Hide answer

**6. Does changing one property in a form object re-render only the corresponding input?**

No. Updating the parent form state causes its component to render again. Component splitting, memoization, or form libraries can help isolate expensive fields.

Hide answer

## **7. Interview-ready answer**

> When a form field depends on another field, I change the state structure to maintain a single source of truth.
>
> I store actual user selections and derive dependent options, visibility, and other computed values during rendering instead of maintaining redundant state through useEffect.
>
> When the parent field changes, I reset or preserve dependent values according to business requirements.
>
> For simple dependencies, I use a form state object. For complex transitions, I prefer useReducer. When different selections produce fundamentally different data structures, I use TypeScript discriminated unions.
>
> For API-driven dependencies, I also handle loading states, request cancellation, and stale responses.

**Key takeaway:** Store what the user selects, derive what the UI needs, and centralize rules for how dependent fields change.

Below is a **complete React + TypeScript implementation** of a dependent form with:

- Country → State → City dropdowns.
- Dynamic dependent options.
- Automatic clearing of child fields when parent values change.
- Form validation.
- Submit handling.
- `useReducer` for centralized state management.
- No unnecessary `useEffect` synchronization.

## **1. Complete code —&#x20;**`App.tsx`

```typescript

import React, { useReducer } from "react";

// 1. Static dependent dropdown data
const countryStateMap: Record<string, string[]> = {
  India: ["Maharashtra", "Karnataka", "Delhi"],
  USA: ["California", "Texas", "New York"],
  Australia: ["Victoria", "Queensland", "New South Wales"],
};

const stateCityMap: Record<string, string[]> = {
  Maharashtra: ["Pune", "Mumbai", "Nagpur"],
  Karnataka: ["Bangalore", "Mysore"],
  Delhi: ["New Delhi"],
  California: ["Los Angeles", "San Francisco"],
  Texas: ["Austin", "Dallas"],
  "New York": ["New York City", "Buffalo"],
  Victoria: ["Melbourne", "Geelong"],
  Queensland: ["Brisbane", "Gold Coast"],
  "New South Wales": ["Sydney", "Newcastle"],
};

// 2. Form state
interface FormState {
  country: string;
  state: string;
  city: string;
}

const initialState: FormState = {
  country: "",
  state: "",
  city: "",
};

// 3. Reducer actions
type FormAction =
  | { type: "CHANGE_COUNTRY"; payload: string }
  | { type: "CHANGE_STATE"; payload: string }
  | { type: "CHANGE_CITY"; payload: string }
  | { type: "RESET_FORM" };

// 4. Reducer
function formReducer(
  state: FormState,
  action: FormAction
): FormState {
  switch (action.type) {
    case "CHANGE_COUNTRY":
      return {
        country: action.payload,
        state: "",
        city: "",
      };

    case "CHANGE_STATE":
      return {
        ...state,
        state: action.payload,
        city: "",
      };

    case "CHANGE_CITY":
      return {
        ...state,
        city: action.payload,
      };

    case "RESET_FORM":
      return initialState;

    default:
      return state;
  }
}

// 5. Main component
export default function App() {
  const [form, dispatch] = useReducer(
    formReducer,
    initialState
  );

  // 6. Derived options
  const countryOptions = Object.keys(countryStateMap);

  const stateOptions =
    countryStateMap[form.country] ?? [];

  const cityOptions =
    stateCityMap[form.state] ?? [];

  // 7. Form validation
  const isFormValid =
    Boolean(form.country) &&
    Boolean(form.state) &&
    Boolean(form.city);

  // 8. Submit handler
  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!isFormValid) {
      alert("Please complete all fields.");
      return;
    }

    console.log("Submitted form:", form);

    alert(
      `Country: ${form.country}\n` +
      `State: ${form.state}\n` +
      `City: ${form.city}`
    );
  };

  // 9. UI
  return (
    <div style={styles.container}>
      <h2>Dependent Dropdown Form</h2>

      <form onSubmit={handleSubmit}>
        {/* Country */}
        <div style={styles.field}>
          <label>Country</label>

          <select
            value={form.country}
            onChange={(e) =>
              dispatch({
                type: "CHANGE_COUNTRY",
                payload: e.target.value,
              })
            }
          >
            <option value="">Select Country</option>

            {countryOptions.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>

        {/* State */}
        {form.country && (
          <div style={styles.field}>
            <label>State</label>

            <select
              value={form.state}
              onChange={(e) =>
                dispatch({
                  type: "CHANGE_STATE",
                  payload: e.target.value,
                })
              }
            >
              <option value="">Select State</option>

              {stateOptions.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* City */}
        {form.state && (
          <div style={styles.field}>
            <label>City</label>

            <select
              value={form.city}
              onChange={(e) =>
                dispatch({
                  type: "CHANGE_CITY",
                  payload: e.target.value,
                })
              }
            >
              <option value="">Select City</option>

              {cityOptions.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Buttons */}
        <div style={styles.buttons}>
          <button
            type="submit"
            disabled={!isFormValid}
          >
            Submit
          </button>

          <button
            type="button"
            onClick={() => dispatch({ type: "RESET_FORM" })}
          >
            Reset
          </button>
        </div>
      </form>

      {/* Debug output */}
      <h3>Current Form State</h3>

      <pre style={styles.output}>
        {JSON.stringify(form, null, 2)}
      </pre>
    </div>
  );
}

// 10. Basic styling
const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: "450px",
    margin: "40px auto",
    padding: "24px",
    fontFamily: "Arial, sans-serif",
    border: "1px solid #ddd",
    borderRadius: "8px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    marginBottom: "18px",
  },
  buttons: {
    display: "flex",
    gap: "12px",
    marginTop: "20px",
  },
  output: {
    background: "#f3f3f3",
    padding: "12px",
    borderRadius: "6px",
    overflowX: "auto",
  },
};

```

## **2. How the state changes**

**Initial state**

```json
{
  "country": "",
  "state": "",
  "city": ""
}
```

**After selecting India**

```json
{
  "country": "India",
  "state": "",
  "city": ""
}
```

**After selecting Maharashtra**

```json
{
  "country": "India",
  "state": "Maharashtra",
  "city": ""
}
```

**After selecting Pune**

```json
{
  "country": "India",
  "state": "Maharashtra",
  "city": "Pune"
}
```

**If the user changes country to USA**

```json
{
  "country": "USA",
  "state": "",
  "city": ""
}
```

Stale dependent values cleared

## **3. Architecture and data flow**

**Country selection**

**Reducer updates country and clears state + city**

**State options derived from country**

**State selection clears city**

**City options derived from state**

## **4. Important senior-level points**

| Concept               | Implementation                                |
| --------------------- | --------------------------------------------- |
| State management      | `useReducer`                                  |
| Dependent options     | Derived from current state                    |
| Parent changes        | Reducer clears child values                   |
| Conditional rendering | Country/state checks                          |
| Validation            | Derived boolean                               |
| Side effects          | None required for static data                 |
| Re-render             | Component renders after reducer state changes |

**Interview takeaway:** The reducer owns state transitions, while rendering derives the dependent UI. This prevents duplicated state and synchronization bugs.

*Note:* This example uses static dropdown data. If the state and city options come from APIs, introduce loading/error state and request cancellation or stale-response protection.

Yes. Here are **5 real-world examples of dependent fields** that are commonly used in enterprise React applications and senior developer interviews.

I'll use a different example from Country → State → City.

## **1. Employee form – Department → Designation → Manager**

[Teamio: All-in-One HR Software | Payroll, Attendance & Culture Platform](https://images.openai.com/static-rsc-4/4UWaTnQ2IzC2wwQa7KwAKo9ihCHJRk8q8l1DdmsPBl1RgW_469MgAQdx30EfkN8WLl4ZtwCASyJn-OelrIyXRrlDm65jJtcGG5HEY8j3dw7SbsWdRdcXKN2IfjI_2ht7euvedWHqtu0ucm9JhjvWibHQJDHLNORTD5OYHvYYAoQ?purpose=inline)

[teamio.io](https://www.teamio.io/?utm_source=chatgpt.com)

**Scenario:** When HR selects a department, only relevant designations should appear. The manager list should depend on the selected designation or department.

```plaintext
Department
   ├── Engineering
   │      ├── React Developer
   │      ├── Backend Developer
   │      └── Engineering Manager
   │
   └── Finance
          ├── Accountant
          └── Finance Manager
```

State structure:

```typescript
const [form, setForm] = useState({
  department: "",
  designation: "",
  manager: "",
});

const handleDepartmentChange = (department: string) => {
  setForm({
    department,
    designation: "",
    manager: "",
  });
};
```

**Interview concept:** Resetting dependent fields and deriving dropdown options.

## **2. E-commerce – Category → Subcategory → Product**

[product detail page filtering by ilker Kurtuldu on Dribbble](https://images.openai.com/static-rsc-4/XvK1ThAnwJ1s9Uf6__CdZOQ2PhSW1lJeAOOQ8DnptVPsj1UzcW3Ig2wqufs5v1zQbPNRyivwS7hSvpN-IUyxQamxMdbUMZ14k0V5GL6ewr2Oyp9LiFU8f0ftxha1eIct7quNtiYmWgwBzB6oth9ASAxxAkiBtsW_o4A1Z3Gp2R4?purpose=inline)

[dribbble.com](https://dribbble.com/shots/20095915-product-detail-page-filtering?utm_source=chatgpt.com)

**Scenario:** Selecting Electronics displays Mobiles, Laptops, and Accessories. Selecting Mobiles displays available products.

```plaintext
Category
   ├── Electronics
   │      ├── Mobiles
   │      │      ├── iPhone
   │      │      └── Samsung
   │      └── Laptops
   │
   └── Clothing
          ├── Men
          └── Women
```

```typescript
const categoryMap: Record<string, string[]> = {
  Electronics: ["Mobiles", "Laptops"],
  Clothing: ["Men", "Women"],
};

const [form, setForm] = useState({
  category: "",
  subcategory: "",
});

const subcategories =
  categoryMap[form.category] ?? [];

const handleCategoryChange = (category: string) => {
  setForm({
    category,
    subcategory: "",
  });
};
```

**Interview concept:** Dynamic filtering and derived state.

## **3. Insurance application – Policy Type → Coverage → Premium**

[PolicyMe vs PolicyAdvisor 2026: Top Life Insurance Providers | Wealth Awesome](https://images.openai.com/static-rsc-4/ujEgXMYcah2C2e3ZXWGC-kfZg2J7iVouwaVRjMWcys7sQ39Y40YI3NOkgvgcZALLcgb6rL1fomIJ6wE7_kg6OkhzhJoxiQhGEuYX-0H8MXmndYmoQZRCvKGoIle8s07zhyy-irezPnj3veVk3PObMI8FMTY2AxvlzYWk1plCXb4?purpose=inline)

[wealthawesome.com](https://wealthawesome.com/policyme-vs-policyadvisor?utm_source=chatgpt.com)

**Scenario:** Selecting a policy determines available coverage options. The premium is calculated based on selected coverage and other business inputs.

```plaintext
Policy Type
   ├── Health Insurance
   │      ├── Individual
   │      └── Family
   │
   └── Vehicle Insurance
          ├── Third Party
          └── Comprehensive
```

```typescript
const [form, setForm] = useState({
  policyType: "",
  coverage: "",
});

const coverageMap: Record<string, string[]> = {
  Health: ["Individual", "Family"],
  Vehicle: ["Third Party", "Comprehensive"],
};

const coverageOptions =
  coverageMap[form.policyType] ?? [];
```

The premium can be derived:

```typescript
const premium =
  form.policyType === "Health" &&
  form.coverage === "Family"
    ? 12000
    : form.policyType === "Vehicle" &&
      form.coverage === "Comprehensive"
    ? 8000
    : 0;
```

**Interview concept:** Derived calculations versus storing calculated values in state. Real premium calculations should use validated business rules, usually from a trusted backend.

## **4. Banking application – Account Type → Transaction Type → Beneficiary**

[¿Cómo hacer una transferencia a Terceros? – Centro de Ayuda Empresas](https://images.openai.com/static-rsc-4/RGck7UjPU6NtoC827dVLx9pXl0y8PhSaUfJqJHA5tGcjHhjIGSqIPibBDBaqfaV_qfxRhrzDUkHxdKMoINzeUl19tLm5Lj2qR6CenIliALV-sHWC_-TjtlJZJCw7_LpBq1hlLKsi0xfS3Pld17egCbwYNrAQjStq_ShtCwcJmsM?purpose=inline)

[ayudaempresas.bancoguayaquil.com](https://ayudaempresas.bancoguayaquil.com/hc/es/articles/42466485402900--C%C3%B3mo-hacer-una-transferencia-a-Terceros?utm_source=chatgpt.com)

**Scenario:** Selecting an account determines which transaction types are allowed. Some transaction types require beneficiary details.

```plaintext
Account Type
   ├── Savings
   │      ├── NEFT
   │      ├── IMPS
   │      └── UPI
   │
   └── Current
          ├── NEFT
          └── RTGS
```

```typescript
const [form, setForm] = useState({
  accountType: "",
  transactionType: "",
  beneficiary: "",
});

const transactionMap: Record<string, string[]> = {
  Savings: ["NEFT", "IMPS", "UPI"],
  Current: ["NEFT", "RTGS"],
};

const transactionOptions =
  transactionMap[form.accountType] ?? [];

const showBeneficiary =
  ["NEFT", "IMPS", "RTGS"].includes(
    form.transactionType
  );
```

**Interview concept:** Conditional rendering, conditional validation, and business-rule enforcement.

## **5. Loan application – Employment Type → Employer Details → Income**

[Apply for DBS Cashline | DBS Singapore](https://images.openai.com/static-rsc-4/GqqhslUnWU8lNIxIeU5HNMv9BSUj52umz1ch5R_VkxV-qg0QMpjXiacL4veKXyeR7qvOlLEvDeESp9U-uB64TJlQe4WW8kRU6hb2coPgN3qDOC7F9b9OZCRcTBj9NCv7u_AEi5-JhNtp6Ipk8O4A3s8SyacGiYsekYY5_mU8BXg?purpose=inline)

[dbs.com.sg](https://www.dbs.com.sg/personal/support/loans-application-new-cashline.html?utm_source=chatgpt.com)

**Scenario:** Selecting employment type changes the fields displayed.

```plaintext
Employment Type
   ├── Salaried
   │      ├── Company Name
   │      ├── Monthly Salary
   │      └── Work Experience
   │
   └── Self Employed
          ├── Business Name
          ├── Annual Income
          └── Business Experience
```

Here, a discriminated union is especially useful.

```typescript
type EmploymentForm =
  | {
      employmentType: "SALARIED";
      companyName: string;
      monthlySalary: number;
    }
  | {
      employmentType: "SELF_EMPLOYED";
      businessName: string;
      annualIncome: number;
    }
  | {
      employmentType: "";
    };
```

**Interview concept:** TypeScript discriminated unions and mutually exclusive form structures.

## **Which state-management approach fits each example?**

| Example               | Recommended approach                |
| --------------------- | ----------------------------------- |
| Employee form         | useReducer                          |
| E-commerce filters    | useState + derived state            |
| Insurance application | useReducer + derived calculations   |
| Banking application   | useReducer + conditional validation |
| Loan application      | Discriminated union + useReducer    |

## **Senior React interview challenge**

Try this scenario:

**You are building a loan application form.**

1. User selects employment type.
2. Salaried users see company name and monthly salary.
3. Self-employed users see business name and annual income.
4. Changing employment type should clear the previous employment-specific fields.
5. Validation rules should change dynamically.
6. On submission, only the selected employment type's fields should be sent to the API.

This scenario tests state modeling, reducers, TypeScript, conditional rendering, validation, and API payload construction together.

I can provide the complete React + TypeScript implementation of this loan application scenario next.

Here is a complete **React + TypeScript Loan Application Form** using `useReducer` and discriminated unions.

It supports:

- Salaried and self-employed applicants.
- Conditional fields.
- Dynamic validation.
- Clearing old fields when employment type changes.
- Different API payload structures.
- Form submission and reset.

## **1. Complete code —&#x20;**`App.tsx`

```typescript

import React, { useReducer, useState } from "react";

// -------------------------------------
// 1. TypeScript form models
// -------------------------------------

type EmploymentType =
  | ""
  | "SALARIED"
  | "SELF_EMPLOYED";

type LoanFormState =
  | {
      employmentType: "";
    }
  | {
      employmentType: "SALARIED";
      companyName: string;
      monthlySalary: string;
      workExperience: string;
    }
  | {
      employmentType: "SELF_EMPLOYED";
      businessName: string;
      annualIncome: string;
      businessExperience: string;
    };

// -------------------------------------
// 2. Initial state
// -------------------------------------

const initialState: LoanFormState = {
  employmentType: "",
};

// -------------------------------------
// 3. Actions
// -------------------------------------

type FormAction =
  | {
      type: "CHANGE_EMPLOYMENT";
      payload: EmploymentType;
    }
  | {
      type: "UPDATE_SALARIED_FIELD";
      field:
        | "companyName"
        | "monthlySalary"
        | "workExperience";
      value: string;
    }
  | {
      type: "UPDATE_SELF_EMPLOYED_FIELD";
      field:
        | "businessName"
        | "annualIncome"
        | "businessExperience";
      value: string;
    }
  | {
      type: "RESET";
    };

// -------------------------------------
// 4. Reducer
// -------------------------------------

function loanFormReducer(
  state: LoanFormState,
  action: FormAction
): LoanFormState {
  switch (action.type) {
    case "CHANGE_EMPLOYMENT":

      if (action.payload === "SALARIED") {
        return {
          employmentType: "SALARIED",
          companyName: "",
          monthlySalary: "",
          workExperience: "",
        };
      }

      if (action.payload === "SELF_EMPLOYED") {
        return {
          employmentType: "SELF_EMPLOYED",
          businessName: "",
          annualIncome: "",
          businessExperience: "",
        };
      }

      return initialState;

    case "UPDATE_SALARIED_FIELD":

      if (state.employmentType !== "SALARIED") {
        return state;
      }

      return {
        ...state,
        [action.field]: action.value,
      };

    case "UPDATE_SELF_EMPLOYED_FIELD":

      if (state.employmentType !== "SELF_EMPLOYED") {
        return state;
      }

      return {
        ...state,
        [action.field]: action.value,
      };

    case "RESET":
      return initialState;

    default:
      return state;
  }
}

// -------------------------------------
// 5. Main component
// -------------------------------------

export default function App() {
  const [form, dispatch] = useReducer(
    loanFormReducer,
    initialState
  );

  const [errors, setErrors] = useState<
    Record<string, string>
  >({});

  const [submittedPayload, setSubmittedPayload] =
    useState<LoanFormState | null>(null);

  // -------------------------------------
  // 6. Dynamic validation
  // -------------------------------------

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!form.employmentType) {
      newErrors.employmentType =
        "Please select employment type.";
    }

    if (form.employmentType === "SALARIED") {
      if (!form.companyName.trim()) {
        newErrors.companyName =
          "Company name is required.";
      }

      if (
        !form.monthlySalary ||
        Number(form.monthlySalary) <= 0 ||
        !Number.isFinite(Number(form.monthlySalary))
      ) {
        newErrors.monthlySalary =
          "Enter a valid monthly salary.";
      }

      if (
        !form.workExperience ||
        Number(form.workExperience) < 0 ||
        !Number.isFinite(Number(form.workExperience))
      ) {
        newErrors.workExperience =
          "Enter valid work experience.";
      }
    }

    if (form.employmentType === "SELF_EMPLOYED") {
      if (!form.businessName.trim()) {
        newErrors.businessName =
          "Business name is required.";
      }

      if (
        !form.annualIncome ||
        Number(form.annualIncome) <= 0 ||
        !Number.isFinite(Number(form.annualIncome))
      ) {
        newErrors.annualIncome =
          "Enter a valid annual income.";
      }

      if (
        !form.businessExperience ||
        Number(form.businessExperience) < 0 ||
        !Number.isFinite(Number(form.businessExperience))
      ) {
        newErrors.businessExperience =
          "Enter valid business experience.";
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // -------------------------------------
  // 7. Employment type change
  // -------------------------------------

  const handleEmploymentChange = (
    value: EmploymentType
  ) => {
    dispatch({
      type: "CHANGE_EMPLOYMENT",
      payload: value,
    });

    setErrors({});
    setSubmittedPayload(null);
  };

  // -------------------------------------
  // 8. Form submission
  // -------------------------------------

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!validateForm()) {
      setSubmittedPayload(null);
      return;
    }

    // Only the selected employment schema is submitted.
    const payload: LoanFormState = { ...form };

    console.log("Loan application payload:", payload);

    setSubmittedPayload(payload);
  };

  // -------------------------------------
  // 9. Reset form
  // -------------------------------------

  const handleReset = () => {
    dispatch({ type: "RESET" });
    setErrors({});
    setSubmittedPayload(null);
  };

  // -------------------------------------
  // 10. UI
  // -------------------------------------

  return (
    <div style={styles.container}>
      <h2>Loan Application Form</h2>

      <form onSubmit={handleSubmit} noValidate>

        {/* Employment Type */}
        <div style={styles.field}>
          <label>Employment Type</label>

          <select
            value={form.employmentType}
            onChange={(e) =>
              handleEmploymentChange(
                e.target.value as EmploymentType
              )
            }
          >
            <option value="">Select Employment Type</option>
            <option value="SALARIED">Salaried</option>
            <option value="SELF_EMPLOYED">
              Self Employed
            </option>
          </select>

          {errors.employmentType && (
            <span style={styles.error}>
              {errors.employmentType}
            </span>
          )}
        </div>

        {/* Salaried Fields */}
        {form.employmentType === "SALARIED" && (
          <>
            <h3>Salaried Employee Details</h3>

            <div style={styles.field}>
              <label>Company Name</label>

              <input
                type="text"
                value={form.companyName}
                onChange={(e) => {
                  dispatch({
                    type: "UPDATE_SALARIED_FIELD",
                    field: "companyName",
                    value: e.target.value,
                  });
                }}
                placeholder="Enter company name"
              />

              {errors.companyName && (
                <span style={styles.error}>
                  {errors.companyName}
                </span>
              )}
            </div>

            <div style={styles.field}>
              <label>Monthly Salary</label>

              <input
                type="number"
                min="0"
                value={form.monthlySalary}
                onChange={(e) => {
                  dispatch({
                    type: "UPDATE_SALARIED_FIELD",
                    field: "monthlySalary",
                    value: e.target.value,
                  });
                }}
                placeholder="Enter monthly salary"
              />

              {errors.monthlySalary && (
                <span style={styles.error}>
                  {errors.monthlySalary}
                </span>
              )}
            </div>

            <div style={styles.field}>
              <label>Work Experience (Years)</label>

              <input
                type="number"
                min="0"
                value={form.workExperience}
                onChange={(e) => {
                  dispatch({
                    type: "UPDATE_SALARIED_FIELD",
                    field: "workExperience",
                    value: e.target.value,
                  });
                }}
                placeholder="Enter work experience"
              />

              {errors.workExperience && (
                <span style={styles.error}>
                  {errors.workExperience}
                </span>
              )}
            </div>
          </>
        )}

        {/* Self Employed Fields */}
        {form.employmentType === "SELF_EMPLOYED" && (
          <>
            <h3>Self Employed Details</h3>

            <div style={styles.field}>
              <label>Business Name</label>

              <input
                type="text"
                value={form.businessName}
                onChange={(e) => {
                  dispatch({
                    type: "UPDATE_SELF_EMPLOYED_FIELD",
                    field: "businessName",
                    value: e.target.value,
                  });
                }}
                placeholder="Enter business name"
              />

              {errors.businessName && (
                <span style={styles.error}>
                  {errors.businessName}
                </span>
              )}
            </div>

            <div style={styles.field}>
              <label>Annual Income</label>

              <input
                type="number"
                min="0"
                value={form.annualIncome}
                onChange={(e) => {
                  dispatch({
                    type: "UPDATE_SELF_EMPLOYED_FIELD",
                    field: "annualIncome",
                    value: e.target.value,
                  });
                }}
                placeholder="Enter annual income"
              />

              {errors.annualIncome && (
                <span style={styles.error}>
                  {errors.annualIncome}
                </span>
              )}
            </div>

            <div style={styles.field}>
              <label>Business Experience (Years)</label>

              <input
                type="number"
                min="0"
                value={form.businessExperience}
                onChange={(e) => {
                  dispatch({
                    type: "UPDATE_SELF_EMPLOYED_FIELD",
                    field: "businessExperience",
                    value: e.target.value,
                  });
                }}
                placeholder="Enter business experience"
              />

              {errors.businessExperience && (
                <span style={styles.error}>
                  {errors.businessExperience}
                </span>
              )}
            </div>
          </>
        )}

        {/* Actions */}
        <div style={styles.buttons}>
          <button type="submit">
            Submit Application
          </button>

          <button
            type="button"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      </form>

      {/* Submitted payload */}
      {submittedPayload && (
        <div style={styles.success}>
          <h3>Application Submitted Successfully</h3>

          <pre>
            {JSON.stringify(
              submittedPayload,
              null,
              2
            )}
          </pre>
        </div>
      )}

      {/* Current state for learning/debugging */}
      <h3>Current Form State</h3>

      <pre style={styles.output}>
        {JSON.stringify(form, null, 2)}
      </pre>
    </div>
  );
}

// -------------------------------------
// 11. Styles
// -------------------------------------

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: "520px",
    margin: "40px auto",
    padding: "24px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    fontFamily: "Arial, sans-serif",
  },

  field: {
    display: "flex",
    flexDirection: "column",
    gap: "7px",
    marginBottom: "18px",
  },

  buttons: {
    display: "flex",
    gap: "12px",
    marginTop: "20px",
  },

  error: {
    color: "#d32f2f",
    fontSize: "13px",
  },

  success: {
    marginTop: "24px",
    padding: "16px",
    background: "#e8f5e9",
    borderRadius: "6px",
  },

  output: {
    padding: "12px",
    background: "#f3f3f3",
    borderRadius: "6px",
    overflowX: "auto",
  },
};

```

## **2. How the form state changes**

**Step 1 — Initial state**

```json
{ "employmentType": "" }
```

**Step 2 — Select Salaried**

```json
{
  "employmentType": "SALARIED",
  "companyName": "",
  "monthlySalary": "",
  "workExperience": ""
}
```

**Step 3 — Fill salaried details**

```json
{
  "employmentType": "SALARIED",
  "companyName": "ABC Technologies",
  "monthlySalary": "80000",
  "workExperience": "5"
}
```

**Step 4 — Change to Self Employed**

```json
{
  "employmentType": "SELF_EMPLOYED",
  "businessName": "",
  "annualIncome": "",
  "businessExperience": ""
}
```

Old salaried fields removed

## **3. Why useReducer + discriminated union?**

| Feature               | Benefit                                             |
| --------------------- | --------------------------------------------------- |
| `useReducer`          | Centralizes state transitions                       |
| Discriminated union   | Prevents invalid field combinations at compile time |
| Conditional rendering | Displays only relevant fields                       |
| Dynamic validation    | Validates only the selected employment type         |
| Payload construction  | Sends only relevant fields                          |
| Reset action          | Resets the entire form consistently                 |

## **4. Important senior-level improvement**

The code above performs client-side validation. In production, also:

1. Validate the payload on the backend.
2. Use a schema validation library such as Zod for larger forms.
3. Handle API loading, success, and error states.
4. Prevent duplicate submissions.
5. Use appropriate numeric bounds and business validation.

**Interview question:** What happens if the user switches from Salaried to Self Employed and then switches back to Salaried?

In this implementation, the old salaried values are cleared. This is intentional because the reducer creates a fresh state for each employment type. If the business requirement is to preserve values when switching back, the state model should be changed to retain both sections while submitting only the active section.
