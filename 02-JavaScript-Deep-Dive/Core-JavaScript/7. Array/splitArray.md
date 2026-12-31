***splitArray.md***

```js
function splitArray(nums) {
    const freq = new Map();
    for (let num of nums) {
        if (!freq.has(num)) {
            freq.set(num, 0);
        }
        freq.set(num, freq.get(num) + 1);
    }
    
    // Check if any element appears more than twice
    for (let count of freq.values()) {
        if (count > 2) {
            return false;
        }
    }
    
    const set1 = new Set();
    const set2 = new Set();
    
    for (let num of nums) {
        if (!set1.has(num)) {
            set1.add(num);
        } else if (!set2.has(num)) {
            set2.add(num);
        }
    }
    
    return set1.size === nums.length / 2 && set2.size === nums.length / 2;
}

// Example usage:
console.log(splitArray([1, 1, 2, 2, 3, 4])); // Output: true
console.log(splitArray([1, 1, 1, 1])); // Output: false

```

```js

function canSplit(nums) {
    if (nums.length % 2 !== 0) {
      return false; // Array length must be even
    }
  
    const set = new Set(nums);
    return set.size === nums.length; // All elements must be distinct
  }
  
  // Example usage
  const nums1 = [1, 1, 2, 2, 3, 4];
  const nums2 = [1, 1, 1, 1];
  console.log(canSplit(nums1)); // Output: true
  console.log(canSplit(nums2)); // Output: false
  

```

### 1. **`splitArray(nums)`**  

This function checks if the given array `nums` can be split into two sets such that:

- The elements of both sets are distinct.
- Each set contains exactly half of the elements in the array.

Additionally, no element in the array should appear more than twice.

### **Explanation of `splitArray(nums)`**

1. **Step 1: Frequency Count**
   - We first create a `Map` called `freq` to store the frequency of each number in the array.
   - For each number in `nums`, if the number hasn't been encountered before, we initialize its count to 0.
   - We then increment the count of each number.

2. **Step 2: Check Frequency**
   - We loop through the values in the `freq` map. If any number appears more than twice, we return `false` because it's impossible to split that number into two distinct sets.

3. **Step 3: Create Two Sets**
   - We then attempt to split the array into two sets, `set1` and `set2`. If a number is not present in `set1`, we add it there.
   - If a number is already in `set1`, we try to add it to `set2`. This ensures that each number appears at most once in each set.

4. **Step 4: Check Set Sizes**
   - Finally, we check if both sets have the same size and if each set contains half of the total elements in the array. If both conditions are met, we return `true`.

### **Example Usage**

```javascript
console.log(splitArray([1, 1, 2, 2, 3, 4])); // Output: true
console.log(splitArray([1, 1, 1, 1])); // Output: false
```

- **Test Case 1**: `[1, 1, 2, 2, 3, 4]`
  - The elements can be split into two sets: `{1, 2, 3}` and `{1, 2, 4}`. Both sets have the same size and all elements are distinct in each set.
  - **Output**: `true`
  
- **Test Case 2**: `[1, 1, 1, 1]`
  - This array has more than two occurrences of `1`, so it cannot be split into two sets with distinct elements.
  - **Output**: `false`

### 2. **`canSplit(nums)`**

This function checks if the given array `nums` can be split into two equal parts, where each part contains distinct elements. The array must have an even length for it to be split into two equal parts.

### **Explanation of `canSplit(nums)`**

1. **Step 1: Check Array Length**
   - If the array length is odd, it can't be split into two equal parts, so we immediately return `false`.

2. **Step 2: Check for Distinct Elements**
   - We use a `Set` to store all unique elements from the array. A `Set` only keeps distinct values, so if the size of the `Set` is equal to the length of the array, all elements are distinct.

3. **Step 3: Final Check**
   - If the size of the `Set` is equal to the length of the array, it means all elements are distinct. We return `true`; otherwise, we return `false`.

