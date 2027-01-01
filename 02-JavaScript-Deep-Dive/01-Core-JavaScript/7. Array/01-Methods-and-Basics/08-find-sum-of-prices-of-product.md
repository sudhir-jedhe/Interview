Your code is correct **if you want to calculate the sum of each product's unit price**.

However, because each product also has a `quantity`, there are two different calculations worth understanding.

## **1. Sum of product prices (your implementation)**

```javascript
const totalPrice = products.reduce((sum, product) => sum + product.price, 0);

console.log(totalPrice.toFixed(2));
// 112.21
```

This adds each product's price only once, regardless of quantity.

## **2. Calculate total amount including quantity**

If quantity represents the number of units purchased, calculate:

\\[ \text{Total} = \sum (\text{quantity} \times \text{price}) \\]

```javascript
const totalAmount = products.reduce(
  (sum, product) => sum + product.quantity * product.price,
  0,
);

console.log(totalAmount.toFixed(2));
// 271.91
```

## **3. Calculate subtotal for each product**

```javascript
const productDetails = products.map((product) => ({
  ...product,
  subtotal: product.quantity * product.price,
}));

console.log(productDetails);
```

Example output:

```javascript
[
  { name: "Product 1", quantity: 2, price: 15.99, subtotal: 31.98 },
  { name: "Product 2", quantity: 3, price: 23.49, subtotal: 70.47 },
  { name: "Product 3", quantity: 5, price: 9.99, subtotal: 49.95 },
  { name: "Product 4", quantity: 1, price: 49.99, subtotal: 49.99 },
  { name: "Product 5", quantity: 4, price: 12.75, subtotal: 51.0 },
];
```

## **4. Important JavaScript interview considerations**

| Topic                    | What to consider                                       |
| ------------------------ | ------------------------------------------------------ |
| `reduce()`               | Always initialize the accumulator                      |
| `quantity`               | Multiply quantity by unit price                        |
| Floating-point precision | JavaScript numbers can produce decimal rounding errors |
| Invalid prices           | Validate `price` before calculating                    |
| Empty array              | With initial value `0`, result is `0`                  |
| Immutability             | `reduce()` doesn't modify the original array here      |

**Money calculation tip:** For financial applications, consider storing prices as integer paise instead of floating-point rupees.

```javascript
const totalPaise = products.reduce(
  (sum, product) => sum + product.quantity * Math.round(product.price * 100),
  0,
);

console.log(`₹${(totalPaise / 100).toFixed(2)}`);
```

## **5. Senior JavaScript interview follow-up questions**

1. Calculate the total price using `for...of`, without `reduce()`.
2. Find the most expensive product.
3. Find the product with the highest total subtotal.
4. Calculate the average product price.
5. Group products by category and calculate category totals.
6. Find duplicate product names and merge their quantities.
7. Sort products by total subtotal without mutating the original array.
8. Handle missing, `null`, negative, or invalid prices.
9. Calculate the grand total including tax and discounts.
10. Implement a reusable `calculateCartTotal()` function.

**Key distinction:** `price` is the unit price; `quantity × price` is the product subtotal.

# **JavaScript Product Array – 10 Interview Exercises**

We’ll use the following product array for all examples.

```javascript
const products = [
  { name: "Product 1", category: "Electronics", quantity: 2, price: 15.99 },
  { name: "Product 2", category: "Clothing", quantity: 3, price: 23.49 },
  { name: "Product 3", category: "Electronics", quantity: 5, price: 9.99 },
  { name: "Product 4", category: "Clothing", quantity: 1, price: 49.99 },
  { name: "Product 5", category: "Food", quantity: 4, price: 12.75 },
];
```

## **1. Calculate total price using&#x20;**`for...of`

**Problem:** Calculate the sum of unit prices without using `reduce()`.

```javascript
let totalPrice = 0;

for (const product of products) {
  totalPrice += product.price;
}

console.log(totalPrice.toFixed(2)); // 112.21
```

**Complexity:** O(n) time, O(1) space.

If you want the actual cart value, including quantities:

```javascript
let cartTotal = 0;

for (const product of products) {
  cartTotal += product.price * product.quantity;
}

console.log(cartTotal.toFixed(2)); // 253.39
```

## **2. Find the most expensive product**

**Problem:** Find the product with the highest unit price.

```javascript
let mostExpensive = null;

for (const product of products) {
  if (mostExpensive === null || product.price > mostExpensive.price) {
    mostExpensive = product;
  }
}

console.log(mostExpensive);
```

**Output:**

```javascript
{
  name: "Product 4",
  category: "Clothing",
  quantity: 1,
  price: 49.99
}
```

**Alternative:** `Math.max()` with `map()`.

```javascript
const highestPrice = Math.max(...products.map((product) => product.price));
```

The loop is preferable when you need the complete product object.

## **3. Find the product with the highest total subtotal**

**Problem:** Find the product with the highest `quantity * price`.

```javascript
let highestSubtotalProduct = null;

for (const product of products) {
  const subtotal = product.quantity * product.price;

  if (
    highestSubtotalProduct === null ||
    subtotal > highestSubtotalProduct.subtotal
  ) {
    highestSubtotalProduct = {
      ...product,
      subtotal,
    };
  }
}

console.log(highestSubtotalProduct);
```

**Output:**

```javascript
{
  name: "Product 2",
  category: "Clothing",
  quantity: 3,
  price: 23.49,
  subtotal: 70.47
}
```

**Complexity:** O(n) time, O(1) auxiliary space.

## **4. Calculate the average product price**

**Problem:** Calculate the average unit price.

```javascript
let total = 0;

for (const product of products) {
  total += product.price;
}

const averagePrice = products.length ? total / products.length : 0;

console.log(averagePrice.toFixed(2)); // 22.24
```

Original amountsEqual shares101010

\\(\bar{x} = \frac{10 + 10 + 10}{3} = \frac{30}{3} = 10\\)

x̄ is the arithmetic mean (simple average)

\\(x_1\\)

\\(x_2\\)

\\(x_3\\)

Remove valueAdd value

Give feedback

**Interview follow-up:** What is the difference between average unit price and average cart item value?

- Average unit price: total of prices divided by number of products.
- Average cart item value: total quantity-weighted value divided by total quantity.

## **5. Group products by category and calculate category totals**

**Problem:** Group products and calculate the total cart value for each category.

```javascript
const categoryTotals = {};

for (const product of products) {
  const { category, quantity, price } = product;
  const subtotal = quantity * price;

  if (!categoryTotals[category]) {
    categoryTotals[category] = 0;
  }

  categoryTotals[category] += subtotal;
}

console.log(categoryTotals);
```

**Output:**

```javascript
{
  Electronics: 81.93,
  Clothing: 120.46,
  Food: 51
}
```

**Alternative using&#x20;**`Map`**:**

```javascript
const categoryMap = new Map();

for (const product of products) {
  const subtotal = product.quantity * product.price;

  categoryMap.set(
    product.category,
    (categoryMap.get(product.category) ?? 0) + subtotal,
  );
}

console.log(categoryMap);
```

`Map` is useful when category keys aren't guaranteed to be ordinary strings.

## **6. Find duplicate product names and merge quantities**

**Problem:** Products with the same name should become one product, with their quantities combined.

```javascript
const mergedProducts = new Map();

for (const product of products) {
  const existing = mergedProducts.get(product.name);

  if (existing) {
    existing.quantity += product.quantity;
  } else {
    mergedProducts.set(product.name, { ...product });
  }
}

const result = [...mergedProducts.values()];

console.log(result);
```

**Example input:**

```javascript
const items = [
  { name: "Laptop", quantity: 2, price: 500 },
  { name: "Mouse", quantity: 3, price: 20 },
  { name: "Laptop", quantity: 1, price: 500 },
];
```

**Output:**

```javascript
[
  { name: "Laptop", quantity: 3, price: 500 },
  { name: "Mouse", quantity: 3, price: 20 },
];
```

**Important interview question:** What if duplicate names have different prices?

You need a business rule. You could reject inconsistent prices, keep separate products using an ID, or calculate a weighted average price. Do not silently overwrite the original price.

