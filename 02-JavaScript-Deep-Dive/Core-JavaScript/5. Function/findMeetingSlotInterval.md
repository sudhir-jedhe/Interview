***findMeetingSlotInterval.md***

// [start, end] is a time interval, with all integers from 0 to 24.

// Given schedules for all team members,

// [
//   [[13,15], [11,12], [10,13]], //schedule for member 1
//   [[8, 9]], // schedule for member 2
//   [[13, 18]] // schedule for member 3
// ]

// You need to create a function findMeetingSlots() to return the time slots available for all the members to have a meeting.

// For the input above, below slots should be returned

// [[0,8],[9,10],[18,24]]
// Notes

// the input schedule intervals might be unsorted
// one member's schedule might have overlapping intervals.
// prev

// type Interval = [number, number]

/**

* @param {Interval[][]} schedules
* @return {Interval[]}
 */
function findMeetingSlots(schedules) {
  let times = schedules.flat();

  times.sort((a, b) => a[0] - b[0]);

  let result = [];

  let prevEnd = 0;
  times.forEach((t) => {
    let [start, end] = t;
    if (prevEnd < start) {
      result.push([prevEnd, start]);
    }

    prevEnd = Math.max(end, prevEnd);
  });

  if (prevEnd !== 24) {
    result.push([prevEnd, 24]);
  }

  return result;
}

/*********************************************** */

// type Interval = [number, number]

/**

* @param {Interval[][]} schedules
* @return {Interval[]}
 */
function findMeetingSlots(schedules) {
  const busy = new Array(25).fill(0);
  for (const schedule of schedules) {
    for (const [start, end] of schedule) {
      busy[start]++;
      busy[end]--;
    }
  }

  const ans = [];
  let prev = null;
  let curBusy = 0;
  for (let i = 0; i <= 24; i++) {
    if (curBusy === 0 && busy[i]) {
      if (prev !== null) {
        ans.push([prev, i]);
        prev = null;
      }
    } else if (prev === null && curBusy + busy[i] === 0) {
      prev = i;
    }
    curBusy += busy[i];
  }
  if (prev !== null && prev < 24) ans.push([prev, 24]);
  return ans;
}

/***************************************** */

// type Interval = [number, number]

/**

* @param {Interval[][]} schedules
* @return {Interval[]}
 */
function findMeetingSlots(schedules) {
  // Combine all blocked time intervals
  let combinedSchedule = schedules.flat();

  // Sort schedule by start times
  combinedSchedule.sort((a, b) => {
    return a[0] - b[0];
  });

  console.log(combinedSchedule);

  // Push in gaps
  let result = [];
  let time = 0; // The beginning of the next "free time" block

  for (let event of combinedSchedule) {
    let start = event[0];
    let end = event[1];

    if (start > time) {
      // Starting a new meeting, free time is over... :(
      result.push([time, start]);
    } // No need if meeting starts during our current one

    if (end > time) {
      time = end; // Free time now starts at the end of the meeting
    } // No need if our current meeting goes longer than this one's end
  }

  if (time < 24) {
    // End at 24 hrs
    result.push([time, 24]);
  }

  return result;
}

**********************

# **Find Meeting Slots – JavaScript Interview Problem**

This is a classic **Merge Intervals + Find Gaps** problem.

The goal is to find the time intervals when **all team members are available simultaneously**.

Your first and third implementations use the same correct approach. The second implementation uses a difference array, which is a different technique and needs more careful handling.

## **1. Understand the problem**

Input:

```javascript
const schedules = [
  [[13, 15], [11, 12], [10, 13]],
  [[8, 9]],
  [[13, 18]]
];
```

Each interval represents a busy period:

* Member 1: 10–13, 11–12, 13–15
* Member 2: 8–9
* Member 3: 13–18

We need to find the time slots when nobody is busy.

**Timeline: 0–24 hours**

**Free 0–8**

8–9

9–10

10–18

**Free 18–24**

AvailableAt least one member busy

Expected output:

```javascript
[[0, 8], [9, 10], [18, 24]]
```

## **2. Approach 1: Flatten + Sort + Merge Intervals**

This is the easiest approach to understand and explain in interviews.

```javascript
function findMeetingSlots(schedules) {
  const busy = schedules.flat();

  busy.sort((a, b) => a[0] - b[0]);

  const result = [];
  let prevEnd = 0;

  for (const [start, end] of busy) {
    if (start > prevEnd) {
      result.push([prevEnd, start]);
    }

    prevEnd = Math.max(prevEnd, end);
  }

  if (prevEnd < 24) {
    result.push([prevEnd, 24]);
  }

  return result;
}
```

### **Step-by-step execution**

First, flatten the schedules:

```javascript
[
  [13, 15],
  [11, 12],
  [10, 13],
  [8, 9],
  [13, 18]
]
```

Sort by starting time:

```javascript
[
  [8, 9],
  [10, 13],
  [11, 12],
  [13, 15],
  [13, 18]
]
```

Now iterate through the intervals.

| Current interval | Previous end | Available slot | Updated previous end |
| ---------------- | ------------ | -------------- | -------------------- |
| [8, 9]           | 0            | [0, 8]         | 9                    |
| [10, 13]         | 9            | [9, 10]        | 13                   |
| [11, 12]         | 13           | None           | 13                   |
| [13, 15]         | 13           | None           | 15                   |
| [13, 18]         | 15           | None           | 18                   |

