# **What are TypedArrays and when would you use them in JavaScript?**

**TypedArrays** are JavaScript objects that allow you to work with binary data using arrays of a specific numeric data type.

Unlike normal JavaScript arrays, TypedArrays store values in a fixed-size binary format.

They are particularly useful when working with:

- Binary data.
- Images and audio processing.
- WebSockets and network protocols.
- File processing.
- WebGL and graphics.
- Large numerical datasets.

## **1. Normal Array vs TypedArray**

**Normal JavaScript array:**

```javascript
const numbers = [10, 20, 30, 40];

console.log(numbers);
```

A normal array can contain different types of values:

```javascript
const data = [10, "Hello", true, { id: 1 }];
```

**TypedArray:**

```javascript
const numbers = new Int8Array([10, 20, 30, 40]);

console.log(numbers);
```

An `Int8Array` stores signed 8-bit integers.

For example:

```javascript
const numbers = new Int8Array([10, 20, 300]);

console.log(numbers);
// Int8Array(3) [10, 20, 44]
```

Why 44 instead of 300?

Because a signed 8-bit integer supports values from -128 to 127. The value 300 wraps around within that range.

## **2. Different types of TypedArrays**

JavaScript provides several TypedArray types.

| TypedArray        | Data type               | Range / precision            |
| ----------------- | ----------------------- | ---------------------------- |
| Int8Array         | Signed 8-bit integer    | -128 to 127                  |
| Uint8Array        | Unsigned 8-bit integer  | 0 to 255                     |
| Uint8ClampedArray | Clamped 8-bit integer   | 0 to 255                     |
| Int16Array        | Signed 16-bit integer   | -32,768 to 32,767            |
| Uint16Array       | Unsigned 16-bit integer | 0 to 65,535                  |
| Int32Array        | Signed 32-bit integer   | -2³¹ to 2³¹ - 1              |
| Uint32Array       | Unsigned 32-bit integer | 0 to 2³² - 1                 |
| Float32Array      | 32-bit floating point   | Approx. 6–7 decimal digits   |
| Float64Array      | 64-bit floating point   | Approx. 15–16 decimal digits |
| BigInt64Array     | Signed 64-bit BigInt    | 64-bit signed range          |
| BigUint64Array    | Unsigned 64-bit BigInt  | 0 to 2⁶⁴ - 1                 |

## **3. How do TypedArrays work?**

TypedArrays work with two important concepts:

1. **ArrayBuffer:** A fixed-length block of raw binary memory.
2. **TypedArray:** A view that interprets the buffer using a specific data type.

Example:

```javascript
// Create 8 bytes of memory
const buffer = new ArrayBuffer(8);

// Create a view using 8-bit unsigned integers
const numbers = new Uint8Array(buffer);

numbers[0] = 100;
numbers[1] = 200;

console.log(numbers);
// Uint8Array(8) [100, 200, 0, 0, 0, 0, 0, 0]
```

Here:

- `ArrayBuffer(8)` allocates 8 bytes.
- `Uint8Array` interprets each byte as an unsigned integer.
- Each element occupies 1 byte.