## **7. Sort products by total subtotal without mutating the original array**

**Problem:** Sort products by descending cart subtotal.

```javascript
const sortedProducts = [...products].sort((a, b) => {
  const subtotalA = a.quantity * a.price;
  const subtotalB = b.quantity * b.price;

  return subtotalB - subtotalA;
});

console.log(sortedProducts);
```

The original `products` array remains unchanged.

**Modern alternative:**

```javascript
const sorted = products.toSorted((a, b) => {
  return b.quantity * b.price - a.quantity * a.price;
});
```

`toSorted()` returns a new array, unlike `sort()`.

**Complexity:** O(n log n) time; O(n) space for the copied array.

## **8. Handle missing,&#x20;**`null`**, negative, or invalid prices**

**Problem:** Calculate the cart total while ignoring invalid products.

```javascript
const items = [
  { name: "Laptop", quantity: 2, price: 500 },
  { name: "Mouse", quantity: 3, price: null },
  { name: "Keyboard", quantity: 1, price: -50 },
  { name: "Monitor", quantity: 2 },
  { name: "Phone", quantity: 1, price: "invalid" },
  { name: "Tablet", quantity: 2, price: 100 },
];

let total = 0;

for (const product of items) {
  const { price, quantity } = product;

  if (
    typeof price !== "number" ||
    !Number.isFinite(price) ||
    price < 0 ||
    !Number.isSafeInteger(quantity) ||
    quantity < 0
  ) {
    continue;
  }

  total += price * quantity;
}

console.log(total); // 1200
```

**Validation rules:**

| Input                | Handling |
| -------------------- | -------- |
| Missing price        | Reject   |
| `null` price         | Reject   |
| Negative price       | Reject   |
| `NaN`                | Reject   |
| `Infinity`           | Reject   |
| String price         | Reject   |
| Zero price           | Accept   |
| Valid positive price | Accept   |

For a production cart, you may want to return validation errors rather than silently skip invalid products.

## **9. Calculate grand total including tax and discounts**

**Problem:** Calculate the cart total with a percentage discount and tax.

Assumptions:

- Subtotal = quantity × price.
- Discount = 10% of subtotal.
- Tax = 18% of the discounted subtotal.

```javascript
const subtotal = products.reduce(
  (sum, product) => sum + product.quantity * product.price,
  0,
);

const discountRate = 0.1;
const taxRate = 0.18;

const discount = subtotal * discountRate;
const discountedSubtotal = subtotal - discount;
const tax = discountedSubtotal * taxRate;

const grandTotal = discountedSubtotal + tax;

console.log({
  subtotal: subtotal.toFixed(2),
  discount: discount.toFixed(2),
  tax: tax.toFixed(2),
  grandTotal: grandTotal.toFixed(2),
});
```

**Output:**

```javascript
{
  subtotal: "253.39",
  discount: "25.34",
  tax: "41.05",
  grandTotal: "269.10"
}
```

For this example, use integer paise or a decimal arithmetic library in production to avoid floating-point currency errors. Also confirm whether tax applies before or after discounts according to your business rules.

## **10. Implement reusable&#x20;**`calculateCartTotal()`

**Problem:** Implement a reusable function that supports:

- Product quantity and price.
- Discount percentage.
- Tax percentage.
- Invalid product validation.
- Detailed calculation output.

```javascript
function calculateCartTotal(products, { discountRate = 0, taxRate = 0 } = {}) {
  if (!Array.isArray(products)) {
    throw new TypeError("Products must be an array");
  }

  if (!Number.isFinite(discountRate) || discountRate < 0 || discountRate > 1) {
    throw new RangeError("Invalid discount rate");
  }

  if (!Number.isFinite(taxRate) || taxRate < 0) {
    throw new RangeError("Invalid tax rate");
  }

  let subtotal = 0;
  const invalidProducts = [];

  for (const product of products) {
    const valid =
      product !== null &&
      typeof product === "object" &&
      Number.isFinite(product.price) &&
      product.price >= 0 &&
      Number.isSafeInteger(product.quantity) &&
      product.quantity >= 0;

    if (!valid) {
      invalidProducts.push(product);
      continue;
    }

    subtotal += product.price * product.quantity;
  }

  const discount = subtotal * discountRate;
  const discountedSubtotal = subtotal - discount;
  const tax = discountedSubtotal * taxRate;
  const grandTotal = discountedSubtotal + tax;

  return {
    subtotal: Number(subtotal.toFixed(2)),
    discount: Number(discount.toFixed(2)),
    discountedSubtotal: Number(discountedSubtotal.toFixed(2)),
    tax: Number(tax.toFixed(2)),
    grandTotal: Number(grandTotal.toFixed(2)),
    invalidProducts,
  };
}
```

**Usage:**

```javascript
const result = calculateCartTotal(products, {
  discountRate: 0.1,
  taxRate: 0.18,
});

console.log(result);
```

**Output:**

```javascript
{
  subtotal: 253.39,
  discount: 25.34,
  discountedSubtotal: 228.05,
  tax: 41.05,
  grandTotal: 269.10,
  invalidProducts: []
}
```

Note: `toFixed(2)` is formatting/rounding at the output stage here; it does not make the internal calculations exact decimal arithmetic.

## **Senior JavaScript interview follow-up questions**

Try answering these without looking at the solutions.

1. How would you calculate the cart total without `reduce()`, `for...of`, or `forEach()`?
2. How would you group products by both category and brand?
3. How would you merge duplicate products using `Map` while detecting price conflicts?
4. How would you implement a stable sort by subtotal?
5. How would you calculate totals using integer paise to avoid floating-point errors?
6. How would you support fixed discounts as well as percentage discounts?
7. How would you prevent discounts from making the total negative?
8. How would you calculate tax separately for each category?
9. How would you process one million products without creating unnecessary intermediate arrays?
10. How would you write unit tests for `calculateCartTotal()` covering invalid inputs, rounding, and empty carts?

**Recommended practice:** Implement all ten exercises using plain loops first, then rewrite them using `map`, `filter`, `find`, `sort`, `reduce`, and `Map`. This helps distinguish language knowledge from algorithmic reasoning.

# **Advanced JavaScript Cart Calculations – 10 Senior Interview Solutions**

These exercises focus on algorithm design, data structures, immutability, precision, validation, and performance.

We'll use this sample data:

```javascript
const products = [
  {
    id: 1,
    name: "Laptop",
    category: "Electronics",
    brand: "Dell",
    quantity: 2,
    price: 500.5,
  },
  {
    id: 2,
    name: "Mouse",
    category: "Electronics",
    brand: "Logitech",
    quantity: 3,
    price: 20.25,
  },
  {
    id: 3,
    name: "Keyboard",
    category: "Electronics",
    brand: "Dell",
    quantity: 1,
    price: 75.5,
  },
  {
    id: 4,
    name: "Shirt",
    category: "Clothing",
    brand: "Nike",
    quantity: 2,
    price: 40.0,
  },
];
```

## **1. Calculate cart total without&#x20;**`reduce()`**,&#x20;**`for...of`**, or&#x20;**`forEach()`

**Problem:** Calculate the quantity-weighted cart total using a traditional loop.

```javascript
function calculateTotal(products) {
  let total = 0;

  for (let i = 0; i < products.length; i++) {
    const product = products[i];

    total += product.quantity * product.price;
  }

  return total;
}

console.log(calculateTotal(products)); // 1202.50
```

**Alternative: Recursive implementation**

```javascript
function calculateTotalRecursive(products, index = 0) {
  if (index >= products.length) {
    return 0;
  }

  const product = products[index];

  return (
    product.quantity * product.price +
    calculateTotalRecursive(products, index + 1)
  );
}
```

| Approach               | Time | Auxiliary space |
| ---------------------- | ---- | --------------- |
| Traditional `for` loop | O(n) | O(1)            |
| Recursion              | O(n) | O(n) call stack |

**Senior interview point:** Prefer iteration for large arrays. Recursive calls can exceed the JavaScript call stack limit.

## **2. Group products by both category and brand**

**Problem:** Group products by category, then brand, and calculate each group's total.

