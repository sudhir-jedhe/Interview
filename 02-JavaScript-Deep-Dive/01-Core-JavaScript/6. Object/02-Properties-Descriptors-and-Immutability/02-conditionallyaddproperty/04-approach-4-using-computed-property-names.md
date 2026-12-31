# Approach 4: Using computed property names

### **Approach 4: Using computed property names**

```javascript
const employee = {
    id: 1,
    name: "Sudhir",
    ...(includeSalary && {
        ["salary"]: 5000
    })
};
```

## **3. Important JavaScript concepts**

| Expression                  | Result                           |
| --------------------------- | -------------------------------- |
| `true && { salary: 5000 }`  | Object                           |
| `false && { salary: 5000 }` | false                            |
| `...false`                  | No properties added              |
| `...null`                   | No properties added              |
| `...undefined`              | No properties added              |
| `..."ABC"`                  | Numeric character keys are added |
| `...{ a: 1 }`               | Property `a` is added            |

**Important:** Object spread copies enumerable own properties. Strings have enumerable character indices, which is why spreading `"ABC"` produces character properties.

## **4. Real-world React scenario**

Imagine an API request where you want to include optional filters only when selected.

```javascript
const filters = {
    status: "active",
    ...(selectedRole && { role: selectedRole }),
    ...(selectedDepartment && {
        department: selectedDepartment
    }),
    ...(includeSalary && {
        salary: 5000
    })
};

fetch("/api/employees", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(filters)
});
```

This keeps the request payload clean by excluding optional properties that aren't selected.

## **5. Senior JavaScript interview questions**

Try solving these scenarios.

**Interview practice**

10/10 answered

**1. How do you conditionally add multiple properties to an object?**

Hide answer

Use multiple conditional spreads: \`...(condition && { key: value })\`.

**2. How do you conditionally add a property based on a nested condition?**

Hide answer

Use a ternary expression or calculate the condition before constructing the object.

**3. What happens if the condition is 0 instead of false?**

Hide answer

The expression evaluates to 0. Object spread ignores this non-object value.

**4. What is the difference between property omission and assigning undefined?**

Hide answer

An omitted property does not exist. An undefined property exists but has an undefined value.

**5. How do you conditionally override an existing property?**

Hide answer

Spread the conditional object after the original object so its value takes precedence.

**6. How do you dynamically add a property using a variable as the key?**

Hide answer

Use computed property syntax: \`{ [key]\: value }\`.

**7. What happens when two spread objects contain the same key?**

Hide answer

The last spread wins.

**8. How would you implement conditional property inclusion in TypeScript?**

Hide answer

Define optional properties and use conditional object construction with appropriate type narrowing.

**9. How do you omit null and undefined properties from an object?**

Hide answer

Iterate over Object.entries() and retain values that are not null or undefined.

**10. How would you conditionally build an API payload without mutating the original object?**

Hide answer

Use object spread to create a new payload and include only the required properties.

## **6. Important interview trick: **`in`** vs **`hasOwnProperty`

```javascript
const employee = {
    id: 1,
    salary: undefined
};

console.log("salary" in employee);
// true

console.log(
    Object.hasOwn(employee, "salary")
);
// true

console.log(employee.salary !== undefined);
// false
```

The property exists even though its value is `undefined`.

If you want to check whether a property exists directly on an object, prefer:

```javascript
Object.hasOwn(employee, "salary");
```

**Remember:** Conditional spread controls whether a property exists; it is different from assigning `undefined` or `null`.
