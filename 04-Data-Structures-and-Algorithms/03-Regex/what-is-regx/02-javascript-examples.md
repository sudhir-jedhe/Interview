# JavaScript Examples

## Validate Email

const regex = /^[^\s@]+@[^\s@]+.[^\s@]+$/;

console.log(regex.test("<john@gmail.com>"));

// true

---

## Validate Mobile Number (India)

const regex = /^[6-9]\d{9}$/;

console.log(regex.test("9876543210"));

// true

---

## Extract Numbers

const text = "Order ID: 12345";

const result = text.match(/\d+/);

console.log(result[0]);

// 12345

---

## Replace All Spaces

const text = "Hello World";

const result = text.replace(/\s/g, "-");

console.log(result);

// Hello-World

---