```javascript
function groupProducts(products) {
  const result = new Map();

  for (let i = 0; i < products.length; i++) {
    const product = products[i];
    const { category, brand, quantity, price } = product;

    if (!result.has(category)) {
      result.set(category, new Map());
    }

    const brandMap = result.get(category);

    if (!brandMap.has(brand)) {
      brandMap.set(brand, {
        products: [],
        totalQuantity: 0,
        total: 0,
      });
    }

    const group = brandMap.get(brand);

    group.products.push(product);
    group.totalQuantity += quantity;
    group.total += quantity * price;
  }

  return result;
}

const grouped = groupProducts(products);

console.log(grouped);
```

**Conceptual output:**

```javascript
Map {
  "Electronics" => Map {
    "Dell" => {
      totalQuantity: 3,
      total: 1076.50
    },
    "Logitech" => {
      totalQuantity: 3,
      total: 60.75
    }
  },
  "Clothing" => Map {
    "Nike" => {
      totalQuantity: 2,
      total: 80
    }
  }
}
```

The actual groups also contain their products arrays.

**Complexity:** O(n) time, O(n) space.

**Interview follow-up:** Why use nested `Map` instead of a plain object?

- `Map` supports arbitrary key types.
- It avoids special object-property names.
- It preserves insertion order.
- It provides explicit `has()`, `get()`, and `set()` operations.

## **3. Merge duplicate products using&#x20;**`Map`**&#x20;while detecting price conflicts**

**Problem:** Products with the same ID should be merged by quantity. If their prices differ, report a conflict.

```javascript
function mergeProducts(products) {
  const productMap = new Map();
  const conflicts = [];

  for (let i = 0; i < products.length; i++) {
    const product = products[i];
    const existing = productMap.get(product.id);

    if (!existing) {
      productMap.set(product.id, { ...product });
      continue;
    }

    if (existing.price !== product.price) {
      conflicts.push({
        id: product.id,
        existingPrice: existing.price,
        incomingPrice: product.price,
      });

      continue;
    }

    existing.quantity += product.quantity;
  }

  return {
    products: [...productMap.values()],
    conflicts,
  };
}
```

**Example:**

```javascript
const items = [
  { id: 1, name: "Laptop", quantity: 2, price: 500 },
  { id: 2, name: "Mouse", quantity: 3, price: 20 },
  { id: 1, name: "Laptop", quantity: 1, price: 500 },
  { id: 1, name: "Laptop", quantity: 2, price: 550 },
];

console.log(mergeProducts(items));
```

**Output:**

```javascript
{
  products: [
    { id: 1, name: "Laptop", quantity: 3, price: 500 },
    { id: 2, name: "Mouse", quantity: 3, price: 20 }
  ],
  conflicts: [
    {
      id: 1,
      existingPrice: 500,
      incomingPrice: 550
    }
  ]
}
```

**Complexity:** O(n) average time, O(n) space.

**Important:** This example skips conflicting entries. A production system should explicitly decide whether to reject the entire batch, retain separate price versions, or apply a trusted catalog price.

## **4. Implement a stable sort by subtotal**

**Problem:** Sort products by descending subtotal while preserving their original order when two subtotals are equal.

A stable sort means equal elements retain their relative order.

```javascript
function stableSortBySubtotal(products) {
  return products
    .map((product, index) => ({
      product,
      index,
      subtotal: product.quantity * product.price,
    }))
    .sort((a, b) => {
      return b.subtotal - a.subtotal || a.index - b.index;
    })
    .map((item) => item.product);
}

const sortedProducts = stableSortBySubtotal(products);
```

**Why does this work?**

1. Attach the original index to every product.
2. Sort by subtotal, descending.
3. If subtotals are equal, sort by original index.
4. Extract the original product objects.

**Complexity:**

- Time: O(n log n).
- Space: O(n).

Modern JavaScript guarantees stable `Array.prototype.sort()` (ES2019 and later), so the index tie-breaker is not necessary in modern runtimes. It makes the intended behavior explicit.

## **5. Calculate totals using integer paise**

**Problem:** Avoid floating-point precision errors when calculating money.

JavaScript uses IEEE 754 floating-point numbers.

```javascript
console.log(0.1 + 0.2); // 0.30000000000000004
```

Instead of storing ₹10.50 as `10.50`, store it as `1050` paise.

```javascript
function rupeesToPaise(rupees) {
  if (!Number.isFinite(rupees) || rupees < 0) {
    throw new Error("Invalid price");
  }

  return Math.round(rupees * 100);
}

function calculateTotalPaise(products) {
  let totalPaise = 0;

  for (let i = 0; i < products.length; i++) {
    const product = products[i];

    const pricePaise = rupeesToPaise(product.price);

    if (!Number.isSafeInteger(product.quantity) || product.quantity < 0) {
      throw new Error("Invalid quantity");
    }

    const lineTotal = pricePaise * product.quantity;

    if (!Number.isSafeInteger(lineTotal)) {
      throw new RangeError("Line total exceeds safe integer range");
    }

    totalPaise += lineTotal;

    if (!Number.isSafeInteger(totalPaise)) {
      throw new RangeError("Cart total exceeds safe integer range");
    }
  }

  return {
    totalPaise,
    totalRupees: (totalPaise / 100).toFixed(2),
  };
}

console.log(calculateTotalPaise(products));
```

**Output:**

```javascript
{
  totalPaise: 121725,
  totalRupees: "1217.25"
}
```

Correction to exercise 1: the correct total for the supplied sample data is ₹1,217.25, not ₹1,202.50.

**Senior interview point:** `Math.round(price * 100)` is suitable when prices are already represented as numbers with at most two decimal places. For financial systems, consider receiving decimal prices as strings and parsing them into integer paise, or using a decimal arithmetic library.

## **6. Support fixed discounts and percentage discounts**

**Problem:** Support two discount types:

- Percentage: 10% off.
- Fixed: ₹100 off.

```javascript
function calculateDiscount(subtotalPaise, discount) {
  if (!discount) return 0;

  const { type, value } = discount;

  if (!Number.isFinite(value) || value < 0) {
    throw new Error("Invalid discount value");
  }

  let discountPaise;

  if (type === "percentage") {
    if (value > 100) {
      throw new Error("Percentage cannot exceed 100");
    }

    discountPaise = Math.round((subtotalPaise * value) / 100);
  } else if (type === "fixed") {
    discountPaise = rupeesToPaise(value);
  } else {
    throw new Error("Unsupported discount type");
  }

  return Math.min(discountPaise, subtotalPaise);
}
```

**Usage:**

```javascript
const subtotalPaise = 100000; // ₹1,000

console.log(
  calculateDiscount(subtotalPaise, {
    type: "percentage",
    value: 10,
  }),
); // 10000 paise = ₹100

console.log(
  calculateDiscount(subtotalPaise, {
    type: "fixed",
    value: 150,
  }),
); // 15000 paise = ₹150
```

**Complexity:** O(1) time and O(1) space.

## **7. Prevent discounts from making the total negative**

**Problem:** A fixed discount must never exceed the cart subtotal.

```javascript
function applyDiscount(subtotalPaise, discountPaise) {
  if (
    !Number.isSafeInteger(subtotalPaise) ||
    !Number.isSafeInteger(discountPaise) ||
    subtotalPaise < 0 ||
    discountPaise < 0
  ) {
    throw new Error("Invalid monetary amount");
  }

  const appliedDiscount = Math.min(subtotalPaise, discountPaise);

  const finalTotal = Math.max(0, subtotalPaise - appliedDiscount);

  return {
    subtotalPaise,
    appliedDiscount,
    finalTotal,
  };
}

console.log(applyDiscount(5000, 8000));
```

**Output:**

```javascript
{
  subtotalPaise: 5000,
  appliedDiscount: 5000,
  finalTotal: 0
}
```

The discount is capped at the subtotal.

**Senior interview follow-ups:**

- What if multiple discounts are applied?
- Does a fixed discount apply before or after a percentage discount?
- Can discounts be combined?
- Can a discount apply only to selected categories?
- Should tax be calculated before or after the discount?

