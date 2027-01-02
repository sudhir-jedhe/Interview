# validateCardNumber Function

The code provided implements a series of functions to validate a credit card number and determine its type based on common card identifiers and formats. It does this by:

1. **Validating the card number format** using **Luhn’s Algorithm**.
2. **Checking for a valid card type** based on the number's length and prefix.
3. **Returning error messages** if the card number doesn't pass the validation or if the card number matches known fraudulent numbers.

Let's break down the main sections of the code and how they work:

### **1. `validateCardNumber` Function**

This function uses **Luhn’s Algorithm** to validate whether the card number is in a valid format or not.

#### **Key Points:**

- It checks if the card number contains only digits and is between 13 to 19 digits long using a regular expression.
- If the format is valid, it calls the `luhnCheck` function to check if the card number passes the Luhn algorithm.

### **2. `luhnCheck` Function**

This function implements **Luhn’s Algorithm**, which is commonly used for validating credit card numbers. It does the following:

- Starts from the last digit and moves backwards through the card number.
- Doubles every other digit, subtracts 9 if the result is greater than 9, and sums all the digits.
- If the sum is divisible by 10, the card number is valid according to Luhn’s algorithm.

### **3. `checkCreditCard` Function**

This is the main function for validating a credit card. It performs several steps:

#### **Steps:**

1. **Check if the card number is provided**: If it's empty, it returns an error.
2. **Remove spaces**: It removes any spaces in the card number to ensure the number is continuous.
3. **Validate using Luhn’s algorithm**: It checks if the card number is valid using the `validateCardNumber` function.
4. **Spam Check**: If the card number matches a known scam card number (`5490997771092064`), it returns an error.
5. **Check card type**:
   - It checks if the card number starts with any of the prefixes defined for known card types (e.g., Visa, MasterCard, American Express).
   - It verifies if the length of the card number matches the valid lengths for that card type.
6. **Return a response**: If the card number is valid, it returns the type of card (e.g., Visa, MasterCard, etc.). If not, it returns an appropriate error message.

### **Response Structure:**

The `createResponse` function returns an object with the following structure:

- `message`: A message describing the result (e.g., error or success message).
- `success`: A boolean indicating whether the validation was successful.
- `type`: The type of card if validation is successful.

### **Card Type Definitions:**

The card types are predefined in the `cardTypes` array. Each card type includes:

- `name`: The name of the card (e.g., Visa, MasterCard, etc.).
- `length`: The valid lengths for the card number (e.g., 13, 16, etc.).
- `prefixes`: The valid prefixes (e.g., 4 for Visa, 51-55 for MasterCard).
- `checkdigit`: A boolean indicating whether the card has a check digit (always `true` here).

### **Sample Inputs and Outputs**

#### **Input 1:**

```javascript
console.log(checkCreditCard("4111 1111 1111 1111"));
```

- This card number is valid and belongs to **Visa**. The output would be:

```javascript
{
  message: null,
  success: true,
  type: "Visa"
}
```

#### **Input 2:**

```javascript
console.log(checkCreditCard("3400 0000 0000 009"));
```

- This card number is valid and belongs to **AmEx (American Express)**. The output would be:

```javascript
{
  message: null,
  success: true,
  type: "AmEx"
}
```

#### **Sample Error Output:**

If an invalid card number is provided or a known scam number is detected, the output will include a relevant error message.

For example, if the input is a scam number:

```javascript
console.log(checkCreditCard("5490 9977 7109 2064"));
```

The output would be:

```javascript
{
  message: "Warning! This credit card number is associated with a scam attempt",
  success: false,
  type: null
}
```

### **Improvements or Enhancements:**

- **Additional card types:** More cards can be added to the `cardTypes` array if needed.
- **Spam number detection:** More spam numbers can be added to the check.
- **Internationalization:** Error messages and card types can be localized or configured based on the user's region.
- **Additional card checks:** You could add more specific checks, such as validation of the card's expiration date or issuing country, although those would require more data.

### **Complete Code Example:**

