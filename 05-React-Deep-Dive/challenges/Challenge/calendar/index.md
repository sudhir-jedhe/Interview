***index.md***

```js
import { getDaysFragment, getMonthsFragment, getWeekDaysFragment, getYearsFragment } from './helper.js';

const prevBtn = document.querySelector('.prev');
const monthEl = document.querySelector('.month');
const yearEl = document.querySelector('.year');
const nextBtn = document.querySelector('.next');
const weekDaysEl = document.querySelector('.week-days');
const daysEl = document.querySelector('.days');
const todayBtn = document.querySelector('.btn-today');
const selectedDateEl = document.querySelector('.selected-date');

const date = new Date();
const calendar = {
  today: date,
  selectedDate: date,
  month: date.getMonth(),
  year: date.getFullYear(),
};
const calendarProxy = new Proxy(calendar, {
  set: function (target, key, value) {
    if (key === 'selectedDate') {
      target[key] = new Date(calendar.year, calendar.month, value);
      updateSelectedDate();
      return true;
    }

    target[key] = value;
    updateCalendar();
    calendar.selectedDate = new Date(calendar.year, calendar.month, calendar.today.getDate());
    updateSelectedDate();
    return true;
  },
});

const populateControls = (date = calendarProxy.today) => {
  const monthOptions = getMonthsFragment();
  monthEl.appendChild(monthOptions);
  monthEl.selectedIndex = date.getMonth();

  const yearOptions = getYearsFragment(date);
  yearEl.appendChild(yearOptions);
  yearEl.selectedIndex = 100;
};

const populateWeekDays = () => {
  weekDaysEl.innerHTML = '';
  weekDaysEl.appendChild(getWeekDaysFragment('span'));
};

const setMonthYear = (month = calendarProxy.month, year = calendarProxy.year) => {
  monthEl.selectedIndex = month;
  yearEl.value = year;
};

const populateDays = (date = calendarProxy.today) => {
  const days = getDaysFragment(calendarProxy.month, calendarProxy.year);
  daysEl.innerHTML = '';
  daysEl.appendChild(days);

  const isCurrentMonth = date.getMonth() === monthEl.selectedIndex && date.getFullYear() === +yearEl.value;
  if (isCurrentMonth) {
    daysEl.classList.add('current-month');
  } else {
    daysEl.classList.remove('current-month');
  }

  daysEl.querySelector(`.date-${date.getDate()}`)?.classList.add('today');
};

const updateCalendar = () => {
  setMonthYear();
  populateDays();
};

const updateSelectedDate = () => {
  daysEl.querySelector('.selected')?.classList.remove('selected');
  daysEl.querySelector(`.date-${calendarProxy.selectedDate.getDate()}`)?.classList.add('selected');
  selectedDateEl.textContent = calendarProxy.selectedDate.toDateString();
};

prevBtn.addEventListener('click', () => {
  const prevDate = new Date(calendarProxy.year, calendarProxy.month, 0);
  if (prevDate.getFullYear() < calendarProxy.today.getFullYear() - 100) {
    return;
  }

  if (prevDate) {
    calendarProxy.month = prevDate.getMonth();
    calendarProxy.year = prevDate.getFullYear();
  }
});

nextBtn.addEventListener('click', () => {
  const nextDate = new Date(calendarProxy.year, calendarProxy.month + 1, 1);
  if (nextDate.getFullYear() >= calendarProxy.today.getFullYear() + 10) {
    return;
  }

  if (nextDate) {
    calendarProxy.month = nextDate.getMonth();
    calendarProxy.year = nextDate.getFullYear();
  }
});

monthEl.addEventListener('change', () => (calendarProxy.month = monthEl.selectedIndex));
yearEl.addEventListener('change', () => (calendarProxy.year = +yearEl.value));
todayBtn.addEventListener('click', () => {
  calendarProxy.month = calendarProxy.today.getMonth();
  calendarProxy.year = calendarProxy.today.getFullYear();
});
daysEl.addEventListener('click', (e) => {
  if (e.target.className.includes('date')) {
    calendarProxy.selectedDate = e.target.textContent;
  }
});

populateControls();
populateWeekDays();
populateDays();
updateSelectedDate();


```

This is a **vanilla JavaScript calendar application** using `Proxy` to manage calendar state and automatically update the DOM.

Let's understand the existing implementation and convert it into a reusable React calendar component.

# **1. How the existing JavaScript works**

The calendar supports:

1. Previous month navigation.
2. Next month navigation.
3. Month dropdown.
4. Year dropdown.
5. Today's date button.
6. Selecting a particular date.
7. Highlighting today's date.
8. Highlighting the selected date.

### **Existing architecture**