These are business rules that should be explicit rather than hidden inside the calculation.

## **8. Calculate tax separately for each category**

**Problem:** Different product categories may have different tax rates.

Example:

| Category    | Tax rate |
| ----------- | -------- |
| Electronics | 18%      |
| Clothing    | 12%      |
| Food        | 5%       |

```javascript
function calculateCategoryTax(products, taxRates) {
  const categoryTotals = new Map();

  for (let i = 0; i < products.length; i++) {
    const product = products[i];

    const { category, quantity, price } = product;

    const pricePaise = rupeesToPaise(price);
    const subtotalPaise = pricePaise * quantity;

    const taxRate = taxRates[category];

    if (!Number.isFinite(taxRate) || taxRate < 0) {
      throw new Error(`Invalid tax rate for ${category}`);
    }

    const taxPaise = Math.round((subtotalPaise * taxRate) / 100);

    const existing = categoryTotals.get(category) ?? {
      subtotalPaise: 0,
      taxPaise: 0,
      totalPaise: 0,
    };

    existing.subtotalPaise += subtotalPaise;
    existing.taxPaise += taxPaise;
    existing.totalPaise += subtotalPaise + taxPaise;

    categoryTotals.set(category, existing);
  }

  return categoryTotals;
}

const taxRates = {
  Electronics: 18,
  Clothing: 12,
  Food: 5,
};

console.log(calculateCategoryTax(products, taxRates));
```

**Expected calculation:**

| Category        | Subtotal      | Tax         | Total         |
| --------------- | ------------- | ----------- | ------------- |
| Electronics     | ₹1,137.25     | ₹204.71     | ₹1,341.96     |
| Clothing        | ₹80.00        | ₹9.60       | ₹89.60        |
| **Grand total** | **₹1,217.25** | **₹214.31** | **₹1,431.56** |

**Complexity:** O(n) time and O(k) space, where `k` is the number of categories.

For production, validate quantities and safe integer totals as in exercise 5. Also clarify whether tax is rounded per product line or after aggregating the category subtotal; the two policies can produce different results.

## **9. Process one million products without unnecessary intermediate arrays**

**Problem:** Calculate the cart total for a large dataset efficiently.

Avoid unnecessary operations such as:

```javascript
// Creates multiple intermediate arrays
const total = products
  .filter((product) => product.price > 0)
  .map((product) => product.price * product.quantity)
  .reduce((sum, value) => sum + value, 0);
```

Use a single loop instead:

```javascript
function calculateLargeCartTotal(products) {
  let totalPaise = 0;

  for (let i = 0; i < products.length; i++) {
    const product = products[i];

    if (
      !product ||
      !Number.isFinite(product.price) ||
      product.price < 0 ||
      !Number.isSafeInteger(product.quantity) ||
      product.quantity < 0
    ) {
      continue;
    }

    const pricePaise = Math.round(product.price * 100);
    totalPaise += pricePaise * product.quantity;

    if (!Number.isSafeInteger(totalPaise)) {
      throw new RangeError("Cart total exceeds safe integer range");
    }
  }

  return totalPaise / 100;
}
```

**Complexity:**

| Metric              | Complexity |
| ------------------- | ---------- |
| Time                | O(n)       |
| Auxiliary space     | O(1)       |
| Intermediate arrays | None       |

**Additional senior-level optimizations:**

1. Validate incoming data at the API boundary.
2. Avoid repeatedly parsing the same product data.
3. Use integer currency values.
4. Avoid sorting if only a total is required.
5. Process data in batches if it comes from a database or API.
6. Use streaming when the entire dataset does not need to be loaded into memory.

For example, an asynchronous data stream can be processed without building a million-element array:

```javascript
async function calculateStreamTotal(productStream) {
  let totalPaise = 0;

  for await (const product of productStream) {
    const pricePaise = Math.round(product.price * 100);

    totalPaise += pricePaise * product.quantity;

    if (!Number.isSafeInteger(totalPaise)) {
      throw new RangeError("Cart total exceeds safe integer range");
    }
  }

  return totalPaise / 100;
}
```

This works with an `AsyncIterable`, such as a streaming data source.

## **10. Write unit tests for&#x20;**`calculateCartTotal()`

**Problem:** Test the cart calculation against normal and abnormal inputs.

Let's first define a predictable implementation. This version rejects invalid products instead of silently ignoring them.

```javascript
function calculateCartTotal(products) {
  if (!Array.isArray(products)) {
    throw new TypeError("Products must be an array");
  }

  let totalPaise = 0;

  for (let i = 0; i < products.length; i++) {
    const product = products[i];

    if (!product || !Number.isFinite(product.price) || product.price < 0) {
      throw new Error(`Invalid price at index ${i}`);
    }

    if (!Number.isSafeInteger(product.quantity) || product.quantity < 0) {
      throw new Error(`Invalid quantity at index ${i}`);
    }

    const pricePaise = Math.round((product.price + Number.EPSILON) * 100);

    totalPaise += pricePaise * product.quantity;

    if (!Number.isSafeInteger(totalPaise)) {
      throw new RangeError("Cart total exceeds safe integer range");
    }
  }

  return totalPaise;
}
```

### **Unit tests using Node.js**

Use Node's built-in `node:test` and `node:assert/strict` modules.

```javascript
const test = require("node:test");
const assert = require("node:assert/strict");
```

**Test 1: Normal cart calculation**

```javascript
test("calculates cart total correctly", () => {
  const products = [
    { price: 10, quantity: 2 },
    { price: 20, quantity: 3 },
  ];

  assert.equal(calculateCartTotal(products), 8000);
});
```

Expected: ₹80 = 8,000 paise.

**Test 2: Empty cart**

```javascript
test("returns zero for an empty cart", () => {
  assert.equal(calculateCartTotal([]), 0);
});
```

**Test 3: Invalid price**

```javascript
test("rejects invalid prices", () => {
  const products = [{ price: null, quantity: 2 }];

  assert.throws(() => calculateCartTotal(products), /Invalid price/);
});
```

**Test 4: Negative price**

```javascript
test("rejects negative prices", () => {
  const products = [{ price: -10, quantity: 2 }];

  assert.throws(() => calculateCartTotal(products), /Invalid price/);
});
```

**Test 5: Invalid quantity**

```javascript
test("rejects invalid quantities", () => {
  const products = [{ price: 10, quantity: -2 }];

  assert.throws(() => calculateCartTotal(products), /Invalid quantity/);
});
```

**Test 6: Floating-point rounding**

```javascript
test("converts fractional prices to paise", () => {
  const products = [{ price: 10.126, quantity: 1 }];

  assert.equal(calculateCartTotal(products), 1013);
});
```

**Test 7: Rejects non-array input**

```javascript
test("rejects non-array input", () => {
  assert.throws(() => calculateCartTotal(null), TypeError);
});
```

**Test 8: Zero quantity**

```javascript
test("supports zero quantity", () => {
  const products = [{ price: 100, quantity: 0 }];

  assert.equal(calculateCartTotal(products), 0);
});
```

Run the tests using:

```bash
node --test cart.test.js
```

Note: The implementation uses `Number.EPSILON` as a practical adjustment, not a universal solution to decimal arithmetic. For financial applications, prefer exact decimal parsing or a decimal arithmetic library.

## **Interview revision: complexity and concepts**

| #   | Problem                     | Time             | Space            |
| --- | --------------------------- | ---------------- | ---------------- |
| 1   | Cart total with `for`       | O(n)             | O(1)             |
| 2   | Group by category and brand | O(n) average     | O(n)             |
| 3   | Merge duplicates with Map   | O(n) average     | O(n)             |
| 4   | Stable subtotal sort        | O(n log n)       | O(n)             |
| 5   | Integer paise calculation   | O(n)             | O(1)             |
| 6   | Fixed/percentage discount   | O(1)             | O(1)             |
| 7   | Prevent negative totals     | O(1)             | O(1)             |
| 8   | Category-wise tax           | O(n) average     | O(k)             |
| 9   | Million-product processing  | O(n)             | O(1)             |
| 10  | Unit testing                | Depends on tests | Depends on tests |

