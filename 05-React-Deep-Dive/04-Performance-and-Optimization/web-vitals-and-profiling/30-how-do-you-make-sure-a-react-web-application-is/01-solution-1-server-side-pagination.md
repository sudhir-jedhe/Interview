# Solution 1: Server-side pagination

### **Solution 1: Server-side pagination**

Instead of fetching all records:

```http
GET /api/transactions?page=1&limit=50
```

Fetch records page by page.

