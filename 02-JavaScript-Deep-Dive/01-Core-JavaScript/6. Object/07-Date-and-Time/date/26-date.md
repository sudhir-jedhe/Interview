Date-related questions are **very common in JavaScript/React interviews** because they test:

```text
✅ Date Object
✅ Date Math
✅ Timezones
✅ Difference Between Dates
✅ Formatting
✅ Real-world Scenarios
```

***

# 1. Find Difference Between Two Dates

### Interview Question

```text
Calculate number of days between two dates
```

<details><summary>Show Solution</summary>


```javascript
function getDaysDifference(
  startDate,
  endDate
) {

  const start =
    new Date(startDate);

  const end =
    new Date(endDate);

  const diff =
    end - start;

  return Math.floor(
    diff / (1000 * 60 * 60 * 24)
  );
}

console.log(
  getDaysDifference(
    "2026-07-01",
    "2026-07-10"
  )
);
```

Output:

```text
9
```

***


</details>

# 2. Calculate Age from DOB

### Interview Question

```text
Find age from birth date
```

```javascript
function calculateAge(dob) {

  const birthDate =
    new Date(dob);

  const today =
    new Date();

  let age =
    today.getFullYear() -
    birthDate.getFullYear();

  const monthDiff =
    today.getMonth() -
    birthDate.getMonth();

  if (
    monthDiff < 0 ||
    (monthDiff === 0 &&
      today.getDate() <
      birthDate.getDate())
  ) {

    age--;
  }

  return age;
}

console.log(
  calculateAge(
    "1990-01-15"
  )
);
```

***

# 3. Check Leap Year

```javascript
function isLeapYear(year) {

  return (
    (year % 4 === 0 &&
      year % 100 !== 0) ||
    year % 400 === 0
  );
}

console.log(
  isLeapYear(2024)
);
```

Output:

```text
true
```

***

# 4. Add N Days to Date

```javascript
function addDays(
  date,
  days
) {

  const result =
    new Date(date);

  result.setDate(
    result.getDate() + days
  );

  return result;
}

console.log(
  addDays(
    "2026-07-03",
    30
  )
);
```

***

# 5. Find Last Day of Month

```javascript
function lastDayOfMonth(
  year,
  month
) {

  return new Date(
    year,
    month,
    0
  ).getDate();
}

console.log(
  lastDayOfMonth(
    2026,
    2
  )
);
```

Output:

```text
28
```

***

# 6. Business Days Calculation

### Real Scenario

```text
Leave Management System
```

Calculate weekdays only.

```javascript
function businessDays(
  start,
  end
) {

  let count = 0;

  let current =
    new Date(start);

  while (current <= new Date(end)) {

    const day =
      current.getDay();

    if (
      day !== 0 &&
      day !== 6
    ) {

      count++;
    }

    current.setDate(
      current.getDate() + 1
    );
  }

  return count;
}

console.log(
  businessDays(
    "2026-07-01",
    "2026-07-10"
  )
);
```

***

# 7. Countdown Timer

```javascript
function getRemainingDays(
  targetDate
) {

  const today =
    new Date();

  const target =
    new Date(targetDate);

  const diff =
    target - today;

  return Math.ceil(
    diff /
      (1000 * 60 * 60 * 24)
  );
}
```

Use Cases:

```text
Offer Expiry
Event Registration
Subscription Renewal
```

***

# 8. Sort Dates

```javascript
const dates = [
  "2026-01-10",
  "2026-07-03",
  "2025-12-25"
];

dates.sort(
  (a, b) =>
    new Date(a) -
    new Date(b)
);

console.log(dates);
```

***

# 9. Check if Date is Weekend

```javascript
function isWeekend(date) {

  const day =
    new Date(date).getDay();

  return (
    day === 0 ||
    day === 6
  );
}

console.log(
  isWeekend(
    "2026-07-04"
  )
);
```

Output:

