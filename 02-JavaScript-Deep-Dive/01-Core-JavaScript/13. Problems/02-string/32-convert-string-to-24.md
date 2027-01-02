# **Convert 12-hour time to 24-hour format in JavaScript**

Your three approaches are close, but there are some important edge cases to fix.

For example:

| 12-hour format | 24-hour format |
| -------------- | -------------- |
| `12:00 AM`     | `00:00`        |
| `01:30 AM`     | `01:30`        |
| `03:30 PM`     | `15:30`        |
| `04:45 PM`     | `16:45`        |
| `11:59 PM`     | `23:59`        |
| `12:00 PM`     | `12:00`        |

## **1. Problems in your first approach**

Your code:

```javascript
if (period === "PM") {
  formattedHour += 12;
}
```

Problem: It incorrectly converts `12:30 PM` to `24:30`.

It also doesn't convert `12:30 AM` to `00:30`.

Correct rules:

- `12 AM` → `00`
- `12 PM` → `12`
- `1 PM` through `11 PM` → add 12.
- `1 AM` through `11 AM` → unchanged.

## **2. Recommended solution: Simple arithmetic**

```javascript
const convertTo24HourFormat = (timeString) => {
  const [time, period] = timeString.trim().split(/\s+/);

  let [hour, minute] = time.split(":");

  hour = Number(hour);

  if (period === "AM" && hour === 12) {
    hour = 0;
  } else if (period === "PM" && hour !== 12) {
    hour += 12;
  }

  return `${String(hour).padStart(2, "0")}:${minute}`;
};
```

### **Test cases**

```javascript
console.log(convertTo24HourFormat("03:30 PM"));
// 15:30

console.log(convertTo24HourFormat("04:45 PM"));
// 16:45

console.log(convertTo24HourFormat("09:15 PM"));
// 21:15

console.log(convertTo24HourFormat("12:30 AM"));
// 00:30

console.log(convertTo24HourFormat("12:30 PM"));
// 12:30

console.log(convertTo24HourFormat("09:15 AM"));
// 09:15
```

## **3. Improved solution with regex and input validation**

Your second approach is better because it handles the `12 PM` case, but it still needs to handle midnight and invalid inputs.

```javascript
const convertTo24HourFormat = (timeString) => {
  const match = timeString.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);

  if (!match) {
    throw new Error("Invalid time format");
  }

  let [, hourString, minute, period] = match;

  let hour = Number(hourString);
  period = period.toUpperCase();

  if (hour < 1 || hour > 12 || Number(minute) > 59) {
    throw new Error("Invalid time value");
  }

  if (period === "AM" && hour === 12) {
    hour = 0;
  } else if (period === "PM" && hour !== 12) {
    hour += 12;
  }

  return `${String(hour).padStart(2, "0")}:${minute}`;
};
```

### **Test cases**

```javascript
const testTimes = [
  "12:00 AM",
  "01:30 AM",
  "03:30 PM",
  "04:45 PM",
  "11:59 PM",
  "12:00 PM",
  "9:15 PM",
];

testTimes.forEach((time) => {
  console.log(time, "=>", convertTo24HourFormat(time));
});
```

Output:

```plaintext
12:00 AM => 00:00
01:30 AM => 01:30
03:30 PM => 15:30
04:45 PM => 16:45
11:59 PM => 23:59
12:00 PM => 12:00
9:15 PM  => 21:15
```

## **4. What about your&#x20;**`Date`**&#x20;approach?**

Your third approach:

```javascript
const convertTo24Hour = (timeString) => {
  const date = new Date(`01/01/2022 ${timeString}`);

  return date.toLocaleTimeString("en-US", {
    hour12: false,
  });
};
```

Potential problems:

- Date parsing can vary between JavaScript environments.
- Invalid inputs can produce an invalid date.
- Locale formatting can produce different output conventions.
- Some environments may include seconds.
- Timezone settings can influence formatting.

For a simple time conversion, arithmetic is more predictable.

## **5. Interview follow-up questions**

1. Convert 24-hour format to 12-hour format.
2. Convert time without using `Date`, regex, or `split()`.
3. Support seconds, such as `03:30:45 PM` → `15:30:45`.
4. Validate whether a given time is valid.
5. Calculate the difference between two times.
6. Convert time across midnight, such as `11:30 PM` to `01:30 AM`.

### **Complexity analysis**

