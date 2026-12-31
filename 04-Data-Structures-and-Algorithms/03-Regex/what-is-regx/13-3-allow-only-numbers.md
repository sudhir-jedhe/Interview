# 3\. Allow Only Numbers

Useful for OTP, PIN, Aadhaar.

function sanitizeNumber(input) {

  return input.replace(/\D/g, "");

}

console.log(

  sanitizeNumber("987-654-3210")

);

// 9876543210

---

# 4\. Allow Only Alphabets

function sanitizeName(input) {

  return input.replace(/[^A-Za-z ]/g, "");

}

sanitizeName("Sudhir123@#$");

// Sudhir

---

# 5\. Remove Multiple Spaces

Before:

Hello     React       World

const result =

  input.replace(/\s+/g, " ").trim();

After:

Hello React World

---