## **10 additional senior-level challenges**

These are useful extensions to practice after completing the solutions above.

1. Implement `calculateCartTotal()` using a generator so products are processed lazily.
2. Support multiple discounts with configurable application order.
3. Implement category-specific discounts and tax rates together.
4. Calculate the top three products by subtotal without sorting the entire array.
5. Implement a cart using `Map` with O(1) average lookup, insertion, and deletion by product ID.
6. Handle concurrent cart updates without losing quantity changes.
7. Implement an immutable cart update function that preserves unchanged product references.
8. Design a cart calculation system that supports 10 million products using streaming and batch processing.
9. Add currency support for INR, USD, and EUR without assuming every currency has two decimal places.
10. Design a complete cart pricing engine with validation, discounts, tax, rounding, and an auditable price breakdown.

# **Advanced JavaScript Cart System – 10 Senior-Level Implementations**

These problems move beyond array methods into lazy processing, pricing architecture, concurrency, immutability, streaming, and financial precision.

We'll use these common conventions:

- `quantity` is a non-negative integer.
- Prices are represented in integer minor units wherever possible.
- Product IDs uniquely identify cart entries.
- Calculations do not mutate the input products.
- Invalid data should produce explicit errors rather than silently changing prices.

## **1. Implement&#x20;**`calculateCartTotal()`**&#x20;using a generator**

**Problem:** Process products lazily without creating an intermediate array.

A generator produces one product at a time using `yield`.

### **Step 1: Create a product generator**

```javascript
function* generateProducts(products) {
  for (let i = 0; i < products.length; i++) {
    yield products[i];
  }
}
```

### **Step 2: Calculate the total**

```javascript
function calculateCartTotal(productIterable) {
  let totalPaise = 0;

  for (const product of productIterable) {
    if (
      !Number.isSafeInteger(product.pricePaise) ||
      product.pricePaise < 0 ||
      !Number.isSafeInteger(product.quantity) ||
      product.quantity < 0
    ) {
      throw new Error("Invalid product");
    }

    totalPaise += product.pricePaise * product.quantity;

    if (!Number.isSafeInteger(totalPaise)) {
      throw new RangeError("Total exceeds safe integer range");
    }
  }

  return totalPaise;
}
```

### **Step 3: Usage**

```javascript
const products = [
  { id: 1, pricePaise: 10000, quantity: 2 },
  { id: 2, pricePaise: 20000, quantity: 3 },
  { id: 3, pricePaise: 5000, quantity: 1 },
];

const total = calculateCartTotal(generateProducts(products));

console.log(total); // 85000 paise
console.log((total / 100).toFixed(2)); // 850.00
```

### **Alternative: Generate products directly from an API stream**

```javascript
async function* fetchProductsInBatches(fetchBatch) {
  let cursor = null;

  while (true) {
    const result = await fetchBatch(cursor);

    if (result.items.length === 0) {
      break;
    }

    for (const product of result.items) {
      yield product;
    }

    cursor = result.nextCursor;

    if (!cursor) break;
  }
}
```

Usage:

```javascript
const totalPaise = await calculateAsyncTotal(
  fetchProductsInBatches(fetchBatch),
);
```

Here is the asynchronous consumer:

```javascript
async function calculateAsyncTotal(productStream) {
  let total = 0;

  for await (const product of productStream) {
    total += product.pricePaise * product.quantity;

    if (!Number.isSafeInteger(total)) {
      throw new RangeError("Total exceeds safe integer range");
    }
  }

  return total;
}
```

**Complexity:** O(n) time and O(1) auxiliary space, excluding the source's own buffering.

**Interview follow-ups:**

- What happens if a generator throws an error?
- Can a generator be consumed twice?
- How does `yield` differ from `return`?
- What is the difference between `Iterable` and `AsyncIterable`?
- How would you stop processing when a cancellation signal is received?

## **2. Support multiple discounts with configurable application order**

**Problem:** Apply several discounts in a specified order.

Example:

- 10% percentage discount.
- ₹100 fixed discount.
- 5% percentage discount.

We use integer paise.

### **Implementation**

```javascript
function applyDiscounts(subtotalPaise, discounts) {
  let currentTotal = subtotalPaise;

  const breakdown = [];

  for (const discount of discounts) {
    let discountPaise = 0;

    if (discount.type === "percentage") {
      if (
        !Number.isFinite(discount.value) ||
        discount.value < 0 ||
        discount.value > 100
      ) {
        throw new Error("Invalid percentage discount");
      }

      discountPaise = Math.round((currentTotal * discount.value) / 100);
    } else if (discount.type === "fixed") {
      if (
        !Number.isSafeInteger(discount.valuePaise) ||
        discount.valuePaise < 0
      ) {
        throw new Error("Invalid fixed discount");
      }

      discountPaise = discount.valuePaise;
    } else {
      throw new Error("Unsupported discount type");
    }

    discountPaise = Math.min(discountPaise, currentTotal);

    const before = currentTotal;
    currentTotal -= discountPaise;

    breakdown.push({
      type: discount.type,
      before,
      discountPaise,
      after: currentTotal,
    });
  }

  return {
    finalTotalPaise: currentTotal,
    breakdown,
  };
}
```

### **Usage**

```javascript
const discounts = [
  { type: "percentage", value: 10 },
  { type: "fixed", valuePaise: 10000 },
  { type: "percentage", value: 5 },
];

const result = applyDiscounts(100000, discounts);

console.log(result);
```

**Output:**

Starting subtotal: ₹1,000

| Discount         | Amount      |
| ---------------- | ----------- |
| Initial subtotal | ₹1,000.00   |
| 10% discount     | ₹100.00     |
| Fixed discount   | ₹100.00     |
| 5% discount      | ₹40.00      |
| Final total      | **₹760.00** |

The order matters: the second percentage discount is calculated on the remaining ₹800, not the original ₹1,000.

**Complexity:** O(d), where `d` is the number of discounts.

**Senior interview point:** A real discount engine also needs rules for stacking, eligibility, maximum discount, coupon priority, and whether tax is calculated before or after discounts.

## **3. Implement category-specific discounts and tax rates together**

**Problem:** Each category has its own discount and tax rate.

Example configuration:

```javascript
const pricingRules = {
  Electronics: {
    discountRate: 10,
    taxRate: 18,
  },
  Clothing: {
    discountRate: 5,
    taxRate: 12,
  },
  Food: {
    discountRate: 0,
    taxRate: 5,
  },
};
```

### **Implementation**

```javascript
function calculateCategoryPricing(products, rules) {
  const results = new Map();

  for (const product of products) {
    const rule = rules[product.category];

    if (!rule) {
      throw new Error(`Missing pricing rules for ${product.category}`);
    }

    const { pricePaise, quantity } = product;

    if (
      !Number.isSafeInteger(pricePaise) ||
      pricePaise < 0 ||
      !Number.isSafeInteger(quantity) ||
      quantity < 0
    ) {
      throw new Error("Invalid product");
    }

    const subtotal = pricePaise * quantity;

    if (!Number.isSafeInteger(subtotal)) {
      throw new RangeError("Subtotal exceeds safe integer range");
    }

    const discount = Math.round((subtotal * rule.discountRate) / 100);

    const taxableAmount = subtotal - discount;

    const tax = Math.round((taxableAmount * rule.taxRate) / 100);

    const total = taxableAmount + tax;

    const existing = results.get(product.category) ?? {
      subtotal: 0,
      discount: 0,
      taxableAmount: 0,
      tax: 0,
      total: 0,
    };

    existing.subtotal += subtotal;
    existing.discount += discount;
    existing.taxableAmount += taxableAmount;
    existing.tax += tax;
    existing.total += total;

    results.set(product.category, existing);
  }

  return results;
}
```

**Calculation flow:**

**Product subtotal**

# **₹1,000.00**

**Category discount (10%)**

# **− ₹100.00**

**Taxable amount**

# **₹900.00**

**Category tax (18%)**

# **+ ₹162.00**

**Final total**

# **₹1,062.00**

**Complexity:** O(n) time, O(k) space, where `k` is the number of categories.