Finally, add `[18, 24]`.

Output

```javascript
[[0, 8], [9, 10], [18, 24]]
```

### **Why use Math.max()?**

Consider overlapping intervals:

```javascript
[[10, 15], [11, 12], [13, 18]]
```

If you simply assign:

```javascript
prevEnd = end;
```

The previous end could incorrectly move backwards from 15 to 12.

Instead:

```javascript
prevEnd = Math.max(prevEnd, end);
```

This guarantees that we always track the end of the merged busy interval.

**Complexity:**

* Time: O(n log n), because of sorting.
* Space: O(n), for the flattened intervals and result.

Here, `n` is the total number of busy intervals.

## **3. Approach 2: Difference Array / Sweep Line**

Your second implementation uses a difference array.

The idea is:

* At the start of a busy interval, increase the busy count.
* At the end of a busy interval, decrease the busy count.
* When the active busy count is zero, everyone is available.

Example:

```javascript
const schedules = [
  [[8, 10]],
  [[9, 12]]
];
```

Difference array updates:

```javascript
busy[8]++;  // First member starts being busy
busy[10]--; // First member becomes free

busy[9]++;  // Second member starts being busy
busy[12]--; // Second member becomes free
```

The prefix sum tells us how many people are busy at each point.

| Time segment | Busy members | Availability |
| ------------ | ------------ | ------------ |
| 0–8          | 0            | Free         |
| 8–9          | 1            | Busy         |
| 9–10         | 2            | Busy         |
| 10–12        | 1            | Busy         |
| 12–24        | 0            | Free         |

Correct output:

```javascript
[[0, 8], [12, 24]]
```

### **A simpler sweep-line implementation**

I recommend using sorted events rather than the complicated `prev` conditions in your original second solution.

```javascript
function findMeetingSlots(schedules) {
  const events = [];

  for (const schedule of schedules) {
    for (const [start, end] of schedule) {
      events.push([start, 1]);
      events.push([end, -1]);
    }
  }

  events.sort((a, b) => a[0] - b[0]);

  const result = [];
  let busyCount = 0;
  let prevTime = 0;
  let i = 0;

  while (i < events.length) {
    const time = events[i][0];

    if (busyCount === 0 && prevTime < time) {
      result.push([prevTime, time]);
    }

    // Process all events at the same time together.
    while (i < events.length && events[i][0] === time) {
      busyCount += events[i][1];
      i++;
    }

    prevTime = time;
  }

  if (busyCount === 0 && prevTime < 24) {
    result.push([prevTime, 24]);
  }

  return result;
}
```

**Complexity:**

* Time: O(n log n), because we sort `2n` events.
* Space: O(n), for the events and result.

For a fixed 24-hour day, the difference-array approach can run in O(n + 24), which is effectively O(n).

## **4. Approach 3: Your third implementation**

Your third implementation is essentially the same as Approach 1.

It is correct and arguably easier to read because `time` clearly represents the end of the merged busy period.

```javascript
function findMeetingSlots(schedules) {
  const combinedSchedule = schedules.flat();

  combinedSchedule.sort((a, b) => a[0] - b[0]);

  const result = [];
  let time = 0;

  for (const [start, end] of combinedSchedule) {
    if (start > time) {
      result.push([time, start]);
    }

    time = Math.max(time, end);
  }

  if (time < 24) {
    result.push([time, 24]);
  }

  return result;
}
```

I would choose this version for a standard interview.

## **5. Important edge cases**

Test these before considering your implementation complete.

| Scenario                        | Expected output            |
| ------------------------------- | -------------------------- |
| No schedules                    | `[[0,24]]`                 |
| Everyone busy from 0–24         | `[]`                       |
| First busy interval starts at 0 | No initial free slot       |
| Last busy interval ends at 24   | No final free slot         |
| Overlapping intervals           | Merge them                 |
| Unsorted intervals              | Sort before processing     |
| Adjacent intervals              | Treat as continuously busy |

One important assumption: intervals are half-open `[start, end)`, so a member is free exactly at the end time. This is why `[8,9]` and `[9,10]` leave no positive-duration gap at time 9.

## **6. Interview questions to practise**

**Senior JavaScript interview practice**

**1. Why do we sort intervals before merging?**

Hide answer

Sorting by start time ensures we process intervals chronologically, so we can detect gaps and merge overlaps in a single pass.

**2. Why do we use Math.max(prevEnd, end)?**

Hide answer

To prevent the merged end time from moving backwards when an interval is fully contained within another interval.

**3. Can we solve this without sorting?**

Hide answer

Yes, because the day has a fixed range from 0 to 24, a difference array can process interval start/end changes in O(n + 24) time.

**4. What if there are 10,000 employees and millions of intervals?**

Hide answer

Flattening and sorting costs O(n log n). A sweep-line approach is also O(n log n). For a fixed integer time domain, a difference array may be more efficient, depending on the time resolution.

**5. What if each employee has multiple overlapping meetings?**

Hide answer

The merged busy intervals naturally handle overlaps. The algorithm only needs to know whether at least one person is busy, not how many meetings overlap.

**My recommendation:** Master Approach 1 (Flatten + Sort + Merge). It is straightforward, handles unsorted and overlapping intervals, and is a strong interview solution. Learn the sweep-line technique as an alternative for more advanced discussions.
