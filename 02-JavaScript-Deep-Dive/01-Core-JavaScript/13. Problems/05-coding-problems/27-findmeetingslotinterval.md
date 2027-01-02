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
  const busyIntervals = schedules.flat();

  busyIntervals.sort(
    (firstInterval, secondInterval) => firstInterval[0] - secondInterval[0],
  );

  const availableSlots = [];

  let previousEndTime = 0;
  busyIntervals.forEach((currentInterval) => {
    const [startTime, endTime] = currentInterval;
    if (previousEndTime < startTime) {
      availableSlots.push([previousEndTime, startTime]);
    }

    previousEndTime = Math.max(endTime, previousEndTime);
  });

  if (previousEndTime !== 24) {
    availableSlots.push([previousEndTime, 24]);
  }

  return availableSlots;
}

/*********************************************** */

// type Interval = [number, number]

/**

* @param {Interval[][]} schedules
* @return {Interval[]}
 */
function findMeetingSlots(schedules) {
  const busyDeltaByHour = new Array(25).fill(0);
  for (const memberSchedule of schedules) {
    for (const [startHour, endHour] of memberSchedule) {
      busyDeltaByHour[startHour]++;
      busyDeltaByHour[endHour]--;
    }
  }

  const availableSlots = [];
  let freeSlotStartHour = null;
  let activeBusyCount = 0;
  for (let currentHour = 0; currentHour <= 24; currentHour++) {
    if (activeBusyCount === 0 && busyDeltaByHour[currentHour]) {
      if (freeSlotStartHour !== null) {
        availableSlots.push([freeSlotStartHour, currentHour]);
        freeSlotStartHour = null;
      }
    } else if (
      freeSlotStartHour === null &&
      activeBusyCount + busyDeltaByHour[currentHour] === 0
    ) {
      freeSlotStartHour = currentHour;
    }
    activeBusyCount += busyDeltaByHour[currentHour];
  }
  if (freeSlotStartHour !== null && freeSlotStartHour < 24) {
    availableSlots.push([freeSlotStartHour, 24]);
  }
  return availableSlots;
}

/***************************************** */

// type Interval = [number, number]

/**

* @param {Interval[][]} schedules
* @return {Interval[]}
 */
function findMeetingSlots(schedules) {
  // Combine all blocked time intervals
  const combinedSchedule = schedules.flat();

  // Sort schedule by start times
  combinedSchedule.sort((firstInterval, secondInterval) => {
    return firstInterval[0] - secondInterval[0];
  });

  console.log(combinedSchedule);

  // Push in gaps
  const availableSlots = [];
  let freeStartTime = 0; // The beginning of the next "free time" block

  for (const busyInterval of combinedSchedule) {
    const startTime = busyInterval[0];
    const endTime = busyInterval[1];

    if (startTime > freeStartTime) {
      // Starting a new meeting, free time is over... :(
      availableSlots.push([freeStartTime, startTime]);
    } // No need if meeting starts during our current one

    if (endTime > freeStartTime) {
      freeStartTime = endTime; // Free time now starts at the end of the meeting
    } // No need if our current meeting goes longer than this one's end
  }

  if (freeStartTime < 24) {
    // End at 24 hrs
    availableSlots.push([freeStartTime, 24]);
  }

  return availableSlots;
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
  const busyIntervals = schedules.flat();

  busyIntervals.sort(
    (firstInterval, secondInterval) => firstInterval[0] - secondInterval[0],
  );

  const availableSlots = [];
  let previousEndTime = 0;

  for (const [startTime, endTime] of busyIntervals) {
    if (startTime > previousEndTime) {
      availableSlots.push([previousEndTime, startTime]);
    }

    previousEndTime = Math.max(previousEndTime, endTime);
  }

  if (previousEndTime < 24) {
    availableSlots.push([previousEndTime, 24]);
  }

  return availableSlots;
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
previousEndTime = endTime;
```

The previous end could incorrectly move backwards from 15 to 12.

Instead:

```javascript
previousEndTime = Math.max(previousEndTime, endTime);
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
busyDeltaByHour[8]++;  // First member starts being busy
busyDeltaByHour[10]--; // First member becomes free

busyDeltaByHour[9]++;  // Second member starts being busy
busyDeltaByHour[12]--; // Second member becomes free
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

I recommend using sorted events rather than the complicated `freeSlotStartHour` conditions in your original second solution.

```javascript
function findMeetingSlots(schedules) {
  const scheduleEvents = [];

  for (const memberSchedule of schedules) {
    for (const [startTime, endTime] of memberSchedule) {
      scheduleEvents.push([startTime, 1]);
      scheduleEvents.push([endTime, -1]);
    }
  }

  scheduleEvents.sort((firstEvent, secondEvent) => firstEvent[0] - secondEvent[0]);

  const availableSlots = [];
  let busyCount = 0;
  let previousTime = 0;
  let eventIndex = 0;

  while (eventIndex < scheduleEvents.length) {
    const currentTime = scheduleEvents[eventIndex][0];

    if (busyCount === 0 && previousTime < currentTime) {
      availableSlots.push([previousTime, currentTime]);
    }

    // Process all events at the same time together.
    while (
      eventIndex < scheduleEvents.length &&
      scheduleEvents[eventIndex][0] === currentTime
    ) {
      busyCount += scheduleEvents[eventIndex][1];
      eventIndex++;
    }

    previousTime = currentTime;
  }

  if (busyCount === 0 && previousTime < 24) {
    availableSlots.push([previousTime, 24]);
  }

  return availableSlots;
}
```

**Complexity:**

* Time: O(n log n), because we sort `2n` events.
* Space: O(n), for the events and result.

For a fixed 24-hour day, the difference-array approach can run in O(n + 24), which is effectively O(n).

## **4. Approach 3: Your third implementation**

Your third implementation is essentially the same as Approach 1.

It is correct and arguably easier to read because `freeStartTime` clearly represents the end of the merged busy period.

```javascript
function findMeetingSlots(schedules) {
  const combinedSchedule = schedules.flat();

  combinedSchedule.sort(
    (firstInterval, secondInterval) => firstInterval[0] - secondInterval[0],
  );

  const availableSlots = [];
  let freeStartTime = 0;

  for (const [startTime, endTime] of combinedSchedule) {
    if (startTime > freeStartTime) {
      availableSlots.push([freeStartTime, startTime]);
    }

    freeStartTime = Math.max(freeStartTime, endTime);
  }

  if (freeStartTime < 24) {
    availableSlots.push([freeStartTime, 24]);
  }

  return availableSlots;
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

**2. Why do we use Math.max(previousEndTime, endTime)?**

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
