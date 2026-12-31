***CalendarViewer .md***

```js
import "./CalendarViewer.css";
import React, { useState } from "react";

const CalendarViewer = () => {
    const [currentDate, setCurrentDate] = useState(new Date());

    const getDaysInMonth = (date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        return new Date(year, month + 1, 0).getDate();
    };

    const getFirstDayOfMonth = (date) => {
        return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    };

    const handlePrevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
    };

    const handleNextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
    };

    const renderDays = () => {
        const daysInMonth = getDaysInMonth(currentDate);
        const firstDayOfMonth = getFirstDayOfMonth(currentDate);
        const days = [];

        // Add empty days for the first week
        for (let i = 0; i < firstDayOfMonth; i++) {
            days.push(<div className="day empty" key={`empty-${i}`}></div>);
        }

        // Add days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            days.push(
                <div className="day" key={day}>
                    {day}
                </div>
            );
        }

        return days;
    };

    const renderHeader = () => {
        const monthNames = [
            'January', 'February', 'March', 'April',
            'May', 'June', 'July', 'August',
            'September', 'October', 'November', 'December'
        ];
        const month = monthNames[currentDate.getMonth()];
        const year = currentDate.getFullYear();
        return (
            <div className="header">
                <button onClick={handlePrevMonth}>&lt;</button>
                <h2>{`${month} ${year}`}</h2>
                <button onClick={handleNextMonth}>&gt;</button>
            </div>
        );
    };

    return (
        <div className="calendar-viewer">
            {renderHeader()}
            <div className="days-of-week">
                <div className="day-name">Sun</div>
                <div className="day-name">Mon</div>
                <div className="day-name">Tue</div>
                <div className="day-name">Wed</div>
                <div className="day-name">Thu</div>
                <div className="day-name">Fri</div>
                <div className="day-name">Sat</div>
            </div>
            <div className="days-container">
                {renderDays()}
            </div>
        </div>
    );
};

export default CalendarViewer;


.calendar-viewer {
    width: 300px;
    border: 1px solid #ccc;
    border-radius: 8px;
    padding: 10px;
    background: white;
}

.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
}

.header button {
    background: none;
    border: none;
    cursor: pointer;
    font-size: 20px;
}

.days-of-week {
    display: flex;
    justify-content: space-between;
    font-weight: bold;
    margin-bottom: 5px;
}

.days-container {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
}

.day {
    height: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
    border: 1px solid #f0f0f0;
}

.empty {
    background: #f9f9f9;
}

.day:hover {
    background: #f0f0f0;
}
```

# **CalendarViewer — Senior React Code Review**

Your implementation is a good starting point for a monthly calendar. It covers:

- Displaying the current month and year.
- Calculating the number of days in a month.
- Finding the first weekday of the month.
- Navigating to previous and next months.
- Rendering a seven-column calendar grid.

However, a production calendar needs more than displaying dates. We should consider date correctness, accessibility, performance, localization, selection, and event handling.

## **1. Issues in the current implementation**

| Issue                    | Explanation                                      | Improvement                                                 |
| ------------------------ | ------------------------------------------------ | ----------------------------------------------------------- |
| State mutation risk      | Navigation uses the current state value directly | Use functional state updates                                |
| Week starts Sunday only  | `getDay()` assumes Sunday-first calendar         | Support configurable week start                             |
| Empty cells              | Only leading empty cells are generated           | Add trailing cells for a consistent six-week grid if needed |
| No date selection        | Dates are not interactive                        | Add selected-date state                                     |
| No current-day indicator | Today's date is not highlighted                  | Compare year, month, and day                                |
| No accessibility         | Dates are generic `div` elements                 | Use buttons and accessible labels                           |
| No localization          | Month and weekday names are hardcoded            | Use `Intl.DateTimeFormat`                                   |
| No event support         | Cannot display appointments                      | Accept event data                                           |
| No keyboard navigation   | Users cannot navigate dates efficiently          | Support arrow keys and focus management                     |

**Important date-handling detail:** JavaScript months are zero-indexed. January is `0`, December is `11`. Your current previous/next month calculations correctly rely on the `Date` constructor's automatic year rollover.

## **2. Improved CalendarViewer component**

Let's implement a reusable calendar with these features:

1. Previous and next month navigation.
2. Current date highlighting.
3. Selected date highlighting.
4. Configurable week start (Sunday or Monday).
5. Six-row calendar grid.
6. Dates from previous and next months.
7. Event indicators.
8. Accessible date buttons.
9. Localized month and weekday names.

### **CalendarViewer.jsx**

