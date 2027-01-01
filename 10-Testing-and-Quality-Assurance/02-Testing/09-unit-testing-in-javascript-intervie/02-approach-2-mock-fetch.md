# Approach 2: Mock fetch

### **Approach 2: Mock fetch**

```javascript
vi.stubGlobal(
  "fetch",
  vi.fn().mockResolvedValue({
    ok: true,
    json: async () => [
      { id: 1, description: "Salary" }
    ]
  })
);
```

