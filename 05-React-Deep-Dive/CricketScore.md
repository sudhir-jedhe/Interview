***CricketScore.md***

To implement a cricket score functionality as per your requirements, we can create a React component that displays a table with two columns: "Ball Number" and "Number of Runs". There will be a button to update the score, and after six clicks (representing six balls), we will show the total score.

Here’s how you can implement it:

```jsx
import React, { useState } from "react";

const CricketScore = () => {
  const [balls, setBalls] = useState([]); // Holds the ball number and runs
  const [totalScore, setTotalScore] = useState(0); // Holds the total score

  const handleScoreUpdate = () => {
    // Get the number of balls clicked (this is the length of the balls array)
    const ballNumber = balls.length + 1;

    // Simulate a random number of runs between 0 and 6
    const runs = Math.floor(Math.random() * 7);

    // Update the table with the current ball number and runs
    setBalls([...balls, { ballNumber, runs }]);

    // Update the total score
    setTotalScore(totalScore + runs);
  };

  return (
    <div>
      <h2>Cricket Score Tracker</h2>

      {/* Table to display ball number and runs */}
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Ball Number</th>
            <th>Runs</th>
          </tr>
        </thead>
        <tbody>
          {balls.map((ball, index) => (
            <tr key={index}>
              <td>{ball.ballNumber}</td>
              <td>{ball.runs}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />

      {/* Button to update score */}
      <button onClick={handleScoreUpdate}>Update Score</button>

      {/* Show the total score after 6 balls */}
      {balls.length === 6 && (
        <div>
          <h3>Total Score: {totalScore}</h3>
        </div>
      )}
    </div>
  );
};

export default CricketScore;
```

### **Explanation:**

1. **State Management:**
   - `balls`: Holds an array of objects representing each ball. Each object contains the `ballNumber` and the `runs` for that ball.
   - `totalScore`: Holds the accumulated score across all balls.

2. **handleScoreUpdate Function:**
   - It calculates the ball number (the length of the `balls` array + 1).
   - It generates a random number of runs (between 0 and 6) using `Math.random()`.
   - It updates the `balls` array with the new ball and its corresponding score.
   - It also updates the total score by adding the runs for the current ball.

3. **Rendering the Table:**
   - The table displays the ball number and the runs for each ball clicked.
   - The table is dynamically populated from the `balls` array.

4. **Display Total Score:**
   - After 6 balls (6 clicks), the total score is displayed.

### **Features:**

- Clicking the "Update Score" button adds a row to the table.
- After six clicks, it shows the total score.
- The number of runs per ball is randomly generated.

### **Sample Output:**

| Ball Number | Runs |
| ----------- | ---- |
| 1           | 4    |
| 2           | 6    |
| 3           | 1    |
| 4           | 2    |
| 5           | 3    |
| 6           | 0    |

**Total Score: 16**

You can customize the score generation logic and table styling further according to your needs.

Your `CricketScore.md` is a good beginner-level React exercise for practicing `useState`, array updates, event handling, and conditional rendering.

However, there are some important React concepts and real-world cricket rules missing. Let's improve it for a senior React developer interview.

# **1. Problems in the current implementation**

| Issue                | Explanation                                                                | Improvement                           |
| -------------------- | -------------------------------------------------------------------------- | ------------------------------------- |
| Stale state          | `setBalls([...balls, ...])` uses the state captured by the current render. | Use functional state updates.         |
| Separate score state | `balls` and `totalScore` can become inconsistent.                          | Derive total score from `balls`.      |
| Duplicate clicks     | The button remains enabled after six balls.                                | Disable it when the over is complete. |
| Array index as key   | Index is not ideal for dynamically changing lists.                         | Use a stable ball ID.                 |
| Cricket rules        | Every delivery is counted as a legal ball.                                 | Handle wides and no-balls separately. |
| Random score         | Random runs are useful for demos but not actual scoring.                   | Allow manual run selection.           |

# **2. Improved implementation**

This version supports:

- Six legal deliveries per over.
- Runs from 0 to 6.
- Wides and no-balls.
- Total runs.
- Legal ball count.
- Automatic calculation of total score.
- Stable keys.
- Reset functionality.