```text
true
```

***

# 10. Meeting Duration

### Real Enterprise Scenario

```javascript
function getDuration(
  start,
  end
) {

  const diff =
    new Date(end) -
    new Date(start);

  return diff /
    (1000 * 60);

}

console.log(
  getDuration(
    "2026-07-03T10:00:00",
    "2026-07-03T11:30:00"
  )
);
```

Output:

```text
90
```

***

# 11. Group Records by Month

```javascript
const transactions = [
  {
    amount: 100,
    date: "2026-01-10"
  },
  {
    amount: 200,
    date: "2026-01-25"
  },
  {
    amount: 300,
    date: "2026-02-15"
  }
];

const grouped =
  transactions.reduce(
    (acc, item) => {

      const month =
        new Date(
          item.date
        ).getMonth() + 1;

      acc[month] =
        acc[month] || [];

      acc[month].push(item);

      return acc;

    },
    {}
  );

console.log(grouped);
```

***

# 12. Calculate Subscription Expiry

### Real Interview Scenario

```javascript
function getExpiryDate(
  startDate,
  months
) {

  const expiry =
    new Date(startDate);

  expiry.setMonth(
    expiry.getMonth() + months
  );

  return expiry;
}

console.log(
  getExpiryDate(
    "2026-07-03",
    6
  )
);
```

***

# Senior Frontend Interview Scenarios

### Employee Experience

```text
Calculate Years of Experience
```

```javascript
function yearsOfExperience(
  joiningDate
) {

  return (
    new Date().getFullYear() -
    new Date(joiningDate).getFullYear()
  );
}
```

***

### Remaining Leave Days

```javascript
Total Leaves
-
Used Leaves
=
Remaining Leaves
```

***

### Timesheet

```text
Total Working Hours
```

```javascript
endTime - startTime
```

***

### Invoice Due Date

```text
Invoice Date + 30 Days
```

***

### SLA Breach

```text
Ticket Creation Date
+
Expected Resolution Time
```

***

# Must-Know Date APIs

```javascript
new Date()

getDate()
getDay()
getMonth()
getFullYear()

setDate()
setMonth()
setFullYear()

Date.now()

toISOString()

toLocaleDateString()
```

***

# Senior React Interview Answer

Most frequently asked date-related coding questions:

```text
✅ Age Calculation

✅ Days Between Dates

✅ Add/Subtract Days

✅ Business Days

✅ Meeting Duration

✅ Countdown Timer

✅ Sort Dates

✅ Group by Month

✅ Subscription Expiry

✅ SLA/Ticket Due Date

✅ Weekend Detection

✅ Leap Year Check
```

These are commonly used in HR systems, leave portals, payroll, booking systems, subscription platforms, ticketing tools, and enterprise dashboard applications.

*****************

# **JavaScript Date Handling – Senior Interview Preparation**

Your notes cover 12 useful date-related coding problems. The examples are a good starting point, but several need important corrections before using them in production or senior-level interviews.

The biggest areas to understand are:

1. **Elapsed time vs calendar-day difference** – these are not always the same.
2. **Timezone handling** – local dates and UTC dates can produce different results.
3. **Date arithmetic edge cases** – adding months can overflow into another month.
4. **Input validation** – invalid dates should not silently produce incorrect results.
5. **Business-day calculations** – weekends and public holidays need separate handling.

Let's review each problem with improved implementations.

## **1. Find difference between two dates**

**Interview question:** Calculate the number of days between two dates.

Your original solution:

```javascript
function getDaysDifference(startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);

  const diff = end - start;

  return Math.floor(diff / (1000 * 60 * 60 * 24));
}
```

This calculates elapsed 24-hour periods, rounded down. It does not always calculate calendar days.

For example, daylight-saving transitions can produce a calendar day that is 23 or 25 hours long.

**Improved solution for date-only inputs:**

