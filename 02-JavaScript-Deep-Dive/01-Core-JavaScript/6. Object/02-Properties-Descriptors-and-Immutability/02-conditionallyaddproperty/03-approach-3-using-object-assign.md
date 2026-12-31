# Approach 3: Using Object.assign()

### **Approach 3: Using Object.assign()**

```javascript
const employee = Object.assign(
    {
        id: 1,
        name: "Sudhir"
    },
    includeSalary ? { salary: 5000 } : {}
);
```

