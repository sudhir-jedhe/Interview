A fully accessible Cinema Hall Seat Booking UI in React supporting tier-based pricing (Regular vs. Premium), multi-seat selection, booked seat disabling, total price calculations, and keyboard navigation.

---

### Component Implementation

```tsx
import React, { useState, useMemo } from 'react';

type SeatStatus = 'available' | 'booked' | 'selected';
type SeatTier = 'Silver' | 'Platinum';

interface Seat {
  id: string;
  row: string;
  number: number;
  tier: SeatTier;
  price: number;
  isBooked: boolean;
}

const TIER_PRICES: Record<SeatTier, number> = {
  Silver: 200,
  Platinum: 350,
};

// Generate a 5x8 theater layout
const ROWS = ['A', 'B', 'C', 'D', 'E'];
const COLS = 8;
const PRE_BOOKED_SEATS = new Set(['A3', 'A4', 'C5', 'C6', 'D2']);

const INITIAL_SEATS: Seat[] = ROWS.flatMap((row) =>
  Array.from({ length: COLS }, (_, index) => {
    const seatNumber = index + 1;
    const id = `${row}${seatNumber}`;
    const tier: SeatTier = row === 'A' || row === 'B' ? 'Platinum' : 'Silver';

    return {
      id,
      row,
      number: seatNumber,
      tier,
      price: TIER_PRICES[tier],
      isBooked: PRE_BOOKED_SEATS.has(id),
    };
  })
);

export const CinemaSeatBooking: React.FC = () => {
  const [selectedSeatIds, setSelectedSeatIds] = useState<string[]>([]);
  const [isConfirmed, setIsConfirmed] = useState<boolean>(false);

  const toggleSeatSelection = (seat: Seat) => {
    if (seat.isBooked || isConfirmed) return;

    setSelectedSeatIds((prev) =>
      prev.includes(seat.id)
        ? prev.filter((id) => id !== seat.id)
        : [...prev, seat.id]
    );
  };

  const { totalPrice, selectedSeatsList } = useMemo(() => {
    const selected = INITIAL_SEATS.filter((s) => selectedSeatIds.includes(s.id));
    const total = selected.reduce((sum, s) => sum + s.price, 0);
    return { totalPrice: total, selectedSeatsList: selected };
  }, [selectedSeatIds]);

  const getSeatColor = (seat: Seat, isSelected: boolean) => {
    if (seat.isBooked) return '#94a3b8'; // gray
    if (isSelected) return '#22c55e'; // green
    if (seat.tier === 'Platinum') return '#818cf8'; // purple
    return '#e2e8f0'; // slate
  };

  return (
    <div
      style={{
        maxWidth: '540px',
        margin: '24px auto',
        padding: '24px',
        backgroundColor: '#0f172a',
        borderRadius: '16px',
        color: '#f8fafc',
        fontFamily: 'sans-serif',
        boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
      }}
    >
      <h2 style={{ textAlign: 'center', margin: '0 0 16px 0', fontSize: '22px' }}>
        Select Your Seats
      </h2>

      {/* Screen Curved Indicator */}
      <div style={{ margin: '20px 0 32px 0', textAlign: 'center' }}>
        <div
          style={{
            height: '6px',
            width: '80%',
            margin: '0 auto 8px auto',
            backgroundColor: '#38bdf8',
            borderRadius: '50%',
            boxShadow: '0 4px 16px rgba(56, 189, 248, 0.6)',
          }}
          aria-hidden="true"
        />
        <span style={{ fontSize: '12px', color: '#64748b', letterSpacing: '2px' }}>
          ALL EYES THIS WAY (SCREEN)
        </span>
      </div>

      {/* Seat Matrix */}
      <div
        role="group"
        aria-label="Cinema Hall Seating Plan"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          alignItems: 'center',
          marginBottom: '24px',
        }}
      >
        {ROWS.map((row) => (
          <div key={row} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <span style={{ width: '20px', fontSize: '13px', color: '#94a3b8', fontWeight: 'bold' }}>
              {row}
            </span>

            {INITIAL_SEATS.filter((s) => s.row === row).map((seat, idx) => {
              const isSelected = selectedSeatIds.includes(seat.id);

              return (
                <React.Fragment key={seat.id}>
                  {/* Walkway gap between seat 4 and 5 */}
                  {idx === 4 && <div style={{ width: '16px' }} aria-hidden="true" />}

                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={isSelected}
                    aria-disabled={seat.isBooked}
                    disabled={seat.isBooked}
                    aria-label={`Seat ${seat.id}, ${seat.tier} Tier, ₹${seat.price}${
                      seat.isBooked ? ', Already Booked' : ''
                    }`}
                    onClick={() => toggleSeatSelection(seat)}
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '8px 8px 3px 3px',
                      border: 'none',
                      backgroundColor: getSeatColor(seat, isSelected),
                      color: isSelected || seat.isBooked ? '#fff' : '#0f172a',
                      fontWeight: 600,
                      fontSize: '11px',
                      cursor: seat.isBooked ? 'not-allowed' : 'pointer',
                      transition: 'transform 0.15s ease, background-color 0.15s ease',
                      transform: isSelected ? 'scale(1.1)' : 'scale(1)',
                    }}
                  >
                    {seat.number}
                  </button>
                </React.Fragment>
              );
            })}
          </div>
        ))}
      </div>

      {/* Legend Indicator */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '16px',
          padding: '12px',
          backgroundColor: '#1e293b',
          borderRadius: '8px',
          fontSize: '12px',
          marginBottom: '20px',
          color: '#cbd5e1',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '14px', height: '14px', backgroundColor: '#e2e8f0', borderRadius: '3px' }} />
          <span>Silver (₹200)</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '14px', height: '14px', backgroundColor: '#818cf8', borderRadius: '3px' }} />
          <span>Platinum (₹350)</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '14px', height: '14px', backgroundColor: '#22c55e', borderRadius: '3px' }} />
          <span>Selected</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '14px', height: '14px', backgroundColor: '#94a3b8', borderRadius: '3px' }} />
          <span>Booked</span>
        </div>
      </div>

      {/* Checkout Summary Footer */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: '16px',
          borderTop: '1px solid #334155',
        }}
      >
        <div>
          <div style={{ fontSize: '12px', color: '#94a3b8' }}>
            {selectedSeatsList.length > 0
              ? `Selected: ${selectedSeatsList.map((s) => s.id).join(', ')}`
              : 'No seats selected'}
          </div>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#38bdf8' }}>
            ₹{totalPrice}
          </div>
        </div>

        <button
          type="button"
          disabled={selectedSeatIds.length === 0 || isConfirmed}
          onClick={() => setIsConfirmed(true)}
          style={{
            padding: '10px 20px',
            backgroundColor: isConfirmed ? '#16a34a' : '#38bdf8',
            color: isConfirmed ? '#fff' : '#0f172a',
            border: 'none',
            borderRadius: '8px',
            fontWeight: 'bold',
            fontSize: '14px',
            cursor: selectedSeatIds.length === 0 ? 'not-allowed' : 'pointer',
            opacity: selectedSeatIds.length === 0 ? 0.5 : 1,
            transition: 'background-color 0.2s ease',
          }}
        >
          {isConfirmed ? 'Booking Confirmed! 🎉' : `Pay ₹${totalPrice}`}
        </button>
      </div>
    </div>
  );
};

```

