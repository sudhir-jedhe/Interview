# **Level 1 – React and Fetch fundamentals**

## **1. Why does Fetch resolve for HTTP 500 while Axios rejects?**

<details><summary>Show Answer</summary>


Fetch rejects only when a network-level error occurs, such as a network failure or an invalid request URL. It does not automatically reject for HTTP error status codes like 400, 401, 404, or 500.

Axios automatically rejects responses outside its configured successful status range (by default, 200–299).

**Fetch implementation:**

```javascript
async function getUsers() {
  try {
    const response = await fetch("/api/users");

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(error);
  }
}
```

**Real-world scenario:**

Your customer API returns HTTP 500. Without checking `response.ok`, your application might incorrectly treat the response as successful.

**Senior-level point:** Always centralize HTTP status validation in your API client rather than repeating it in every component.


</details>

## **2. What happens if **`response.json()`** is called twice?**

<details><summary>Show Answer</summary>


Fetch response bodies are streams. Once the body is consumed, it cannot be consumed again.

Calling `response.json()` twice on the same response normally throws a `TypeError` because the response body has already been used.

**Incorrect:**

```javascript
const response = await fetch("/api/users");

const first = await response.json();
const second = await response.json();
```

**Correct:**

```javascript
const response = await fetch("/api/users");

const data = await response.json();

console.log(data);
console.log(data);
```

If you genuinely need to consume the response twice, clone it before consuming either body.

```javascript
const response = await fetch("/api/users");

const clonedResponse = response.clone();

const data1 = await response.json();
const data2 = await clonedResponse.json();
```

**Senior-level point:** Avoid unnecessary response cloning because it can increase memory usage.


</details>

## **3. Why can't we directly make the **`useEffect`** callback async?**

<details><summary>Show Answer</summary>


An async function always returns a Promise.

However, React expects an effect callback to return either:

* Nothing (`undefined`).
* A cleanup function.

React uses the cleanup function to clean up subscriptions, timers, and other effects.

**Incorrect:**

```javascript
useEffect(async () => {
  const response = await fetch("/api/users");
  const data = await response.json();

  setUsers(data);
}, []);
```

**Correct:**

```javascript
useEffect(() => {
  async function fetchUsers() {
    try {
      const response = await fetch("/api/users");

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const data = await response.json();

      setUsers(data);
    } catch (error) {
      console.error(error);
    }
  }

  fetchUsers();
}, []);
```

**Senior-level point:** Keep the effect callback synchronous and define the asynchronous operation inside it.


</details>

## **4. What happens if the dependency array is omitted?**

<details><summary>Show Answer</summary>


The effect executes after every committed render.

Consider:

```javascript
useEffect(() => {
  fetchUsers();
});
```

If `fetchUsers()` updates state, the component renders again, triggering another API request.

This can create an infinite request-render cycle.

**Three dependency scenarios:**

| Dependency          | Execution                                                        |
| ------------------- | ---------------------------------------------------------------- |
| No dependency array | After every committed render                                     |
| `[]`                | After initial mount, with Strict Mode development considerations |
| `[userId]`          | When `userId` changes                                            |

Example:

```javascript
useEffect(() => {
  fetchUser(userId);
}, [userId]);
```

**Senior-level point:** Include every reactive value used by the effect in its dependency array. Don't use an empty array simply to suppress dependency warnings.


</details>

## **5. How does React Strict Mode expose duplicate API calls?**

<details><summary>Show Answer</summary>


In React 18 and later, Strict Mode performs an additional effect setup and cleanup cycle in development to identify unsafe side effects.

For example:

```javascript
useEffect(() => {
  fetch("/api/users");
}, []);
```

You might observe two requests in development.

This is not the normal production behavior.

**Correct implementation using AbortController:**

```javascript
useEffect(() => {
  const controller = new AbortController();

  async function fetchUsers() {
    try {
      const response = await fetch("/api/users", {
        signal: controller.signal
      });

      if (!response.ok) {
        throw new Error("API failed");
      }

      const data = await response.json();

      setUsers(data);
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error(error);
      }
    }
  }

  fetchUsers();

  return () => {
    controller.abort();
  };
}, []);
```

**Real-world scenario:**

Your application loads customer information when the dashboard opens. Strict Mode helps identify missing cleanup logic.

