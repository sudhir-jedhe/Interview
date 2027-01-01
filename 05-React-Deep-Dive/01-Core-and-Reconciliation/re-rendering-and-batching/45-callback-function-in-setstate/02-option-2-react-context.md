# Option 2: React Context

### **Option 2: React Context**

```js
const BookingContext = createContext(null);

function BookingProvider({ children }) {
  const [booking, setBooking] = useState(null);

  return (
    <BookingContext.Provider value={{ booking, setBooking }}>
      {children}
    </BookingContext.Provider>
  );
}
```

Use when several components need booking information, such as:

- Booking summary.
- Payment section.
- Confirmation section.
- Booking navigation.