---

### Key Features & Accessibility Details

* **`role="checkbox"` + `aria-checked**`: Informs assistive technologies whether each individual seat toggle is currently selected.
* **`aria-disabled` & `disabled**`: Disables booked seats from mouse clicks and prevents keyboard focus traversal onto unavailable elements.
* **Dynamic `aria-label**`: Screen readers announce full descriptive context per seat (e.g., *"Seat A2, Platinum Tier, ₹350, Already Booked"*).
* **Walkway Layout**: Uses index-based spacer elements to separate left and right seating aisles cleanly.

Cinema Hall Seat Booking UI – Senior React Code Review
Your implementation is a good starting point for a cinema seat-selection machine-coding interview. It covers tier-based pricing, multiple seat selection, booked-seat disabling, dynamic totals, and a visual seating layout.

However, I would not yet call it fully accessible or production-ready. There are several important improvements around accessibility semantics, keyboard navigation, booking correctness, and state management.

1. What is already good?
Feature Review
Tier-based pricing Good
Multiple seat selection Good
Booked seats disabled Good
Dynamic total calculation Good
Functional state updates Good
Stable seat IDs Good
Walkway spacing Good
2. Important issues to fix
Issue 1: Incorrect accessibility semantics
You currently use:
<button
  role="checkbox"
  aria-checked={isSelected}
>

A native button already has button semantics. Changing its role to checkbox overrides those semantics.

