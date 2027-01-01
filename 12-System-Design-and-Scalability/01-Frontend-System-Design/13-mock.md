# Component implementation

To test a React component that fetches data using **Axios**, I would mock Axios using **Jest's **`jest.mock()` so that tests don't make actual API calls.

This allows us to test loading, success, and error states independently of the backend API.

### **1. Component implementation**

```js
import { useEffect, useState } from "react";
import axios from "axios";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("/api/users")
      .then((response) => {
        setUsers(response.data);
      })
      .catch(() => {
        setError("Failed to fetch users");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

export default Users;
```

### **2. Mock Axios using Jest and React Testing Library**

```javascript
import { render, screen } from "@testing-library/react";
import axios from "axios";
import Users from "./Users";

jest.mock("axios");

describe("Users Component", () => {
  test("displays users when API call succeeds", async () => {
    axios.get.mockResolvedValue({
      data: [
        { id: 1, name: "John" },
        { id: 2, name: "David" },
      ],
    });

    render(<Users />);

    expect(screen.getByText("Loading...")).toBeInTheDocument();

    expect(await screen.findByText("John")).toBeInTheDocument();
    expect(screen.getByText("David")).toBeInTheDocument();

    expect(axios.get).toHaveBeenCalledWith("/api/users");
  });

  test("displays error when API call fails", async () => {
    axios.get.mockRejectedValue(new Error("API Error"));

    render(<Users />);

    expect(
      await screen.findByText("Failed to fetch users"),
    ).toBeInTheDocument();
  });
});
```

### **3. Important Jest mocking methods**

| Method                 | Purpose                             |
| ---------------------- | ----------------------------------- |
| `jest.mock("axios")`   | Mocks the Axios library             |
| `mockResolvedValue()`  | Simulates a successful API response |
| `mockRejectedValue()`  | Simulates an API failure            |
| `mockImplementation()` | Provides custom mock behavior       |
| `jest.clearAllMocks()` | Clears mock call history            |

### **4. Real-world banking application example**

Imagine a banking dashboard that fetches customer account details.

You can mock Axios to test:

1. Successful account details retrieval.
2. API failure and error messages.
3. Loading indicators.
4. Empty API responses.
5. Invalid or missing response data.

This ensures component behavior is tested without depending on backend availability.

### **5. Senior-level interview answer**

"I use Jest's `jest.mock('axios')` to mock the Axios library and React Testing Library to test component behavior. I use `mockResolvedValue()` for successful API responses and `mockRejectedValue()` for error scenarios. This isolates the component from the actual backend and allows me to test loading, success, and failure states reliably."

**Key takeaway:** Mock Axios using `jest.mock("axios")` and simulate API responses using `mockResolvedValue()` and `mockRejectedValue()`.