```javascript
function getDaysDifference(startDate, endDate) {
  const start = new Date(`${startDate}T00:00:00Z`);
  const end = new Date(`${endDate}T00:00:00Z`);

  if (
    Number.isNaN(start.getTime()) ||
    Number.isNaN(end.getTime())
  ) {
    throw new Error("Invalid date");
  }

  const diff = end.getTime() - start.getTime();

  return diff / (24 * 60 * 60 * 1000);
}

console.log(
  getDaysDifference("2026-07-01", "2026-07-10")
); // 9
```

This version assumes valid `YYYY-MM-DD` date-only inputs and interprets them as UTC calendar dates.

**Interview distinction:**

- Elapsed duration: difference between two timestamps.
- Calendar-day difference: difference between two calendar dates.
- Business-day difference: excludes weekends and possibly holidays.

## **2. Calculate age from DOB**

Your original logic is correct for ordinary birthdays.

```javascript
function calculateAge(dob) {
  const birthDate = new Date(dob);
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();

  const monthDiff = today.getMonth() - birthDate.getMonth();

  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  return age;
}

console.log(calculateAge("1990-01-15"));
```

**How it works:**

1. Subtract birth year from current year.
2. Compare birth month with the current month.
3. If the birthday hasn't occurred this year, subtract one.

For a more predictable date-only calculation, parse the input explicitly and use UTC components consistently.

```javascript
function calculateAge(dob, today = new Date()) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dob);

  if (!match) {
    throw new Error("DOB must be in YYYY-MM-DD format");
  }

  const [, year, month, day] = match.map(Number);

  const birthDate = new Date(Date.UTC(year, month - 1, day));

  if (
    birthDate.getUTCFullYear() !== year ||
    birthDate.getUTCMonth() !== month - 1 ||
    birthDate.getUTCDate() !== day
  ) {
    throw new Error("Invalid DOB");
  }

  let age = today.getUTCFullYear() - year;

  const birthdayNotReached =
    today.getUTCMonth() < month - 1 ||
    (
      today.getUTCMonth() === month - 1 &&
      today.getUTCDate() < day
    );

  if (birthdayNotReached) {
    age--;
  }

  return age;
}
```

**Senior-level edge case:** What should happen for someone born on February 29 in a non-leap year? The age calculation must follow the application's legal or business rule: February 28 or March 1. There is no universal answer across jurisdictions.

## **3. Check leap year**

Your solution is correct.

```javascript
function isLeapYear(year) {
  return (
    (year % 4 === 0 && year % 100 !== 0) ||
    year % 400 === 0
  );
}

console.log(isLeapYear(2024)); // true
console.log(isLeapYear(1900)); // false
console.log(isLeapYear(2000)); // true
```

**Rule:**

- Divisible by 4: leap year.
- Divisible by 100: not a leap year.
- Divisible by 400: leap year.

## **4. Add N days to a date**

Your original implementation is valid for calendar-day arithmetic in the local timezone.

```javascript
function addDays(date, days) {
  const result = new Date(date);

  result.setDate(result.getDate() + days);

  return result;
}

console.log(addDays("2026-07-03", 30));
```

`setDate()` automatically handles month and year transitions.

For UTC-based date arithmetic:

```javascript
function addDaysUTC(date, days) {
  const result = new Date(date);

  result.setUTCDate(result.getUTCDate() + days);

  return result;
}
```

**Interview point:** Adding 24 hours using milliseconds and adding one calendar day using `setDate()` are not always equivalent across daylight-saving transitions.

## **5. Find last day of month**

Your implementation uses a useful JavaScript Date feature:

```javascript
function lastDayOfMonth(year, month) {
  return new Date(year, month, 0).getDate();
}

console.log(lastDayOfMonth(2026, 2)); // 28
```

Here, `month` is one-based.

Why does it work?

- JavaScript's month constructor argument is zero-based.
- Day `0` means the final day of the previous month.
- Therefore, `new Date(2026, 2, 0)` represents the last day of February 2026.

