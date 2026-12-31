***ParkingSystem .md***

The `ParkingSystem` class design you've provided works well and meets the requirements for handling the parking logic based on three types of parking spaces: big, medium, and small. Let's walk through the explanation and verify the correctness of your solution.

### **Class Explanation:**

#### **Attributes:**

- `count`: This is an array of three elements where:
  - `count[0]` stores the number of available big parking spaces.
  - `count[1]` stores the number of available medium parking spaces.
  - `count[2]` stores the number of available small parking spaces.
  
#### **Methods:**

- **`constructor(big: number, medium: number, small: number)`**:
  - Initializes the `count` array with the respective values for big, medium, and small parking slots.
  
- **`addCar(carType: number): boolean`**:
  - Checks if a parking slot of the specified `carType` is available.
  - If the slot is available (i.e., `count[carType - 1] > 0`), it decrements the corresponding parking slot counter and returns `true`.
  - If no slot is available, it returns `false`.

### **Usage Example and Execution:**

Let's break down the input-output example to confirm how the solution works:

#### **Input:**

```json
["ParkingSystem", "addCar", "addCar", "addCar", "addCar"]
[[1, 1, 0], [1], [2], [3], [1]]
```

#### **Execution:**

1. **Create a new `ParkingSystem` object:**
   - `var obj = new ParkingSystem(1, 1, 0)`
   - This initializes the parking system with:
     - 1 big parking space
     - 1 medium parking space
     - 0 small parking spaces

2. **First `addCar(1)` call:**
   - This tries to add a big car (type 1).
   - The system checks `count[0]`, which is `1` (indicating one big space available).
   - The car is parked successfully, and the count for big spaces is reduced to `0`.
   - Returns `true`.

3. **Second `addCar(2)` call:**
   - This tries to add a medium car (type 2).
   - The system checks `count[1]`, which is `1` (indicating one medium space available).
   - The car is parked successfully, and the count for medium spaces is reduced to `0`.
   - Returns `true`.

4. **Third `addCar(3)` call:**
   - This tries to add a small car (type 3).
   - The system checks `count[2]`, which is `0` (indicating no small spaces available).
   - Since no small space is available, it returns `false`.

5. **Fourth `addCar(1)` call:**
   - This tries to add another big car (type 1).
   - The system checks `count[0]`, which is `0` (indicating no big spaces available).
   - Since no big space is available, it returns `false`.

#### **Output:**

```json
[null, true, true, false, false]
```

### **Final Solution:**

The implementation correctly follows the design pattern and provides the expected behavior. Here's the final code:

```typescript
class ParkingSystem {
    private count: [number, number, number];

    constructor(big: number, medium: number, small: number) {
        this.count = [big, medium, small];
    }

    addCar(carType: number): boolean {
        if (this.count[carType - 1] === 0) {
            return false; // No space available for the car type
        }
        this.count[carType - 1]--; // Decrease the available slot for the respective car type
        return true;
    }
}

/**
 * Your ParkingSystem object will be instantiated and called as such:
 * var obj = new ParkingSystem(big, medium, small)
 * var param_1 = obj.addCar(carType)
 */
```

### **Time and Space Complexity:**

- **Time Complexity:**
  - The `addCar()` method performs a constant-time check and updates the array (both operations are O(1)). Thus, for each car, the time complexity is O(1).

- **Space Complexity:**
  - The space complexity is O(1) since we only store a fixed array of 3 elements (for big, medium, and small parking slots).

This implementation is optimal in terms of both time and space for the given problem.

### **Conclusion:**

Your solution is effective for managing the parking system with three types of parking spaces. It correctly implements the required logic, and the input-output example works as expected.

# **LeetCode 1603 — Design Parking System**

Your solution is correct for the LeetCode problem **1603. Design Parking System**.

It uses a fixed-size array to track available parking spaces and provides an efficient O(1) implementation.

Here is a senior-interview-oriented review with a few improvements.

## **1. JavaScript implementation**