[【图文讲解】JavaScript二进制数据处理：从内存到类型化视图 - 技术栈](https://images.openai.com/static-rsc-4/uIR95C_Ta_zzEFWkXJLgDhL_0rM5Sz1yPejtKvIJm9DwiqAQDgpR5Y1ENCV8-CGmHRskIxb4j9cM7m8pETzXw5xIMwrZYX2SgiqKTa6UweetTpPRpC6Rjhisd3RFH3wY_4MRMp_A20gYwPZZn-H8d7PEFCy_A10drGChtv_97UM?purpose=inline)

[jishuzhan.net](https://jishuzhan.net/article/2015264236890013697?utm_source=chatgpt.com)

## **4. What is the difference between ArrayBuffer and TypedArray?**

| ArrayBuffer                            | TypedArray                        |
| -------------------------------------- | --------------------------------- |
| Stores raw binary memory               | Provides access to binary memory  |
| Cannot directly read individual values | Reads and writes typed values     |
| Has a fixed byte length                | Has a specific element type       |
| Example: `new ArrayBuffer(16)`         | Example: `new Uint8Array(buffer)` |

Think of it this way:

- ArrayBuffer = Storage.
- TypedArray = View to read or modify that storage.

## **5. Real-world use cases**

### **Example 1: Image processing**

An image consists of pixel data. Each pixel commonly contains RGBA values.

```javascript
const pixels = new Uint8ClampedArray([
  255, 0, 0, 255,   // Red pixel
  0, 255, 0, 255    // Green pixel
]);

console.log(pixels);
```

Each pixel has four values:

- Red
- Green
- Blue
- Alpha (transparency)

The browser's Canvas API uses `Uint8ClampedArray` for image pixel data.

### **Example 2: Working with binary files**

Suppose you receive a binary file from an API.

```javascript
async function readFile() {
  const response = await fetch("/data.bin");

  const buffer = await response.arrayBuffer();

  const bytes = new Uint8Array(buffer);

  console.log(bytes);
}
```

Here:

1. Fetch retrieves the binary response.
2. `arrayBuffer()` reads it as raw binary data.
3. `Uint8Array` allows you to inspect individual bytes.

### **Example 3: WebSocket communication**

When communicating with a server using binary data:

```javascript
const socket = new WebSocket("wss://example.com");

socket.binaryType = "arraybuffer";

socket.onmessage = (event) => {
  const bytes = new Uint8Array(event.data);

  console.log("Received binary data:", bytes);
};
```

This is useful for applications involving real-time binary communication.

## **6. What is DataView?**

`DataView` is another way to access binary data stored in an `ArrayBuffer`.

Unlike TypedArrays, it allows you to read and write different numeric types at arbitrary byte offsets.

```javascript
const buffer = new ArrayBuffer(4);

const view = new DataView(buffer);

view.setInt16(0, 1000);
view.setInt16(2, 2000);

console.log(view.getInt16(0)); // 1000
console.log(view.getInt16(2)); // 2000
```

**When would you use DataView?**

When parsing binary formats or network protocols where different fields have different data types or byte offsets.

## **7. TypedArrays vs Normal Arrays**

| Feature       | Normal Array             | TypedArray                   |
| ------------- | ------------------------ | ---------------------------- |
| Data types    | Mixed types              | Fixed numeric type           |
| Memory format | General JavaScript array | Contiguous binary data       |
| Size          | Dynamically resizable    | Fixed length                 |
| Memory usage  | Generally higher         | More predictable and compact |
| Binary data   | Less convenient          | Designed for binary data     |
| Methods       | Rich array methods       | Typed-array-specific methods |

Note: TypedArrays have some familiar array methods, such as `map()`, `filter()`, `slice()` and `forEach()`, but they do not support every normal Array method.

## **8. Important interview questions**

**Q1. Can TypedArrays store strings?**

No. TypedArrays store numeric values of a specific type. Strings need encoding, such as UTF-8, before being represented as bytes.

**Q2. Can multiple TypedArrays share the same ArrayBuffer?**

Yes.

```javascript
const buffer = new ArrayBuffer(8);

const first = new Uint8Array(buffer);
const second = new Uint16Array(buffer);

first[0] = 100;

console.log(second[0]);
```

Both views access the same underlying memory.

**Q3. Are TypedArrays always faster than normal arrays?**

Not necessarily. They provide predictable binary storage and can be more memory-efficient for numeric workloads. Actual performance depends on the operation and JavaScript engine.

**Q4. What happens when you assign a value outside the TypedArray range?**

For integer TypedArrays, values are converted according to the element type. For example:

```javascript
const arr = new Uint8Array(1);

arr[0] = 300;

console.log(arr[0]); // 44
```

`Uint8ClampedArray` behaves differently: values are clamped to the 0–255 range.

## **9. Interview-ready answer**

"TypedArrays are JavaScript objects used to work with binary data in a memory-efficient and predictable way. Unlike normal arrays, each TypedArray has a fixed numeric data type, such as Int8Array, Uint8Array or Float32Array. They work on top of ArrayBuffer, which stores raw binary memory. I would use them for image processing, audio processing, WebGL, binary file handling and WebSocket communication."

## **10. Test your understanding**

**1. What does ArrayBuffer store?**

JavaScript objects

Raw binary data

Strings

HTML elements

Correct — ArrayBuffer represents a fixed-length block of raw binary memory.

**2. Which TypedArray is commonly used for RGBA pixel data?**

Int32Array

Float64Array

Uint8ClampedArray

BigInt64Array

Incorrect — Uint8ClampedArray stores pixel channel values from 0 to 255.

**3. Can two TypedArrays share the same ArrayBuffer?**

Yes

No

Correct — Multiple views can access the same underlying buffer.

**4. When would you prefer DataView?**

Rendering React components

Parsing binary data with different types and offsets

Filtering normal arrays

Handling CSS

Correct — DataView supports multiple numeric types at arbitrary byte offsets.

**Score: 3/4**

Try again
