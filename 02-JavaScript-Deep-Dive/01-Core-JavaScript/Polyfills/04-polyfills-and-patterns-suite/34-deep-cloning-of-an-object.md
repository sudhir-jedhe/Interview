# Deep Cloning of an Object

### 1. **Deep Cloning of an Object**

Deep cloning refers to creating a completely new object that replicates the structure of the original object, including nested objects or arrays. This is different from a shallow clone, where nested objects are referenced, not copied.

#### Example

```javascript
const original = {
  name: "John",
  address: {
    city: "New York",
    zip: "10001"
  }
};

// Deep cloning using JSON methods
const cloned = JSON.parse(JSON.stringify(original));

console.log(cloned); // { name: 'John', address: { city: 'New York', zip: '10001' } }
cloned.address.city = "Los Angeles";
console.log(original.address.city); // New York (unchanged)

```

This method works for most data types but has limitations, such as not handling functions or circular references. For more complex objects, you can use libraries like Lodash (`_.cloneDeep()`).

---