| Operation       | Complexity |
| --------------- | ---------- |
| Parse time      | O(1)       |
| Convert AM/PM   | O(1)       |
| Format output   | O(1)       |
| Auxiliary space | O(1)       |

**Interview recommendation:** Use the arithmetic approach for the basic problem and the regex + validation approach when input correctness matters.

# **JavaScript time conversion – 6 interview variations**

We'll use a consistent 24-hour internal representation wherever possible.

**Important rules:**

- `12 AM` = `00:00`
- `12 PM` = `12:00`
- `01 PM` = `13:00`
- Valid hours in 24-hour format: `00–23`
- Valid minutes and seconds: `00–59`

## **1. Convert 24-hour format to 12-hour format**

Example:

```plaintext
15:30 → 03:30 PM
00:30 → 12:30 AM
12:45 → 12:45 PM
23:59 → 11:59 PM
```

### **Implementation**

```javascript
const convertTo12HourFormat = (timeString) => {
  const [hourString, minute] = timeString.split(":");

  const hour = Number(hourString);

  const period = hour >= 12 ? "PM" : "AM";

  const formattedHour = hour % 12 || 12;

  return `${String(formattedHour).padStart(2, "0")}:${minute} ${period}`;
};
```

### **Test cases**

```javascript
console.log(convertTo12HourFormat("15:30"));
// 03:30 PM

console.log(convertTo12HourFormat("00:30"));
// 12:30 AM

console.log(convertTo12HourFormat("12:45"));
// 12:45 PM

console.log(convertTo12HourFormat("23:59"));
// 11:59 PM
```

**Key logic:**

```javascript
const formattedHour = hour % 12 || 12;
```

Why?

| Hour | `hour % 12` | Final |
| ---- | ----------- | ----- |
| 0    | 0           | 12    |
| 1    | 1           | 1     |
| 12   | 0           | 12    |
| 15   | 3           | 3     |
| 23   | 11          | 11    |

## **2. Convert time without using&#x20;**`Date`**, regex, or&#x20;**`split()`

Here we'll use basic string methods and loops.

Input:

```javascript
"03:30 PM";
```

### **Implementation**

```javascript
const convertTo24HourWithoutSplit = (timeString) => {
  let hour = 0;
  let minute = 0;
  let period = "";

  let index = 0;

  // Read hour.
  while (index < timeString.length && timeString[index] !== ":") {
    hour = hour * 10 + Number(timeString[index]);
    index++;
  }

  index++; // Skip colon.

  // Read minutes.
  while (index < timeString.length && timeString[index] !== " ") {
    minute = minute * 10 + Number(timeString[index]);
    index++;
  }

  // Skip spaces.
  while (index < timeString.length && timeString[index] === " ") {
    index++;
  }

  // Read AM/PM.
  while (index < timeString.length) {
    period += timeString[index];
    index++;
  }

  if (period === "AM" && hour === 12) {
    hour = 0;
  } else if (period === "PM" && hour !== 12) {
    hour += 12;
  }

  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
};
```

### **Usage**

```javascript
console.log(convertTo24HourWithoutSplit("03:30 PM"));
// 15:30

console.log(convertTo24HourWithoutSplit("12:30 AM"));
// 00:30
```

**How it works:**

1. Read hour character by character.
2. Stop when `:` is found.
3. Read minute until a space.
4. Read AM/PM.
5. Apply the 12-hour conversion rules.

Complexity: O(N) time and O(1) auxiliary space.

This is an interview-friendly parser, but production code should also validate every character and reject malformed input.

## **3. Support seconds in time conversion**

Input:

```plaintext
03:30:45 PM
```

Expected output:

```plaintext
15:30:45
```

### **Implementation**

```javascript
const convertTo24HourWithSeconds = (timeString) => {
  const match = timeString.match(/^(\d{1,2}):(\d{2}):(\d{2})\s*(AM|PM)$/i);

  if (!match) {
    throw new Error("Invalid time format");
  }

  let [, hourString, minute, second, period] = match;

  let hour = Number(hourString);
  period = period.toUpperCase();

  if (hour < 1 || hour > 12 || Number(minute) > 59 || Number(second) > 59) {
    throw new Error("Invalid time value");
  }

  if (period === "AM" && hour === 12) {
    hour = 0;
  } else if (period === "PM" && hour !== 12) {
    hour += 12;
  }

  return [String(hour).padStart(2, "0"), minute, second].join(":");
};
```

### **Test cases**