\#chatgpt-mermaid-\_r_kgg\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_kgg\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_kgg\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_kgg\_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_kgg\_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_kgg\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_kgg\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_kgg\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_kgg\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_kgg\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_kgg\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_kgg\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_kgg\_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_kgg\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_kgg\_ p{margin:0;}#chatgpt-mermaid-\_r_kgg\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_kgg\_ .cluster-label text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_kgg\_ .cluster-label span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_kgg\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_kgg\_ .label text,#chatgpt-mermaid-\_r_kgg\_ span{fill:rgb(13, 13, 13);color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_kgg\_ .node rect,#chatgpt-mermaid-\_r_kgg\_ .node circle,#chatgpt-mermaid-\_r_kgg\_ .node ellipse,#chatgpt-mermaid-\_r_kgg\_ .node polygon,#chatgpt-mermaid-\_r_kgg\_ .node path{fill:rgb(222, 234, 251);stroke:rgb(83, 154, 248);stroke-width:1px;}#chatgpt-mermaid-\_r_kgg\_ .rough-node .label text,#chatgpt-mermaid-\_r_kgg\_ .node .label text,#chatgpt-mermaid-\_r_kgg\_ .image-shape .label,#chatgpt-mermaid-\_r_kgg\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_kgg\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_kgg\_ .rough-node .label,#chatgpt-mermaid-\_r_kgg\_ .node .label,#chatgpt-mermaid-\_r_kgg\_ .image-shape .label,#chatgpt-mermaid-\_r_kgg\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_kgg\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_kgg\_ .root .anchor path{fill:rgb(143, 143, 143)!important;stroke-width:0;stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_kgg\_ .arrowheadPath{fill:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_kgg\_ .edgePath .path{stroke:rgb(143, 143, 143);stroke-width:1px;}#chatgpt-mermaid-\_r_kgg\_ .flowchart-link{stroke:rgb(143, 143, 143);fill:none;}#chatgpt-mermaid-\_r_kgg\_ .edgeLabel{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_kgg\_ .edgeLabel p{background-color:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_kgg\_ .edgeLabel rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_kgg\_ .labelBkg{background-color:rgba(252, 252, 252, 0.5);}#chatgpt-mermaid-\_r_kgg\_ .cluster rect{fill:rgb(243, 243, 243);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_kgg\_ .cluster text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_kgg\_ .cluster span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_kgg\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(243, 243, 243);border:1px solid rgba(0, 0, 0, 0.1);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_kgg\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_kgg\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_kgg\_ .icon-shape,#chatgpt-mermaid-\_r_kgg\_ .image-shape{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_kgg\_ .icon-shape p,#chatgpt-mermaid-\_r_kgg\_ .image-shape p{background-color:rgb(252, 252, 252);padding:2px;}#chatgpt-mermaid-\_r_kgg\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_kgg\_ .image-shape .label rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_kgg\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_kgg\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_kgg\_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_kgg\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_kgg\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_kgg\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_kgg\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_kgg\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_kgg\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_kgg\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_kgg\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_kgg\_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_kgg\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_kgg\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_kgg\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_kgg\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_kgg\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_kgg\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_kgg\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_kgg\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_kgg\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_kgg\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_kgg\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_kgg\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-width:1px;}#chatgpt-mermaid-\_r_kgg\_ .node rect,#chatgpt-mermaid-\_r_kgg\_ .node circle,#chatgpt-mermaid-\_r_kgg\_ .node ellipse,#chatgpt-mermaid-\_r_kgg\_ .node polygon,#chatgpt-mermaid-\_r_kgg\_ .node path{fill:rgb(229, 243, 255);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_kgg\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_kgg\_ .mermaid-decision .label-container{fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_kgg\_ .edgePaths .flowchart-link{stroke:rgb(143, 143, 143);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_kgg\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_kgg\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Calendar StateJavaScript ProxyupdateCalendarupdateSelectedDateUpdate Month and YearGenerate Calendar DaysHighlight Selected DateUser Events

### **Important concept: JavaScript Proxy**

Your code uses:

```javascript
const calendarProxy = new Proxy(calendar, {
  set: function (target, key, value) {
    target[key] = value;
    updateCalendar();
    return true;
  }
});
```

Whenever a property changes, the Proxy intercepts the assignment.

For example:

```javascript
calendarProxy.month = 5;
```

The Proxy calls `updateCalendar()`.

In React, we generally don't need this Proxy-based DOM update architecture. We use React state and derive the calendar UI from that state.

# **2. React component architecture**

```plaintext
Calendar
│
├── CalendarHeader
│   ├── PreviousButton
│   ├── MonthDropdown
│   ├── YearDropdown
│   └── NextButton
│
├── WeekDays
│
├── CalendarDays
│   └── CalendarDay
│
├── TodayButton
│
└── SelectedDate
```

# **3. React implementation**

For this implementation, we can keep the calendar logic in a reusable custom hook.

