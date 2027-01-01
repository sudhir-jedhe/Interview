# Solution 1: Use predefined variants

### **Solution 1: Use predefined variants**

```javascript
const Transaction = styled.div`
  color: ${({ $status }) => {
    const colors = {
      success: "green",
      failed: "red",
      pending: "orange"
    };

    return colors[$status] || "gray";
  }};
`;
```