**Senior-level point:** Do not disable Strict Mode just to hide duplicate requests. Design effects to tolerate setup and cleanup correctly. Also remember that aborting a request does not guarantee that the server never received it.


</details>

## **6. What happens if the API returns 204 No Content?**

<details><summary>Show Answer</summary>


HTTP 204 means the request succeeded, but the server returned no response body.

Calling `response.json()` on an empty response will fail.

**Incorrect:**

```javascript
const response = await fetch("/api/users/101");

const data = await response.json();
```

**Correct:**

```javascript
const response = await fetch("/api/users/101");

if (!response.ok) {
  throw new Error("Request failed");
}

if (response.status === 204) {
  return null;
}

return await response.json();
```

**Real-world scenario:**

A user deletes a customer record. The backend returns 204 because there is no data to return.

Your React application should update the UI without trying to parse a nonexistent response body.


</details>

## **7. How do you handle an empty array versus a null response?**

<details><summary>Show Answer</summary>


An empty array and null represent different situations.

* `[]`: The API successfully returned a collection, but no records exist.
* `null`: No value is available, which might represent missing or unavailable data.

Example:

```javascript
function CustomerList({ customers }) {
  if (customers === null) {
    return <p>Customer data is unavailable.</p>;
  }

  if (!Array.isArray(customers)) {
    return <p>Invalid customer response.</p>;
  }

  if (customers.length === 0) {
    return <p>No customers found.</p>;
  }

  return (
    <ul>
      {customers.map(customer => (
        <li key={customer.id}>
          {customer.name}
        </li>
      ))}
    </ul>
  );
}
```

**Senior-level point:** Distinguish between loading, successful empty results, missing data, and API errors.


</details>

## **8. Why should API response data be validated?**

<details><summary>Show Answer</summary>


Never assume that an API always returns the expected structure.

The backend might return:

* Missing properties.
* Null values.
* Incorrect data types.
* Unexpected response formats.
* Partial data because of a backend issue.

Example:

Expected response:

```json
{
  "id": 101,
  "name": "Sudhir",
  "email": "user@example.com"
}
```

Unexpected response:

```json
{
  "id": 101,
  "name": null
}
```

You can validate the response using Zod.

```javascript
import { z } from "zod";

const CustomerSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string().email()
});

async function getCustomer() {
  const response = await fetch("/api/customer/101");

  if (!response.ok) {
    throw new Error("Failed to fetch customer");
  }

  const data = await response.json();

  return CustomerSchema.parse(data);
}
```

**Senior-level point:** Validate untrusted API responses at the application boundary, especially when handling financial, customer, or critical business data.


</details>

## **9. What is the difference between AbortError and a network error?**

<details><summary>Show Answer</summary>


| AbortError                                           | Network error                                                      |
| ---------------------------------------------------- | ------------------------------------------------------------------ |
| Request was intentionally cancelled                  | Request failed because of a connectivity or transport problem      |
| Usually caused by AbortController                    | Can be caused by offline connectivity, DNS, or connection failures |
| Usually should not show an error message to the user | Usually should show an appropriate error message                   |
| Often expected during component cleanup              | Usually requires recovery or retry                                 |

Example:

```javascript
try {
  const response = await fetch("/api/users", {
    signal: controller.signal
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data = await response.json();

  setUsers(data);

} catch (error) {
  if (error.name === "AbortError") {
    console.log("Request cancelled");
  } else {
    console.error("Request failed", error);
    setError("Unable to load users");
  }
}
```

**Senior-level point:** Do not treat intentional cancellation as a user-facing API failure.


</details>

## **10. Can useState updates be batched after an asynchronous API response?**

<details><summary>Show Answer</summary>


Yes. React 18 introduced automatic batching for updates from asynchronous operations, including Promise callbacks, timers, and native event handlers when using the modern root API.

Example:

```javascript
async function fetchUsers() {
  const response = await fetch("/api/users");
  const data = await response.json();

  setUsers(data);
  setLoading(false);
  setError(null);
}
```

React can batch these state updates into one render.

**Important distinction:**

```javascript
setCount(count + 1);

console.log(count);
```

The console might still show the previous value because state updates are scheduled, not immediately reflected in the current render.

For multiple updates based on previous state, use functional updates:

```javascript
setCount(prev => prev + 1);
```

**Senior-level point:** Batching reduces unnecessary renders, but it does not make state updates synchronous.


</details>