More examples:

```javascript
console.log(lastDayOfMonth(2024, 2)); // 29
console.log(lastDayOfMonth(2026, 4)); // 30
console.log(lastDayOfMonth(2026, 1)); // 31
```

## **6. Calculate business days**

**Real-world scenario:** An employee applies for leave from Wednesday through the following Friday. Count weekdays, excluding Saturday and Sunday.

Your original solution works for a simple inclusive date range, but it needs input validation and can be improved to avoid repeatedly constructing the end date.

```javascript
function businessDays(start, end) {
  const current = new Date(`${start}T00:00:00Z`);
  const last = new Date(`${end}T00:00:00Z`);

  if (
    Number.isNaN(current.getTime()) ||
    Number.isNaN(last.getTime()) ||
    current > last
  ) {
    throw new Error("Invalid date range");
  }

  let count = 0;

  while (current <= last) {
    const day = current.getUTCDay();

    if (day !== 0 && day !== 6) {
      count++;
    }

    current.setUTCDate(current.getUTCDate() + 1);
  }

  return count;
}

console.log(
  businessDays("2026-07-01", "2026-07-10")
); // 8
```

The example counts both the start and end dates when they are weekdays.

**Senior-level extension:** In a real leave-management application, also exclude public holidays and organization-specific holidays.

## **7. Countdown timer**

Your original solution:

```javascript
function getRemainingDays(targetDate) {
  const today = new Date();
  const target = new Date(targetDate);

  const diff = target - today;

  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}
```

This calculates rounded-up remaining 24-hour periods. It can return `0` or a negative value depending on how close the target is.

A safer elapsed-time implementation:

```javascript
function getRemainingDays(targetDate) {
  const target = new Date(targetDate);

  if (Number.isNaN(target.getTime())) {
    throw new Error("Invalid target date");
  }

  const diff = target.getTime() - Date.now();

  return Math.max(
    0,
    Math.ceil(diff / (24 * 60 * 60 * 1000))
  );
}
```

For a subscription or offer expiry, clarify whether expiry happens at the beginning or end of the specified calendar day. That business rule determines the correct calculation.

## **8. Sort dates**

Your solution is correct for valid ISO date strings.

```javascript
const dates = [
  "2026-01-10",
  "2026-07-03",
  "2025-12-25"
];

dates.sort(
  (a, b) => new Date(a) - new Date(b)
);

console.log(dates);
```

Output:

```javascript
[
  "2025-12-25",
  "2026-01-10",
  "2026-07-03"
]
```

For valid `YYYY-MM-DD` strings, lexical sorting also works:

```javascript
dates.sort();
```

For timestamps containing different timezone offsets, compare parsed timestamps instead.

## **9. Check whether a date is a weekend**

Your implementation is correct.

```javascript
function isWeekend(date) {
  const day = new Date(date).getDay();

  return day === 0 || day === 6;
}

console.log(isWeekend("2026-07-04")); // true
```

`getDay()` returns:

| Value | Day       |
| ----- | --------- |
| 0     | Sunday    |
| 1     | Monday    |
| 2     | Tuesday   |
| 3     | Wednesday |
| 4     | Thursday  |
| 5     | Friday    |
| 6     | Saturday  |

For a UTC-based date-only input, use `getUTCDay()` instead.

## **10. Calculate meeting duration**

Your original solution is correct for timestamps interpreted consistently.

```javascript
function getDuration(start, end) {
  const startTime = new Date(start).getTime();
  const endTime = new Date(end).getTime();

  if (
    Number.isNaN(startTime) ||
    Number.isNaN(endTime) ||
    endTime < startTime
  ) {
    throw new Error("Invalid meeting time range");
  }

  const diff = endTime - startTime;

  return diff / (1000 * 60);
}

console.log(
  getDuration(
    "2026-07-03T10:00:00Z",
    "2026-07-03T11:30:00Z"
  )
); // 90
```

