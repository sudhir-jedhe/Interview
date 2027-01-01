# Approach 2: Token version

### **Approach 2: Token version**

Store a token version for each user in the database.

JWT:

```json
{
  "sub": "12345",
  "tokenVersion": 2
}
```

On logout-all-devices or a security event:

```javascript
await User.updateOne({ _id: userId }, { $inc: { tokenVersion: 1 } });
```

During verification, compare the JWT's version against the current database value.

