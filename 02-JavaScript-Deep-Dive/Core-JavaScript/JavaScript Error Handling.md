# **JavaScript Error Handling**

**Error handling in JavaScript** is the process of detecting, managing and recovering from errors so that an application does not crash unexpectedly.

JavaScript provides `try`, `catch`, `throw` and `finally` to handle runtime errors.

## **1. try, catch, throw and finally**

### **1. try**

The `try` block contains code that might generate an error.

```javascript
try {
  let result = 10 / 0;
  console.log(result);
}
```

### **2. catch**

The `catch` block executes when an exception is thrown inside the associated `try` block.

```javascript
try {
  let result = undefinedVariable;
} catch (error) {
  console.log("Something went wrong:", error.message);
}
```

Output:

```plaintext
Something went wrong: undefinedVariable is not defined
```

### **3. throw**

The `throw` statement allows us to generate custom errors.

```javascript
function withdraw(amount, balance) {
  if (amount <= 0) {
    throw new Error("Amount must be greater than zero");
  }

  if (amount > balance) {
    throw new Error("Insufficient balance");
  }

  return balance - amount;
}

try {
  console.log(withdraw(15000, 10000));
} catch (error) {
  console.log(error.message);
}
```

Output:

```plaintext
Insufficient balance
```

### **4. finally**

The `finally` block executes after the `try` and `catch` blocks, regardless of whether an error occurred.

It is commonly used for cleanup operations.

```javascript
try {
  console.log("Processing payment");

  throw new Error("Payment failed");
} catch (error) {
  console.log(error.message);
} finally {
  console.log("Payment processing completed");
}
```

Output:

```plaintext
Processing payment
Payment failed
Payment processing completed
```

## **2. JavaScript Error Object**

JavaScript provides a built-in `Error` object.

It contains useful properties:

| Property  | Description                                                                     |
| --------- | ------------------------------------------------------------------------------- |
| `name`    | Error type or name.                                                             |
| `message` | Description of the error.                                                       |
| `stack`   | Stack trace showing where the error occurred (implementation-dependent format). |

Example:

```javascript
try {
  throw new Error("Invalid customer details");
} catch (error) {
  console.log(error.name);    // Error
  console.log(error.message); // Invalid customer details
  console.log(error.stack);   // Stack trace
}
```

## **3. Types of JavaScript Errors**

JavaScript has several built-in error types.

### **1. EvalError**

Historically associated with errors involving `eval()`. Modern JavaScript rarely uses this error type.

### **2. RangeError**

Occurs when a value is outside the permitted range.

```javascript
try {
  const arr = new Array(-5);
} catch (error) {
  console.log(error.name);
  // RangeError
}
```

### **3. ReferenceError**

Occurs when accessing a variable that cannot be resolved.

```javascript
try {
  console.log(userName);
} catch (error) {
  console.log(error.name);
  // ReferenceError
}
```

### **4. SyntaxError**

Occurs when JavaScript code has invalid syntax or when parsing invalid JSON.

```javascript
try {
  JSON.parse("{name: 'John'}");
} catch (error) {
  console.log(error.name);
  // SyntaxError
}
```

### **5. TypeError**

Occurs when an operation is performed on an inappropriate type or value.

```javascript
try {
  let user = null;
  console.log(user.name);
} catch (error) {
  console.log(error.name);
  // TypeError
}
```

### **6. URIError**

Occurs when URI encoding or decoding functions receive an invalid URI sequence.

```javascript
try {
  decodeURIComponent("%");
} catch (error) {
  console.log(error.name);
  // URIError
}
```

### **Error types summary**

| Error            | When it occurs                            |
| ---------------- | ----------------------------------------- |
| `EvalError`      | Legacy error associated with `eval()`.    |
| `RangeError`     | Value outside an allowed range.           |
| `ReferenceError` | Invalid or unresolved variable reference. |
| `SyntaxError`    | Invalid JavaScript syntax or parsing.     |
| `TypeError`      | Invalid operation for a value's type.     |
| `URIError`       | Invalid URI encoding/decoding sequence.   |