A better approach is to use a native checkbox:
<label className="seat">
  <input
    type="checkbox"
    checked={isSelected}
    disabled={seat.isBooked}
    onChange={() => toggleSeatSelection(seat)}
    aria-label={`Seat ${seat.id}, ${seat.tier}, ₹${seat.price}`}
  />
  <span aria-hidden="true">{seat.number}</span>
</label>

This gives assistive technologies native checkbox behavior, including checked and disabled states.
Issue 2: Keyboard navigation is incomplete
Your current implementation supports Tab navigation between available buttons, but it doesn't implement spatial seat navigation.

For a cinema layout, consider:
Key Expected behavior
Arrow Left Move to previous seat
Arrow Right Move to next seat
Arrow Up Move to same column in previous row
Arrow Down Move to same column in next row
Space Select/deselect focused seat
Home Move to first seat in row
End Move to last seat in row
Tab Enter or leave the seating control
Booked seats should be skipped during arrow navigation.

A grid with roving tabIndex is a suitable approach if you implement the corresponding grid keyboard interaction pattern. Alternatively, keep native checkboxes and normal Tab navigation if you don't need spatial navigation.
Issue 3: INITIAL_SEATS is repeatedly filtered
You currently do:
INITIAL_SEATS.filter((s) => s.row === row)

inside every row render.

Instead, group the seats once:
const seatsByRow = useMemo(() => {
  return ROWS.map(row => ({
    row,
    seats: INITIAL_SEATS.filter(seat => seat.row === row)
  }));
}, []);

Then render:
{seatsByRow.map(({ row, seats }) => (
  <div key={row}>
    {seats.map(seat => (
      // Render seat
    ))}
  </div>
))}

For only 40 seats, this is not a meaningful performance bottleneck, but the structure is cleaner and scales better.
Issue 4: Booking confirmation is only local state
This is the most important business-logic issue.
onClick={() => setIsConfirmed(true)}

This only changes the UI. It does not actually reserve the seats.

In a real booking system:

1. Send selected seat IDs to the backend.
2. Backend checks whether those seats are still available.
3. Backend reserves the seats atomically.
4. Backend returns booking confirmation.
5. React displays the confirmed booking.
Two customers may select the same seat simultaneously. Disabling a seat in React does not prevent this race condition.
Issue 5: No maximum seat selection or booking expiry
Consider adding:

- Maximum seats per booking.
* Reservation timeout.
* Price validation from the server.
* Handling when a selected seat becomes unavailable.
* Clear selection after a successful booking.

3. Recommended keyboard-accessible seat grid
For your requirement of spatial keyboard navigation, I recommend using the ARIA grid pattern.

Use:
* role="grid" for the seating layout.
* role="row" for each cinema row.
* role="gridcell" for each seat cell.
* A native button with aria-pressed for each selectable seat.
* Roving tabIndex so only one available seat is in the normal Tab order.
Here is the key implementation:
import React, {
  useMemo,
  useRef,
  useState,
  useCallback,
} from "react";

type SeatTier = "Silver" | "Platinum";

interface Seat {
  id: string;
  row: string;
  number: number;
  tier: SeatTier;
  price: number;
  isBooked: boolean;
}

const ROWS = ["A", "B", "C", "D", "E"];
const COLS = 8;

const PRE_BOOKED = new Set([
  "A3", "A4", "C5", "C6", "D2",
]);

const SEATS: Seat[] = ROWS.flatMap(row =>
  Array.from({ length: COLS }, (_, index) => {
    const number = index + 1;
    const tier: SeatTier =
      row === "A" || row === "B" ? "Platinum" : "Silver";

    return {
      id: `${row}${number}`,
      row,
      number,
      tier,
      price: tier === "Platinum" ? 350 : 200,
      isBooked: PRE_BOOKED.has(`${row}${number}`),
    };
  })
);

