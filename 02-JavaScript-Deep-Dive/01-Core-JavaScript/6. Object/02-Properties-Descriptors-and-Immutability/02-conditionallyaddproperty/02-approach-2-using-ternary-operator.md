# Approach 2: Using ternary operator

### **Approach 2: Using ternary operator**

```javascript
const employee = {
    id: 1,
    name: "Sudhir",
    ...(includeSalary ? { salary: 5000 } : {})
};
```