```javascript
console.log(convertTo24HourWithSeconds("03:30:45 PM"));
// 15:30:45

console.log(convertTo24HourWithSeconds("12:00:00 AM"));
// 00:00:00

console.log(convertTo24HourWithSeconds("12:30:15 PM"));
// 12:30:15

console.log(convertTo24HourWithSeconds("09:15:30 AM"));
// 09:15:30
```

## **4. Validate whether a given time is valid**

We need to validate:

- Correct format.
- Valid hour.
- Valid minute.
- Valid second, if provided.
- Valid AM/PM period.

Let's support both 12-hour and 24-hour formats.

### **Implementation**

```javascript
const isValidTime = (timeString, format = "24h") => {
  if (typeof timeString !== "string") {
    return false;
  }

  if (format === "24h") {
    const match = timeString.match(/^(\d{2}):(\d{2})(?::(\d{2}))?$/);

    if (!match) return false;

    const hour = Number(match[1]);
    const minute = Number(match[2]);
    const second = match[3] === undefined ? 0 : Number(match[3]);

    return (
      hour >= 0 &&
      hour <= 23 &&
      minute >= 0 &&
      minute <= 59 &&
      second >= 0 &&
      second <= 59
    );
  }

  if (format === "12h") {
    const match = timeString.match(
      /^(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)$/i,
    );

    if (!match) return false;

    const hour = Number(match[1]);
    const minute = Number(match[2]);
    const second = match[3] === undefined ? 0 : Number(match[3]);

    return (
      hour >= 1 &&
      hour <= 12 &&
      minute >= 0 &&
      minute <= 59 &&
      second >= 0 &&
      second <= 59
    );
  }

  return false;
};
```

### **Test cases**

```javascript
console.log(isValidTime("23:59", "24h"));
// true

console.log(isValidTime("24:00", "24h"));
// false

console.log(isValidTime("12:30:45", "24h"));
// true

console.log(isValidTime("12:30 AM", "12h"));
// true

console.log(isValidTime("13:30 PM", "12h"));
// false

console.log(isValidTime("10:75 PM", "12h"));
// false

console.log(isValidTime("10:30:90 PM", "12h"));
// false
```

**Interview point:** Validation and conversion should be separate responsibilities. A conversion function should not silently convert invalid input into an apparently valid time.

## **5. Calculate the difference between two times**

Example:

```plaintext
Start:  09:30
End:    17:45

Output: 08:15
```

The easiest approach is to convert both times into minutes after midnight.

### **Implementation**

```javascript
const convertTimeToMinutes = (timeString) => {
  const [hour, minute] = timeString.split(":").map(Number);

  if (!isValidTime(timeString, "24h")) {
    throw new Error("Invalid time");
  }

  return hour * 60 + minute;
};

const calculateTimeDifference = (startTime, endTime) => {
  const startMinutes = convertTimeToMinutes(startTime);
  const endMinutes = convertTimeToMinutes(endTime);

  const difference = Math.abs(endMinutes - startMinutes);

  const hours = Math.floor(difference / 60);
  const minutes = difference % 60;

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
};
```

### **Test cases**

```javascript
console.log(calculateTimeDifference("09:30", "17:45"));
// 08:15

console.log(calculateTimeDifference("10:15", "12:45"));
// 02:30

console.log(calculateTimeDifference("08:00", "08:00"));
// 00:00
```

### **Important interview variation**

What if the time crosses midnight?

For example:

```plaintext
Start:  23:30
End:    01:30
```

Using `Math.abs()` gives the wrong result: `22:00`.

For elapsed time moving forward, use modulo arithmetic:

```javascript
const calculateElapsedTime = (startTime, endTime) => {
  const startMinutes = convertTimeToMinutes(startTime);
  const endMinutes = convertTimeToMinutes(endTime);

  const difference = (endMinutes - startMinutes + 1440) % 1440;

  const hours = Math.floor(difference / 60);
  const minutes = difference % 60;

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
};
```

Example:

```javascript
console.log(calculateElapsedTime("23:30", "01:30"));
// 02:00
```

This assumes the end time is the next occurrence of that clock time. Equal start and end times return zero, not 24 hours.

## **6. Convert time across midnight**

Example:

```plaintext
Start: 11:30 PM
End:   01:30 AM
```

Expected:

```plaintext
02 hours 00 minutes
```

We can reuse our earlier conversion and elapsed-time logic.

### **Implementation**