```javascript

import { useMemo, useState } from "react";

const today = new Date();

function useCalendar() {
  const [currentMonth, setCurrentMonth] = useState(
    today.getMonth()
  );

  const [currentYear, setCurrentYear] = useState(
    today.getFullYear()
  );

  const [selectedDate, setSelectedDate] = useState(today);

  const years = useMemo(
    () =>
      Array.from(
        { length: 110 },
        (_, index) => today.getFullYear() - 100 + index
      ),
    []
  );

  const days = useMemo(() => {
    const firstDay = new Date(
      currentYear,
      currentMonth,
      1
    ).getDay();

    const totalDays = new Date(
      currentYear,
      currentMonth + 1,
      0
    ).getDate();

    const result = [];

    // Empty cells before the first day
    for (let i = 0; i < firstDay; i++) {
      result.push(null);
    }

    for (let day = 1; day <= totalDays; day++) {
      result.push(day);
    }

    return result;
  }, [currentMonth, currentYear]);

  function changeMonth(offset) {
    const newDate = new Date(
      currentYear,
      currentMonth + offset,
      1
    );

    const minYear = today.getFullYear() - 100;
    const maxYear = today.getFullYear() + 9;

    if (
      newDate.getFullYear() < minYear ||
      newDate.getFullYear() > maxYear
    ) {
      return;
    }

    setCurrentMonth(newDate.getMonth());
    setCurrentYear(newDate.getFullYear());
  }

  function selectDate(day) {
    if (!day) return;

    setSelectedDate(
      new Date(currentYear, currentMonth, day)
    );
  }

  function goToToday() {
    setCurrentMonth(today.getMonth());
    setCurrentYear(today.getFullYear());
    setSelectedDate(today);
  }

  return {
    currentMonth,
    currentYear,
    selectedDate,
    days,
    years,
    setCurrentMonth,
    setCurrentYear,
    changeMonth,
    selectDate,
    goToToday
  };
}

export default function Calendar() {
  const {
    currentMonth,
    currentYear,
    selectedDate,
    days,
    years,
    setCurrentMonth,
    setCurrentYear,
    changeMonth,
    selectDate,
    goToToday
  } = useCalendar();

  const monthNames = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
  ];

  const today = new Date();

  const isToday = day =>
    day === today.getDate() &&
    currentMonth === today.getMonth() &&
    currentYear === today.getFullYear();

  const isSelected = day =>
    day === selectedDate.getDate() &&
    currentMonth === selectedDate.getMonth() &&
    currentYear === selectedDate.getFullYear();

  return (
    <div className="calendar">

      <div className="calendar-header">

        <button onClick={() => changeMonth(-1)}>
          Previous
        </button>

        <select
          value={currentMonth}
          onChange={e =>
            setCurrentMonth(Number(e.target.value))
          }
        >
          {monthNames.map((month, index) => (
            <option key={month} value={index}>
              {month}
            </option>
          ))}
        </select>

        <select
          value={currentYear}
          onChange={e =>
            setCurrentYear(Number(e.target.value))
          }
        >
          {years.map(year => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>

        <button onClick={() => changeMonth(1)}>
          Next
        </button>

      </div>

      <div className="week-days">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
          .map(day => (
            <span key={day}>{day}</span>
          ))}
      </div>

      <div className="days">
        {days.map((day, index) => (
          <button
            key={index}
            disabled={!day}
            className={[
              "calendar-day",
              isToday(day) ? "today" : "",
              isSelected(day) ? "selected" : ""
            ].filter(Boolean).join(" ")}
            onClick={() => selectDate(day)}
          >
            {day || ""}
          </button>
        ))}
      </div>

      <button onClick={goToToday}>
        Today
      </button>

      <p>
        Selected date: {selectedDate.toDateString()}
      </p>

    </div>
  );
}

```

**Note:** This example uses Sunday as the first weekday and keeps the same selected day when navigating between months. For a production calendar, you should also handle locale-specific week starts, timezone rules, and date boundaries. The year dropdown can be bounded explicitly to the same permitted range as navigation.

# **4. Important differences: Vanilla JS vs React**

| Vanilla JavaScript   | React equivalent       |
| -------------------- | ---------------------- |
| `calendar` object    | `useState`             |
| `Proxy`              | State update functions |
| `updateCalendar()`   | React rendering        |
| `innerHTML`          | JSX                    |
| `classList.add()`    | Conditional className  |
| `addEventListener()` | JSX event handlers     |
| `querySelector()`    | State or refs          |
| `getDaysFragment()`  | Derived calendar data  |

# **5. Senior React interview questions**

Here are 10 practical questions based on this calendar.

1. Why is `useState` preferable to JavaScript Proxy for calendar state in React?
2. How would you avoid recalculating all calendar days on every render?
3. How would you support Monday as the first day of the week?
4. How would you prevent selecting dates before today?
5. How would you support date ranges instead of selecting one date?
6. How would you implement keyboard navigation using arrow keys?
7. How would you handle timezone differences when selecting dates?
8. How would you support multiple months in a single calendar?
9. How would you optimize rendering for a calendar containing thousands of events?
10. How would you implement a reusable `useCalendar` hook supporting multiple calendar instances?