**Interview follow-ups:**

- What if a product qualifies for both category and coupon discounts?
- Should discounts be calculated per line or per category?
- How would you handle tax-inclusive pricing?
- How would you handle category rules changing during checkout?

The rounding policy matters: this implementation rounds tax and discount separately for each product line.

## **4. Calculate the top three products by subtotal without sorting the entire array**

**Problem:** Find the three products with the highest `pricePaise * quantity`.

Sorting the entire array costs O(n log n). We only need three products, so maintain a small sorted list.

### **Implementation**

```javascript
function getTopThreeProducts(products) {
  const topThree = [];

  for (const product of products) {
    const subtotal = product.pricePaise * product.quantity;

    const item = {
      ...product,
      subtotal,
    };

    let position = topThree.findIndex((current) => subtotal > current.subtotal);

    if (position === -1) {
      position = topThree.length;
    }

    topThree.splice(position, 0, item);

    if (topThree.length > 3) {
      topThree.pop();
    }
  }

  return topThree;
}
```

### **Example**

```javascript
const items = [
  { id: 1, name: "Laptop", pricePaise: 50000, quantity: 2 },
  { id: 2, name: "Mouse", pricePaise: 2000, quantity: 3 },
  { id: 3, name: "Monitor", pricePaise: 25000, quantity: 2 },
  { id: 4, name: "Keyboard", pricePaise: 5000, quantity: 1 },
  { id: 5, name: "Phone", pricePaise: 80000, quantity: 1 },
];

console.log(getTopThreeProducts(items));
```

**Output, descending by subtotal:**

| Product | Subtotal  |
| ------- | --------- |
| Laptop  | ₹1,000.00 |
| Phone   | ₹800.00   |
| Monitor | ₹500.00   |

**Complexity:**

- Time: O(n × 3), effectively O(n).
- Space: O(3), effectively O(1).

The implementation preserves encounter order for equal subtotals.

**Senior interview follow-up:** How would you solve this for the top 100,000 products?

Use a min-heap of size `k`, giving O(n log k) time and O(k) space. A fixed-size sorted list is best for very small `k`.

## **5. Implement a cart using&#x20;**`Map`

**Problem:** Support insertion, lookup, quantity update, and deletion by product ID.

```javascript
class ShoppingCart {
  constructor() {
    this.items = new Map();
  }

  add(product) {
    if (this.items.has(product.id)) {
      throw new Error("Product already exists");
    }

    this.items.set(product.id, { ...product });
  }

  get(productId) {
    return this.items.get(productId);
  }

  updateQuantity(productId, quantity) {
    if (!Number.isSafeInteger(quantity) || quantity < 0) {
      throw new Error("Invalid quantity");
    }

    const product = this.items.get(productId);

    if (!product) {
      throw new Error("Product not found");
    }

    product.quantity = quantity;
  }

  remove(productId) {
    return this.items.delete(productId);
  }

  getAll() {
    return [...this.items.values()];
  }

  get size() {
    return this.items.size;
  }
}
```

### **Usage**

```javascript
const cart = new ShoppingCart();

cart.add({
  id: 101,
  name: "Laptop",
  quantity: 1,
  pricePaise: 50000,
});

cart.add({
  id: 102,
  name: "Mouse",
  quantity: 2,
  pricePaise: 2000,
});

console.log(cart.get(101));

cart.updateQuantity(101, 3);

cart.remove(102);

console.log(cart.getAll());
console.log(cart.size);
```

### **Complexity**

| Operation           | Average complexity |
| ------------------- | ------------------ |
| `set()`             | O(1)               |
| `get()`             | O(1)               |
| `has()`             | O(1)               |
| `delete()`          | O(1)               |
| Iterate all entries | O(n)               |

These are average expected complexities, not guaranteed worst-case bounds.

**Interview follow-up:** Why not use an array?

Looking up a product by ID in an array generally requires O(n) scanning. `Map` is better suited to repeated ID-based access.

## **6. Handle concurrent cart updates without losing quantity changes**

**Problem:** Two asynchronous operations read the same quantity and update it independently.

Consider this example:

```javascript
let quantity = 1;

async function addQuantity(amount) {
  const current = quantity;

  await new Promise((resolve) => setTimeout(resolve, 100));

  quantity = current + amount;
}

await Promise.all([addQuantity(2), addQuantity(3)]);

console.log(quantity);
```

Expected quantity: 6.

But both operations can read `1` before either writes. The result can be `4` or `3` rather than `6`.

This is a lost-update race condition.

### **Solution A: Serialize updates using a promise queue**

```javascript
class ConcurrentCart {
  constructor() {
    this.items = new Map();
    this.queue = Promise.resolve();
  }

  addQuantity(productId, amount) {
    const operation = this.queue.then(() => {
      const product = this.items.get(productId);

      if (!product) {
        throw new Error("Product not found");
      }

      const nextQuantity = product.quantity + amount;

      if (!Number.isSafeInteger(nextQuantity) || nextQuantity < 0) {
        throw new Error("Invalid resulting quantity");
      }

      product.quantity = nextQuantity;

      return product.quantity;
    });

    // Keep the queue usable even when one operation rejects.
    this.queue = operation.catch(() => {});

    return operation;
  }
}
```

Usage:

```javascript
const cart = new ConcurrentCart();

cart.items.set(1, {
  id: 1,
  name: "Laptop",
  quantity: 1,
});

const results = await Promise.all([
  cart.addQuantity(1, 2),
  cart.addQuantity(1, 3),
]);

console.log(results); // [3, 6]
console.log(cart.items.get(1).quantity); // 6
```

### **Solution B: Optimistic concurrency for backend systems**

For a database-backed cart, use a version number:

```javascript
async function updateCartQuantity(productId, amount, expectedVersion) {
  return database.cart.update({
    where: {
      productId,
      version: expectedVersion,
    },
    data: {
      quantity: { increment: amount },
      version: { increment: 1 },
    },
  });
}
```

The exact syntax depends on your database/ORM. The update must be atomic, and a failed version check should trigger a retry or conflict response.

**Senior interview point:**

- JavaScript's event loop does not eliminate race conditions across `await`.
- A promise queue serializes operations within one JavaScript process.
- A queue does not coordinate multiple Node.js processes or servers.
- Distributed systems need atomic database operations, transactions, or concurrency control.

## **7. Implement immutable cart updates while preserving unchanged product references**

**Problem:** Update one product without mutating the original cart.

A good immutable update should:

1. Return a new array.
2. Return a new object for the changed product.
3. Preserve references for unchanged products.
4. Return the original array if no actual change is required.

### **Implementation**

```javascript
function updateCartQuantity(cart, productId, quantity) {
  if (!Number.isSafeInteger(quantity) || quantity < 0) {
    throw new Error("Invalid quantity");
  }

  const index = cart.findIndex((product) => product.id === productId);

  if (index === -1) {
    return cart;
  }

  const currentProduct = cart[index];

  if (currentProduct.quantity === quantity) {
    return cart;
  }

  const updatedCart = cart.slice();

  updatedCart[index] = {
    ...currentProduct,
    quantity,
  };

  return updatedCart;
}
```

### **Test reference equality**

```javascript
const originalCart = [
  { id: 1, name: "Laptop", quantity: 1 },
  { id: 2, name: "Mouse", quantity: 2 },
  { id: 3, name: "Keyboard", quantity: 1 },
];

const updatedCart = updateCartQuantity(originalCart, 2, 5);

console.log(originalCart === updatedCart); // false

console.log(originalCart[0] === updatedCart[0]); // true

console.log(originalCart[1] === updatedCart[1]); // false

console.log(originalCart[2] === updatedCart[2]); // true
```

**Reference preservation**

**Laptop**

Same reference

**Laptop**

Same reference

**Mouse**

Quantity: 2

**Mouse**

New reference

Quantity: 5

**Keyboard**

Same reference

**Keyboard**

Same reference

**Complexity:** O(n) time for `findIndex()` and O(n) space for the copied array.

**React interview connection:** This pattern helps React memoization because unchanged product objects retain their references. Components receiving unchanged products can avoid unnecessary renders when memoization is used correctly.