**Interview question:** How do you calculate hours and minutes?

```javascript
function getDurationParts(start, end) {
  const diff = new Date(end) - new Date(start);

  if (!Number.isFinite(diff) || diff < 0) {
    throw new Error("Invalid time range");
  }

  const totalMinutes = Math.floor(diff / 60000);

  return {
    hours: Math.floor(totalMinutes / 60),
    minutes: totalMinutes % 60
  };
}

console.log(
  getDurationParts(
    "2026-07-03T10:00:00Z",
    "2026-07-03T11:45:00Z"
  )
);

// { hours: 1, minutes: 45 }
```

## **11. Group records by month**

Your original implementation groups transactions by month number only. This causes a problem when the data contains multiple years.

For example, January 2025 and January 2026 would both be grouped under key `1`.

**Improved implementation:**

```javascript
const transactions = [
  { amount: 100, date: "2026-01-10" },
  { amount: 200, date: "2026-01-25" },
  { amount: 300, date: "2026-02-15" },
  { amount: 400, date: "2025-01-10" }
];

const grouped = transactions.reduce((acc, item) => {
  const date = new Date(`${item.date}T00:00:00Z`);

  if (Number.isNaN(date.getTime())) {
    return acc;
  }

  const key = `${date.getUTCFullYear()}-${String(
    date.getUTCMonth() + 1
  ).padStart(2, "0")}`;

  if (!acc[key]) {
    acc[key] = [];
  }

  acc[key].push(item);

  return acc;
}, {});

console.log(grouped);
```

Output structure:

```javascript
{
  "2026-01": [
    { amount: 100, date: "2026-01-10" },
    { amount: 200, date: "2026-01-25" }
  ],
  "2026-02": [
    { amount: 300, date: "2026-02-15" }
  ],
  "2025-01": [
    { amount: 400, date: "2025-01-10" }
  ]
}
```

**Senior-level point:** Always include the year when grouping records by month in financial reports, transaction histories, and dashboards.

## **12. Calculate subscription expiry**

Your original solution has an important edge case.

```javascript
const expiry = new Date("2026-01-31");
expiry.setMonth(expiry.getMonth() + 1);

console.log(expiry);
```

Adding one month to January 31 can overflow into March because February does not have a 31st day.

If your business rule means "same day where possible, otherwise the last day of the target month", use:

```javascript
function getExpiryDate(startDate, months) {
  const result = new Date(startDate);

  if (
    Number.isNaN(result.getTime()) ||
    !Number.isInteger(months)
  ) {
    throw new Error("Invalid date or month count");
  }

  const originalDay = result.getDate();

  result.setDate(1);
  result.setMonth(result.getMonth() + months);

  const lastDay = new Date(
    result.getFullYear(),
    result.getMonth() + 1,
    0
  ).getDate();

  result.setDate(Math.min(originalDay, lastDay));

  return result;
}

console.log(getExpiryDate("2026-01-31", 1));
// February 28, 2026
```

This is particularly useful for monthly subscriptions, billing cycles, and recurring payment schedules.

## **13. Additional senior frontend interview scenarios**

### **A. Calculate years of experience**

Your original implementation subtracts only the years. It can overestimate experience if the employee's joining anniversary has not yet occurred this year.

**Improved implementation:**

```javascript
function yearsOfExperience(joiningDate, today = new Date()) {
  const joining = new Date(joiningDate);

  if (
    Number.isNaN(joining.getTime()) ||
    joining > today
  ) {
    throw new Error("Invalid joining date");
  }

  let years =
    today.getFullYear() - joining.getFullYear();

  const anniversaryNotReached =
    today.getMonth() < joining.getMonth() ||
    (
      today.getMonth() === joining.getMonth() &&
      today.getDate() < joining.getDate()
    );

  if (anniversaryNotReached) {
    years--;
  }

  return years;
}

console.log(yearsOfExperience("2020-07-15"));
```

