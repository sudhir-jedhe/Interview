# Approach 1: Local React state

### **Approach 1: Local React state**

```typescript
const [students, setStudents] = useState<Student[]>([]);

async function handleCreateStudent(input: StudentInput) {
  const response = await fetch("/api/students", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error("Unable to create student");
  }

  const result = await response.json();

  setStudents((current) => [...current, result.student]);
}
```

React receives the new array and renders the new student.