# **6. Advanced challenge – Enterprise appointment booking calendar**

Imagine a banking application with an appointment calendar.

Requirements:

1. Customers can book appointments with financial advisors.
2. Advisors have different availability.
3. Multiple customers can select the same time slot.
4. Availability comes from a REST API.
5. Appointments can be rescheduled or cancelled.
6. WebSocket updates notify customers when availability changes.
7. Network retries must not create duplicate bookings.
8. Two customers must never successfully book the same exclusive slot.
9. Old API responses must not overwrite newer availability.
10. Every booking change must be auditable.

**Interview question:** How would you design the React calendar, API caching, slot reservation, concurrency control, real-time synchronization, and booking consistency?

This is a strong senior-level exercise because it combines React state management with backend concurrency and distributed-system correctness.

# **Part 1: Answers to the 10 Senior React interview questions**

### **1. Why is&#x20;**`useState`**&#x20;preferable to JavaScript Proxy for calendar state in React?**

React state provides a predictable rendering lifecycle.

```javascript
const [month, setMonth] = useState(new Date().getMonth());
const [year, setYear] = useState(new Date().getFullYear());
const [selectedDate, setSelectedDate] = useState(new Date());
```

When state changes, React schedules a render.

With JavaScript Proxy, we manually intercept changes and trigger DOM updates. This creates an additional synchronization mechanism outside React.

**Interview answer:** React state integrates with reconciliation, component lifecycle, batching, and predictable rendering. Proxy is useful for other reactive-state designs, but is unnecessary for ordinary React component state.

### **2. How would you avoid recalculating all calendar days on every render?**

Use `useMemo` for derived calendar data.

```javascript
const calendarDays = useMemo(() => {
  const firstDay = new Date(year, month, 1).getDay();

  const totalDays = new Date(
    year,
    month + 1,
    0
  ).getDate();

  return [
    ...Array(firstDay).fill(null),
    ...Array.from(
      { length: totalDays },
      (_, index) => index + 1
    )
  ];
}, [month, year]);
```

The calculation runs again only when `month` or `year` changes.

For a normal calendar, this computation is inexpensive, so memoization is optional rather than mandatory.

### **3. How would you support Monday as the first day?**

JavaScript `getDay()` returns:

- Sunday = 0
- Monday = 1
- Saturday = 6

We can adjust the offset:

```javascript
const firstDay = new Date(year, month, 1).getDay();

const mondayOffset = (firstDay + 6) % 7;
```

Example:

| Original day | Monday-based position |
| ------------ | --------------------- |
| Sunday       | 6                     |
| Monday       | 0                     |
| Tuesday      | 1                     |
| Wednesday    | 2                     |

For international applications, use `Intl.Locale` week information where supported or a date library with locale-aware week configuration.

### **4. How would you prevent selecting dates before today?**

Compare calendar dates, not timestamps.

```javascript
function toDateKey(date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")
  ].join("-");
}

const isPastDate = date =>
  toDateKey(date) < toDateKey(new Date());
```

Then:

```javascript
<button
  disabled={isPastDate(dayDate)}
  onClick={() => selectDate(dayDate)}
>
  {day}
</button>
```

For appointment booking, the backend must enforce the same restriction using the business's authoritative timezone and current time.

### **5. How would you support date ranges?**

Instead of one selected date, maintain a start and end date.

```javascript
const [range, setRange] = useState({
  startDate: null,
  endDate: null
});

function selectRangeDate(date) {
  setRange(previous => {
    if (
      !previous.startDate ||
      previous.endDate
    ) {
      return {
        startDate: date,
        endDate: null
      };
    }

    if (date < previous.startDate) {
      return {
        startDate: date,
        endDate: null
      };
    }

    return {
      ...previous,
      endDate: date
    };
  });
}
```

A production implementation should compare date-only values consistently, not rely on arbitrary timestamps.

### **6. How would you implement keyboard navigation?**

Use keyboard event handling and maintain the focused date.

```javascript
function handleKeyDown(event, currentDate) {
  let nextDate;

  switch (event.key) {
    case "ArrowRight":
      nextDate = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth(),
        currentDate.getDate() + 1
      );
      break;

    case "ArrowLeft":
      nextDate = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth(),
        currentDate.getDate() - 1
      );
      break;

    case "ArrowDown":
      nextDate = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth(),
        currentDate.getDate() + 7
      );
      break;

    case "ArrowUp":
      nextDate = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth(),
        currentDate.getDate() - 7
      );
      break;

    default:
      return;
  }

  event.preventDefault();
  setFocusedDate(nextDate);
}
```

A complete accessible calendar should also support:

