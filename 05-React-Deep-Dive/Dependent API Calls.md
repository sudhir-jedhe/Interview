# **Dependent API Calls in React JS**

Dependent API calls are API requests where **the second API requires data returned by the first API**.

This is a common senior React interview scenario.

## **1. Real-world scenario**

Imagine an employee management application with three dropdowns:

1. Select a country.
2. Based on the country, load states.
3. Based on the state, load cities.

[Three-level Dependent Dropdowns -          Filament Examples](https://images.openai.com/static-rsc-4/makp8VR7pVX6Rk8Gn_QH6RzuWsRYm-rPez60IHJG6le4giVmFpMInopr5vX0g79BAObALxGdDhW5ObIT3Er0DTabrjboU6q3VSse3jgQU3NovIVo58OLCe6zSQaVv_hXAhk4PUlxX5PJg2Z48Ec6tA5hr3ru39IEJUUo9vor6nI?purpose=inline)

[filamentexamples.com](https://filamentexamples.com/project/three-level-dependent-dropdowns?utm_source=chatgpt.com)

API flow:

**API 1: Get Countries**

`GET /api/countries`

**API 2: Get States**

`GET /api/states?countryId=10`

**API 3: Get Cities**

`GET /api/cities?stateId=101`

Each API depends on the previous selection or response.

## **2. React implementation using useEffect**

```javascript
import React, { useEffect, useState } from "react";

function LocationDropdown() {
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [countryId, setCountryId] = useState("");
  const [stateId, setStateId] = useState("");

  // API 1: Load countries on initial render
  useEffect(() => {
    async function fetchCountries() {
      const response = await fetch("/api/countries");
      const data = await response.json();
      setCountries(data);
    }

    fetchCountries();
  }, []);

  // API 2: Load states when country changes
  useEffect(() => {
    if (!countryId) {
      setStates([]);
      setCities([]);
      setStateId("");
      return;
    }

    async function fetchStates() {
      const response = await fetch(
        `/api/states?countryId=${countryId}`
      );

      const data = await response.json();

      setStates(data);
    }

    fetchStates();
  }, [countryId]);

  // API 3: Load cities when state changes
  useEffect(() => {
    if (!stateId) {
      setCities([]);
      return;
    }

    async function fetchCities() {
      const response = await fetch(
        `/api/cities?stateId=${stateId}`
      );

      const data = await response.json();

      setCities(data);
    }

    fetchCities();
  }, [stateId]);

  return (
    <div>
      <select
        value={countryId}
        onChange={e => {
          setCountryId(e.target.value);
          setStateId("");
          setCities([]);
        }}
      >
        <option value="">Select Country</option>

        {countries.map(country => (
          <option key={country.id} value={country.id}>
            {country.name}
          </option>
        ))}
      </select>

      <select
        value={stateId}
        onChange={e => setStateId(e.target.value)}
        disabled={!countryId}
      >
        <option value="">Select State</option>

        {states.map(state => (
          <option key={state.id} value={state.id}>
            {state.name}
          </option>
        ))}
      </select>

      <select disabled={!stateId}>
        <option value="">Select City</option>

        {cities.map(city => (
          <option key={city.id} value={city.id}>
            {city.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default LocationDropdown;
```

## **3. Alternative: Sequential API calls using async/await**

Sometimes the second API depends directly on the first API response, without user interaction.

Example: Load a user, then their orders, then order details.

```javascript
async function fetchUserData() {
  try {
    // API 1
    const userResponse = await fetch("/api/user/101");
    if (!userResponse.ok) throw new Error("User API failed");

    const user = await userResponse.json();

    // API 2 depends on user.id
    const ordersResponse = await fetch(
      `/api/orders?userId=${user.id}`
    );
    if (!ordersResponse.ok) throw new Error("Orders API failed");

    const orders = await ordersResponse.json();

    // API 3 depends on order IDs
    const details = await Promise.all(
      orders.map(async order => {
        const response = await fetch(
          `/api/orders/${order.id}/details`
        );

        if (!response.ok) {
          throw new Error(`Order ${order.id} failed`);
        }

        return response.json();
      })
    );

    return { user, orders, details };
  } catch (error) {
    console.error(error);
    throw error;
  }
}
```

Here, `await` ensures that each dependent step waits for the previous result.

## **4. Important interview comparison**

| Approach                     | When to use                                          |
| ---------------------------- | ---------------------------------------------------- |
| `useEffect`                  | API calls triggered by state changes                 |
| `async/await`                | Sequential dependent requests                        |
| `Promise.all()`              | Independent requests that can run together           |
| `Promise.allSettled()`       | Independent requests where every outcome matters     |
| React Query / TanStack Query | Server-state fetching, caching and dependent queries |

## **5. Senior-level interview questions**

**Q1. What if the user changes the country quickly?**

An older API response could arrive after a newer one and overwrite the latest states. Use `AbortController` or request identifiers to prevent stale responses.

**Q2. What if API 2 fails?**

Handle its error independently, show an error message, and prevent the user from selecting invalid dependent data.

**Q3. Can we call three dependent APIs using Promise.all?**

Not when each API needs the previous API's response. Use sequential `await`. Use `Promise.all` for independent requests.

**Q4. How do you avoid unnecessary API calls?**

- Check whether the selected ID exists.
- Cache previously fetched results.
- Debounce search-based requests.
- Avoid duplicate requests.
- Use a data-fetching library when appropriate.

## **6. Interview practice**

Which scenario would you like to implement next?

Country → State → City dropdowns

User → Orders → Order Details

Category → Products → Product Details

Three independent APIs followed by one dependent API

Handling race conditions and stale API responses

Practice this scenario

# **Senior React Interview Scenario: Country → State → City Dependent API Calls**

## **1. Real-world requirement**

You are developing a registration form for an international banking application.

The user must select:

1. Country
2. State or province based on the selected country
3. City based on the selected state

The backend provides three APIs:

| API       | Endpoint                               | Dependency |
| --------- | -------------------------------------- | ---------- |
| Countries | `GET /api/countries`                   | None       |
| States    | `GET /api/countries/:countryId/states` | Country ID |
| Cities    | `GET /api/states/:stateId/cities`      | State ID   |

### **Expected behavior**

- Load countries when the component mounts.
- Load states when a country is selected.
- Load cities when a state is selected.
- Reset state and city when the country changes.
- Reset city when the state changes.
- Display independent loading and error messages.
- Cancel previous requests when selections change.
- Prevent outdated responses from overwriting newer data.
- Handle empty API responses.
- Disable dependent dropdowns until their parent selection is available.

## **2. API request flow**

**Countries API**

`GET /api/countries`

Independent request

**States API**

`GET /api/countries/IN/states`

Depends on country

**Cities API**

`GET /api/states/MH/cities`

Depends on state

## **3. Complete React implementation**

We'll use:

- `useState` for dropdown values and API data.
- `useEffect` for dependent API calls.
- `AbortController` to cancel obsolete requests.
- `async/await` for API handling.
- `finally` to clean up loading state.
- A reusable API function to avoid duplicate code.

### `LocationForm.jsx`

```javascript
import React, { useEffect, useState } from "react";

// Reusable API function
async function fetchList(url, signal) {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(
      `Request failed: ${response.status} ${response.statusText}`
    );
  }

  // Handle APIs that return HTTP 204
  if (response.status === 204) {
    return [];
  }

  const data = await response.json();

  // Handle an empty response
  if (data == null) {
    return [];
  }

  // Support either an array or { items: [] }
  const items = Array.isArray(data) ? data : data.items;

  if (!Array.isArray(items)) {
    throw new Error("Invalid API response format");
  }

  return items;
}

function LocationForm() {
  // Dropdown data
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  // Selected values
  const [countryId, setCountryId] = useState("");
  const [stateId, setStateId] = useState("");
  const [cityId, setCityId] = useState("");

  // Independent loading states
  const [loadingCountries, setLoadingCountries] = useState(false);
  const [loadingStates, setLoadingStates] = useState(false);
  const [loadingCities, setLoadingCities] = useState(false);

  // Independent error states
  const [countryError, setCountryError] = useState("");
  const [stateError, setStateError] = useState("");
  const [cityError, setCityError] = useState("");

  // Retry counters
  const [countryRetry, setCountryRetry] = useState(0);
  const [stateRetry, setStateRetry] = useState(0);
  const [cityRetry, setCityRetry] = useState(0);

  // --------------------------------
  // API 1: Fetch countries
  // --------------------------------

  useEffect(() => {
    const controller = new AbortController();

    async function loadCountries() {
      setLoadingCountries(true);
      setCountryError("");

      try {
        const data = await fetchList(
          "/api/countries",
          controller.signal
        );

        setCountries(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          setCountryError(error.message);
          setCountries([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoadingCountries(false);
        }
      }
    }

    loadCountries();

    return () => controller.abort();
  }, [countryRetry]);

  // --------------------------------
  // API 2: Fetch states by country
  // --------------------------------

  useEffect(() => {
    const controller = new AbortController();

    // Clear previous country-dependent data
    setStates([]);
    setCities([]);
    setStateError("");
    setCityError("");

    if (!countryId) {
      setLoadingStates(false);
      return () => controller.abort();
    }

    async function loadStates() {
      setLoadingStates(true);

      try {
        const data = await fetchList(
          `/api/countries/${encodeURIComponent(countryId)}/states`,
          controller.signal
        );

        setStates(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          setStateError(error.message);
          setStates([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoadingStates(false);
        }
      }
    }

    loadStates();

    return () => controller.abort();
  }, [countryId, stateRetry]);

  // --------------------------------
  // API 3: Fetch cities by state
  // --------------------------------

  useEffect(() => {
    const controller = new AbortController();

    setCities([]);
    setCityError("");

    if (!stateId) {
      setLoadingCities(false);
      return () => controller.abort();
    }

    async function loadCities() {
      setLoadingCities(true);

      try {
        const data = await fetchList(
          `/api/states/${encodeURIComponent(stateId)}/cities`,
          controller.signal
        );

        setCities(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          setCityError(error.message);
          setCities([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoadingCities(false);
        }
      }
    }

    loadCities();

    return () => controller.abort();
  }, [stateId, cityRetry]);

  // --------------------------------
  // Event handlers
  // --------------------------------

  function handleCountryChange(event) {
    setCountryId(event.target.value);

    // Reset all dependent selections immediately
    setStateId("");
    setCityId("");

    setStates([]);
    setCities([]);
  }

  function handleStateChange(event) {
    setStateId(event.target.value);
    setCityId("");
    setCities([]);
  }

  function handleCityChange(event) {
    setCityId(event.target.value);
  }

  // --------------------------------
  // UI
  // --------------------------------

  return (
    <div>
      <h2>Location Information</h2>

      {/* Country */}
      <div>
        <label htmlFor="country">Country</label>

        <select
          id="country"
          value={countryId}
          onChange={handleCountryChange}
          disabled={loadingCountries}
        >
          <option value="">Select Country</option>

          {countries.map(country => (
            <option key={country.id} value={country.id}>
              {country.name}
            </option>
          ))}
        </select>

        {loadingCountries && <p>Loading countries...</p>}

        {countryError && (
          <p role="alert">
            {countryError}
            <button onClick={() => setCountryRetry(v => v + 1)}>
              Retry
            </button>
          </p>
        )}

        {!loadingCountries &&
          !countryError &&
          countries.length === 0 && (
            <p>No countries available.</p>
          )}
      </div>

      {/* State */}
      <div>
        <label htmlFor="state">State</label>

        <select
          id="state"
          value={stateId}
          onChange={handleStateChange}
          disabled={!countryId || loadingStates}
        >
          <option value="">Select State</option>

          {states.map(state => (
            <option key={state.id} value={state.id}>
              {state.name}
            </option>
          ))}
        </select>

        {loadingStates && <p>Loading states...</p>}

        {stateError && (
          <p role="alert">
            {stateError}
            <button onClick={() => setStateRetry(v => v + 1)}>
              Retry
            </button>
          </p>
        )}

        {!loadingStates &&
          !stateError &&
          countryId &&
          states.length === 0 && (
            <p>No states available.</p>
          )}
      </div>

      {/* City */}
      <div>
        <label htmlFor="city">City</label>

        <select
          id="city"
          value={cityId}
          onChange={handleCityChange}
          disabled={!stateId || loadingCities}
        >
          <option value="">Select City</option>

          {cities.map(city => (
            <option key={city.id} value={city.id}>
              {city.name}
            </option>
          ))}
        </select>

        {loadingCities && <p>Loading cities...</p>}

        {cityError && (
          <p role="alert">
            {cityError}
            <button onClick={() => setCityRetry(v => v + 1)}>
              Retry
            </button>
          </p>
        )}

        {!loadingCities &&
          !cityError &&
          stateId &&
          cities.length === 0 && (
            <p>No cities available.</p>
          )}
      </div>

      <button
        disabled={!countryId || !stateId || !cityId}
        onClick={() => {
          console.log({
            countryId,
            stateId,
            cityId
          });
        }}
      >
        Submit
      </button>
    </div>
  );
}

export default LocationForm;
```

### **Expected API response format**

The example expects these response structures:

```javascript
// GET /api/countries
[
  { id: "IN", name: "India" },
  { id: "US", name: "United States" }
]

// GET /api/countries/IN/states
[
  { id: "MH", name: "Maharashtra" },
  { id: "DL", name: "Delhi" }
]

// GET /api/states/MH/cities
[
  { id: "PUNE", name: "Pune" },
  { id: "MUM", name: "Mumbai" }
]
```

## **4. Important production improvements**

The implementation above covers the main requirements. For a production application, I would make a few additional improvements.

### **A. Handle an empty HTTP response body**

The current helper handles HTTP 204 and JSON `null`, but a successful HTTP 200 response with an empty body would make `response.json()` throw a parsing error.

Use this improved helper:

```javascript
async function fetchList(url, signal) {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(
      `HTTP ${response.status}: ${response.statusText}`
    );
  }

  if (response.status === 204) {
    return [];
  }

  const text = await response.text();

  if (!text.trim()) {
    return [];
  }

  const data = JSON.parse(text);

  if (data == null) {
    return [];
  }

  const items = Array.isArray(data)
    ? data
    : data.items;

  if (!Array.isArray(items)) {
    throw new Error("Invalid API response format");
  }

  return items;
}
```

### **B. Prevent stale responses**

Consider this real-world situation:

1. User selects India.
2. India states API starts.
3. User quickly selects USA.
4. USA states API starts.
5. USA response arrives first.
6. India response arrives later.

Without cancellation, the older India response might overwrite the USA data.

`AbortController` solves this when using native `fetch`.

For extra protection when working with API libraries or asynchronous transformations that might not honor cancellation, use an `active` flag:

```javascript
useEffect(() => {
  const controller = new AbortController();
  let active = true;

  async function loadStates() {
    try {
      const data = await fetchList(
        `/api/countries/${countryId}/states`,
        controller.signal
      );

      if (active) {
        setStates(data);
      }
    } catch (error) {
      if (active && !controller.signal.aborted) {
        setStateError(error.message);
      }
    }
  }

  if (countryId) {
    loadStates();
  }

  return () => {
    active = false;
    controller.abort();
  };
}, [countryId]);
```

This is an alternative pattern for the states effect, not an additional effect to use alongside the original one.

### **C. React Strict Mode**

In React development mode, Strict Mode can run an effect's setup, cleanup, and setup again to identify unsafe side effects.

You might see the countries API requested twice in development.

This is expected behavior. Cleanup should abort the previous request. Don't disable Strict Mode just to hide the duplicate request.

## **5. Edge cases to discuss in an interview**

| Scenario                              | Expected handling               |
| ------------------------------------- | ------------------------------- |
| Countries API returns `[]`            | Show no countries available     |
| Country API fails                     | Show error and retry            |
| Country changes while states load     | Abort previous states request   |
| State changes while cities load       | Abort previous cities request   |
| Country changes                       | Clear state and city selections |
| State changes                         | Clear city selection            |
| API returns HTTP 204                  | Treat as empty list             |
| API returns malformed JSON            | Show error                      |
| Component unmounts                    | Abort outstanding requests      |
| API returns `null`                    | Treat as empty list             |
| Duplicate API requests in development | Account for Strict Mode         |
| User submits before all selections    | Disable submit button           |

## **6. Performance optimization: use TanStack Query**

For a larger application, I would consider using TanStack Query.

It provides caching, loading states, error handling, request lifecycle management, and dependent queries.

Example:

```javascript
import { useQuery } from "@tanstack/react-query";

function LocationForm() {
  const [countryId, setCountryId] = useState("");
  const [stateId, setStateId] = useState("");

  const countriesQuery = useQuery({
    queryKey: ["countries"],
    queryFn: ({ signal }) =>
      fetchList("/api/countries", signal)
  });

  const statesQuery = useQuery({
    queryKey: ["states", countryId],
    queryFn: ({ signal }) =>
      fetchList(
        `/api/countries/${countryId}/states`,
        signal
      ),
    enabled: Boolean(countryId)
  });

  const citiesQuery = useQuery({
    queryKey: ["cities", stateId],
    queryFn: ({ signal }) =>
      fetchList(
        `/api/states/${stateId}/cities`,
        signal
      ),
    enabled: Boolean(stateId)
  });

  // Render dropdowns using query data and status.
}
```

The `enabled` option ensures that:

- States are fetched only after selecting a country.
- Cities are fetched only after selecting a state.
- Different country/state IDs have separate cache entries.

You still need to reset the selected state and city in the country and state change handlers.

## **7. Senior React interview questions**

**Q1. Why shouldn't we call the states API directly inside the country dropdown's&#x20;**`onChange`**&#x20;handler?**

You can, but managing requests, cleanup, loading states, errors, and dependencies becomes harder. Using an effect makes the selected country the explicit dependency of the request.

**Q2. Why use AbortController instead of only a boolean flag?**

AbortController cancels the underlying fetch request, while a boolean flag only prevents an outdated result from updating component state.

**Q3. Why use separate loading states?**

Because countries, states, and cities can load independently. A single loading state may incorrectly disable unrelated dropdowns.

**Q4. Why clear the city when the country changes?**

The previously selected city belongs to the previous state and country. Keeping it would create inconsistent form data.

**Q5. What if the states API returns an empty array?**

Show a message such as "No states available" and keep the state dropdown disabled or without selectable options.

**Q6. When would you choose Promise.all instead?**

When multiple API requests are independent. For example, fetching countries and currencies simultaneously. You cannot use it to start states and cities requests when their IDs have not yet been obtained.

## **8. Test your understanding**

**Senior React knowledge check**

0/4 answered

**1. The user changes country while the states API is loading. What should happen?**

Keep the old request and use its response

Abort the old request and fetch states for the new country

Reload the entire page

**2. When should the cities API execute?**

On initial render

Whenever countries load

Only after a state is selected

**3. Why reset stateId when countryId changes?**

To prevent an invalid parent-child selection

To improve CSS rendering

To trigger countries API again

**4. Which API requests can use Promise.all?**

States and cities when IDs are not yet known

Independent countries and currencies requests

All dependent requests without waiting

Submit answers

**Senior-level takeaway:** Don't just make dependent API calls work. Make sure the application handles request cancellation, stale responses, empty data, failures, retries, and inconsistent selections. These are the details that distinguish a production-ready React solution from a basic `useEffect` implementation.

# **Senior React Interview Scenario: User → Orders → Order Details**

## **1. Real-world scenario**

You are developing an order-management dashboard for an e-commerce application.

When an administrator opens a customer profile, the application must:

1. Fetch customer information.
2. Fetch all orders belonging to that customer.
3. Fetch details for each order.
4. Display customer information, order summaries, and detailed order information.

The API calls are dependent because the next request requires an ID returned by the previous request.

### **API endpoints**

| API           | Endpoint                           | Dependency         |
| ------------- | ---------------------------------- | ------------------ |
| User          | `GET /api/users/:userId`           | User ID from route |
| Orders        | `GET /api/users/:userId/orders`    | User ID            |
| Order details | `GET /api/orders/:orderId/details` | Order IDs          |

Example:

**API 1: Fetch user**

`GET /api/users/101`

**API 2: Fetch user's orders**

`GET /api/users/101/orders`

**API 3: Fetch order details**

`GET /api/orders/5001/details`

`GET /api/orders/5002/details`

Parallel requests using Promise.all

**Important design decision:** The user and orders requests can run in parallel because both require only the route's `userId`. Order details must wait for the orders response. Individual order-detail requests can then run in parallel.

## **2. Complete React implementation**

We'll use:

- `useParams()` to read the customer ID from React Router.
- `Promise.all()` to fetch user and orders simultaneously.
- `Promise.allSettled()` to fetch order details while allowing individual failures.
- `AbortController` to cancel outstanding requests.
- Separate loading and error states.
- A reusable API helper for HTTP and response validation.

### **Expected API responses**

```javascript
// GET /api/users/101
{
  id: 101,
  name: "John Smith",
  email: "john@example.com"
}

// GET /api/users/101/orders
[
  { id: 5001, status: "Delivered", total: 2500 },
  { id: 5002, status: "Pending", total: 1500 }
]

// GET /api/orders/5001/details
{
  orderId: 5001,
  items: [
    { id: 1, name: "Laptop", quantity: 1, price: 2500 }
  ],
  shippingAddress: "Pune, India"
}
```

### `UserOrders.jsx`

```javascript
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

// --------------------------------
// Reusable API helper
// --------------------------------

async function fetchApi(url, signal) {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(
      `HTTP ${response.status}: ${response.statusText}`
    );
  }

  if (response.status === 204) {
    return null;
  }

  const text = await response.text();

  if (!text.trim()) {
    return null;
  }

  return JSON.parse(text);
}

// --------------------------------
// Component
// --------------------------------

function UserOrders() {
  const { userId } = useParams();

  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [orderDetails, setOrderDetails] = useState([]);

  const [loading, setLoading] = useState(true);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const [error, setError] = useState("");
  const [detailsError, setDetailsError] = useState("");

  useEffect(() => {
    if (!userId) {
      setUser(null);
      setOrders([]);
      setOrderDetails([]);
      setLoading(false);
      setError("User ID is missing.");
      return;
    }

    const controller = new AbortController();
    const { signal } = controller;

    async function loadUserAndOrders() {
      // Reset data for the new user
      setUser(null);
      setOrders([]);
      setOrderDetails([]);

      setError("");
      setDetailsError("");

      setLoading(true);
      setDetailsLoading(false);

      try {
        // --------------------------------
        // API 1 + API 2: Run in parallel
        // --------------------------------

        const [userData, ordersData] = await Promise.all([
          fetchApi(`/api/users/${encodeURIComponent(userId)}`, signal),
          fetchApi(`/api/users/${encodeURIComponent(userId)}/orders`, signal)
        ]);

        if (signal.aborted) return;

        // Validate user response
        if (!userData || typeof userData !== "object") {
          throw new Error("Invalid user response.");
        }

        // Validate orders response
        if (!Array.isArray(ordersData)) {
          throw new Error("Invalid orders response.");
        }

        setUser(userData);
        setOrders(ordersData);
        setLoading(false);

        // No orders means no need for API 3
        if (ordersData.length === 0) {
          return;
        }

        // --------------------------------
        // API 3: Fetch all order details
        // --------------------------------

        setDetailsLoading(true);

        const detailResults = await Promise.allSettled(
          ordersData.map(async order => {
            if (order.id == null) {
              throw new Error("Order ID is missing.");
            }

            const details = await fetchApi(
              `/api/orders/${encodeURIComponent(order.id)}/details`,
              signal
            );

            if (!details || typeof details !== "object") {
              throw new Error(
                `Invalid details response for order ${order.id}`
              );
            }

            return {
              orderId: order.id,
              details
            };
          })
        );

        if (signal.aborted) return;

        // Preserve successful results and identify failed orders
        const successfulDetails = [];
        const failedOrders = [];

        detailResults.forEach((result, index) => {
          const order = ordersData[index];

          if (result.status === "fulfilled") {
            successfulDetails.push(result.value);
          } else {
            failedOrders.push({
              orderId: order.id,
              message: result.reason?.message || "Unable to load details"
            });
          }
        });

        setOrderDetails(successfulDetails);

        if (failedOrders.length > 0) {
          setDetailsError(
            `${failedOrders.length} order detail request(s) failed.`
          );
        }
      } catch (error) {
        if (!signal.aborted) {
          setError(error.message || "Unable to load user information.");
        }
      } finally {
        if (!signal.aborted) {
          setLoading(false);
          setDetailsLoading(false);
        }
      }
    }

    loadUserAndOrders();

    // Cancel requests when userId changes or component unmounts
    return () => controller.abort();

  }, [userId]);

  // --------------------------------
  // UI states
  // --------------------------------

  if (loading) {
    return <p>Loading user and orders...</p>;
  }

  if (error) {
    return (
      <div role="alert">
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>
          Retry
        </button>
      </div>
    );
  }

  if (!user) {
    return <p>User not found.</p>;
  }

  // Match details with their order IDs
  const detailsByOrderId = new Map(
    orderDetails.map(item => [item.orderId, item.details])
  );

  return (
    <div>
      <h2>User Information</h2>

      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>

      <hr />

      <h2>Orders</h2>

      {orders.length === 0 ? (
        <p>This user has no orders.</p>
      ) : (
        orders.map(order => {
          const details = detailsByOrderId.get(order.id);

          return (
            <div key={order.id}>
              <h3>Order #{order.id}</h3>

              <p>Status: {order.status}</p>
              <p>Total: {order.total}</p>

              {details ? (
                <div>
                  <h4>Order Details</h4>

                  {details.items?.map(item => (
                    <p key={item.id}>
                      {item.name} - Quantity: {item.quantity}
                    </p>
                  ))}

                  <p>
                    Shipping Address: {details.shippingAddress}
                  </p>
                </div>
              ) : detailsLoading ? (
                <p>Loading order details...</p>
              ) : (
                <p>Order details unavailable.</p>
              )}

              <hr />
            </div>
          );
        })
      )}

      {detailsLoading && <p>Loading order details...</p>}

      {detailsError && (
        <p role="alert">{detailsError}</p>
      )}
    </div>
  );
}

export default UserOrders;
```

### **Route configuration**

```javascript
import { BrowserRouter, Routes, Route } from "react-router-dom";
import UserOrders from "./UserOrders";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/users/:userId/orders"
          element={<UserOrders />}
        />
      </Routes>
    </BrowserRouter>
  );
}
```

For example, navigating to `/users/101/orders` loads the data for user `101`.

## **3. Important implementation decisions**

### **A. Why use Promise.all for user and orders?**

Both APIs require only `userId`. Neither needs the other's response.

```javascript
const [userData, ordersData] = await Promise.all([
  fetchApi(`/api/users/${userId}`, signal),
  fetchApi(`/api/users/${userId}/orders`, signal)
]);
```

Both requests start together, reducing total waiting time.

If either request fails, the main user/order loading operation fails.

### **B. Why use Promise.allSettled for order details?**

Suppose there are five orders:

- Order 1 details succeed.
- Order 2 details succeed.
- Order 3 details fail.
- Order 4 details succeed.
- Order 5 details fail.

With `Promise.all()`, one failure rejects the entire operation.

With `Promise.allSettled()`, successful details remain available even when some requests fail.

| Method                 | Behavior                            |
| ---------------------- | ----------------------------------- |
| `Promise.all()`        | Rejects when any promise rejects    |
| `Promise.allSettled()` | Waits for every promise to settle   |
| `Promise.race()`       | Returns the first settled promise   |
| `Promise.any()`        | Returns the first fulfilled promise |

For this dashboard, `Promise.allSettled()` is a good choice.

## **4. Improve retry handling**

In the earlier implementation, the retry button reloads the entire page. A better approach is to retry through component state.

Add:

```javascript
const [retryCount, setRetryCount] = useState(0);
```

Change the effect dependency:

```javascript
}, [userId, retryCount]);
```

Replace the error UI:

```javascript
if (error) {
  return (
    <div role="alert">
      <p>{error}</p>

      <button onClick={() => setRetryCount(v => v + 1)}>
        Retry
      </button>
    </div>
  );
}
```

Also, in the main `catch` block, cancel any other outstanding request when the main user or orders operation fails:

```javascript
} catch (error) {
  if (!signal.aborted) {
    setError(error.message || "Unable to load user information.");
    controller.abort();
  }
}
```

This avoids leaving the other request running unnecessarily.

## **5. Important edge cases**

| Scenario                       | Expected behavior                               |
| ------------------------------ | ----------------------------------------------- |
| User ID missing                | Show validation message                         |
| User API returns 404           | Show user error                                 |
| Orders API returns empty array | Show no orders                                  |
| User API fails                 | Show main error and cancel outstanding requests |
| Orders API fails               | Show main error                                 |
| One order details API fails    | Show other successful order details             |
| All order details APIs fail    | Show details unavailable                        |
| User ID changes                | Cancel previous requests and fetch new user     |
| Component unmounts             | Cancel pending requests                         |
| HTTP 204                       | Treat response as empty                         |
| Empty response body            | Treat as empty                                  |
| Invalid JSON                   | Show API parsing error                          |
| Duplicate order IDs            | Ensure order IDs are unique                     |
| React Strict Mode              | Clean up the first effect execution             |

**One important production detail:** Store the individual failed order IDs and errors in state if the UI needs to show which orders failed and offer a retry for only those orders. The example currently displays an aggregate failure message.

## **6. Architecture and performance discussion**

**Recommended request execution strategy**

**Parallel**

User API

Orders API

**Parallel**

Order 1 details

Order 2 details

Order 3 details

The second group starts only after the orders response is received.

If a customer has hundreds or thousands of orders, don't fire hundreds of detail requests simultaneously. Consider:

- An API endpoint that returns all order details in one batch.
- Pagination for the orders list.
- Fetching details only when an order is expanded.
- Limiting concurrent requests.

For a larger application, TanStack Query is also worth considering. It provides caching, query lifecycle management, retries, and dependent queries through its `enabled` option.

## **7. Senior React interview questions**

**Q1. Why not use Promise.all for all three API levels?**

Because order IDs are not available until the orders API finishes. The details requests depend on that response.

**Q2. What happens when the user navigates from user 101 to user 102 before the first request completes?**

The effect cleanup aborts requests for user 101. The new effect starts requests for user 102.

**Q3. What is the difference between AbortController and Promise.allSettled?**

AbortController cancels supported requests. Promise.allSettled collects the outcome of multiple promises, including failures.

**Q4. How would you handle 1,000 orders?**

Use pagination, batch APIs, lazy loading, or controlled concurrency rather than firing 1,000 requests simultaneously.

**Q5. What if the order details API fails but the orders API succeeds?**

Keep the order summary visible and display an error for the affected order details. Avoid losing successfully loaded data.

## **8. Interview challenge**

Suppose the user has 10 orders.

- 7 detail APIs succeed.
- 2 detail APIs return HTTP 500.
- 1 detail API returns HTTP 404.

What should the UI do?

Show all 10 order summaries, display details for 7 successful requests, and show errors for 3 failed requests.

Hide all orders because 3 requests failed.

Retry the entire user API and all order APIs automatically.

Ignore all API errors and show empty details.

Check answer

**Senior-level takeaway:** Understand which APIs can run in parallel, which APIs are dependent, and how to handle partial failures. A robust React application should preserve successful data instead of treating every API failure as a failure of the entire screen.

# **Senior React Interview Scenario: Race Conditions and Stale API Responses**

## **1. Real-world scenario**

You are developing a product search page for an e-commerce application.

A user types a search query into the search box. Every time the query changes, React calls a search API.

Example:

| Time   | User action  | API request |
| ------ | ------------ | ----------- |
| 0 ms   | Types `l`    | Request A   |
| 100 ms | Types `la`   | Request B   |
| 200 ms | Types `lap`  | Request C   |
| 300 ms | Types `lapt` | Request D   |

The problem is that API responses may return in a different order from the requests.

**Example: Out-of-order responses**

Request A: `l` — started first

Request B: `la` — started second

Request C: `lap` — started third

**Response arrival order**

D → Latest result

Keep

A → Old result

Ignore

B → Old result

Ignore

C → Old result

Ignore

**Expected behavior:** Only the response corresponding to the latest search query should update the UI.

This problem is called a **race condition**.

## **2. Why does this happen?**

Consider this implementation:

```javascript
useEffect(() => {
  async function searchProducts() {
    const response = await fetch(
      `/api/products?search=${query}`
    );

    const data = await response.json();

    setProducts(data);
  }

  searchProducts();
}, [query]);
```

The problem:

- Each query starts a new request.
- Previous requests continue running.
- An older response can arrive after a newer response.
- The older response overwrites the latest search results.

This creates stale UI data.

## **3. Complete solution using AbortController**

The recommended approach for native `fetch` is:

1. Debounce user input.
2. Cancel the previous request.
3. Abort requests when the component unmounts.
4. Ignore stale responses.
5. Handle loading and errors.
6. Display empty results appropriately.

## **4. Complete React implementation**

### `ProductSearch.jsx`

```javascript
import React, { useEffect, useState } from "react";

// ----------------------------------
// Reusable API helper
// ----------------------------------

async function fetchProducts(query, signal) {
  const params = new URLSearchParams({
    search: query
  });

  const response = await fetch(
    `/api/products?${params.toString()}`,
    { signal }
  );

  if (!response.ok) {
    throw new Error(
      `HTTP ${response.status}: ${response.statusText}`
    );
  }

  if (response.status === 204) {
    return [];
  }

  const text = await response.text();

  if (!text.trim()) {
    return [];
  }

  const data = JSON.parse(text);

  if (data == null) {
    return [];
  }

  const products = Array.isArray(data)
    ? data
    : data.products;

  if (!Array.isArray(products)) {
    throw new Error("Invalid products API response.");
  }

  return products;
}

// ----------------------------------
// Product Search Component
// ----------------------------------

function ProductSearch() {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const trimmedQuery = query.trim();

    const controller = new AbortController();

    // Used to prevent stale updates
    let active = true;

    setError("");
    setProducts([]);

    // Minimum search length
    if (trimmedQuery.length < 2) {
      setLoading(false);

      return () => {
        active = false;
        controller.abort();
      };
    }

    // Debounce API request by 400 ms
    const timer = setTimeout(async () => {
      if (!active) return;

      setLoading(true);

      try {
        const data = await fetchProducts(
          trimmedQuery,
          controller.signal
        );

        // Ignore outdated responses
        if (!active) return;

        setProducts(data);
      } catch (error) {
        if (active && !controller.signal.aborted) {
          setError(
            error.message || "Unable to fetch products."
          );
          setProducts([]);
        }
      } finally {
        if (active && !controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 400);

    // Cleanup runs when query changes or component unmounts
    return () => {
      active = false;

      clearTimeout(timer);
      controller.abort();
    };
  }, [query, retryCount]);

  // ----------------------------------
  // Input handler
  // ----------------------------------

  function handleSearch(event) {
    setQuery(event.target.value);
  }

  // ----------------------------------
  // UI
  // ----------------------------------

  return (
    <div>
      <h2>Product Search</h2>

      <input
        type="search"
        placeholder="Search products..."
        value={query}
        onChange={handleSearch}
      />

      {query.trim().length === 1 && (
        <p>Enter at least 2 characters.</p>
      )}

      {loading && <p>Searching products...</p>}

      {error && (
        <div role="alert">
          <p>{error}</p>

          <button
            onClick={() => setRetryCount(value => value + 1)}
          >
            Retry
          </button>
        </div>
      )}

      {!loading &&
        !error &&
        query.trim().length >= 2 &&
        products.length === 0 && (
          <p>No products found.</p>
        )}

      <ul>
        {products.map(product => (
          <li key={product.id}>
            <strong>{product.name}</strong>
            <span> - ₹{product.price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductSearch;
```

### **How this implementation prevents race conditions**

**Step 1: Debouncing**

```javascript
const timer = setTimeout(async () => {
  // API request
}, 400);
```

The API is called only after the user stops typing for 400 milliseconds.

**Step 2: Cancel the previous timer**

```javascript
clearTimeout(timer);
```

If the user types another character before the timer expires, the previous scheduled API call is removed.

**Step 3: Cancel the previous API request**

```javascript
controller.abort();
```

When the query changes, the cleanup function aborts the previous fetch request.

**Step 4: Ignore stale responses**

```javascript
if (!active) return;
```

Even if an asynchronous operation completes after cleanup, its result cannot update the component state.

**Step 5: Prevent stale loading updates**

```javascript
finally {
  if (active && !controller.signal.aborted) {
    setLoading(false);
  }
}
```

An older request cannot accidentally turn off the loading indicator for a newer request.

## **5. Alternative: Request ID approach**

Sometimes you cannot cancel an API request, for example when using a third-party library that doesn't support `AbortSignal`.

In that situation, use a request identifier to ensure only the latest request updates the UI.

```javascript
import { useEffect, useRef, useState } from "react";

function ProductSearch() {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const requestId = useRef(0);

  useEffect(() => {
    const search = query.trim();

    if (search.length < 2) {
      setProducts([]);
      setLoading(false);
      setError("");
      return;
    }

    const currentRequestId = ++requestId.current;

    const timer = setTimeout(async () => {
      setLoading(true);
      setError("");

      try {
        const data = await fetchProducts(search);

        // Only the latest request can update state
        if (currentRequestId === requestId.current) {
          setProducts(data);
        }
      } catch (error) {
        if (currentRequestId === requestId.current) {
          setError(error.message);
        }
      } finally {
        if (currentRequestId === requestId.current) {
          setLoading(false);
        }
      }
    }, 400);

    return () => {
      clearTimeout(timer);
    };
  }, [query]);

  return (
    <div>
      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search products"
      />

      {loading && <p>Loading...</p>}
      {error && <p role="alert">{error}</p>}

      {products.map(product => (
        <p key={product.id}>{product.name}</p>
      ))}
    </div>
  );
}
```

The important part:

```javascript
if (currentRequestId === requestId.current) {
  setProducts(data);
}
```

Every new request gets a new ID. An older response cannot update the UI.

**Important:** This version prevents stale state updates, but it does not cancel the underlying network request. Also, increment the request ID during cleanup if you need to invalidate an outstanding request immediately when the component unmounts or the query becomes too short. The `AbortController` implementation is preferable for native `fetch`.

## **6. Comparison of race-condition solutions**

| Technique       | Purpose                               | Cancels network request?                  |
| --------------- | ------------------------------------- | ----------------------------------------- |
| Debouncing      | Reduces unnecessary API calls         | No                                        |
| Throttling      | Limits request frequency              | No                                        |
| AbortController | Cancels supported requests            | Yes                                       |
| Request ID      | Ignores outdated responses            | No                                        |
| Active flag     | Prevents stale state updates          | No                                        |
| React Query     | Manages request lifecycle and caching | Supports cancellation when signal is used |

**Senior-level recommendation:** For a search box using native `fetch`, combine debouncing, `AbortController`, and a stale-response guard.

## **7. Important edge cases**

| Scenario                           | Expected behavior                  |
| ---------------------------------- | ---------------------------------- |
| User types quickly                 | Debounce requests                  |
| User changes query during API call | Abort previous request             |
| Old response arrives late          | Ignore it                          |
| User clears search                 | Clear results and stop loading     |
| Query has one character            | Don't call API                     |
| API returns empty array            | Show no products found             |
| API returns HTTP 500               | Show error                         |
| Network connection fails           | Show network error                 |
| API returns malformed JSON         | Show parsing error                 |
| Component unmounts                 | Cancel pending request             |
| User clicks retry                  | Execute the same search again      |
| React Strict Mode                  | Clean up previous effect execution |
| Same query is searched again       | Allow a fresh request              |

### **One important distinction: Cancellation versus server execution**

`AbortController` cancels the client's fetch operation. It does not guarantee that the backend stops processing a request that it has already received.

This distinction is especially important for payment, booking, and other operations that change server data. For those operations, use backend protections such as idempotency keys and transaction validation rather than relying on client-side cancellation.

## **8. How to test the race condition**

You can simulate slow and fast API responses:

```javascript
function mockSearch(query) {
  const delay = query === "lap" ? 2000 : 500;

  return new Promise(resolve => {
    setTimeout(() => {
      resolve([
        {
          id: query,
          name: `Results for ${query}`
        }
      ]);
    }, delay);
  });
}
```

Test sequence:

1. Search for `lap`.
2. Immediately search for `laptop`.
3. Make the `laptop` response arrive first.
4. Let the `lap` response arrive later.

Expected result:

**Results for laptop**

Displayed

**Results for lap**

Ignored

Note: The mock above doesn't implement cancellation. It is useful for demonstrating the stale-response problem and testing the request-ID solution.

## **9. Senior React interview questions**

**Q1. What is a race condition in React?**

When asynchronous operations complete in an unexpected order and an older operation can overwrite newer application state.

**Q2. Is debouncing enough to prevent race conditions?**

No. Debouncing reduces request frequency, but requests already started can still finish out of order.

**Q3. Does AbortController guarantee that an old response cannot update state?**

It cancels supported operations, but a stale-response guard is still useful for asynchronous work that doesn't fully support cancellation.

**Q4. Why use useRef for request IDs instead of useState?**

A request ID is an internal mutable value. Updating it doesn't need to trigger a component re-render.

**Q5. What is the difference between debounce and throttle?**

Debounce waits until activity stops for a specified interval. Throttle limits how frequently an operation can execute during continuous activity.

**Q6. How would you handle race conditions in dependent dropdown APIs?**

Abort the previous request when the parent selection changes, reset dependent selections, and ignore stale responses.

**Q7. Can React Strict Mode cause race conditions?**

Strict Mode can expose unsafe effect cleanup by running an additional setup-cleanup cycle in development. Correct cleanup and cancellation make effects resilient.

## **10. Interview challenge**

A user searches for `react`, then quickly searches for `react hooks`.

The first API takes 3 seconds, and the second takes 1 second.

What should the application display?

Display results for react because its request started first.

Display results for react hooks because it is the latest search.

Display both responses together.

Display whichever response arrives last.

Check answer

Correct

**Correct answer: B**

The latest query must own the UI state. The earlier response must be aborted or ignored even if it arrives later.

**Final senior-level takeaway:** Race-condition handling is not just about cancelling API requests. You must ensure that only the latest valid operation can update the UI, loading state, and error state. Debouncing improves efficiency; cancellation saves unnecessary work; stale-response protection ensures correctness.

# **Senior React Interview Scenario: Parallel API Calls**

## **1. Real-world scenario**

You are developing an e-commerce admin dashboard.

When an administrator opens the dashboard, the application must load four independent data sources:

1. Customer statistics.
2. Product inventory.
3. Recent orders.
4. Revenue analytics.

Each API is independent. No API requires the response of another API.

**Requirement:** Fetch all four APIs simultaneously instead of waiting for each API to finish before starting the next one.

### **API endpoints**

| API       | Endpoint                       | Purpose             |
| --------- | ------------------------------ | ------------------- |
| Customers | `GET /api/dashboard/customers` | Customer statistics |
| Products  | `GET /api/dashboard/products`  | Inventory           |
| Orders    | `GET /api/dashboard/orders`    | Recent orders       |
| Revenue   | `GET /api/dashboard/revenue`   | Revenue statistics  |

## **2. API execution flow**

**Dashboard component mounts**

**Customers API**

Parallel

**Products API**

Parallel

**Orders API**

Parallel

**Revenue API**

Parallel

**Update dashboard UI**

Display successful API results and handle failures.

## **3. Promise.all vs Promise.allSettled**

Before implementation, understand an important interview distinction.

| Feature                  | Promise.all            | Promise.allSettled            |
| ------------------------ | ---------------------- | ----------------------------- |
| Starts promises together | Yes                    | Yes                           |
| Waits for all outcomes   | No, rejects early      | Yes                           |
| One API fails            | Entire result rejects  | Other results are preserved   |
| Best use                 | All APIs are essential | Partial success is acceptable |

For this dashboard, we'll use **Promise.allSettled** because the dashboard should still display available information if one API fails.

## **4. Complete React implementation**

We'll use:

- `useEffect` to trigger requests when the dashboard loads.
- `Promise.allSettled()` to handle independent API failures.
- `AbortController` to cancel all outstanding requests.
- Independent loading and error states for each dashboard section.
- A retry mechanism.
- A reusable API helper.

### `Dashboard.jsx`

```javascript
import React, { useEffect, useState } from "react";

// ------------------------------------
// Reusable API helper
// ------------------------------------

async function fetchApi(url, signal) {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(
      `HTTP ${response.status}: ${response.statusText}`
    );
  }

  if (response.status === 204) {
    return null;
  }

  const text = await response.text();

  if (!text.trim()) {
    return null;
  }

  return JSON.parse(text);
}

// ------------------------------------
// Initial dashboard state
// ------------------------------------

const initialSections = {
  customers: {
    data: null,
    loading: true,
    error: ""
  },
  products: {
    data: null,
    loading: true,
    error: ""
  },
  orders: {
    data: null,
    loading: true,
    error: ""
  },
  revenue: {
    data: null,
    loading: true,
    error: ""
  }
};

// ------------------------------------
// Dashboard component
// ------------------------------------

function Dashboard() {
  const [sections, setSections] = useState(initialSections);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    const endpoints = {
      customers: "/api/dashboard/customers",
      products: "/api/dashboard/products",
      orders: "/api/dashboard/orders",
      revenue: "/api/dashboard/revenue"
    };

    // Reset each section when loading starts
    setSections(prev => {
      const next = {};

      Object.keys(endpoints).forEach(key => {
        next[key] = {
          data: prev[key].data,
          loading: true,
          error: ""
        };
      });

      return next;
    });

    // ------------------------------------
    // Reusable independent API request
    // ------------------------------------

    async function loadSection(key, url) {
      try {
        const data = await fetchApi(
          url,
          controller.signal
        );

        if (!active) return;

        setSections(prev => ({
          ...prev,
          [key]: {
            data,
            loading: false,
            error: ""
          }
        }));
      } catch (error) {
        if (!active || controller.signal.aborted) {
          return;
        }

        setSections(prev => ({
          ...prev,
          [key]: {
            data: prev[key].data,
            loading: false,
            error: error.message || "Unable to load data"
          }
        }));
      }
    }

    // ------------------------------------
    // Execute all APIs in parallel
    // ------------------------------------

    const requests = Object.entries(endpoints).map(
      ([key, url]) => loadSection(key, url)
    );

    Promise.allSettled(requests);

    // ------------------------------------
    // Cleanup
    // ------------------------------------

    return () => {
      active = false;
      controller.abort();
    };

  }, [retryCount]);

  // ------------------------------------
  // Retry all APIs
  // ------------------------------------

  function handleRetry() {
    setRetryCount(value => value + 1);
  }

  // ------------------------------------
  // Dashboard UI
  // ------------------------------------

  const sectionsConfig = [
    { key: "customers", title: "Customers" },
    { key: "products", title: "Products" },
    { key: "orders", title: "Recent Orders" },
    { key: "revenue", title: "Revenue" }
  ];

  return (
    <div>
      <h2>Admin Dashboard</h2>

      <button onClick={handleRetry}>
        Refresh Dashboard
      </button>

      <div>
        {sectionsConfig.map(section => {
          const current = sections[section.key];

          return (
            <div key={section.key}>
              <h3>{section.title}</h3>

              {current.loading && (
                <p>Loading {section.title}...</p>
              )}

              {current.error && (
                <div role="alert">
                  <p>{current.error}</p>
                  <button onClick={handleRetry}>
                    Retry dashboard
                  </button>
                </div>
              )}

              {!current.loading &&
                !current.error &&
                current.data == null && (
                  <p>No data available.</p>
                )}

              {!current.loading &&
                !current.error &&
                current.data != null && (
                  <pre>
                    {JSON.stringify(current.data, null, 2)}
                  </pre>
                )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Dashboard;
```

### **Why use&#x20;**`Promise.allSettled()`**&#x20;here?**

Each API request updates its own section independently.

For example:

```javascript
const requests = Object.entries(endpoints).map(
  ([key, url]) => loadSection(key, url)
);

Promise.allSettled(requests);
```

All four requests start without waiting for one another.

- Customers succeeds → update customers section.
- Products fails → display products error.
- Orders succeeds → update orders section.
- Revenue succeeds → update revenue section.

The entire dashboard does not fail because one API fails.

The `loadSection` function handles its own errors, so the promises normally fulfill after handling their failures. `Promise.allSettled()` is retained as a way to observe completion of all four tasks; it is not required for the individual state updates.

## **5. Expected API responses**

```javascript
// Customers API
{
  totalCustomers: 1250,
  activeCustomers: 1100
}

// Products API
{
  totalProducts: 500,
  outOfStock: 25
}

// Orders API
[
  { id: 1, status: "Delivered", total: 2500 },
  { id: 2, status: "Pending", total: 1500 }
]

// Revenue API
{
  totalRevenue: 250000,
  monthlyRevenue: 50000
}
```

The response format should be validated according to each endpoint's contract. An HTTP 200 response does not necessarily mean the returned data has the expected structure.

## **6. Important edge cases**

| Scenario                       | Expected behavior                                |
| ------------------------------ | ------------------------------------------------ |
| All APIs succeed               | Display all dashboard sections                   |
| One API fails                  | Display other successful sections                |
| All APIs fail                  | Display errors for all sections                  |
| API returns HTTP 204           | Display no data available                        |
| API returns empty array        | Display an empty-list message                    |
| API returns malformed JSON     | Show an error for that section                   |
| User clicks refresh repeatedly | Cancel previous requests                         |
| Component unmounts             | Cancel all outstanding requests                  |
| Slow API response              | Keep that section loading                        |
| Network failure                | Display a useful error                           |
| React Strict Mode              | Clean up requests from previous effect execution |
| One section fails              | Allow retry without losing other successful data |

## **7. Improve the implementation: individual retry**

In the earlier implementation, clicking Retry refreshes all four APIs.

In a production dashboard, it may be better to retry only the failed section.

For example, if the products API fails, there is no reason to fetch customers, orders, and revenue again.

A clean approach is to use a separate retry counter for each section:

```javascript
const [retry, setRetry] = useState({
  customers: 0,
  products: 0,
  orders: 0,
  revenue: 0
});
```

Each section can have its own effect:

```javascript
useEffect(() => {
  const controller = new AbortController();
  let active = true;

  async function loadProducts() {
    setSections(prev => ({
      ...prev,
      products: {
        ...prev.products,
        loading: true,
        error: ""
      }
    }));

    try {
      const data = await fetchApi(
        "/api/dashboard/products",
        controller.signal
      );

      if (!active) return;

      setSections(prev => ({
        ...prev,
        products: {
          data,
          loading: false,
          error: ""
        }
      }));
    } catch (error) {
      if (!active || controller.signal.aborted) return;

      setSections(prev => ({
        ...prev,
        products: {
          ...prev.products,
          loading: false,
          error: error.message
        }
      }));
    }
  }

  loadProducts();

  return () => {
    active = false;
    controller.abort();
  };
}, [retry.products]);
```

Retry button:

```javascript
<button
  onClick={() =>
    setRetry(prev => ({
      ...prev,
      products: prev.products + 1
    }))
  }
>
  Retry Products
</button>
```

This is one example of an isolated section effect. Apply the same pattern to other sections if independent retries are required.

## **8. Performance optimization**

Suppose the dashboard has 20 independent API requests.

Starting all 20 at once might increase backend load and browser network contention.

Consider these approaches:

- **Parallel requests:** Use `Promise.all` or `Promise.allSettled`.
- **Partial success:** Use `Promise.allSettled`.
- **Request caching:** Use TanStack Query.
- **Concurrency limit:** Limit how many requests run simultaneously.
- **Batch API:** Ask the backend to provide combined dashboard data when appropriate.
- **Lazy loading:** Fetch less-important dashboard sections when they become visible.

### **When should you use which Promise method?**

| Scenario                              | Recommended method     |
| ------------------------------------- | ---------------------- |
| All independent APIs are essential    | `Promise.all()`        |
| Dashboard supports partial success    | `Promise.allSettled()` |
| Need only the first successful result | `Promise.any()`        |
| Need the first settled result         | `Promise.race()`       |

## **9. Senior React interview questions**

**Q1. What is the difference between sequential and parallel API calls?**

Sequential calls wait for the previous request. Parallel calls start independent requests together.

**Q2. Why use Promise.allSettled instead of Promise.all?**

Because a dashboard can display successful sections even when some independent APIs fail.

**Q3. How do you cancel multiple API calls?**

Create one `AbortController` and pass its signal to all fetch requests. Calling `abort()` cancels all supported requests using that signal.

**Q4. What if one API takes 10 seconds and the others take 1 second?**

With independent section loading states, the three successful sections can display after one second while the remaining section continues loading.

**Q5. Should a failed API cause the entire dashboard to disappear?**

No. If the dashboard supports partial success, keep successful sections visible and show an error only for the failed section.

**Q6. Does Promise.allSettled cancel other requests when one fails?**

No. It waits for all promises to settle. Use AbortController when cancellation is required.

**Q7. What happens if the component unmounts while requests are running?**

The effect cleanup aborts the requests and prevents outdated results from updating state.

## **10. Interview challenge**

You have four independent APIs:

- Customers: success in 1 second.
- Products: failure in 2 seconds.
- Orders: success in 3 seconds.
- Revenue: success in 5 seconds.

Which behavior is best for a dashboard that supports partial success?

Wait for all APIs and hide everything if products fails.

Display each successful section as it finishes and show an error for products.

Cancel all remaining APIs when products fails.

Call all APIs one after another.

Check answer

Correct

**Correct answer: B**

Each dashboard section has its own loading and error state. Successful sections should not wait for unrelated APIs to finish.

**Final senior-level takeaway:** Parallel API calls improve dashboard loading time, but production-quality implementations must also support independent loading states, partial failures, cancellation, retry strategies, and response validation.