```javascript
const convert12HourToMinutes = (timeString) => {
  const match = timeString.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);

  if (!match) {
    throw new Error("Invalid time format");
  }

  let hour = Number(match[1]);
  const minute = Number(match[2]);
  const period = match[3].toUpperCase();

  if (hour < 1 || hour > 12 || minute > 59) {
    throw new Error("Invalid time");
  }

  if (period === "AM" && hour === 12) {
    hour = 0;
  } else if (period === "PM" && hour !== 12) {
    hour += 12;
  }

  return hour * 60 + minute;
};

const calculateOvernightDifference = (startTime, endTime) => {
  const startMinutes = convert12HourToMinutes(startTime);
  const endMinutes = convert12HourToMinutes(endTime);

  const totalMinutes = (endMinutes - startMinutes + 1440) % 1440;

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return {
    hours,
    minutes,
    formatted: `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`,
  };
};
```

### **Test cases**

```javascript
console.log(calculateOvernightDifference("11:30 PM", "01:30 AM"));

// {
//   hours: 2,
//   minutes: 0,
//   formatted: "02:00"
// }
```

```javascript
console.log(calculateOvernightDifference("10:00 PM", "06:30 AM"));

// {
//   hours: 8,
//   minutes: 30,
//   formatted: "08:30"
// }
```

```javascript
console.log(calculateOvernightDifference("09:00 AM", "05:00 PM"));

// {
//   hours: 8,
//   minutes: 0,
//   formatted: "08:00"
// }
```

## **Complexity comparison**

| Problem                     | Time | Auxiliary space |
| --------------------------- | ---- | --------------- |
| 1. 24h → 12h                | O(N) | O(N) output     |
| 2. Without split/regex/Date | O(N) | O(1)            |
| 3. Seconds support          | O(N) | O(N) output     |
| 4. Validate time            | O(N) | O(1)            |
| 5. Difference between times | O(N) | O(1)            |
| 6. Across midnight          | O(N) | O(1)            |

Here, N represents input-string length.

## **Senior-level interview challenges**

Try these next:

1. Calculate the difference including seconds: `23:59:30` to `00:01:15`.
2. Calculate working hours from multiple login/logout sessions.
3. Support time differences across multiple days.
4. Handle time zones and daylight-saving transitions.
5. Find overlapping meeting intervals.
6. Merge overlapping time intervals.

**Important distinction:** These examples operate on clock times, not real-world timestamps. For time zones, daylight-saving transitions, and actual calendar dates, use a proper date/time API such as `Temporal` where supported, or a suitable date-time library.

# **JavaScript: Advanced time and interval problems**

These six variations build on basic time conversion. The key is to distinguish **clock time**, **elapsed time**, and **time intervals**.

## **1. Calculate difference including seconds**

Example: `23:59:30` to `00:01:15`

Since the end time is after midnight, calculate the difference using seconds from midnight and wrap around 24 hours.

```javascript
const getTimeDifference = (startTime, endTime) => {
  const toSeconds = (time) => {
    const [hours, minutes, seconds] = time.split(":").map(Number);

    return hours * 3600 + minutes * 60 + seconds;
  };

  const start = toSeconds(startTime);
  const end = toSeconds(endTime);

  const secondsInDay = 24 * 60 * 60;

  const difference = (end - start + secondsInDay) % secondsInDay;

  const hours = Math.floor(difference / 3600);
  const minutes = Math.floor((difference % 3600) / 60);
  const seconds = difference % 60;

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
};

console.log(getTimeDifference("23:59:30", "00:01:15"));
// "00:01:45"
```

**Complexity:** O(1) time and O(1) space.

The modulo approach assumes the end time is on the same or following day, within a 24-hour clock cycle.

## **2. Calculate working hours from multiple login/logout sessions**

Example:

```javascript
const sessions = [
  { login: "09:00:00", logout: "12:30:00" },
  { login: "13:15:00", logout: "17:45:00" },
];
```

Implementation:

```javascript
const calculateWorkingHours = (sessions) => {
  const toSeconds = (time) => {
    const [hours, minutes, seconds] = time.split(":").map(Number);
    return hours * 3600 + minutes * 60 + seconds;
  };

  let totalSeconds = 0;

  for (const session of sessions) {
    const login = toSeconds(session.login);
    const logout = toSeconds(session.logout);

    if (logout < login) {
      throw new Error("Logout cannot be earlier than login");
    }

    totalSeconds += logout - login;
  }

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
};

console.log(calculateWorkingHours(sessions));
// "8:00:00"
```

**Complexity:** O(n) time, O(1) extra space.