Other built-in errors worth knowing include `AggregateError` and `InternalError` (the latter is non-standard).

## **4. Real-world scenario: React API error handling**

Imagine a wealth-management dashboard fetching customer investment details.

What happens if:

- API returns a 500 server error?
- Network connection fails?
- API returns invalid data?
- Customer information is unavailable?

We should handle these cases gracefully.

```javascript
import { useEffect, useState } from "react";

function InvestmentDetails() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchInvestments() {
      try {
        const response = await fetch(
          "/api/investments",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Unable to fetch investments");
        }

        const result = await response.json();

        if (!Array.isArray(result)) {
          throw new Error("Invalid investment data");
        }

        setData(result);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchInvestments();

    return () => controller.abort();
  }, []);

  if (loading) return <p>Loading investments...</p>;

  if (error) return <p>{error}</p>;

  if (!data?.length) return <p>No investments found.</p>;

  return (
    <ul>
      {data.map((investment) => (
        <li key={investment.id}>
          {investment.name}
        </li>
      ))}
    </ul>
  );
}
```

**What is happening here?**

1. `try` executes the API request.
2. `throw` generates an error for unsuccessful HTTP responses or invalid data.
3. `catch` handles the error and displays a message.
4. `finally` updates the loading state.
5. `AbortController` cancels the request when the component unmounts.

**Important interview point:** `fetch()` does not automatically throw an error for HTTP status codes like 404 or 500. You must check `response.ok`.

## **5. Important interview concepts**

### **A. Does try/catch handle asynchronous errors?**

It handles errors from an awaited Promise inside the `try` block.

```javascript
async function getUser() {
  try {
    const response = await fetch("/api/user");
    const data = await response.json();

    console.log(data);
  } catch (error) {
    console.log("API error:", error.message);
  }
}
```

Without `await`, a rejected Promise is not caught by the surrounding synchronous `try/catch`.

### **B. What is the difference between throw and return?**

| throw                                  | return                            |
| -------------------------------------- | --------------------------------- |
| Signals an error.                      | Returns a value from a function.  |
| Transfers control to an error handler. | Exits the function normally.      |
| Can be caught using try/catch.         | Does not trigger catch by itself. |

### **C. Can finally execute even when return is used?**

Yes.

```javascript
function test() {
  try {
    return "Try block";
  } finally {
    console.log("Finally executed");
  }
}

console.log(test());
```

Output:

```plaintext
Finally executed
Try block
```

Be careful: a `return` or `throw` inside `finally` can override an earlier return value or exception.

### **D. Does try/catch catch errors in setTimeout?**

Not when the error happens later inside the callback.

```javascript
try {
  setTimeout(() => {
    throw new Error("Timer error");
  }, 1000);
} catch (error) {
  console.log("Caught:", error.message);
}
```

The surrounding `catch` will not catch that error because the callback executes later, outside the original `try` block.

Instead:

```javascript
setTimeout(() => {
  try {
    throw new Error("Timer error");
  } catch (error) {
    console.log("Caught:", error.message);
  }
}, 1000);
```

## **6. Interview-ready answer**

"JavaScript provides error-handling mechanisms such as try, catch, throw and finally. The try block contains code that may fail, catch handles exceptions, throw allows us to generate custom errors, and finally executes cleanup code regardless of success or failure. JavaScript also provides built-in error types such as TypeError, ReferenceError, SyntaxError and RangeError. In React applications, I use these mechanisms to handle API failures, invalid responses and asynchronous operations gracefully."

## **7. Senior JavaScript interview quiz**

**Test your understanding**

5 questions

**1. Which block executes regardless of whether an exception occurs?**

try

catch

finally

**2. Which error occurs when accessing a property on null?**

ReferenceError

TypeError

RangeError

**3. Does fetch reject automatically for HTTP 500?**

Yes

No

**4. Can an outer try/catch catch an error thrown later inside setTimeout?**

Yes

No

**5. What happens if finally contains a return statement?**

It is ignored

It can override the earlier return or exception

It always throws TypeError

Submit answers
