# Key Features

The goal of the `customExpect` function is to mimic the behavior of testing assertions like `expect(actual).toBe(expected)` and `expect(actual).not.toBe(expected)` often used in testing frameworks like Jest. Let's break down the implementation and go through the various approaches you've presented.

### **Key Features**

1. **`toBe(expected)`**: Checks if `actual` is equal to `expected`. If not, it throws an error.
2. **`not.toBe(expected)`**: Checks if `actual` is not equal to `expected`. If they are equal, it throws an error.
3. **Error Handling**: When assertions fail, they should throw an error with a meaningful message.

### Let's look at your solutions and provide a final working version