Senior interview considerations:

- Reject missing login/logout values.
- Reject invalid time formats.
- Handle sessions crossing midnight using dates.
- Detect overlapping sessions to avoid double-counting.
- Handle an active session with no logout separately.

## **3. Support time differences across multiple days**

For multiple days, use a date-time value rather than only `HH:mm:ss`.

```javascript
const getElapsedTime = (startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);

  if (
    Number.isNaN(start.getTime()) ||
    Number.isNaN(end.getTime()) ||
    end < start
  ) {
    throw new Error("Invalid date range");
  }

  const difference = Math.floor((end - start) / 1000);

  const days = Math.floor(difference / 86400);
  const hours = Math.floor((difference % 86400) / 3600);
  const minutes = Math.floor((difference % 3600) / 60);
  const seconds = difference % 60;

  return { days, hours, minutes, seconds };
};

console.log(getElapsedTime("2027-01-01T23:59:30Z", "2027-01-03T00:01:15Z"));

// { days: 1, hours: 0, minutes: 1, seconds: 45 }
```

Use ISO timestamps with `Z` or an explicit UTC offset to avoid ambiguity.

**Complexity:** O(1) time and O(1) space.

## **4. Handle time zones and daylight-saving transitions**

A clock time such as `01:30` is not enough to calculate elapsed time across time zones or daylight-saving transitions.

**Best approach:** convert both date-times into actual instants, then subtract their timestamps.

Using the Temporal API:

```javascript
const getZonedTimeDifference = (startDateTime, endDateTime, timeZone) => {
  const start = Temporal.PlainDateTime.from(startDateTime).toZonedDateTime(
    timeZone,
    {
      disambiguation: "reject",
    },
  );

  const end = Temporal.PlainDateTime.from(endDateTime).toZonedDateTime(
    timeZone,
    {
      disambiguation: "reject",
    },
  );

  const differenceMs = end.epochMilliseconds - start.epochMilliseconds;

  if (differenceMs < 0) {
    throw new Error("End time must be after start time");
  }

  return differenceMs / 1000;
};

console.log(
  getZonedTimeDifference(
    "2027-03-14T01:30:00",
    "2027-03-14T03:30:00",
    "America/New_York",
  ),
);
// 3600 seconds (1 hour)
```

Why only one hour? On this date, New York moves its clocks forward for daylight saving time. The wall-clock difference is two hours, but the actual elapsed time is one hour.

Important considerations:

- Use IANA time-zone names such as `Asia/Kolkata` and `America/New_York`.
- A local time can be ambiguous during the autumn clock change.
- A local time can be nonexistent during the spring clock change.
- `disambiguation: "reject"` makes Temporal reject ambiguous or nonexistent local times instead of silently choosing one.
- Temporal may require a polyfill in runtimes where it is not available.

For already-known timestamps with UTC offsets, subtract their epoch timestamps directly. This avoids local-time ambiguity.

## **5. Find overlapping meeting intervals**

Two intervals overlap when:

\\[ A.start < B.end \quad \text{and} \quad B.start < A.end \\]

Example:

```javascript
const hasOverlap = (meetingA, meetingB) => {
  return meetingA.start < meetingB.end && meetingB.start < meetingA.end;
};

const meetingA = { start: 540, end: 600 }; // 09:00–10:00
const meetingB = { start: 570, end: 630 }; // 09:30–10:30

console.log(hasOverlap(meetingA, meetingB));
// true
```

Here, times are minutes after midnight.

**Find all overlapping pairs:**

```javascript
const findOverlappingMeetings = (meetings) => {
  const overlappingPairs = [];

  for (let i = 0; i < meetings.length; i++) {
    for (let j = i + 1; j < meetings.length; j++) {
      if (hasOverlap(meetings[i], meetings[j])) {
        overlappingPairs.push([meetings[i], meetings[j]]);
      }
    }
  }

  return overlappingPairs;
};

const meetings = [
  { id: 1, start: 540, end: 600 },
  { id: 2, start: 570, end: 630 },
  { id: 3, start: 650, end: 700 },
  { id: 4, start: 590, end: 660 },
];

console.log(findOverlappingMeetings(meetings));
// [[meeting 1, meeting 2], [meeting 1, meeting 4],
//  [meeting 2, meeting 4]]
```

**Complexity:** O(n²) time and O(k) space, where k is the number of overlapping pairs.

Note: This uses half-open intervals `[start, end)`. A meeting ending at 10:00 and another starting at 10:00 do not overlap.

