### **Option 3: Redux Toolkit**

Use Redux Toolkit when the application has complex booking workflows:

```plaintext
Booking
 ├── Search Availability
 ├── Select Room
 ├── Guest Details
 ├── Payment
 ├── Confirm Booking
 └── Booking History
```

Redux can centralize state transitions and coordinate updates across multiple application sections.

**My recommendation for a typical application:**

- Use local state for a simple booking page.
- Use Context for a small shared booking flow.
- Use Redux Toolkit when booking state is shared across multiple features and requires complex coordination.
- Use a server-state solution such as TanStack Query or RTK Query for caching, refetching and synchronizing API data.

Remember: Redux or Context does not replace backend persistence. The server remains the source of truth for confirmed bookings.

# **Final interview revision**

| Scenario                    | Senior-level concept               |
| --------------------------- | ---------------------------------- |
| Five rapid clicks           | Ref lock + idempotency             |
| API succeeds, response lost | Ambiguous outcome + reconciliation |
| User navigates away         | Request cancellation policy        |
| `useRef` vs `useState`      | Mutable value vs reactive state    |
| Focus after navigation      | Accessibility + DOM lifecycle      |
| Component unmounts          | Cleanup + cancellation             |
| Backend idempotency         | Transaction consistency            |
| Context vs Redux            | State ownership and architecture   |

## **Bonus: Three challenging follow-up scenarios**

These are especially useful for senior React interviews.

**Scenario A:** The user clicks Confirm Booking, the API succeeds, but the browser crashes before navigation. When the user reopens the application, how would you recover the confirmation?

Expected concepts: backend status API, persistent booking ID, route recovery, idempotency.

**Scenario B:** Two browser tabs attempt to confirm the same booking simultaneously. How would you prevent duplicate confirmation?

Expected concepts: database transactions, optimistic locking, unique constraints, idempotency.

**Scenario C:** The booking API returns success, but the payment gateway later reports payment failure. Should React continue showing `confirmed`?

Expected concepts: booking/payment state machine, asynchronous payment updates, server-authoritative status, compensation or cancellation workflows.

**Key principle for senior developers:** React manages the user interface and interaction state. The backend owns transaction correctness, booking status, and consistency.
