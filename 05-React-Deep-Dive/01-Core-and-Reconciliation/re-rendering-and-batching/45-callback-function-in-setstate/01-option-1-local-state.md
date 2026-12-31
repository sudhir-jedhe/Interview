### **Option 1: Local state**

```javascript
function BookingPage() {
  const [booking, setBooking] = useState({
    status: "pending",
    confirmationId: null
  });

  return <BookingDetails booking={booking} />;
}
```

Use when booking information is limited to the booking page.

