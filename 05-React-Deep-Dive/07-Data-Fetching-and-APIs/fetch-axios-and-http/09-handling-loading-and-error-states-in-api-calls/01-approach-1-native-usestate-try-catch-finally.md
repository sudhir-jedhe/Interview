# Approach 1: Native useState + try/catch/finally

#### Approach 1: Native `useState` + `try/catch/finally`

Always use a `finally` block to guarantee that `loading` turns `false`, whether the network call succeeds or fails.

```js
import React, { useState, useEffect } from "react";
import axios from "axios";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null); // Reset previous errors

    try {
      const response = await axios.get("https://api.example.com/users");
      setUsers(response.data);
    } catch (err) {
      // Extract specific server error message or fallback to default
      const message =
        err.response?.data?.message || err.message || "Something went wrong!";
      setError(message);
    } finally {
      // Guarantees loading stops regardless of success or error
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 1. Loading UI
  if (loading) {
    return <div className="spinner">Loading users...</div>;
  }

  // 2. Error UI with Retry Option
  if (error) {
    return (
      <div className="error-box">
        <p>Error: {error}</p>
        <button onClick={fetchUsers}>Retry</button>
      </div>
    );
  }

  // 3. Success UI
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

export default UserList;
```

---