```javascript
const validateCardNumber = (cardNumber) => {
  const cardFormatRegex = new RegExp("^[0-9]{13,19}$");
  if (!cardFormatRegex.test(cardNumber)) {
    return false;
  }
  return luhnCheck(cardNumber);
};

const luhnCheck = (cardNumber) => {
  let checksum = 0;
  let multiplier = 1;

  for (let digitIndex = cardNumber.length - 1; digitIndex >= 0; digitIndex--) {
    let weightedDigit = Number(cardNumber.charAt(digitIndex)) * multiplier;
    if (weightedDigit > 9) {
      checksum += 1;
      weightedDigit -= 10;
    }
    checksum += weightedDigit;

    multiplier = multiplier === 1 ? 2 : 1;
  }

  return checksum % 10 === 0;
};

const checkCreditCard = (rawCardNumber) => {
  const errorMessages = [
    "Unknown card type",
    "No card number provided",
    "Credit card number is in invalid format",
    "Credit card number is invalid",
    "Credit card number has an inappropriate number of digits",
    "Warning! This credit card number is associated with a scam attempt",
  ];

  const createResponse = (success, message = null, type = null) => ({
    message,
    success,
    type,
  });

  const cardTypes = [
    { name: "Visa", length: "13,16", prefixes: "4", checkdigit: true },
    { name: "MasterCard", length: "16", prefixes: "51,52,53,54,55", checkdigit: true },
    { name: "DinersClub", length: "14,16", prefixes: "36,38,54,55", checkdigit: true },
    { name: "CarteBlanche", length: "14", prefixes: "300,301,302,303,304,305", checkdigit: true },
    { name: "AmEx", length: "15", prefixes: "34,37", checkdigit: true },
    { name: "Discover", length: "16", prefixes: "6011,622,64,65", checkdigit: true },
    { name: "JCB", length: "16", prefixes: "35", checkdigit: true },
    { name: "enRoute", length: "15", prefixes: "2014,2149", checkdigit: true },
    { name: "Solo", length: "16,18,19", prefixes: "6334,6767", checkdigit: true },
    { name: "Switch", length: "16,18,19", prefixes: "4903,4905,4911,4936,564182,633110,6333,6759", checkdigit: true },
    { name: "Maestro", length: "12,13,14,15,16,18,19", prefixes: "5018,5020,5038,6304,6759,6761,6762,6763", checkdigit: true },
    { name: "VisaElectron", length: "16", prefixes: "4026,417500,4508,4844,4913,4917", checkdigit: true },
    { name: "LaserCard", length: "16,17,18,19", prefixes: "6304,6706,6771,6709", checkdigit: true },
  ];

  if (rawCardNumber.length === 0) {
    return createResponse(false, errorMessages[1]);
  }

  const normalizedCardNumber = rawCardNumber.replace(/\s/g, "");

  if (!validateCardNumber(normalizedCardNumber)) {
    return createResponse(false, errorMessages[2]);
  }

  if (normalizedCardNumber === "5490997771092064") {
    return createResponse(false, errorMessages[5]);
  }

  let isLengthValid = false;
  let isPrefixValid = false;
  let matchedCardType = "";

  for (let cardIndex = 0; cardIndex < cardTypes.length; cardIndex++) {
    const prefixes = cardTypes[cardIndex].prefixes.split(",");
    for (let prefixIndex = 0; prefixIndex < prefixes.length; prefixIndex++) {
      const prefixRegex = new RegExp("^" + prefixes[prefixIndex]);
      if (prefixRegex.test(normalizedCardNumber)) {
        isPrefixValid = true;
      }
    }

    if (isPrefixValid) {
      const validLengths = cardTypes[cardIndex].length.split(",");
      for (let lengthIndex = 0; lengthIndex < validLengths.length; lengthIndex++) {
        if (normalizedCardNumber.length == validLengths[lengthIndex]) {
          isLengthValid = true;
        }
      }
    }

    if (isLengthValid && isPrefixValid) {
      matchedCardType = cardTypes[cardIndex].name;
      return createResponse(true, null, matchedCardType);
    }
  }

  if (!isPrefixValid) {
    return createResponse(false, errorMessages[3]);
  }

  if (!isLengthValid) {
    return createResponse(false, errorMessages[4]);
  }

  return createResponse(true, null, matchedCardType);
};
```

This code should work seamlessly to validate a card number and determine its type according to predefined card formats and Luhn’s algorithm.
