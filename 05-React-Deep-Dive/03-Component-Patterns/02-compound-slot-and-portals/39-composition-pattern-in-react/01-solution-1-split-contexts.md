# Solution 1: Split Contexts

### **Solution 1: Split Contexts**

Separate frequently changing state from stable actions.

```javascript
const ActiveTabContext = createContext(null);
const SetActiveTabContext = createContext(null);
```

Provider:

```js
function TabsProvider({ children }) {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <SetActiveTabContext.Provider value={setActiveTab}>
      <ActiveTabContext.Provider value={activeTab}>
        {children}
      </ActiveTabContext.Provider>
    </SetActiveTabContext.Provider>
  );
}
```

Now components that only consume the setter don't subscribe to active-tab changes.