```javascript

import React, { useMemo, useState } from "react";
import "./CalendarViewer.css";

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const getDateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const CalendarViewer = ({
  initialDate = new Date(),
  weekStartsOn = 0,
  events = [],
  onDateSelect,
  locale = "en-US",
}) => {
  const [currentDate, setCurrentDate] = useState(
    () =>
      new Date(
        initialDate.getFullYear(),
        initialDate.getMonth(),
        1
      )
  );

  const [selectedDate, setSelectedDate] = useState(
    () => getDateKey(initialDate)
  );

  const todayKey = getDateKey(new Date());

  // Month navigation
  const handlePrevMonth = () => {
    setCurrentDate((previous) =>
      new Date(
        previous.getFullYear(),
        previous.getMonth() - 1,
        1
      )
    );
  };

  const handleNextMonth = () => {
    setCurrentDate((previous) =>
      new Date(
        previous.getFullYear(),
        previous.getMonth() + 1,
        1
      )
    );
  };

  // Generate calendar dates
  const calendarDays = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();

    const offset =
      (firstDay - weekStartsOn + 7) % 7;

    const startDate = new Date(year, month, 1 - offset);

    // Always generate 42 cells (6 rows x 7 columns).
    return Array.from({ length: 42 }, (_, index) => {
      const date = new Date(
        startDate.getFullYear(),
        startDate.getMonth(),
        startDate.getDate() + index
      );

      return {
        date,
        day: date.getDate(),
        key: getDateKey(date),
        isCurrentMonth: date.getMonth() === month,
      };
    });
  }, [currentDate, weekStartsOn]);

  // Count events for each date
  const eventCounts = useMemo(() => {
    return events.reduce((result, event) => {
      result[event.date] = (result[event.date] || 0) + 1;
      return result;
    }, {});
  }, [events]);

  // Localized month and year
  const monthLabel = useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        month: "long",
        year: "numeric",
      }).format(currentDate),
    [currentDate, locale]
  );

  // Localized weekday headings
  const weekdays = useMemo(() => {
    return Array.from({ length: 7 }, (_, index) => {
      const weekdayIndex = (weekStartsOn + index) % 7;

      return new Intl.DateTimeFormat(locale, {
        weekday: "short",
      }).format(new Date(2024, 0, 7 + weekdayIndex));
    });
  }, [locale, weekStartsOn]);

  const handleDateSelect = (date) => {
    const dateKey = getDateKey(date);

    setSelectedDate(dateKey);

    // If a date from an adjacent month is selected,
    // navigate to that month.
    setCurrentDate(
      new Date(date.getFullYear(), date.getMonth(), 1)
    );

    onDateSelect?.(date);
  };

  return (
    <div className="calendar-viewer">
      <div className="calendar-header">
        <button
          type="button"
          onClick={handlePrevMonth}
          aria-label="Previous month"
        >
          &#8249;
        </button>

        <h2 aria-live="polite">{monthLabel}</h2>

        <button
          type="button"
          onClick={handleNextMonth}
          aria-label="Next month"
        >
          &#8250;
        </button>
      </div>

      <div className="calendar-grid">
        {weekdays.map((day, index) => (
          <div
            className="weekday"
            key={`${day}-${index}`}
          >
            {day}
          </div>
        ))}

        {calendarDays.map((item) => {
          const isToday = item.key === todayKey;
          const isSelected = item.key === selectedDate;
          const eventCount = eventCounts[item.key] || 0;

          return (
            <button
              type="button"
              key={item.key}
              className={[
                "calendar-day",
                !item.isCurrentMonth && "outside-month",
                isToday && "today",
                isSelected && "selected",
              ]
                .filter(Boolean)
                .join(" ")}
              onClick={() => handleDateSelect(item.date)}
              aria-label={item.date.toLocaleDateString(locale, {
                dateStyle: "full",
              })}
              aria-pressed={isSelected}
            >
              <span>{item.day}</span>

              {eventCount > 0 && (
                <span
                  className="event-indicator"
                  aria-hidden="true"
                >
                  {eventCount}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarViewer;

```

### **CalendarViewer.css**

