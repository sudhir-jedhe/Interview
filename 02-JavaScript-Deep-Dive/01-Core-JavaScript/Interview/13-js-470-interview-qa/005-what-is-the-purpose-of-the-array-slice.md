# What Is The Purpose Of The Array Slice

5. ### What is the purpose of the array slice method

   The **slice()** method returns the selected elements in an array as a new array object. It selects the elements starting at the given start argument, and ends at the given optional end argument without including the last element. If you omit the second argument then it selects till the end of the array. This method can also accept negative index which counts back from the end of the array.

   Some of the examples of this method are,

   ```javascript
   let arrayIntegers = [1, 2, 3, 4, 5];
   let arrayIntegers1 = arrayIntegers.slice(0, 2); // returns [1,2]
   let arrayIntegers2 = arrayIntegers.slice(2, 3); // returns [3]
   let arrayIntegers3 = arrayIntegers.slice(4); //returns [5]
   let arrayIntegers4 = arrayIntegers.slice(-3, -1); //returns [3, 4]
   ```

   **Note:** Slice method doesn't mutate the original array but it returns the subset as a new array.

   **[⬆ Back to Top](#table-of-contents)**