## **6. Merge overlapping time intervals**

Example:

```javascript
const intervals = [
  { start: 1, end: 3 },
  { start: 2, end: 6 },
  { start: 8, end: 10 },
  { start: 9, end: 12 },
  { start: 15, end: 18 },
];
```

Implementation:

```javascript
const mergeIntervals = (intervals) => {
  if (intervals.length === 0) return [];

  const sorted = [...intervals].sort((a, b) => a.start - b.start);

  const merged = [{ ...sorted[0] }];

  for (let i = 1; i < sorted.length; i++) {
    const current = sorted[i];
    const last = merged[merged.length - 1];

    if (current.start <= last.end) {
      last.end = Math.max(last.end, current.end);
    } else {
      merged.push({ ...current });
    }
  }

  return merged;
};

console.log(mergeIntervals(intervals));
```

Output:

```javascript
[
  { start: 1, end: 6 },
  { start: 8, end: 12 },
  { start: 15, end: 18 },
];
```

**How it works:**

1. Sort intervals by starting time.
2. Take the first interval.
3. Compare each next interval with the last merged interval.
4. If they overlap or touch, extend the ending time.
5. Otherwise, add a new interval.

**Complexity:**

- Sorting: O(n log n)
- Merging: O(n)
- Total: O(n log n)
- Space: O(n) for the output and sorted copy.

## **Quick interview comparison**

| Problem                        | Main technique          | Time complexity      |
| ------------------------------ | ----------------------- | -------------------- |
| Difference including seconds   | Convert to seconds      | O(1)                 |
| Multiple login/logout sessions | Accumulate durations    | O(n)                 |
| Multiple days                  | Date timestamps         | O(1) per calculation |
| Time zones and DST             | Temporal / UTC instants | O(1)                 |
| Find overlapping meetings      | Nested loops            | O(n²)                |
| Merge intervals                | Sort + greedy merge     | O(n log n)           |

## **Senior-level follow-up challenges**

1. Calculate employee working hours while excluding lunch breaks.
2. Find the maximum number of simultaneous meetings.
3. Find available meeting slots for a given duration.
4. Merge intervals across different time zones.
5. Detect duplicate login/logout sessions.
6. Calculate weekly working hours across midnight and DST changes.

**Important interview distinction:** Use seconds or minutes for simple clock arithmetic, timestamps for elapsed time, and sorted intervals for scheduling problems. Never use plain clock subtraction when dates, time zones, or DST can affect the result.

# **JavaScript time and interval problems – Advanced variations**

These six problems are useful for senior JavaScript interviews. The key is to represent time consistently:

- For ordinary time calculations, convert `HH:mm:ss` into seconds.
- For real-world timestamps, use UTC epoch milliseconds.
- Represent intervals as `[start, end)`: start is included, end is excluded. This avoids counting adjacent meetings as overlapping.

## **1. Calculate employee working hours while excluding lunch breaks**

**Example:** Employee works from 09:00 to 18:00, with lunch from 13:00 to 14:00.

Expected result: `8 hours`.

```javascript
const calculateWorkingHours = (start, end, breaks = []) => {
  const toMinutes = (time) => {
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
  };

  const startMinutes = toMinutes(start);
  const endMinutes = toMinutes(end);

  let breakMinutes = 0;

  for (const lunchBreak of breaks) {
    const breakStart = toMinutes(lunchBreak.start);
    const breakEnd = toMinutes(lunchBreak.end);

    const overlapStart = Math.max(startMinutes, breakStart);
    const overlapEnd = Math.min(endMinutes, breakEnd);

    breakMinutes += Math.max(0, overlapEnd - overlapStart);
  }

  return (endMinutes - startMinutes - breakMinutes) / 60;
};

console.log(
  calculateWorkingHours("09:00", "18:00", [{ start: "13:00", end: "14:00" }]),
); // 8
```

**Complexity:** O(B) time, O(1) extra space, where B is the number of breaks.

**Edge cases:** Multiple breaks, breaks outside working hours, overlapping breaks (merge them first), overnight shifts, invalid intervals.

## **2. Find the maximum number of simultaneous meetings**

Use a sweep-line algorithm: represent each start and end as an event, sort events, then track the active count.