## **8. Design a cart supporting 10 million products using streaming and batch processing**

**Problem:** Process a very large product dataset without loading all products into memory.

### **Architecture**

**Database / API**

Cursor-based product retrieval

**Batch reader**

Fetch 5,000 products at a time

**Validation and calculation**

Process each product once

**Running aggregates**

Subtotal, tax, discounts, counts

**Final pricing result**

Auditable summary without retaining all products

### **Implementation**

Assume the data source supports cursor-based pagination.

```javascript
async function processLargeCart(fetchBatch, { batchSize = 5000, signal } = {}) {
  let cursor = null;
  let totalPaise = 0;
  let productCount = 0;

  while (true) {
    if (signal?.aborted) {
      throw new Error("Cart processing cancelled");
    }

    const batch = await fetchBatch({
      cursor,
      limit: batchSize,
      signal,
    });

    if (!batch || !Array.isArray(batch.items)) {
      throw new Error("Invalid batch response");
    }

    if (batch.items.length === 0) {
      break;
    }

    for (const product of batch.items) {
      if (
        !Number.isSafeInteger(product.pricePaise) ||
        product.pricePaise < 0 ||
        !Number.isSafeInteger(product.quantity) ||
        product.quantity < 0
      ) {
        throw new Error(`Invalid product: ${product.id}`);
      }

      const lineTotal = product.pricePaise * product.quantity;

      if (!Number.isSafeInteger(lineTotal)) {
        throw new RangeError("Line total overflow");
      }

      totalPaise += lineTotal;

      if (!Number.isSafeInteger(totalPaise)) {
        throw new RangeError("Cart total overflow");
      }

      productCount++;
    }

    cursor = batch.nextCursor;

    if (!cursor) {
      break;
    }
  }

  return {
    productCount,
    totalPaise,
  };
}
```

### **Usage**

```javascript
const controller = new AbortController();

const result = await processLargeCart(fetchBatch, {
  batchSize: 5000,
  signal: controller.signal,
});

console.log(result);
```

### **Important production considerations**

| Concern                | Solution                                      |
| ---------------------- | --------------------------------------------- |
| Memory consumption     | Process one batch at a time                   |
| Large API responses    | Cursor pagination                             |
| Slow database          | Backpressure and bounded concurrency          |
| Duplicate records      | Stable product IDs and deduplication policy   |
| Interrupted processing | Save cursor checkpoints                       |
| Invalid records        | Validation and error reporting                |
| Cancellation           | `AbortController`                             |
| Retry                  | Retry transient failures with bounded backoff |
| Repeated processing    | Idempotent batch processing                   |

**Complexity:** O(n) time and O(b) memory, where `b` is the batch size.

For 10 million products and batches of 5,000, this means 2,000 batches.

**Senior interview follow-ups:**

- How would you process multiple batches concurrently?
- How would you avoid processing the same batch twice?
- How would you resume after a server crash?
- How would you calculate category totals while streaming?
- How would you handle a product price changing during processing?

One important detail: a production pricing calculation needs a consistent price/catalog snapshot. Otherwise, different batches could use different versions of product prices.

## **9. Support INR, USD, and EUR without assuming every currency has two decimal places**

**Problem:** Different currencies use different numbers of minor-unit decimal places.

For example:

| Currency | Typical minor unit |
| -------- | ------------------ |
| INR      | 2 digits (paise)   |
| USD      | 2 digits (cents)   |
| EUR      | 2 digits (cents)   |
| JPY      | 0 digits           |
| KWD      | 3 digits (fils)    |

Do not hardcode `100` as the multiplier for every currency.

### **Step 1: Get currency precision from&#x20;**`Intl`

```javascript
function getCurrencyScale(currency, locale = "en") {
  const formatter = new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  });

  return formatter.resolvedOptions().maximumFractionDigits;
}
```

Usage:

```javascript
console.log(getCurrencyScale("INR")); // 2
console.log(getCurrencyScale("USD")); // 2
console.log(getCurrencyScale("EUR")); // 2
console.log(getCurrencyScale("JPY")); // 0
console.log(getCurrencyScale("KWD")); // 3
```

### **Step 2: Parse decimal strings into minor units**

For financial calculations, accept decimal strings instead of relying on floating-point multiplication.

```javascript
function parseMoney(amount, currency, locale = "en") {
  if (typeof amount !== "string") {
    throw new TypeError("Amount must be a decimal string");
  }

  if (!/^\d+(\.\d+)?$/.test(amount)) {
    throw new Error("Invalid decimal amount");
  }

  const scale = getCurrencyScale(currency, locale);
  const [whole, fraction = ""] = amount.split(".");

  if (fraction.length > scale) {
    throw new Error("Too many decimal places");
  }

  const factor = 10n ** BigInt(scale);

  const fractionalUnits = BigInt(fraction.padEnd(scale, "0") || "0");

  return BigInt(whole) * factor + fractionalUnits;
}
```

### **Step 3: Format minor units**

```javascript
function formatMoney(minorUnits, currency, locale = "en") {
  const scale = getCurrencyScale(currency, locale);
  const factor = 10n ** BigInt(scale);

  const whole = minorUnits / factor;
  const fraction = minorUnits % factor;

  const decimalAmount =
    scale === 0
      ? whole.toString()
      : `${whole}.${fraction.toString().padStart(scale, "0")}`;

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  }).format(Number(decimalAmount));
}
```

### **Usage**

```javascript
const inr = parseMoney("1250.50", "INR");
const usd = parseMoney("1250.50", "USD");
const jpy = parseMoney("1250", "JPY");
const kwd = parseMoney("1250.125", "KWD");

console.log(inr); // 125050n
console.log(usd); // 125050n
console.log(jpy); // 1250n
console.log(kwd); // 1250125n

console.log(formatMoney(inr, "INR", "en-IN"));
console.log(formatMoney(usd, "USD", "en-US"));
console.log(formatMoney(jpy, "JPY", "ja-JP"));
console.log(formatMoney(kwd, "KWD", "en-KW"));
```

**Important senior-level details:**

- `Intl` provides currency formatting metadata, not an exchange-rate service.
- `BigInt` cannot be mixed directly with `Number`.
- Never convert large `BigInt` monetary values to `Number` without checking precision.
- Currency conversion requires an explicit exchange-rate source, timestamp, and rounding policy.
- Negative amounts and locale-specific input formats need additional parsing rules if refunds or user-entered values are supported.

**Complexity:** O(d) time for parsing, where `d` is the number of decimal digits.

### **Currency formatting without losing large-number precision**

One improvement to the previous `formatMoney()` implementation: converting a large `BigInt` to `Number` can lose precision.

Use `Intl.NumberFormat` with `BigInt` for the whole-unit portion:

```javascript
function formatMoneyExact(minorUnits, currency, locale = "en") {
  const scale = getCurrencyScale(currency, locale);
  const factor = 10n ** BigInt(scale);

  const whole = minorUnits / factor;
  const fraction = minorUnits % factor;

  const formatter = new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: scale,
    maximumFractionDigits: scale,
  });

  const parts = formatter.formatToParts(whole);

  if (scale === 0) {
    return parts.map((part) => part.value).join("");
  }

  const decimalSeparator = new Intl.NumberFormat(locale)
    .formatToParts(1.1)
    .find((part) => part.type === "decimal").value;

  const localizedFraction = new Intl.NumberFormat(locale, {
    useGrouping: false,
    minimumIntegerDigits: scale,
    maximumFractionDigits: 0,
  }).format(Number(fraction));

  const fractionIndex = parts.findIndex((part) => part.type === "fraction");

  parts[fractionIndex].value = localizedFraction;

  return parts.map((part) => part.value).join("");
}
```

This preserves the whole amount as `BigInt` and uses `Number` only for the small fractional portion.

## **10. Design a complete cart pricing engine**

**Problem:** Build a reusable pricing engine supporting:

- Product validation.
- Category-specific discounts.
- Fixed discounts per unit.
- Category-specific tax.
- Integer minor-unit calculations.
- Rounding.
- Detailed line-item breakdown.
- Grand total.