```css

.calendar-viewer {
  width: 320px;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: #fff;
}

.calendar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

.calendar-header h2 {
  font-size: 18px;
  margin: 0;
}

.calendar-header button {
  border: none;
  background: transparent;
  font-size: 26px;
  cursor: pointer;
  padding: 4px 10px;
}

.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 4px;
}

.weekday {
  text-align: center;
  font-size: 12px;
  font-weight: 600;
  padding: 8px 0;
}

.calendar-day {
  position: relative;
  height: 40px;
  border: 1px solid transparent;
  border-radius: 6px;
  background: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.calendar-day:hover {
  background: #f0f4fa;
}

.calendar-day:focus-visible,
.calendar-header button:focus-visible {
  outline: 3px solid #3777d1;
  outline-offset: 2px;
}

.outside-month {
  color: #aaa;
}

.today {
  border-color: #3777d1;
  font-weight: bold;
}

.selected {
  background: #3777d1;
  color: white;
}

.selected:hover {
  background: #285fae;
}

.event-indicator {
  position: absolute;
  right: 2px;
  top: 2px;
  font-size: 9px;
  font-weight: bold;
  color: #e05252;
}

.selected .event-indicator {
  color: white;
}

```

## **3. Usage example**

```javascript
import CalendarViewer from "./CalendarViewer";

function App() {
  const events = [
    { date: "2026-12-27", title: "Project meeting" },
    { date: "2026-12-27", title: "Code review" },
    { date: "2026-12-30", title: "Interview" },
    { date: "2027-01-05", title: "Team meeting" },
  ];

  const handleDateSelect = (date) => {
    console.log("Selected date:", date);
  };

  return (
    <CalendarViewer
      weekStartsOn={1}
      events={events}
      locale="en-IN"
      onDateSelect={handleDateSelect}
    />
  );
}

export default App;
```

`weekStartsOn={1}` means Monday is the first day of the week. Use `0` for Sunday.

## **4. How calendar date calculations work**

This is particularly important in React interviews.

**A. Get the number of days in a month**

```javascript
const daysInMonth = new Date(year, month + 1, 0).getDate();
```

Why does this work?

JavaScript automatically normalizes date overflow. Day `0` of the next month represents the last day of the current month.

For example:

```javascript
new Date(2026, 1, 0).getDate(); // 31
```

February is month `1`, and day `0` gives January 31.

**B. Get the first weekday**

```javascript
const firstDay = new Date(year, month, 1).getDay();
```

Returns:

| Value | Weekday   |
| ----- | --------- |
| 0     | Sunday    |
| 1     | Monday    |
| 2     | Tuesday   |
| 3     | Wednesday |
| 4     | Thursday  |
| 5     | Friday    |
| 6     | Saturday  |

**C. Calculate the leading empty cells**

```javascript
const offset = (firstDay - weekStartsOn + 7) % 7;
```

This makes the calculation work for both Sunday-first and Monday-first calendars.

**D. Navigate between months**

```javascript
setCurrentDate((previous) =>
  new Date(
    previous.getFullYear(),
    previous.getMonth() + 1,
    1
  )
);
```

The JavaScript Date constructor automatically handles December-to-January and January-to-December transitions.

## **5. Senior-level edge cases**

These are the scenarios I would expect in a senior React interview.

| Scenario                                    | Expected solution                                                   |
| ------------------------------------------- | ------------------------------------------------------------------- |
| February in a leap year                     | Correctly calculate 28 or 29 days                                   |
| December to January                         | Handle year rollover                                                |
| Monday-first calendar                       | Adjust leading weekday offset                                       |
| User selects a date from the previous month | Navigate to that month                                              |
| Events change from API                      | Recalculate event indicators                                        |
| Selected date changes                       | Update selected state                                               |
| Different locale                            | Use `Intl.DateTimeFormat`                                           |
| Time zone differences                       | Use a clearly defined date-only or timezone-aware model             |
| 10,000 calendar events                      | Index events by date rather than repeatedly filtering the full list |
| Keyboard navigation                         | Implement arrow keys and managed focus                              |

## **6. Advanced interview questions**

**Calendar interview practice**

6/6 answered

**1. Why does February sometimes have 29 days?**

Leap-year rules: divisible by 4, except century years unless divisible by 400. JavaScript Date handles this when constructing dates.

Hide answer

**2. Why should you avoid storing all 42 calendar cells in React state?**

They are derived from currentDate and weekStartsOn. Derive them with useMemo rather than maintaining duplicated state that can become inconsistent.

Hide answer

**3. Why can new Date('2026-12-27') cause date issues?**

Date-only ISO strings are parsed as UTC in JavaScript. In time zones behind UTC, displaying the resulting Date locally can show the previous calendar day. Use a date-only representation or construct local dates explicitly.

Hide answer

**4. How would you efficiently display events for a month containing thousands of events?**

Build a Map keyed by date once, then perform constant-time lookups for each calendar cell. For larger datasets, request only the visible date range from the backend.

Hide answer

**5. How would you implement keyboard navigation?**