- Home: beginning of week.
- End: end of week.
- Page Up: previous month.
- Page Down: next month.
- Enter or Space: select focused date.
- Roving `tabIndex`: only one calendar date is in the normal Tab sequence.

### **7. How would you handle timezone differences?**

This is particularly important for appointment booking.

Suppose an advisor works in India and a customer is accessing the application from another country.

The same appointment must represent the same instant for both users.

Recommended design:

- Store appointment timestamps as UTC instants.
- Store the advisor's IANA timezone, such as `Asia/Kolkata`.
- Display appointments in the appropriate timezone.
- Generate available slots according to the advisor's local working hours.
- Handle daylight-saving transitions in regions that observe them.

Example:

```javascript
const appointment = {
  startAt: "2026-12-28T04:30:00.000Z",
  endAt: "2026-12-28T05:00:00.000Z",
  timeZone: "Asia/Kolkata"
};
```

Use `Intl.DateTimeFormat` to display the instant in the desired timezone.

**Important:** A date-only value, such as a birthday or selected calendar date, should not automatically be converted into a UTC timestamp. They represent different concepts.

### **8. How would you support multiple months?**

Maintain the visible month and calculate each month independently.

```javascript
const [visibleMonths, setVisibleMonths] = useState(2);

const months = Array.from(
  { length: visibleMonths },
  (_, index) =>
    new Date(year, month + index, 1)
);
```

Render reusable components:

```javascript
{months.map(date => (
  <MonthCalendar
    key={`${date.getFullYear()}-${date.getMonth()}`}
    date={date}
  />
))}
```

Each month can share the same appointment availability cache.

### **9. How would you optimize thousands of calendar events?**

I would separate calendar navigation from event data.

- Fetch events for the visible date range.
- Cache by advisor and date range.
- Group events by date using a `Map`.
- Use `React.memo` for expensive event components when profiling supports it.
- Virtualize long event lists.
- Avoid fetching all historical appointments.
- Use pagination for appointment history.
- Debounce or cancel rapidly changing availability requests.

Example grouping:

```javascript
const eventsByDate = new Map();

for (const event of events) {
  const key = event.localDate;

  if (!eventsByDate.has(key)) {
    eventsByDate.set(key, []);
  }

  eventsByDate.get(key).push(event);
}
```

This avoids repeatedly scanning the entire event collection for every calendar cell.

### **10. How would you implement a reusable&#x20;**`useCalendar`**&#x20;hook?**

The hook should manage calendar navigation and selection, while the component controls presentation.

```javascript
function useCalendar(initialDate = new Date()) {
  const [visibleDate, setVisibleDate] = useState(
    () => new Date(
      initialDate.getFullYear(),
      initialDate.getMonth(),
      1
    )
  );

  const [selectedDate, setSelectedDate] =
    useState(initialDate);

  const month = visibleDate.getMonth();
  const year = visibleDate.getFullYear();

  function navigateMonth(offset) {
    setVisibleDate(
      current =>
        new Date(
          current.getFullYear(),
          current.getMonth() + offset,
          1
        )
    );
  }

  function selectDate(date) {
    setSelectedDate(date);
  }

  function goToToday() {
    const now = new Date();

    setVisibleDate(
      new Date(now.getFullYear(), now.getMonth(), 1)
    );

    setSelectedDate(now);
  }

  return {
    month,
    year,
    visibleDate,
    selectedDate,
    navigateMonth,
    selectDate,
    goToToday
  };
}
```

This hook can be reused by appointment calendars, date pickers, leave-management systems, and reporting dashboards.

# **Part 2: Enterprise appointment booking architecture**

Senior / System Design

The most important requirement is:

**Two customers must never successfully book the same exclusive advisor time slot.**

React can display availability and coordinate user interactions, but the backend database must guarantee booking consistency.

## **1. High-level architecture**

**React Appointment Calendar**

Calendar · Advisor selection · Slots · Booking status

**Node.js API Gateway**

Authentication · Authorization · Validation · Rate limiting

**Availability Service**

Advisor working hours and available slots

**Booking Service**

Create, reschedule, cancel

**Database**

Appointments and slot reservations

**Event / Audit Service**

WebSocket notifications and audit history

## **2. React component architecture**

```plaintext
AppointmentBooking
│
├── AdvisorSelector
│
├── AppointmentCalendar
│   ├── CalendarHeader
│   ├── MonthCalendar
│   └── CalendarDay
│
├── AvailabilityPanel
│   ├── AvailableSlots
│   └── SlotDetails
│
├── BookingConfirmation
│
├── AppointmentHistory
│
└── BookingDetails
    ├── RescheduleButton
    └── CancelButton
```

Recommended hooks:

| Hook               | Responsibility            |
| ------------------ | ------------------------- |
| `useCalendar`      | Calendar navigation       |
| `useAdvisors`      | Advisor data              |
| `useAvailability`  | Available slots           |
| `useBooking`       | Booking creation          |
| `useReschedule`    | Rescheduling              |
| `useCancelBooking` | Cancellation              |
| `useBookingEvents` | WebSocket synchronization |