This calculates completed years of experience, not fractional years.

### **B. Calculate remaining leave days**

```javascript
function getRemainingLeaves(totalLeaves, usedLeaves) {
  if (totalLeaves < 0 || usedLeaves < 0) {
    throw new Error("Leave values cannot be negative");
  }

  return Math.max(0, totalLeaves - usedLeaves);
}

console.log(getRemainingLeaves(24, 10)); // 14
```

Real-world extension: Handle half-day leaves, carry-forward leaves, leave types, and approved versus pending requests.

### **C. Calculate timesheet working hours**

```javascript
function calculateWorkingHours(startTime, endTime) {
  const start = new Date(startTime).getTime();
  const end = new Date(endTime).getTime();

  if (
    !Number.isFinite(start) ||
    !Number.isFinite(end) ||
    end < start
  ) {
    throw new Error("Invalid timesheet range");
  }

  return (end - start) / (1000 * 60 * 60);
}

console.log(
  calculateWorkingHours(
    "2026-07-03T09:00:00Z",
    "2026-07-03T18:00:00Z"
  )
); // 9
```

If the employee has a one-hour unpaid break, subtract it from the result.

### **D. Calculate invoice due date**

```javascript
function getInvoiceDueDate(invoiceDate, days) {
  const dueDate = new Date(invoiceDate);

  if (
    Number.isNaN(dueDate.getTime()) ||
    !Number.isInteger(days)
  ) {
    throw new Error("Invalid input");
  }

  dueDate.setDate(dueDate.getDate() + days);

  return dueDate;
}

console.log(
  getInvoiceDueDate("2026-07-03", 30)
);
```

### **E. Calculate SLA breach**

```javascript
function isSlaBreached(createdAt, slaHours, now = new Date()) {
  const created = new Date(createdAt).getTime();
  const current = now.getTime();

  if (
    !Number.isFinite(created) ||
    !Number.isFinite(current) ||
    !Number.isFinite(slaHours) ||
    slaHours < 0
  ) {
    throw new Error("Invalid SLA input");
  }

  const deadline = created + slaHours * 60 * 60 * 1000;

  return current > deadline;
}
```

This version measures elapsed hours. If the SLA applies only during business hours, you need a business-calendar calculation instead.

## **14. Important JavaScript timezone concepts**

This is one of the most important senior-level interview topics.

### `new Date()`** and timezone behavior**

```javascript
const date = new Date();

console.log(date);           // Date object representation
console.log(date.toString()); // Local timezone representation
console.log(date.toISOString()); // UTC representation
```

A Date object represents a single instant in time. It does not store a timezone.

### **Date-only string vs date-time string**

```javascript
const date1 = new Date("2026-07-03");
const date2 = new Date("2026-07-03T10:00:00");
const date3 = new Date("2026-07-03T10:00:00Z");
```

- `"2026-07-03"` is interpreted as UTC midnight.
- `"2026-07-03T10:00:00"` is interpreted as local time.
- `"2026-07-03T10:00:00Z"` is interpreted as UTC.

This distinction can cause unexpected calendar dates when displaying values in different timezones.

### **Convert to a specific timezone**

Use `Intl.DateTimeFormat` when displaying dates in a particular timezone.

```javascript
const date = new Date("2026-07-03T10:00:00Z");

const formatted = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true
}).format(date);

console.log(formatted);
```

This formats the same instant using India's timezone without changing the underlying Date object.

## **15. Must-know JavaScript Date APIs**