### **Example Usage**

```javascript
const nums1 = [1, 1, 2, 2, 3, 4];
const nums2 = [1, 1, 1, 1];
console.log(canSplit(nums1)); // Output: true
console.log(canSplit(nums2)); // Output: false
```

- **Test Case 1**: `[1, 1, 2, 2, 3, 4]`
  - The array has 6 elements, and all elements are distinct (after removing duplicates). It can be split into two sets: `{1, 2, 3}` and `{4}`.
  - **Output**: `true`
  
- **Test Case 2**: `[1, 1, 1, 1]`
  - This array has repeated elements, so it can't be split into two distinct sets.
  - **Output**: `false`

---

### **Summary of the Differences**

- **`splitArray(nums)`** checks for the possibility of splitting the array into two sets with distinct elements, where no element appears more than twice.
  
- **`canSplit(nums)`** checks if the array can be split into two equal parts, where all elements in the array are distinct, and the length of the array is even.

splitArray.md — Split an Array into Two Equal Sets with Distinct Elements
There is an important logical difference between your two implementations.

- splitArray() attempts to divide the elements into two sets, each containing exactly half the original array length, with no duplicates inside either set.
- canSplit() checks whether the original array contains only unique elements. That is a different problem.
Your first implementation has a bug: it can incorrectly return false for valid inputs because it does not balance the two sets correctly.

Let's understand the problem and fix it.

1. Understand the actual requirement
Given an array, determine whether it can be divided into two sets such that:
1. Both sets contain exactly nums.length / 2 elements.
1. Each set contains distinct elements.
1. An element may appear in both sets, but no more than once in either set.
1. Every original array element must be assigned to one of the sets.
For example:
[1, 1, 2, 2, 3, 4]

A valid partition is:
Set 1 = {1, 2, 3}
Set 2 = {1, 2, 4}

Both sets contain three elements and have no internal duplicates.
2. Problem in your first implementation
Your current code uses:
if (!set1.has(num)) {
    set1.add(num);
} else if (!set2.has(num)) {
    set2.add(num);
}

This always prefers set1, even when set1 is already full.

Consider:
[1, 2, 3, 4, 5, 1]

The correct partition is:
Set 1 = {1, 2, 3}
Set 2 = {4, 5, 1}

But your algorithm creates:
Set 1 = {1, 2, 3, 4, 5}
Set 2 = {}

It fails to balance the sets.

There is another issue: the first implementation doesn't check that the array length is even before attempting the partition.
3. Recommended solution: Frequency Map + Greedy Assignment
The key observation is:

An element can appear at most twice in the original array.

Why?

- One occurrence can go into the first set.
- A second occurrence can go into the second set.
- A third occurrence cannot be placed in either set without creating a duplicate.
We can therefore solve this by checking the frequency of each value and then assigning elements to sets with available capacity.
function splitArray(nums) {
    if (!Array.isArray(nums) || nums.length % 2 !== 0) {
        return false;
    }

    const half = nums.length / 2;
    const freq = new Map();

    for (const num of nums) {
        const count = (freq.get(num) || 0) + 1;

        if (count > 2) {
            return false;
        }

        freq.set(num, count);
    }

    return true;
}

console.log(splitArray([1, 1, 2, 2, 3, 4])); // true
console.log(splitArray([1, 1, 1, 1]));       // false
console.log(splitArray([1, 2, 3, 4]));       // true
console.log(splitArray([1, 1, 2]));          // false
console.log(splitArray([1, 1, 2, 2, 3, 3])); // true

Why is checking frequency sufficient?

If the array length is even and no value appears more than twice, every distinct value can contribute one occurrence to each set if duplicated, or one occurrence to either set if unique.

