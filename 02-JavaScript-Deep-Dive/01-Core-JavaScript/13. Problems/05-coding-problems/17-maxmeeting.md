# Problem Overview:

### **Problem Overview:**

The task is to find the maximum number of non-overlapping meetings that can be conducted in a single room, given the start and finish times of the meetings. There are two scenarios:

1. **Start and Finish Times in Separate Arrays**: Here, we will need to pair the start and finish times with their corresponding indices, sort the meetings by finish time, and then select the maximum possible meetings using a greedy approach.
2. **Start and Finish Times in a Nested Array**: In this case, the start and finish times are already paired in a 2D array, and we can directly use sorting and comparison to find the solution.

Let's explore both scenarios in detail.

---

### **Scenario 1: Start and Finish Times in Separate Arrays**

In this case, we are given two arrays: one for start times and one for finish times. We need to pair them, sort by the finish times, and use a greedy approach to select the maximum number of non-overlapping meetings.

**Greedy Approach**:

- Pair each meeting with its start time, finish time, and index.
- Sort the meetings by finish time.
- Select the first meeting (with the earliest finish time).
- For each subsequent meeting, select it if its start time is greater than the finish time of the previously selected meeting.

#### **Solution for Scenario 1**

```javascript
// Create meeting pair object with start time, finish time, and index
const createMeeting = (startTime, endTime, originalIndex) => ({
    startTime, endTime, originalIndex
});

const getMaxMeetingIndices = (meetingList) => {
    // Sort the meeting array by finish time in ascending order
    meetingList.sort((firstMeeting, secondMeeting) => firstMeeting.endTime - secondMeeting.endTime);

    // To track the selected meetings, start with the first meeting
    const selectedIndices = [];
    selectedIndices.push(meetingList[0].originalIndex);
    
    // Track the finish time of the first selected meeting
    let lastEndTime = meetingList[0].endTime;
    
    // Iterate through the remaining meetings
    for (let meetingIndex = 1; meetingIndex < meetingList.length; meetingIndex++) {
        // If the current meeting's start time is greater than the last selected meeting's finish time
        if (meetingList[meetingIndex].startTime > lastEndTime) {
            selectedIndices.push(meetingList[meetingIndex].originalIndex);
            lastEndTime = meetingList[meetingIndex].endTime;
        }
    }
    
    return selectedIndices; // Return the indices of the selected meetings
};

// Input data
const startTimes = [1, 3, 0, 5, 8, 5];
const finishTimes = [2, 4, 6, 7, 9, 9];

// Create a list of meetings with start, finish, and index
const meetings = [];
for (let meetingIndex = 0; meetingIndex < startTimes.length; meetingIndex++) {
    meetings.push(createMeeting(startTimes[meetingIndex], finishTimes[meetingIndex], meetingIndex));
}

// Call the function and print the result
const selectedMeetingIndices = getMaxMeetingIndices(meetings);
console.log(selectedMeetingIndices); // Output: [0, 1, 3, 4]
console.log(selectedMeetingIndices.length); // Output: 4
```

**Explanation**:

- We first pair each start time, finish time, and index.
- We sort the meetings based on their finish times using `meetingList.sort((firstMeeting, secondMeeting) => firstMeeting.endTime - secondMeeting.endTime)`.
- We select the first meeting (the one with the earliest finish time).
- For each subsequent meeting, we check if it can be scheduled (i.e., its start time is greater than the finish time of the last selected meeting).
- The final output will be the indices of the selected meetings, which are the ones that do not overlap.

---

### **Scenario 2: Start and Finish Times in a Nested Array**

In this case, the start and finish times are already given in a nested array, where each sub-array contains two elements: the start and finish time of a meeting. We can directly apply the same greedy approach.

#### **Solution for Scenario 2**

```javascript
const getMaxMeetings = (meetingIntervals) => {
    // Sort the meeting array by finish time in ascending order
    meetingIntervals.sort((firstInterval, secondInterval) => firstInterval[1] - secondInterval[1]);

    // To track the selected meetings, start with the first meeting
    const selectedMeetings = [];
    selectedMeetings.push(meetingIntervals[0]);
    
    // Track the finish time of the first selected meeting
    let lastEndTime = meetingIntervals[0][1];
    
    // Iterate through the remaining meetings
    for (let intervalIndex = 1; intervalIndex < meetingIntervals.length; intervalIndex++) {
        // If the current meeting's start time is greater than the last selected meeting's finish time
        if (meetingIntervals[intervalIndex][0] > lastEndTime) {
            selectedMeetings.push(meetingIntervals[intervalIndex]);
            lastEndTime = meetingIntervals[intervalIndex][1];
        }
    }
    
    return selectedMeetings; // Return the selected meetings
};

// Input data (2D array: [start, finish])
const meetingIntervals = [
    [1, 2], [3, 4], [0, 6], [5, 7], [8, 9], [5, 9]
];

// Call the function and print the result
const scheduledMeetings = getMaxMeetings(meetingIntervals);
console.log(scheduledMeetings); // Output: [[1, 2], [3, 4], [5, 7], [8, 9]]
console.log(scheduledMeetings.length); // Output: 4
```

**Explanation**:

- The meetings are represented as a 2D array where each sub-array has the start and finish times of the meeting.
- We sort the meetings by their finish time (`meetingIntervals.sort((firstInterval, secondInterval) => firstInterval[1] - secondInterval[1])`).
- We select the first meeting and update `lastEndTime` to the finish time of that meeting.
- For each subsequent meeting, if its start time is greater than `lastEndTime`, we select it and update `lastEndTime`.
- The final output will be the list of selected meetings.

---

### **Conclusion**

- **Scenario 1** (with start and finish times in separate arrays) requires pairing the times and sorting by finish time. We then select meetings that don't overlap using a greedy algorithm.
- **Scenario 2** (with start and finish times in a nested array) is simpler as we directly work with the 2D array, sorting by finish time and applying the same greedy approach.

Both solutions effectively maximize the number of meetings that can be conducted in a single room.