export function CinemaSeatBooking() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [focusedId, setFocusedId] = useState("A1");
  const [bookingStatus, setBookingStatus] = useState("");

  const seatRefs = useRef<Map<string, HTMLButtonElement>>(
    new Map()
  );

  const seatsByRow = useMemo(
    () =>
      ROWS.map(row => ({
        row,
        seats: SEATS.filter(seat => seat.row === row),
      })),
    []
  );

  const selectedSet = useMemo(
    () => new Set(selectedIds),
    [selectedIds]
  );

  const selectedSeats = useMemo(
    () => SEATS.filter(seat => selectedSet.has(seat.id)),
    [selectedSet]
  );

  const totalPrice = useMemo(
    () => selectedSeats.reduce((sum, seat) => sum + seat.price, 0),
    [selectedSeats]
  );

  const availableSeats = useMemo(
    () => SEATS.filter(seat => !seat.isBooked),
    []
  );

  const focusSeat = useCallback((seat: Seat) => {
    setFocusedId(seat.id);
    seatRefs.current.get(seat.id)?.focus();
  }, []);

  const toggleSeat = (seat: Seat) => {
    if (seat.isBooked) return;

    setSelectedIds(previous =>
      previous.includes(seat.id)
        ? previous.filter(id => id !== seat.id)
        : [...previous, seat.id]
    );
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    seat: Seat
  ) => {
    const rowIndex = ROWS.indexOf(seat.row);
    let target: Seat | undefined;

    switch (event.key) {
      case "ArrowRight":
        target = SEATS.find(
          item => item.row === seat.row &&
            item.number > seat.number &&
            !item.isBooked
        );
        break;

      case "ArrowLeft":
        target = [...SEATS].reverse().find(
          item => item.row === seat.row &&
            item.number < seat.number &&
            !item.isBooked
        );
        break;

      case "ArrowDown":
        target = SEATS.find(
          item => item.row === ROWS[rowIndex + 1] &&
            item.number === seat.number &&
            !item.isBooked
        );
        break;

      case "ArrowUp":
        target = SEATS.find(
          item => item.row === ROWS[rowIndex - 1] &&
            item.number === seat.number &&
            !item.isBooked
        );
        break;

      case "Home":
        target = SEATS.find(
          item => item.row === seat.row && !item.isBooked
        );
        break;

      case "End":
        target = [...SEATS].reverse().find(
          item => item.row === seat.row && !item.isBooked
        );
        break;

      default:
        return;
    }

    event.preventDefault();

    if (target) {
      focusSeat(target);
    }
  };

  const handleBooking = async () => {
    if (!selectedIds.length) return;

    setBookingStatus("Booking is being processed...");

    // Replace this with an actual backend booking request.
    // The server must validate and reserve seats atomically.
    setBookingStatus("Demo only: connect the booking API.");
  };

  return (
    <section aria-labelledby="booking-title">
      <h2 id="booking-title">Select Your Cinema Seats</h2>

      <div className="screen" aria-hidden="true">
        CINEMA SCREEN
      </div>

      <div
        role="grid"
        aria-label="Cinema seating arrangement"
        aria-describedby="seat-instructions"
      >
        <p id="seat-instructions">
          Use arrow keys to navigate seats.
          Press Space or Enter to select or deselect a seat.
        </p>

        {seatsByRow.map(({ row, seats }) => (
          <div role="row" key={row}>
            <span aria-hidden="true">{row}</span>

            {seats.map(seat => {
              const isSelected = selectedSet.has(seat.id);

              return (
                <div
                  role="gridcell"
                  key={seat.id}
                  aria-selected={isSelected}
                >
                  <button
                    ref={element => {
                      if (element) {
                        seatRefs.current.set(seat.id, element);
                      } else {
                        seatRefs.current.delete(seat.id);
                      }
                    }}
                    type="button"
                    disabled={seat.isBooked}
                    tabIndex={
                      !seat.isBooked && focusedId === seat.id
                        ? 0
                        : -1
                    }
                    aria-pressed={isSelected}
                    aria-label={
                      `Seat ${seat.id}, ${seat.tier}, ` +
                      `₹${seat.price}` +
                      (seat.isBooked ? ", booked" : "")
                    }
                    onClick={() => toggleSeat(seat)}
                    onKeyDown={event => handleKeyDown(event, seat)}
                  >
                    {seat.number}
                  </button>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <div aria-live="polite" aria-atomic="true">
        <p>
          Selected seats:{" "}
          {selectedSeats.map(seat => seat.id).join(", ") || "None"}
        </p>

        <p>Total: ₹{totalPrice}</p>
      </div>

      <button
        type="button"
        disabled={selectedIds.length === 0}
        onClick={handleBooking}
      >
        Confirm booking
      </button>

      <p role="status">{bookingStatus}</p>
    </section>
  );
}

Important limitations of this example:
* It is a keyboard-navigation demonstration, not a complete production booking component.
* Arrow navigation skips booked seats horizontally, but vertical navigation currently looks for the same column in the adjacent row. A more advanced implementation can find the nearest available seat when that position is booked.
* availableSeats is unused and can be removed.
* The booking handler is deliberately a placeholder, not a real reservation.
* A production ARIA grid needs testing with keyboard and screen-reader combinations. If you prefer simpler native semantics, use a group of native checkboxes with ordinary Tab navigation instead.

4. CSS accessibility improvements
Your original inline styles should eventually move into CSS modules.

Some important rules:
.seatButton {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  cursor: pointer;
  border: 2px solid transparent;
}

.seatButton:focus-visible {
  outline: 3px solid #facc15;
  outline-offset: 3px;
}

.seatButton:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

@media (prefers-reduced-motion: reduce) {
  .seatButton {
    transition: none;
  }
}

Also, don't rely only on colors to communicate seat status. Use the seat label, selected state, booked state, and a visible legend.
5. Senior-level real-world edge cases
These are the scenarios I would expect in a senior React interview.
Scenario Expected solution
Two users select the same seat Backend atomic reservation
Seat becomes booked after selection Revalidate and remove unavailable seat
User selects 15 seats Enforce maximum selection
User refreshes the page Restore temporary selection if appropriate
Booking API times out Reconcile booking status before retry
User clicks Pay repeatedly Request lock + backend idempotency
Ticket price changes Recalculate using server-authoritative pricing
Reservation expires Release temporary hold
User selects seats in different tiers Calculate each seat's individual price
Screen reader user selects seats Accessible names, states and announcements
6. Important system-design distinction: seat selection vs seat reservation
A senior developer should understand these are different operations.
Seat selection – frontend
Temporary UI state
* User selects A1, A2 and B3.
* React calculates the estimated price.
* Selected seats are highlighted.
Seat reservation – backend
Authoritative operation
* Backend checks seat availability.
* Backend locks or reserves seats atomically.
* Backend creates a reservation with an expiry.
* Backend returns a reservation ID.
Payment and confirmation
* Payment provider processes payment.
* Backend confirms the booking.
* React displays the confirmation and ticket details.

1. Senior React interview questions
1. How would you prevent two users from booking the same seat?
1. How would you implement Select All for all available seats?
1. How would you optimize rendering if a cinema has 2,000 seats?
1. How would you handle a seat becoming unavailable while selected?
1. Why use useMemo for total price calculation?
1. Why is aria-pressed appropriate for a toggle button?
1. How would you implement keyboard navigation across rows and columns?
1. How would you handle API timeout after the backend successfully reserves seats?
1. Would you use Context, Redux, or local state for seat selection?
1. How would you test the seat grid for keyboard and screen-reader accessibility?
Interview takeaway: The React component manages seat selection and estimated pricing. The backend owns seat availability, reservation locking, payment, and final booking confirmation. A production-quality implementation must handle both accessibility and concurrent booking correctly.

# **Cinema Seat Booking – 10 Senior React Interview Answers**

These questions test more than React hooks. They assess frontend architecture, accessibility, API reliability, concurrency, and performance.

## **1. How would you prevent two users from booking the same seat?**

**Answer: Backend atomic reservation with database-level concurrency control.**

Disabling a seat in React is not sufficient because two users can select the same seat simultaneously.

A production flow:

1. User selects seats A1 and A2.
2. Frontend sends selected seat IDs to the backend.
3. Backend checks availability.
4. Backend reserves all requested seats atomically.
5. If any seat is unavailable, the transaction fails.
6. Backend returns the reservation ID and expiry time.

Example API:

```http
POST /api/reservations
```

Request:

```json
{
  "showId": "SHOW101",
  "seatIds": ["A1", "A2"]
}
```

Response:

```json
{
  "reservationId": "RES123",
  "status": "HELD",
  "seatIds": ["A1", "A2"],
  "expiresAt": "2026-12-27T18:30:00Z"
}
```

Backend database should enforce a uniqueness constraint for active reservations on the combination of show and seat.

Conceptually:

```sql
UNIQUE(show_id, seat_id)
```

The actual database design must account for reservation expiry and booking status. Use transactions or an equivalent atomic reservation mechanism.

**Senior-level point:** Frontend validation improves user experience; backend atomicity guarantees correctness.

## **2. How would you implement Select All for all available seats?**

First, identify the available seats and update the selection in one state operation.

```typescript
const availableSeatIds = seats
  .filter(seat => !seat.isBooked)
  .map(seat => seat.id);

const allSelected =
  availableSeatIds.length > 0 &&
  availableSeatIds.every(id => selectedSeatIds.includes(id));

const selectAllSeats = () => {
  setSelectedSeatIds(availableSeatIds);
};

const clearAllSeats = () => {
  setSelectedSeatIds([]);
};
```

A better approach uses a `Set` for membership checks:

```typescript
const selectedSet = useMemo(
  () => new Set(selectedSeatIds),
  [selectedSeatIds]
);

const allSelected =
  availableSeatIds.length > 0 &&
  availableSeatIds.every(id => selectedSet.has(id));

const handleSelectAll = () => {
  setSelectedSeatIds(
    allSelected ? [] : availableSeatIds
  );
};
```

Accessible button:

```typescript
<button
  type="button"
  onClick={handleSelectAll}
>
  {allSelected ? "Clear all seats" : "Select all available seats"}
</button>
```

**Important edge cases:**

* Exclude booked seats.
* Respect the maximum seat selection limit.
* Decide whether Select All should select across every tier.
* If a seat becomes unavailable, remove it from the selection.
* For very large layouts, consider whether selecting thousands of seats is allowed at all.

## **3. How would you optimize rendering if a cinema has 2,000 seats?**

I would focus on avoiding unnecessary rendering and expensive calculations.

### **Optimization techniques**

| Technique        | Purpose                                               |
| ---------------- | ----------------------------------------------------- |
| `React.memo`     | Avoid rendering unchanged seat components             |
| `useMemo`        | Cache expensive derived calculations                  |
| `useCallback`    | Stabilize callbacks passed to memoized children       |
| Normalized state | Efficient seat lookup and updates                     |
| Virtualization   | Render only visible seats when the layout warrants it |
| State colocation | Avoid rerendering unrelated components                |

Example:

```typescript
const SeatButton = React.memo(function SeatButton({
  seat,
  selected,
  onToggle,
}: {
  seat: Seat;
  selected: boolean;
  onToggle: (seatId: string) => void;
}) {
  return (
    <button
      disabled={seat.isBooked}
      aria-pressed={selected}
      onClick={() => onToggle(seat.id)}
    >
      {seat.id}
    </button>
  );
});
```

Parent:

```typescript
const handleToggle = useCallback((seatId: string) => {
  setSelectedSeatIds(previous =>
    previous.includes(seatId)
      ? previous.filter(id => id !== seatId)
      : [...previous, seatId]
  );
}, []);
```

**Important:** `React.memo` only helps when the relevant props remain stable. If every seat receives a new object or callback on each render, memoization may not help.

For 2,000 seats, I would first profile the actual application. A 2,000-button grid may not require virtualization. If it causes rendering or scrolling problems, use a virtualized grid that preserves accessible navigation.

## **4. How would you handle a seat becoming unavailable while selected?**

This is a real-time consistency problem.

Imagine:

* User A selects A1.
* User B successfully reserves A1.
* User A still sees A1 as selected.

The frontend must reconcile its state with the server.

A possible WebSocket event:

```json
{
  "event": "SEAT_UNAVAILABLE",
  "showId": "SHOW101",
  "seatId": "A1",
  "version": 15
}
```

React handler:

```typescript
const handleSeatUnavailable = (seatId: string) => {
  setSelectedSeatIds(previous =>
    previous.filter(id => id !== seatId)
  );
};
```

Also update the authoritative seat availability data.

For production:

* Validate the event belongs to the current show.
* Deduplicate events.
* Ignore stale versions.
* Remove the seat from the selected set.
* Recalculate the total.
* Announce the change accessibly.
* Notify the user that the seat is no longer available.

Example:

```typescript
<div role="status" aria-live="polite">
  {unavailableSeat
    ? `Seat ${unavailableSeat} is no longer available.`
    : ""}
</div>
```

**Senior-level point:** WebSocket events improve responsiveness, but the booking API must still revalidate availability.

## **5. Why use&#x20;**`useMemo`**&#x20;for total price calculation?**

`useMemo` caches the result of a calculation between renders when its dependencies haven't changed.

Example:

```typescript
const totalPrice = useMemo(() => {
  return seats
    .filter(seat => selectedSet.has(seat.id))
    .reduce((total, seat) => total + seat.price, 0);
}, [seats, selectedSet]);
```

Without `useMemo`, the calculation runs on every render.

With `useMemo`, React can reuse the previous result when dependencies remain unchanged.

However, for only 40 seats, the calculation is inexpensive. `useMemo` is not necessary.

**Senior-level answer:**

"I use useMemo when a derived calculation is expensive or when a stable reference is useful to downstream memoized components. I don't apply it everywhere because memoization itself has overhead."

One additional financial consideration: calculate currency using integer minor units (paise), not floating-point decimal arithmetic.

## **6. Why is&#x20;**`aria-pressed`**&#x20;appropriate for a toggle button?**

`aria-pressed` communicates the pressed state of a toggle button to assistive technologies.

Example:

```typescript
<button
  type="button"
  aria-pressed={isSelected}
  onClick={handleToggle}
>
  Seat A1
</button>
```

Screen readers can announce the button as pressed or not pressed.

This is appropriate when the control is conceptually a toggle button.

### **Difference between ARIA approaches**

| Attribute       | Appropriate use                                      |
| --------------- | ---------------------------------------------------- |
| `aria-pressed`  | Toggle button                                        |
| `aria-checked`  | Checkbox or grid checkbox                            |
| `aria-selected` | Selected item in a selection widget                  |
| `aria-disabled` | Communicates disabled state without native disabling |

For a native checkbox, prefer its built-in `checked` and `disabled` properties rather than recreating those semantics with ARIA.

For the cinema grid, either use:

* Native checkboxes with normal keyboard navigation.
* Toggle buttons with `aria-pressed`.
* A fully implemented ARIA grid pattern.

Do not combine incompatible roles just to add more ARIA attributes.

## **7. How would you implement keyboard navigation across rows and columns?**

I would use a two-dimensional seat coordinate system.

For example:

**Cinema seating layout**

**A1**

**A2**

**A3**

**A4**

**B1**

**B2**

**B3**

**B4**

**C1**

**C2**

**C3**

**C4**

Illustrative grid – actual booked seats would be skipped.

Keyboard behavior:

| Key           | Action                          |
| ------------- | ------------------------------- |
| Arrow Right   | Move to next available seat     |
| Arrow Left    | Move to previous available seat |
| Arrow Down    | Move down one row               |
| Arrow Up      | Move up one row                 |
| Home          | First available seat in row     |
| End           | Last available seat in row      |
| Space / Enter | Toggle focused seat             |
| Tab           | Enter or leave the grid         |

Implementation strategy:

1. Maintain `focusedSeatId` separately from `selectedSeatIds`.
2. Store seat references in a `Map`.
3. Calculate the next available seat based on row and column.
4. Update focus using `.focus()`.
5. Use roving `tabIndex`: focused seat gets `0`, other seats get `-1`.
6. Skip booked seats.
7. Handle missing positions at row boundaries.

Example:

```typescript
const seatRefs = useRef(
  new Map<string, HTMLButtonElement>()
);

const focusSeat = (seatId: string) => {
  setFocusedSeatId(seatId);
  seatRefs.current.get(seatId)?.focus();
};
```

**Important:** Keyboard focus and selection are different states. Moving to A2 should not automatically select A2.

## **8. How would you handle API timeout after the backend successfully reserves seats?**

This is one of the most important distributed-system scenarios.

Suppose:

1. User clicks Confirm.
2. Backend successfully reserves A1 and A2.
3. Response is lost due to a network timeout.
4. Frontend assumes the reservation failed.

If the user retries blindly, duplicate reservations or payment operations may occur.

### **Solution: Idempotency key + reconciliation**

Generate a unique idempotency key for the booking attempt:

```typescript
const idempotencyKey = crypto.randomUUID();
```

Send it with the request:

```http
POST /api/reservations
Idempotency-Key: 8f5a-example-key
```

Backend responsibilities:

* Store the key with the operation.
* Associate it with the authenticated user and request.
* Return the existing result when the same operation is retried.
* Prevent duplicate reservation creation.

Frontend handling:

```typescript
try {
  const response = await createReservation({
    seatIds: selectedSeatIds,
    idempotencyKey,
  });

  setReservation(response);
} catch (error) {
  // Do not assume that the reservation failed.
  setBookingStatus("Checking reservation status...");
}
```

Then query:

```http
GET /api/reservations/by-idempotency-key/{key}
```

If the reservation exists, display it. If the result is still pending or unknown, continue reconciliation according to the backend contract.

**Important:** Preserve the same key when retrying the same logical operation. Do not generate a new key for every retry.

## **9. Would you use Context, Redux, or local state for seat selection?**

It depends on application complexity.

| Approach               | When I would use it                                            |
| ---------------------- | -------------------------------------------------------------- |
| Local `useState`       | Single seat-selection page                                     |
| Context + `useReducer` | Multiple booking components sharing selection                  |
| Redux Toolkit          | Complex application with multiple screens and shared workflows |
| TanStack Query         | Server-side seat availability and reservation data             |

### **My recommended architecture**

For a normal cinema booking page:

```plaintext
CinemaBookingPage
│
├── MovieDetails
├── ShowTimeSelector
├── SeatLayout
│   ├── SeatRow
│   └── Seat
├── SeatLegend
├── BookingSummary
└── PaymentSection
```

I would start with local state or a custom `useSeatSelection` hook.

```typescript
function useSeatSelection(seats: Seat[]) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const toggleSeat = (seatId: string) => {
    const seat = seats.find(item => item.id === seatId);

    if (!seat || seat.isBooked) return;

    setSelectedIds(previous =>
      previous.includes(seatId)
        ? previous.filter(id => id !== seatId)
        : [...previous, seatId]
    );
  };

  const totalPrice = seats
    .filter(seat => selectedIds.includes(seat.id))
    .reduce((sum, seat) => sum + seat.price, 0);

  return {
    selectedIds,
    totalPrice,
    toggleSeat,
    setSelectedIds,
  };
}
```

If multiple screens need access to the selection, I can lift the state or use Context/Redux Toolkit.

**Important distinction:** Server availability and reservations are server state. I would not treat Redux or Context as the ultimate source of truth for booked seats.

## **10. How would you test the seat grid for keyboard and screen-reader accessibility?**

I would use a combination of unit tests, integration tests, accessibility checks, and manual assistive-technology testing.

### **A. Functional tests – React Testing Library**

Example:

```typescript
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CinemaSeatBooking } from "./CinemaSeatBooking";

test("selects an available seat", async () => {
  const user = userEvent.setup();

  render(<CinemaSeatBooking />);

  const seat = screen.getByRole("button", {
    name: /seat A1/i,
  });

  await user.click(seat);

  expect(seat).toHaveAttribute("aria-pressed", "true");
});
```

### **B. Booked seat test**

```typescript
test("does not allow selecting a booked seat", () => {
  render(<CinemaSeatBooking />);

  const bookedSeat = screen.getByRole("button", {
    name: /seat A3/i,
  });

  expect(bookedSeat).toBeDisabled();
});
```

### **C. Total price test**

```typescript
test("calculates total price for selected seats", async () => {
  const user = userEvent.setup();

  render(<CinemaSeatBooking />);

  await user.click(
    screen.getByRole("button", { name: /seat A1/i })
  );

  await user.click(
    screen.getByRole("button", { name: /seat C1/i })
  );

  expect(screen.getByText("₹550")).toBeInTheDocument();
});
```

A1 is Platinum (₹350), while C1 is Silver (₹200).

### **D. Keyboard navigation test**

```typescript
test("moves focus using arrow keys", async () => {
  const user = userEvent.setup();

  render(<CinemaSeatBooking />);

  const firstSeat = screen.getByRole("button", {
    name: /seat A1/i,
  });

  firstSeat.focus();

  await user.keyboard("{ArrowRight}");

  expect(
    screen.getByRole("button", { name: /seat A2/i })
  ).toHaveFocus();
});
```

### **E. Accessibility testing**

I would include:

* `jest-axe` or `axe-core` for automated accessibility checks.
* Keyboard-only testing.
* Screen-reader testing with NVDA or VoiceOver.
* Visible focus indicator testing.
* Contrast testing.
* Testing booked, selected, unavailable, and dynamically updated seats.
* Testing announcements when a selected seat becomes unavailable.

Automated accessibility tests are helpful, but they cannot guarantee a good screen-reader experience.

# **Final interview revision sheet**

| Question                  | Main concept                               |
| ------------------------- | ------------------------------------------ |
| Prevent duplicate booking | Atomic backend reservation                 |
| Select All                | Derived availability + Set                 |
| Optimize 2,000 seats      | Memoization, profiling, virtualization     |
| Seat becomes unavailable  | WebSocket + reconciliation                 |
| Why useMemo?              | Cache derived calculations                 |
| aria-pressed?             | Toggle-button accessibility                |
| Keyboard navigation       | Roving tabIndex + grid navigation          |
| API timeout               | Idempotency + reconciliation               |
| Context vs Redux          | State ownership and application complexity |
| Accessibility testing     | RTL + axe + manual testing                 |

## **What makes the answer senior-level?**

A junior developer might say, "I will use useState to select seats."

A senior developer should also explain:

1. How simultaneous bookings are prevented.
2. How frontend state stays synchronized with the backend.
3. How to recover from uncertain network outcomes.
4. How to avoid unnecessary rendering.
5. How keyboard and screen-reader users interact with the grid.
6. How the application behaves when a reservation expires.

**The central design principle:** React controls the booking experience; the backend controls booking correctness.