```javascript

import React, { useState } from "react";

const CricketScore = () => {
  const [balls, setBalls] = useState([]);

  const legalBalls = balls.filter(
    ball => ball.type === "NORMAL"
  ).length;

  const totalRuns = balls.reduce(
    (total, ball) => total + ball.totalRuns,
    0
  );

  const isOverComplete = legalBalls === 6;

  const handleScoreUpdate = (runs, type = "NORMAL") => {
    if (isOverComplete) return;

    const isLegalBall = type === "NORMAL";

    const newBall = {
      id: crypto.randomUUID(),
      ballNumber: legalBalls + 1,
      runs,
      type,
      totalRuns:
        type === "WIDE" || type === "NO_BALL"
          ? runs + 1
          : runs,
    };

    setBalls(prev => [...prev, newBall]);
  };

  const handleReset = () => {
    setBalls([]);
  };

  return (
    <div>
      <h2>Cricket Score Tracker</h2>

      <h3>
        Score: {totalRuns} / {legalBalls} balls
      </h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Delivery</th>
            <th>Runs</th>
            <th>Type</th>
            <th>Total Runs</th>
          </tr>
        </thead>

        <tbody>
          {balls.map(ball => (
            <tr key={ball.id}>
              <td>{ball.ballNumber}</td>
              <td>{ball.runs}</td>
              <td>{ball.type}</td>
              <td>{ball.totalRuns}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Update Score</h3>

      <div>
        {[0, 1, 2, 3, 4, 6].map(run => (
          <button
            key={run}
            disabled={isOverComplete}
            onClick={() => handleScoreUpdate(run)}
          >
            {run}
          </button>
        ))}
      </div>

      <div>
        <button
          disabled={isOverComplete}
          onClick={() => handleScoreUpdate(0, "WIDE")}
        >
          Wide
        </button>

        <button
          disabled={isOverComplete}
          onClick={() => handleScoreUpdate(0, "NO_BALL")}
        >
          No Ball
        </button>
      </div>

      {isOverComplete && (
        <h3>
          Over Completed! Total Score: {totalRuns}
        </h3>
      )}

      <button onClick={handleReset}>
        Reset Over
      </button>
    </div>
  );
};

export default CricketScore;

```

**Important cricket-rule simplification:** This example treats wides and no-balls as one extra run each, with no additional batter runs or penalty complexities. It also treats the entered runs as batter runs for normal deliveries. A complete scoring engine must handle byes, leg-byes, run-outs, penalty runs, and other dismissal rules.

# **3. Important React concepts demonstrated**

### **A. Why use functional state updates?**

Original:

```javascript
setBalls([...balls, newBall]);
```

Improved:

```javascript
setBalls(prev => [...prev, newBall]);
```

The functional form calculates the new state from the latest queued state, which is safer when multiple updates are scheduled close together.

### **B. Why derive total score instead of maintaining separate state?**

Avoid:

```javascript
const [totalScore, setTotalScore] = useState(0);
```

Instead:

```javascript
const totalScore = balls.reduce(
  (total, ball) => total + ball.totalRuns,
  0
);
```

This avoids maintaining two sources of truth.

### **C. Why use stable keys?**

Avoid:

```javascript
<tr key={index}>
```

Prefer:

```javascript
<tr key={ball.id}>
```

Stable keys help React correctly identify list items when entries are inserted, deleted, or reordered.

# **4. Senior React interview scenarios**

These are useful follow-up questions based on this cricket application.

| #   | Scenario                                                                 | Concept tested          |
| --- | ------------------------------------------------------------------------ | ----------------------- |
| 1   | How would you support multiple overs?                                    | State modeling          |
| 2   | How would you handle a wicket?                                           | Complex state updates   |
| 3   | How would you undo the last ball?                                        | Immutable state         |
| 4   | How would you edit a previously entered delivery?                        | Derived calculations    |
| 5   | How would you handle two score updates happening quickly?                | Functional updates      |
| 6   | How would you calculate run rate?                                        | Derived state           |
| 7   | How would you handle a wide that does not count as a legal ball?         | Business logic          |
| 8   | How would you persist scores after browser refresh?                      | Local storage / backend |
| 9   | How would you synchronize scores between two scorers?                    | Real-time communication |
| 10  | How would you prevent two scorers from overwriting each other's updates? | Concurrency control     |
| 11  | How would you display the current batter and bowler?                     | State normalization     |
| 12  | How would you implement ball-by-ball commentary?                         | Component composition   |

# **5. Advanced architecture for a cricket scoring application**

For a larger application, I would separate scoring rules from UI components.

```plaintext
src/
 ├── components/
 │    ├── ScoreBoard.jsx
 │    ├── BallHistory.jsx
 │    ├── ScoreControls.jsx
 │    └── OverSummary.jsx
 │
 ├── hooks/
 │    └── useCricketScore.js
 │
 ├── utils/
 │    └── cricketRules.js
 │
 ├── reducers/
 │    └── cricketReducer.js
 │
 └── App.jsx
```

For complex scoring logic, `useReducer` is a better candidate than multiple unrelated `useState` calls.

Example action types:

```javascript
const actions = {
  ADD_BALL: "ADD_BALL",
  ADD_WICKET: "ADD_WICKET",
  UNDO_LAST_BALL: "UNDO_LAST_BALL",
  RESET_OVER: "RESET_OVER",
};
```

The reducer becomes the central place for score transitions and validation.

## **Interview-ready answer**

If asked to design a cricket score tracker in React, explain:

1. Store ball-by-ball events in state.
2. Use functional updates or `useReducer` for reliable state transitions.
3. Calculate total runs, legal deliveries, and run rate from the event history.
4. Distinguish legal deliveries from extras.
5. Use stable IDs for list rendering.
6. Keep cricket rules separate from UI components.
7. Add undo, persistence, and real-time synchronization as the application grows.

**Most important senior-level concept:** Store the underlying scoring events as the source of truth and derive the scoreboard from those events. This makes undo, editing, recalculation, and score validation much easier.