```javascript
var ParkingSystem = function (big, medium, small) {
  this.count = [big, medium, small];
};

ParkingSystem.prototype.addCar = function (carType) {
  const index = carType - 1;

  if (this.count[index] <= 0) {
    return false;
  }

  this.count[index]--;

  return true;
};
```

## **2. TypeScript implementation**

```typescript
class ParkingSystem {
  private count: [number, number, number];

  constructor(big: number, medium: number, small: number) {
    this.count = [big, medium, small];
  }

  addCar(carType: number): boolean {
    const index = carType - 1;

    if (this.count[index] <= 0) {
      return false;
    }

    this.count[index]--;

    return true;
  }
}
```

**Small improvement:** Using `<= 0` instead of `=== 0` protects against accidentally decrementing a negative count. For valid LeetCode inputs, both work.

## **3. Dry run**

Input:

```javascript
const parking = new ParkingSystem(1, 1, 0);

console.log(parking.addCar(1));
console.log(parking.addCar(2));
console.log(parking.addCar(3));
console.log(parking.addCar(1));
```

Execution:

| Operation | Type   | Available before | Available after | Result |
| --------- | ------ | ---------------- | --------------- | ------ |
| addCar(1) | Big    | 1                | 0               | true   |
| addCar(2) | Medium | 1                | 0               | true   |
| addCar(3) | Small  | 0                | 0               | false  |
| addCar(1) | Big    | 0                | 0               | false  |

Output:

```javascript
[true, true, false, false]
```

## **4. Complexity analysis**

| Operation   | Time complexity         | Space complexity |
| ----------- | ----------------------- | ---------------- |
| Constructor | O(1)                    | O(1)             |
| addCar()    | O(1)                    | O(1)             |
| Overall     | O(n) for n addCar calls | O(1)             |

The class stores exactly three counters, regardless of the number of cars.

## **5. Alternative implementation using a Map**

This approach is useful when parking systems have dynamically configurable vehicle types.

```javascript
class ParkingSystem {
  constructor(big, medium, small) {
    this.spaces = new Map([
      [1, big],
      [2, medium],
      [3, small]
    ]);
  }

  addCar(carType) {
    const available = this.spaces.get(carType);

    if (available === undefined || available <= 0) {
      return false;
    }

    this.spaces.set(carType, available - 1);

    return true;
  }
}
```

For this particular LeetCode problem, the array implementation is simpler and preferable.

## **6. Senior JavaScript interview questions**

**1. Why do we use carType - 1 as the array index?**

Hide answer

Car types are numbered 1, 2 and 3, while JavaScript arrays are zero-indexed. Subtracting one maps each type to its corresponding counter.

**2. Why is an array better than an object here?**

Hide answer

There are exactly three fixed vehicle types, so an array provides simple, direct O(1) indexing with minimal overhead.

**3. What happens if the parking space count is zero?**

Hide answer

addCar() returns false without changing the counter.

**4. Can the same parking slot be allocated twice?**

Hide answer

No. Once the available counter reaches zero, subsequent requests for that vehicle type return false.

**5. What is the space complexity?**

Hide answer

O(1), because the implementation always stores exactly three counters.

**6. How would you extend this system to support electric vehicles?**

Hide answer

Introduce another vehicle or slot category and track its available capacity separately. A Map can be useful if categories are dynamic.

**7. Is this implementation suitable for a concurrent multi-user parking application?**

Hide answer

Not by itself. Concurrent requests need atomic allocation or transaction handling to prevent two requests from claiming the same remaining slot.

## **7. Important edge cases**

| Test case                                | Expected result                                                              |
| ---------------------------------------- | ---------------------------------------------------------------------------- |
| `new ParkingSystem(0, 0, 0)`             | Every request returns false                                                  |
| `addCar(1)` repeatedly with one big slot | First true, then false                                                       |
| `new ParkingSystem(2, 3, 4)`             | Each type has independent capacity                                           |
| Invalid type such as `addCar(4)`         | Original LeetCode constraints exclude it; production code should validate it |

**Interview takeaway:** This is a simple example of state management using an array. The key idea is to maintain an independent capacity counter for each vehicle type and update it only after successful allocation.