## **3. API design**

| Method | Endpoint                       | Purpose             |
| ------ | ------------------------------ | ------------------- |
| GET    | `/advisors`                    | Retrieve advisors   |
| GET    | `/advisors/:id/availability`   | Get available slots |
| POST   | `/appointments`                | Create appointment  |
| GET    | `/appointments/:id`            | Get booking         |
| PATCH  | `/appointments/:id/reschedule` | Reschedule          |
| POST   | `/appointments/:id/cancel`     | Cancel              |
| GET    | `/appointments/history`        | Booking history     |

Example availability request:

```http
GET /advisors/adv-101/availability?from=2026-12-28&to=2027-01-04
```

Example response:

```json
{
  "advisorId": "adv-101",
  "timeZone": "Asia/Kolkata",
  "slots": [
    {
      "slotId": "slot-101",
      "startAt": "2026-12-28T04:30:00.000Z",
      "endAt": "2026-12-28T05:00:00.000Z",
      "status": "AVAILABLE"
    }
  ],
  "availabilityVersion": 25
}
```

Availability is advisory. A slot can become unavailable between fetching it and submitting a booking.

## **4. API caching with React Query**

Use TanStack Query for availability.

```javascript
function useAvailability(advisorId, from, to) {
  return useQuery({
    queryKey: [
      "availability",
      advisorId,
      from,
      to
    ],

    queryFn: async ({ signal }) => {
      const response = await api.get(
        `/advisors/${advisorId}/availability`,
        {
          params: { from, to },
          signal
        }
      );

      return response.data;
    },

    enabled: Boolean(advisorId && from && to),

    staleTime: 10_000
  });
}
```

Why include advisor ID and date range in the query key?

Because availability for one advisor or date range must not overwrite another advisor's cached data.

Also:

- Invalidate availability after a successful booking.
- Invalidate after cancellation or rescheduling.
- Cancel obsolete requests when navigating quickly.
- Revalidate on reconnect and browser focus.
- Never treat cached availability as a guaranteed reservation.

## **5. Critical problem: Two customers book the same slot**

Consider this scenario:

**Advisor slot: 10:00–10:30**

**Customer A**

Sees AVAILABLE

Booking request A

**Customer B**

Sees AVAILABLE

Booking request B

**Booking Service + Database**

Atomic reservation and uniqueness enforcement

Accepted

**Customer A**

Booking confirmed

Rejected

**Customer B**

Slot no longer available

**Never rely on frontend availability checks to prevent double booking.**

### **Database-level solution**

For fixed, non-overlapping slots, create a unique compound index:

```javascript
appointmentSchema.index(
  {
    advisorId: 1,
    slotId: 1
  },
  {
    unique: true,
    partialFilterExpression: {
      status: {
        $in: ["CONFIRMED", "HELD"]
      }
    }
  }
);
```

The exact index design depends on the database and lifecycle model. For MongoDB, a partial index with an `$in` filter should be checked against the supported partial-filter operators in the deployed MongoDB version. An alternative is a separate slot-reservation collection with a unique `{advisorId, slotId}` index.

For arbitrary overlapping appointment intervals, a simple slot ID uniqueness constraint is insufficient. Use an atomic reservation model that checks interval overlap and serializes competing writes for the advisor.

### **Atomic reservation example**

```javascript
async function bookAppointment(data) {
  try {
    return await Appointment.create({
      advisorId: data.advisorId,
      customerId: data.customerId,
      slotId: data.slotId,
      startAt: data.startAt,
      endAt: data.endAt,
      status: "CONFIRMED"
    });
  } catch (error) {
    if (error.code === 11000) {
      throw new Error("SLOT_ALREADY_BOOKED");
    }

    throw error;
  }
}
```

The database unique constraint is the final protection against concurrent inserts. In production, also validate that the requested slot is still eligible and belongs to the requested advisor.

## **6. Prevent duplicate bookings with idempotency**

Suppose:

1. Customer clicks Book.
2. Backend successfully creates the appointment.
3. Network response is lost.
4. Frontend retries.

Without idempotency, the retry might create another booking.

Solution:

```javascript
{
  idempotencyKey: "booking-request-123",
  advisorId: "adv-101",
  slotId: "slot-101"
}
```

Backend:

- Enforce a unique idempotency key in the appropriate customer/operation scope.
- Store the request payload hash.
- Store the original response.
- Return the original response for an identical retry.
- Return `409 Conflict` if the same key is reused with a different payload.

Idempotency and slot uniqueness solve different problems:

| Mechanism               | Prevents                                           |
| ----------------------- | -------------------------------------------------- |
| Idempotency key         | Duplicate execution of one logical request         |
| Unique slot reservation | Two different customers booking one exclusive slot |