Use arrow keys to move by one day or seven days, Home/End to move to the start/end of the week, and PageUp/PageDown to change months. Maintain a roving tab index and move focus to the destination date.

Hide answer

**6. Would you use useMemo for every calendar calculation?**

No. Use it for derived data when calculation cost or stable references matter. A simple calculation such as getting the number of days in a month does not need memoization.

Hide answer

## **7. One important production consideration**

The example is a monthly calendar viewer, not yet a complete accessible date-picker.

A production date-picker should additionally support:

- Arrow-key navigation between dates.
- Home and End for week boundaries.
- PageUp and PageDown for month navigation.
- Roving `tabIndex` so the calendar does not require tabbing through all 42 dates.
- Minimum and maximum selectable dates.
- Disabled dates and date ranges.
- Focus restoration after closing a popup.
- A defined timezone and date-only data model.

**Senior-level takeaway:** Calendar components are excellent interview exercises because they combine date arithmetic, derived state, React rendering, accessibility, localization, and edge-case handling.

Your production considerations are correct. The important next step is to turn them into a **keyboard interaction model** rather than implementing each key independently.

## **1. Keyboard interaction requirements**

| Key                | Expected behavior                                |
| ------------------ | ------------------------------------------------ |
| `ArrowLeft`        | Move focus to previous day                       |
| `ArrowRight`       | Move focus to next day                           |
| `ArrowUp`          | Move focus back 7 days                           |
| `ArrowDown`        | Move focus forward 7 days                        |
| `Home`             | Move to first day of the week                    |
| `End`              | Move to last day of the week                     |
| `PageUp`           | Move to the same day in the previous month       |
| `PageDown`         | Move to the same day in the next month           |
| `Shift + PageUp`   | Move to the same day in the previous year        |
| `Shift + PageDown` | Move to the same day in the next year            |
| `Enter` / `Space`  | Select the focused date                          |
| `Escape`           | Close the popup and restore focus to its trigger |

## **2. Roving tabIndex**

Instead of allowing all 42 date buttons into the tab sequence, only the focused date should have `tabIndex={0}`.

```javascript
{calendarDays.map((date) => {
  const isFocused =
    date.toDateString() === focusedDate.toDateString();

  return (
    <button
      key={date.toISOString()}
      tabIndex={isFocused ? 0 : -1}
      onFocus={() => setFocusedDate(date)}
      onClick={() => handleDateSelect(date)}
      aria-label={date.toLocaleDateString()}
    >
      {date.getDate()}
    </button>
  );
})}
```

This allows users to enter the calendar with one Tab press and navigate dates using arrow keys.

## **3. Important date arithmetic edge case**

Consider January 31, 2026.

```javascript
new Date(2026, 0, 31 + 1);
```

This moves to February 1, but adding a month directly can produce unexpected results:

```javascript
new Date(2026, 0, 31).setMonth(1);
```

The result overflows into March because February does not have 31 days.

Use a helper that clamps the day:

```javascript
function addMonths(date, amount) {
  const target = new Date(
    date.getFullYear(),
    date.getMonth() + amount,
    1
  );

  const lastDay = new Date(
    target.getFullYear(),
    target.getMonth() + 1,
    0
  ).getDate();

  target.setDate(
    Math.min(date.getDate(), lastDay)
  );

  return target;
}
```

For example, January 31 plus one month becomes February 28 in 2026.

## **4. Production architecture**

Keep these responsibilities separate:

```plaintext
DatePicker
 ├── DatePickerInput
 ├── CalendarPopup
 │    ├── CalendarHeader
 │    ├── WeekdayHeaders
 │    └── CalendarGrid
 │         └── CalendarDay
 └── DatePickerFooter
```

Keep the state distinct:

```javascript
const [selectedDate, setSelectedDate] = useState(null);
const [focusedDate, setFocusedDate] = useState(new Date());
const [visibleMonth, setVisibleMonth] = useState(new Date());
const [isOpen, setIsOpen] = useState(false);
```

- `selectedDate`: the date chosen by the user.
- `focusedDate`: the date receiving keyboard focus.
- `visibleMonth`: the month currently displayed.
- `isOpen`: whether the popup is visible.

**Senior-level interview point:** Focused date, selected date, and visible month are three different concepts. Combining them into one state variable creates accessibility and navigation bugs.

Also define date-only values consistently, such as `YYYY-MM-DD`, and specify the timezone used to interpret them. Avoid casually converting date-only values through UTC because that can shift the displayed calendar day.

A useful next exercise is implementing the complete date-picker with keyboard navigation, disabled-date validation, and focus restoration.