### **Pricing configuration**

We'll use basis points for percentages:

- `100` basis points = 1%.
- `1,000` basis points = 10%.
- `10,000` basis points = 100%.

```javascript
const pricingConfig = {
  currency: "INR",

  categories: {
    Electronics: {
      discountBps: 1000,
      fixedDiscountPaisePerUnit: 0,
      taxBps: 1800,
    },

    Clothing: {
      discountBps: 500,
      fixedDiscountPaisePerUnit: 200,
      taxBps: 1200,
    },

    Food: {
      discountBps: 0,
      fixedDiscountPaisePerUnit: 0,
      taxBps: 500,
    },
  },
};
```

### **Complete implementation**

```javascript
function calculateCartPricing(items, config) {
  if (!Array.isArray(items)) {
    throw new TypeError("Items must be an array");
  }

  if (!config || typeof config !== "object") {
    throw new TypeError("Invalid pricing configuration");
  }

  if (!config.currency || !config.categories) {
    throw new Error("Missing pricing configuration");
  }

  const safeAdd = (a, b) => {
    const result = a + b;

    if (!Number.isSafeInteger(result)) {
      throw new RangeError("Monetary total overflow");
    }

    return result;
  };

  const safeMultiply = (a, b) => {
    const result = a * b;

    if (!Number.isSafeInteger(result)) {
      throw new RangeError("Monetary multiplication overflow");
    }

    return result;
  };

  const calculatePercentage = (amount, bps) => {
    if (!Number.isSafeInteger(bps) || bps < 0 || bps > 10000) {
      throw new Error("Invalid percentage");
    }

    // Round half up for non-negative amounts.
    return Math.floor((amount * bps + 5000) / 10000);
  };

  let subtotal = 0;
  let totalDiscount = 0;
  let totalTax = 0;
  let grandTotal = 0;

  const lines = [];

  const seenIds = new Set();

  for (const item of items) {
    if (
      !item ||
      typeof item.id !== "string" ||
      item.id.length === 0 ||
      !Number.isSafeInteger(item.pricePaise) ||
      item.pricePaise < 0 ||
      !Number.isSafeInteger(item.quantity) ||
      item.quantity <= 0
    ) {
      throw new Error("Invalid cart item");
    }

    if (seenIds.has(item.id)) {
      throw new Error(`Duplicate product ID: ${item.id}`);
    }

    seenIds.add(item.id);

    const rule = config.categories[item.category];

    if (!rule) {
      throw new Error(`No pricing rule for ${item.category}`);
    }

    const { discountBps, fixedDiscountPaisePerUnit, taxBps } = rule;

    if (
      !Number.isSafeInteger(fixedDiscountPaisePerUnit) ||
      fixedDiscountPaisePerUnit < 0
    ) {
      throw new Error("Invalid fixed discount");
    }

    const lineSubtotal = safeMultiply(item.pricePaise, item.quantity);

    const percentageDiscount = calculatePercentage(lineSubtotal, discountBps);

    const fixedDiscount = safeMultiply(
      fixedDiscountPaisePerUnit,
      item.quantity,
    );

    const lineDiscount = Math.min(
      lineSubtotal,
      safeAdd(percentageDiscount, fixedDiscount),
    );

    const taxableAmount = lineSubtotal - lineDiscount;

    const lineTax = calculatePercentage(taxableAmount, taxBps);

    const lineTotal = safeAdd(taxableAmount, lineTax);

    subtotal = safeAdd(subtotal, lineSubtotal);
    totalDiscount = safeAdd(totalDiscount, lineDiscount);
    totalTax = safeAdd(totalTax, lineTax);
    grandTotal = safeAdd(grandTotal, lineTotal);

    lines.push({
      productId: item.id,
      name: item.name,
      category: item.category,
      quantity: item.quantity,

      unitPricePaise: item.pricePaise,

      subtotalPaise: lineSubtotal,
      percentageDiscountPaise: percentageDiscount,
      fixedDiscountPaise: fixedDiscount,
      appliedDiscountPaise: lineDiscount,

      taxableAmountPaise: taxableAmount,
      taxBps,
      taxPaise: lineTax,

      totalPaise: lineTotal,
    });
  }

  return {
    currency: config.currency,

    summary: {
      subtotalPaise: subtotal,
      discountPaise: totalDiscount,
      taxableAmountPaise: subtotal - totalDiscount,
      taxPaise: totalTax,
      grandTotalPaise: grandTotal,
    },

    lines,
  };
}
```

### **Usage**

```javascript
const cartItems = [
  {
    id: "P101",
    name: "Laptop",
    category: "Electronics",
    pricePaise: 50000,
    quantity: 2,
  },
  {
    id: "P102",
    name: "Shirt",
    category: "Clothing",
    pricePaise: 4000,
    quantity: 2,
  },
  {
    id: "P103",
    name: "Food Item",
    category: "Food",
    pricePaise: 1000,
    quantity: 3,
  },
];

const result = calculateCartPricing(cartItems, pricingConfig);

console.log(result);
```

### **Expected pricing breakdown**

**Cart summary**

Subtotal

**₹1,00,000.00**

Discount

− ₹10,600.00

Taxable amount

**₹89,400.00**

Tax

**₹16,186.00**

**Grand total**

# **₹1,05,586.00**

Illustrative calculation using the three products above.

### **Important production considerations**

The implementation is a foundation, not a complete tax-compliance system.

| Area        | Production improvement                                        |
| ----------- | ------------------------------------------------------------- |
| Discounts   | Add coupon eligibility, stacking and limits                   |
| Tax         | Support tax-inclusive/exclusive prices and jurisdiction rules |
| Rounding    | Define per-unit, per-line or invoice-level rounding           |
| Currency    | Use a currency-aware minor-unit representation                |
| Validation  | Validate product IDs, categories and price snapshots          |
| Audit       | Record pricing rule version and calculation timestamp         |
| Security    | Never trust client-supplied prices or discounts               |
| Concurrency | Revalidate inventory and pricing at checkout                  |
| Idempotency | Prevent duplicate order submissions                           |
| Testing     | Add property-based tests and boundary tests                   |

**Important rounding note:** The percentage calculation uses integer basis points and rounds each line to the nearest paise, with half rounded up. A real business must specify its legally applicable rounding rules.

### **Verify the calculation**

For the example above, the correct breakdown is:

| Product   | Subtotal      | Discount    | Tax         | Total         |
| --------- | ------------- | ----------- | ----------- | ------------- |
| Laptop    | ₹1,000.00     | ₹100.00     | ₹162.00     | ₹1,062.00     |
| Shirt     | ₹80.00        | ₹8.00       | ₹8.64       | ₹80.64        |
| Food Item | ₹30.00        | ₹0.00       | ₹1.50       | ₹31.50        |
| **Total** | **₹1,110.00** | **₹108.00** | **₹172.14** | **₹1,174.14** |

The correct summary values are:

```javascript
{
  subtotalPaise: 111000,
  discountPaise: 10800,
  taxableAmountPaise: 100200,
  taxPaise: 17214,
  grandTotalPaise: 117414
}
```

### **One final improvement: exact percentage rounding**

For very large amounts, the intermediate multiplication in `amount * bps` can exceed JavaScript's safe integer range. Use `BigInt` for the percentage calculation:

```javascript
function calculatePercentage(amountPaise, bps) {
  if (
    !Number.isSafeInteger(amountPaise) ||
    amountPaise < 0 ||
    !Number.isSafeInteger(bps) ||
    bps < 0 ||
    bps > 10000
  ) {
    throw new Error("Invalid percentage calculation");
  }

  const result = (BigInt(amountPaise) * BigInt(bps) + 5000n) / 10000n;

  if (result > BigInt(Number.MAX_SAFE_INTEGER)) {
    throw new RangeError("Discount exceeds safe integer range");
  }

  return Number(result);
}
```

Replace the earlier `calculatePercentage` helper with this version.

**My recommendation for senior interviews:** Pay particular attention to exercises 6, 8, 9, and 10. They demonstrate understanding of asynchronous consistency, streaming architecture, monetary precision, and separation of business rules from calculation logic.