Both are necessary.

## **7. Real-time synchronization using WebSocket**

When a booking succeeds, publish an event.

```json
{
  "eventId": "event-101",
  "type": "SLOT_BOOKED",
  "advisorId": "adv-101",
  "slotId": "slot-101",
  "availabilityVersion": 26
}
```

React receives the event and invalidates availability:

```javascript
useEffect(() => {
  if (!socket) return;

  function handleSlotBooked(event) {
    queryClient.invalidateQueries({
      queryKey: [
        "availability",
        event.advisorId
      ]
    });
  }

  socket.on("SLOT_BOOKED", handleSlotBooked);

  return () => {
    socket.off("SLOT_BOOKED", handleSlotBooked);
  };
}, [socket, queryClient]);
```

For production:

- Include event IDs and monotonically increasing versions.
- Ignore duplicate or older events.
- Detect missing version sequences.
- Fetch an authoritative snapshot after reconnect or a sequence gap.
- Scope notifications to authorized users.
- Do not expose customer information in public availability events.

WebSocket is a notification mechanism, not the source of truth.

## **8. Prevent stale API responses**

Example:

- Request A fetches availability version 25.
- Request B fetches availability version 26.
- Request B returns first.
- Request A returns later.

Do not allow version 25 to replace version 26.

```javascript
function applyAvailability(current, incoming) {
  if (
    current &&
    incoming.availabilityVersion <
      current.availabilityVersion
  ) {
    return current;
  }

  return incoming;
}
```

The version must be comparable within the same advisor and availability scope.

For mutation requests, use a separate expected revision or slot state version. Do not rely only on client-side response ordering.

## **9. Rescheduling and cancellation**

### **Rescheduling**

A safe rescheduling operation should:

1. Authenticate the customer.
2. Verify permission to modify the appointment.
3. Check the appointment's current revision.
4. Reserve the new slot atomically.
5. Release the old reservation.
6. Update the appointment.
7. Write audit and outbox events.
8. Commit all database changes together.

Use a MongoDB transaction when the relevant documents are in the same transaction-capable deployment.

If the new slot cannot be reserved, preserve the original booking.

### **Cancellation**

A cancellation should be an authorized state transition:

```plaintext
CONFIRMED → CANCELLED
```

It should release the slot and record the actor, reason where required, timestamp, and previous revision.

A repeated cancellation request should be idempotent.

## **10. Audit history**

Keep an append-only audit record for every important change.

```javascript
{
  appointmentId: "booking-101",

  actorId: "customer-101",

  action: "RESCHEDULED",

  previousSlotId: "slot-101",

  newSlotId: "slot-205",

  previousRevision: 4,

  newRevision: 5,

  timestamp: new Date()
}
```

For reliable publication, write the appointment update, audit record, and outbox event in one database transaction.

# **Part 3: Complete booking sequence**