| API                    | Purpose                        |
| ---------------------- | ------------------------------ |
| `new Date()`           | Create current date and time   |
| `Date.now()`           | Get current timestamp          |
| `getDate()`            | Get day of month               |
| `getDay()`             | Get weekday                    |
| `getMonth()`           | Get zero-based month           |
| `getFullYear()`        | Get year                       |
| `getHours()`           | Get local hours                |
| `getMinutes()`         | Get local minutes              |
| `getTime()`            | Get timestamp                  |
| `setDate()`            | Set day of month               |
| `setMonth()`           | Set month                      |
| `setFullYear()`        | Set year                       |
| `toISOString()`        | Convert to UTC ISO string      |
| `toLocaleDateString()` | Format localized date          |
| `toLocaleString()`     | Format localized date and time |
| `getUTCDate()`         | Get UTC day of month           |
| `getUTCMonth()`        | Get UTC month                  |
| `getUTCHours()`        | Get UTC hours                  |

## **16. Common date-related interview traps**

| Interview question                                                           | Correct understanding                                |
| ---------------------------------------------------------------------------- | ---------------------------------------------------- |
| Are JavaScript months zero-indexed?                                          | Yes, January is `0`.                                 |
| Does `getDay()` return the day of the month?                                 | No, it returns weekday (0–6).                        |
| Does `getDate()` return the weekday?                                         | No, it returns day of month (1–31).                  |
| Does `new Date() - new Date()` return a Date?                                | No, it returns a numeric difference in milliseconds. |
| Does `setMonth()` always preserve the calendar day?                          | No, it can overflow into another month.              |
| Is `toISOString()` local time?                                               | No, it always represents UTC.                        |
| Does `Date.now()` return seconds?                                            | No, it returns milliseconds.                         |
| Does adding 86,400,000 milliseconds always mean the next local calendar day? | No, daylight-saving transitions can affect this.     |
| Does a Date object contain its original timezone?                            | No.                                                  |

## **17. React interview scenario: Countdown timer**

**Scenario:** An event registration page should show the remaining time until registration closes.

```javascript
import { useEffect, useState } from "react";

function Countdown({ targetDate }) {
  const [remaining, setRemaining] = useState(0);

  useEffect(() => {
    const target = new Date(targetDate).getTime();

    if (!Number.isFinite(target)) {
      setRemaining(0);
      return;
    }

    const updateCountdown = () => {
      const diff = Math.max(0, target - Date.now());
      setRemaining(Math.floor(diff / 1000));
    };

    updateCountdown();

    const timerId = setInterval(updateCountdown, 1000);

    return () => clearInterval(timerId);
  }, [targetDate]);

  const hours = Math.floor(remaining / 3600);
  const minutes = Math.floor((remaining % 3600) / 60);
  const seconds = remaining % 60;

  return (
    <div>
      <h3>Registration closes in</h3>
      <p>
        {hours}h {minutes}m {seconds}s
      </p>
    </div>
  );
}

export default Countdown;
```

**Senior interview discussion:**

- Why use `useEffect`? To manage the interval as an external side effect.
- Why return `clearInterval()`? To prevent timer leaks when the component unmounts or the target changes.
- Why use `Date.now()`? It recalculates remaining time from the actual clock rather than decrementing a counter that could drift.
- Why include `targetDate` in dependencies? So the timer restarts when the target changes.
- Should the server validate expiry? Yes. Client-side countdowns are for display, not security or authoritative expiry decisions.

## **18. Final interview revision checklist**

**Date interview preparation**

0/18 completed

Calculate difference between two dates

Calculate age from DOB

Check leap year

Add or subtract days

Find last day of month

Calculate business days

Build countdown timer

Sort dates chronologically

Check weekend

Calculate meeting duration

Group transactions by month and year

Calculate subscription expiry

Calculate completed years of experience

Calculate invoice due date

Check SLA breach

Understand UTC and local time

Handle invalid dates

Understand daylight-saving transitions

**Senior React developer takeaway:** The difficult part of date questions is rarely calling `getDate()` or `getMonth()`. It is understanding whether the business requirement concerns an exact timestamp, a calendar date, a timezone, or a business calendar. Always clarify that distinction before implementing date calculations.