We can always distribute the unique values to fill both sets equally. The construction below makes that explicit.
4. Construct the actual two sets
If the interviewer asks you to return the two sets rather than just true or false, use this implementation:
function splitIntoTwoSets(nums) {
    if (!Array.isArray(nums) || nums.length % 2 !== 0) {
        return null;
    }

    const half = nums.length / 2;
    const freq = new Map();

    // Step 1: Count frequencies
    for (const num of nums) {
        freq.set(num, (freq.get(num) || 0) + 1);

        if (freq.get(num) > 2) {
            return null;
        }
    }

    const set1 = new Set();
    const set2 = new Set();

    // Step 2: Distribute values
    for (const [num, count] of freq) {
        if (count === 2) {
            set1.add(num);
            set2.add(num);
        } else if (set1.size <= set2.size) {
            set1.add(num);
        } else {
            set2.add(num);
        }
    }

    // Step 3: Validate sizes
    if (set1.size !== half || set2.size !== half) {
        return null;
    }

    return [set1, set2];
}

const result = splitIntoTwoSets([1, 1, 2, 2, 3, 4]);

console.log(result?.map(set => [...set]));
// [[1, 2, 3], [1, 2, 4]]

Why does this greedy approach work?

- Every duplicated value is placed in both sets.
- Every single-occurrence value goes into the smaller set.
- Since the total array length is even, the number of single-occurrence values must also be even.
- Therefore, the remaining values can be distributed equally.

5. Why your second solution is incorrect
Your second implementation:
function canSplit(nums) {
    if (nums.length % 2 !== 0) {
        return false;
    }

    const set = new Set(nums);

    return set.size === nums.length;
}

This checks whether every element in the original array is unique.

But duplicates are allowed across the two resulting sets.

For example:
const nums = [1, 1, 2, 2, 3, 4];

Your function returns:
false

But a valid partition exists:
Set 1 = {1, 2, 3}
Set 2 = {1, 2, 4}

So the second implementation solves a different problem.
6. Alternative approaches
Approach A: Frequency Map + Set
This is the recommended approach.

- Build frequencies.
- Reject frequencies greater than two.
- Construct two balanced sets if needed.
Time: O(n) average.

Space: O(u), where u is the number of unique elements.
Approach B: Sort and count consecutive duplicates
function canSplitArray(nums) {
    if (!Array.isArray(nums) || nums.length % 2 !== 0) {
        return false;
    }

    const sorted = [...nums].sort((a, b) => a - b);

    for (let i = 1; i < sorted.length; i++) {
        if (sorted[i] === sorted[i - 1] &&
            i > 1 &&
            sorted[i] === sorted[i - 2]) {
            return false;
        }
    }

    return true;
}

console.log(canSplitArray([1, 1, 2, 2, 3, 4])); // true
console.log(canSplitArray([1, 1, 1, 2, 3, 4])); // false

The check detects three consecutive equal values after sorting.
Property Frequency Map Sorting
Time O(n) average O(n log n)
Extra space O(u) O(n) for copied array
Mutates input No No
Handles general values Yes, with Map equality semantics Requires a suitable comparator
Important: This sorting version assumes numeric inputs. The frequency-map version works with other primitive values too, using Map's key equality rules.
Approach C: Using a Set and counting duplicates
function canSplitArray(nums) {
    if (!Array.isArray(nums) || nums.length % 2 !== 0) {
        return false;
    }

    const seen = new Set();

    for (const num of nums) {
        if (seen.has(num)) {
            seen.delete(num);
        } else {
            seen.add(num);
        }
    }

    // This approach alone is NOT sufficient.
    // It does not detect every value occurring three times.
    return true;
}

This illustrates an important interview lesson: tracking only whether a value has appeared before loses frequency information. A third occurrence can go undetected.

For this problem, use a frequency map rather than this approach.
7. Dry run
Input:
[1, 1, 2, 2, 3, 4]

Frequency map
Value Frequency
1 2
2 2
3 1
4 1
Set construction

1. Value 1 appears twice

   Set 1 = {1}, Set 2 = {1}