```javascript
const findMaxSimultaneousMeetings = (meetings) => {
  const events = [];

  for (const meeting of meetings) {
    if (meeting.start >= meeting.end) continue;

    events.push({ time: meeting.start, type: 1 });
    events.push({ time: meeting.end, type: -1 });
  }

  events.sort((a, b) => {
    if (a.time !== b.time) return a.time - b.time;
    return a.type - b.type; // End before start
  });

  let active = 0;
  let maximum = 0;

  for (const event of events) {
    active += event.type;
    maximum = Math.max(maximum, active);
  }

  return maximum;
};

console.log(
  findMaxSimultaneousMeetings([
    { start: 9, end: 11 },
    { start: 10, end: 12 },
    { start: 11, end: 13 },
    { start: 10, end: 11 },
  ]),
); // 2
```

End events are processed before start events at the same time because adjacent meetings do not overlap.

**Complexity:** O(N log N) time, O(N) space.

## **3. Find available meeting slots for a given duration**

Given a working window and busy intervals, return free slots long enough for the requested meeting.

```javascript
const findAvailableSlots = (workStart, workEnd, meetings, duration) => {
  const sorted = meetings
    .filter(
      ({ start, end }) => start < end && end > workStart && start < workEnd,
    )
    .map(({ start, end }) => ({
      start: Math.max(start, workStart),
      end: Math.min(end, workEnd),
    }))
    .sort((a, b) => a.start - b.start);

  const slots = [];
  let current = workStart;

  for (const meeting of sorted) {
    if (meeting.start > current) {
      if (meeting.start - current >= duration) {
        slots.push({
          start: current,
          end: meeting.start,
        });
      }
    }

    current = Math.max(current, meeting.end);
  }

  if (workEnd - current >= duration) {
    slots.push({ start: current, end: workEnd });
  }

  return slots;
};

console.log(
  findAvailableSlots(
    9,
    18,
    [
      { start: 10, end: 11 },
      { start: 12, end: 13 },
      { start: 15, end: 16 },
    ],
    2,
  ),
);

// [
//   { start: 13, end: 15 },
//   { start: 16, end: 18 }
// ]
```

**Complexity:** O(N log N) time, O(N) space.

This returns free windows, not every possible start time. For example, a 3-hour free window can contain multiple possible 1-hour meeting starts.

## **4. Merge intervals across different time zones**

Convert every timestamp into a UTC instant before comparing intervals.

JavaScript's `Date.parse()` handles ISO-8601 timestamps that include `Z` or an explicit UTC offset.

```javascript
const mergeTimeZoneIntervals = (intervals) => {
  const sorted = intervals
    .map(({ start, end }) => ({
      start: Date.parse(start),
      end: Date.parse(end),
    }))
    .sort((a, b) => a.start - b.start);

  const merged = [];

  for (const interval of sorted) {
    if (
      !Number.isFinite(interval.start) ||
      !Number.isFinite(interval.end) ||
      interval.start >= interval.end
    ) {
      throw new Error("Invalid time interval");
    }

    const last = merged[merged.length - 1];

    if (!last || interval.start > last.end) {
      merged.push({ ...interval });
    } else {
      last.end = Math.max(last.end, interval.end);
    }
  }

  return merged.map(({ start, end }) => ({
    start: new Date(start).toISOString(),
    end: new Date(end).toISOString(),
  }));
};

console.log(
  mergeTimeZoneIntervals([
    {
      start: "2027-01-02T09:00:00+05:30",
      end: "2027-01-02T11:00:00+05:30",
    },
    {
      start: "2027-01-02T04:30:00Z",
      end: "2027-01-02T06:30:00Z",
    },
  ]),
);
```

Output:

```javascript
[
  {
    start: "2027-01-02T03:30:00.000Z",
    end: "2027-01-02T06:30:00.000Z",
  },
];
```

Both intervals are compared as actual instants, not as their displayed local clock times.

**Complexity:** O(N log N) time, O(N) space.

**Interview edge cases:**

- Different UTC offsets.
- Daylight-saving transitions.
- Invalid or missing offsets.
- Adjacent intervals versus overlapping intervals.
- Same local time occurring twice during a DST fallback.

Important: don't parse ambiguous local timestamps such as `2027-11-07 01:30` as though they identify a unique instant. Use an explicit offset or a timezone-aware API such as `Temporal` with an IANA timezone.

## **5. Detect duplicate login/logout sessions**

Assume a duplicate means two sessions have exactly the same login and logout instants.

