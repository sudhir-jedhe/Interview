# **2. State Management**

## **5. Redux Toolkit vs Context API: which would you choose and why?**

Neither is universally better. The choice depends on state complexity, update patterns, application size and debugging requirements.

| Context API                                                | Redux Toolkit                                  |
| ---------------------------------------------------------- | ---------------------------------------------- |
| Built into React                                           | External state management library              |
| Good for simple shared state                               | Good for complex shared state                  |
| No built-in reducer/devtools ecosystem comparable to Redux | Redux DevTools and middleware                  |
| Provider-based subscriptions                               | Selector-based subscriptions                   |
| Useful for theme/auth configuration                        | Useful for complex business workflows          |
| Can cause broad consumer updates                           | Selectors help limit updates to relevant state |

### **Context example**

```javascript
const ThemeContext = createContext(null);

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
```

### **Redux Toolkit example**

```javascript
import { createSlice, configureStore } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addItem: (state, action) => {
      state.push(action.payload);
    },
    removeItem: (state, action) =>
      state.filter((item) => item.id !== action.payload),
  },
});

export const { addItem, removeItem } = cartSlice.actions;

const store = configureStore({
  reducer: {
    cart: cartSlice.reducer,
  },
});
```

Redux Toolkit uses Immer internally, so the apparent mutations in reducer code produce immutable state updates.

### **My decision**

- Theme and simple application configuration: Context.
- Complex shopping cart or multi-step business workflows: Redux Toolkit may be appropriate.
- API caching and server-state synchronization: TanStack Query or RTK Query.
- Local form input: component state or a form library.

Don't put every API response into Redux just because Redux is installed.

## **6. How do you maintain shared state across different parts of an application?**

First identify the ownership and lifetime of the state.

For example:

| State                      | Suitable approach                      |
| -------------------------- | -------------------------------------- |
| Input field value          | Local `useState`                       |
| Open modal                 | Local state or lifted state            |
| Theme                      | Context                                |
| Authentication session     | Context or a suitable auth-state layer |
| Complex cart               | Redux Toolkit or another store         |
| Server-side user profile   | TanStack Query / RTK Query             |
| URL filters and pagination | URL search parameters                  |

### **Example: Lift state to common parent**

```javascript
function Dashboard() {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <>
      <UserList onSelect={setSelectedUser} />
      <UserDetails user={selectedUser} />
    </>
  );
}
```

For distant components, use Context or a dedicated state store rather than passing props through many unrelated components.

**Senior-level point:** Shared state should have a clear source of truth. Avoid maintaining the same value independently in Context, Redux, local state and URL parameters without a synchronization strategy.

## **7. How do you update nested or complex state without mutation?**

React state should be treated as immutable.

### **Incorrect**

```javascript
const [user, setUser] = useState({
  name: "John",
  address: {
    city: "Pune",
  },
});

user.address.city = "Mumbai";
setUser(user);
```

This mutates the existing object and retains the same reference.

### **Correct**

```javascript
setUser((prev) => ({
  ...prev,
  address: {
    ...prev.address,
    city: "Mumbai",
  },
}));
```

For deeply nested state, consider:

- `useReducer`
- Normalized state structures
- Redux Toolkit / Immer
- Dedicated state-management libraries

### **Example with useReducer**

```javascript
function reducer(state, action) {
  switch (action.type) {
    case "UPDATE_CITY":
      return {
        ...state,
        address: {
          ...state.address,
          city: action.city,
        },
      };

    default:
      return state;
  }
}

function Profile() {
  const [user, dispatch] = useReducer(reducer, {
    name: "John",
    address: {
      city: "Pune",
    },
  });

  return (
    <button
      onClick={() =>
        dispatch({
          type: "UPDATE_CITY",
          city: "Mumbai",
        })
      }
    >
      {user.address.city}
    </button>
  );
}
```

## **8. What is the difference between client state and server state?**

This is a very important senior-level distinction.

| Client state                                   | Server state                        |
| ---------------------------------------------- | ----------------------------------- |
| Owned by frontend                              | Authoritative data owned by backend |
| Often synchronous                              | Usually asynchronous                |
| UI-specific                                    | Shared or persisted business data   |
| No network synchronization inherently required | Needs fetching and synchronization  |
| Example: open modal                            | Example: customer profile           |
| Example: selected tab                          | Example: transaction history        |

### **Client state example**

```javascript
const [isModalOpen, setIsModalOpen] = useState(false);
```

### **Server state example**

```javascript
const { data, isLoading, error } = useQuery({
  queryKey: ["users"],
  queryFn: getUsers,
});
```

TanStack Query helps manage:

- Caching
- Background refetching
- Request deduplication
- Retries
- Loading and error states
- Cache invalidation

**Interview answer:** "I separate UI state from remote data. I use local state or Redux for client-owned state, and a server-state library for remote data lifecycle, caching and synchronization."