2. Value 2 appears twice

   Set 1 = {1, 2}, Set 2 = {1, 2}
3. Value 3 appears once

   Both sets have equal size, so add 3 to Set 1.
4. Value 4 appears once

   Set 2 is smaller, so add 4 to Set 2.
Set 1
3
{1, 2, 3}

Set 2
3
{1, 2, 4}

Valid partition

1. Complexity analysis
Let n be the number of input elements and u the number of distinct values.
Operation Time complexity
Build frequency map O(n) average
Check maximum frequency O(1) per insertion
Construct two sets O(u) average
Validate set sizes O(1)
Overall O(n) average
Space complexity: O(u) for the frequency map and output sets.
2. Edge cases to test
Input Expected result Reason
[] true Two empty sets
[1, 2] true Two singleton sets
[1, 1] true One value in each set
[1, 1, 2, 2] true Both values can appear in both sets
[1, 1, 1, 1] false Frequency exceeds two
[1, 2, 3] false Odd length
[1, 1, 2, 3, 4, 5] true Can form two sets of three
[1, 1, 2, 2, 3, 3] true Three duplicated values
[1, 1, 2, 2, 3, 3, 4, 4] true Four duplicated values
Note that an empty array is valid under the mathematical definition because it can be partitioned into two empty sets. If the application requires nonempty sets, add a separate condition.
3. Senior JavaScript interview questions
Interview practice
15/15 revealed

1.Why is frequency counting required?Because we need to know how many times each value occurs. A value appearing more than twice cannot be placed into two sets without an internal duplicate.

2.Why must the input length be even?Each set must contain exactly half the input elements, so an odd number of elements cannot be divided equally.

3.Can duplicate values exist in both sets?Yes. Each set must contain distinct elements internally, but the same value can appear once in each set.

4.Why is the second canSplit() implementation incorrect?It requires all original elements to be unique, which is stricter than the actual requirement.

5.Why does the greedy construction work?Every duplicated value contributes one element to each set. The remaining single-occurrence values are even in number and can be distributed equally.

6.What is the time complexity of the Map solution?O(n) average time, because each element is processed once with average constant-time Map operations.

7.What happens if a value appears three times?The partition is impossible because both sets would need to contain that value, but each set can contain it only once.

8.Why use Map instead of a plain object?Map supports keys of different types and avoids object-property coercion issues. It also provides direct size and iteration over entries.

9.Can sorting solve this problem?Yes. Sort the values and check whether any value occurs three or more times consecutively. Its time complexity is O(n log n).

 1. How would you return the actual partitions?Build a frequency map, place every duplicated value into both sets, and distribute single-occurrence values to the smaller set.

 2. Does Set compare objects by their contents?No. Set compares objects by reference identity. Two separate objects with identical properties are treated as different values.

 3. What is the difference between Map and Set?Map stores key-value pairs, while Set stores unique values. Map is useful for frequency counting; Set is useful for uniqueness checks.

 4. Does the solution mutate the original array?No. The Map and Set approaches iterate over the original array without modifying it.

 5. Can the frequency solution be optimized further?For integer values in a small known range, a frequency array can replace Map. Otherwise, Map is a suitable general-purpose choice.

 6. How would you test this solution?Test empty and odd-length arrays, all unique values, repeated values occurring twice, values occurring three times, and boundary cases.

Hide all answers
11. Final interview takeaway
Approach What it checks Recommended?
Original splitArray() Frequency + attempted greedy assignment Needs correction
Original canSplit() All original elements are unique No, different problem
Frequency Map Whether a valid partition exists Best
Frequency Map + Sets Returns the actual partition Best for construction
Sorting Detects values occurring more than twice Good alternative
Senior-level insight: The most important part of this problem is recognizing the mathematical condition: the input length must be even, and no value can occur more than twice. Once these conditions hold, a valid equal-sized partition always exists.