```javascript
const findDuplicateSessions = (sessions) => {
  const seen = new Set();
  const duplicates = [];

  for (const session of sessions) {
    const start = Date.parse(session.login);
    const end = Date.parse(session.logout);

    if (!Number.isFinite(start) || !Number.isFinite(end) || start >= end) {
      throw new Error("Invalid login/logout session");
    }

    const key = `${start}:${end}`;

    if (seen.has(key)) {
      duplicates.push(session);
    } else {
      seen.add(key);
    }
  }

  return duplicates;
};

const sessions = [
  {
    login: "2027-01-02T09:00:00+05:30",
    logout: "2027-01-02T17:00:00+05:30",
  },
  {
    login: "2027-01-02T03:30:00Z",
    logout: "2027-01-02T11:30:00Z",
  },
  {
    login: "2027-01-02T10:00:00+05:30",
    logout: "2027-01-02T18:00:00+05:30",
  },
];

console.log(findDuplicateSessions(sessions));
```

The first two sessions are duplicates because they represent the same instants, despite having different timezone representations.

**Complexity:** O(N) average time, O(N) space.

**Senior-level considerations:**

- Exact duplicate sessions are different from overlapping sessions.
- If duplicate means repeated login/logout events, deduplicate individual events using event IDs or `(employeeId, eventType, timestamp)`.
- For production systems, retain the original event IDs and audit information.
- A session with login but no logout should be handled as an incomplete session, not silently discarded.

## **6. Calculate weekly working hours across midnight and DST changes**

Use actual timestamps with explicit offsets. Calculate elapsed time in milliseconds, rather than subtracting local clock values.

```javascript
const calculateWeeklyWorkingHours = (sessions, weekStart, weekEnd) => {
  const rangeStart = Date.parse(weekStart);
  const rangeEnd = Date.parse(weekEnd);

  if (
    !Number.isFinite(rangeStart) ||
    !Number.isFinite(rangeEnd) ||
    rangeStart >= rangeEnd
  ) {
    throw new Error("Invalid weekly reporting range");
  }

  let totalMilliseconds = 0;

  for (const session of sessions) {
    const login = Date.parse(session.login);
    const logout = Date.parse(session.logout);

    if (
      !Number.isFinite(login) ||
      !Number.isFinite(logout) ||
      login >= logout
    ) {
      throw new Error("Invalid login/logout session");
    }

    // Clip sessions to the requested reporting week.
    const overlapStart = Math.max(login, rangeStart);
    const overlapEnd = Math.min(logout, rangeEnd);

    if (overlapEnd > overlapStart) {
      totalMilliseconds += overlapEnd - overlapStart;
    }
  }

  return {
    totalMilliseconds,
    totalHours: totalMilliseconds / 3_600_000,
  };
};

const result = calculateWeeklyWorkingHours(
  [
    {
      login: "2027-01-01T22:00:00+05:30",
      logout: "2027-01-02T06:00:00+05:30",
    },
    {
      login: "2027-01-03T09:00:00+05:30",
      logout: "2027-01-03T17:00:00+05:30",
    },
  ],
  "2026-12-28T00:00:00+05:30",
  "2027-01-04T00:00:00+05:30",
);

console.log(result.totalHours); // 16
```

This correctly handles a session crossing midnight and clips sessions that cross the reporting week's boundaries.

**Why this handles DST:** `Date.parse()` converts timestamps with explicit offsets into UTC instants. Subtracting those instants measures actual elapsed time, including 23-hour or 25-hour local calendar days.

For a real payroll system, define the reporting week in the employee's IANA timezone (for example, `Asia/Kolkata` or `America/New_York`) and convert its local Monday boundaries into instants before calling this function. Do not assume every local day is exactly 24 elapsed hours.

**Important payroll edge case:** The weekly function sums every session independently. If duplicate or overlapping sessions are possible, merge the sessions first; otherwise working hours may be counted twice.

### **Complexity summary**

| Problem                       | Time complexity | Main technique            |
| ----------------------------- | --------------- | ------------------------- |
| Exclude lunch breaks          | O(B)            | Interval intersection     |
| Maximum simultaneous meetings | O(N log N)      | Sweep line                |
| Available meeting slots       | O(N log N)      | Sort + interval scan      |
| Merge time-zone intervals     | O(N log N)      | UTC normalization + merge |
| Detect duplicate sessions     | O(N) average    | Set                       |
| Weekly working hours          | O(N)            | Timestamp arithmetic      |

**Senior interview follow-up:** How would you build an employee attendance system that handles duplicate events, missing logout events, overlapping sessions, multiple time zones, DST, and payroll corrections while maintaining an audit trail?