WebSocketMongoDBNode APICustomer ReactWebSocketMongoDBNode APICustomer React#chatgpt-mermaid-\_r_kmj\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_kmj\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_kmj\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_kmj\_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_kmj\_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_kmj\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_kmj\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_kmj\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_kmj\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_kmj\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_kmj\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_kmj\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_kmj\_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_kmj\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_kmj\_ p{margin:0;}#chatgpt-mermaid-\_r_kmj\_ .actor{stroke:rgb(83, 154, 248);fill:rgb(222, 234, 251);stroke-width:1;}#chatgpt-mermaid-\_r_kmj\_ rect.actor.outer-path[data-look="neo"]{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_kmj\_ rect.note[data-look="neo"]{stroke:rgb(107, 198, 127);fill:rgb(243, 243, 243);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_kmj\_ text.actor>tspan{fill:rgb(13, 13, 13);stroke:none;}#chatgpt-mermaid-\_r_kmj\_ .actor-line{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_kmj\_ .innerArc{stroke-width:1.5;stroke-dasharray:none;}#chatgpt-mermaid-\_r_kmj\_ .messageLine0{stroke-width:1.5;stroke-dasharray:none;stroke:rgb(97, 97, 97);}#chatgpt-mermaid-\_r_kmj\_ .messageLine1{stroke-width:1.5;stroke-dasharray:2,2;stroke:rgb(97, 97, 97);}#chatgpt-mermaid-\_r_kmj\_ [id$="-arrowhead"] path{fill:rgb(97, 97, 97);stroke:rgb(97, 97, 97);}#chatgpt-mermaid-\_r_kmj\_ .sequenceNumber{fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_kmj\_ [id$="-sequencenumber"]{fill:rgb(97, 97, 97);}#chatgpt-mermaid-\_r_kmj\_ [id$="-crosshead"] path{fill:rgb(97, 97, 97);stroke:rgb(97, 97, 97);}#chatgpt-mermaid-\_r_kmj\_ .messageText{fill:rgb(13, 13, 13);stroke:none;}#chatgpt-mermaid-\_r_kmj\_ .labelBox{stroke:rgba(0, 0, 0, 0.1);fill:rgb(252, 252, 252);filter:none;}#chatgpt-mermaid-\_r_kmj\_ .labelText,#chatgpt-mermaid-\_r_kmj\_ .labelText>tspan{fill:rgb(13, 13, 13);stroke:none;}#chatgpt-mermaid-\_r_kmj\_ .loopText,#chatgpt-mermaid-\_r_kmj\_ .loopText>tspan{fill:rgb(13, 13, 13);stroke:none;}#chatgpt-mermaid-\_r_kmj\_ .sectionTitle,#chatgpt-mermaid-\_r_kmj\_ .sectionTitle>tspan{fill:rgb(13, 13, 13);stroke:none;}#chatgpt-mermaid-\_r_kmj\_ .loopLine{stroke-width:2px;stroke-dasharray:2,2;stroke:rgba(0, 0, 0, 0.1);fill:rgba(0, 0, 0, 0.1);}#chatgpt-mermaid-\_r_kmj\_ .note{stroke:rgb(107, 198, 127);fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_kmj\_ .noteText,#chatgpt-mermaid-\_r_kmj\_ .noteText>tspan{fill:rgb(13, 13, 13);stroke:none;font-weight:normal;}#chatgpt-mermaid-\_r_kmj\_ .activation0{fill:rgb(243, 243, 243);stroke:hsl(0, 0%, 85.2941176471%);}#chatgpt-mermaid-\_r_kmj\_ .activation1{fill:rgb(243, 243, 243);stroke:hsl(0, 0%, 85.2941176471%);}#chatgpt-mermaid-\_r_kmj\_ .activation2{fill:rgb(243, 243, 243);stroke:hsl(0, 0%, 85.2941176471%);}#chatgpt-mermaid-\_r_kmj\_ .actorPopupMenu{position:absolute;}#chatgpt-mermaid-\_r_kmj\_ .actorPopupMenuPanel{position:absolute;fill:rgb(222, 234, 251);box-shadow:0px 8px 16px 0px rgba(0,0,0,0.2);filter:drop-shadow(3px 5px 2px rgb(0 0 0 / 0.4));}#chatgpt-mermaid-\_r_kmj\_ .actor-man circle,#chatgpt-mermaid-\_r_kmj\_ line{fill:rgb(222, 234, 251);stroke-width:2px;}#chatgpt-mermaid-\_r_kmj\_ g rect.rect{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_kmj\_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_kmj\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_kmj\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_kmj\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_kmj\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_kmj\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_kmj\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_kmj\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_kmj\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_kmj\_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_kmj\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_kmj\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_kmj\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_kmj\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_kmj\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_kmj\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_kmj\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_kmj\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}alt[Reservation succeeds][Slot already reserved]Fetch advisor availabilityQuery available slotsAvailable slotsAvailability version 25Book slot + idempotency keyAuthenticate and authorizeAtomic slot reservationEnforce uniquenessSave booking + audit + outboxBooking committedBooking confirmedPublish SLOT_BOOKEDAvailability changedDuplicate slot conflict409 Slot unavailable

# **Part 4: Senior interview answer**

A strong interview response would be:

> I would build the appointment calendar using reusable React components and custom hooks, with TanStack Query managing server-side availability and booking data.
>
> Availability would be cached by advisor and date range, with WebSocket events triggering targeted invalidation. I would use UTC timestamps for appointment instants and preserve the advisor's timezone for generating and displaying local appointment slots.
>
> On the backend, I would implement a booking service with authentication, resource-level authorization, idempotency keys, and database-level slot reservation constraints.
>
> The database would guarantee that two customers cannot reserve the same exclusive slot. I would use optimistic concurrency for appointment modifications and atomic transactions for rescheduling and cancellation.
>
> Every committed change would generate an audit record and an outbox event. WebSocket messages would notify connected clients, while the database remains the authoritative source of booking state.
>
> Finally, I would handle retries, stale API responses, reconnects, and version conflicts explicitly rather than assuming network requests always arrive in order.

# **Part 5: Next advanced challenge**

**Scenario: Advisor reschedules an appointment while the customer is booking the same slot.**

1. Customer A sees slot 10:00 as available.
2. Advisor changes availability and removes that slot.
3. Customer A submits the booking request at almost the same time.
4. The advisor's availability update and booking request reach different backend instances.
5. Customer A receives a delayed WebSocket message saying the slot was available.
6. The booking API times out, so Customer A retries.
7. The system must never confirm an invalid or conflicting appointment.

**Interview question:** How would you design atomic availability updates, booking transactions, version checks, idempotent retries, and stale WebSocket event handling to guarantee consistency across multiple backend instances?

This tests an important senior-engineering distinction: **availability is a changing view of capacity; a confirmed booking is a durable reservation.**
