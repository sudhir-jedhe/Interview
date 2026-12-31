# Why can excessive useEffect usage become unpredictable?

## **37. Why can excessive useEffect usage become unpredictable?**

Effects synchronize React with external systems.

Using effects for ordinary calculations and derived state creates unnecessary render cycles and more dependencies to maintain.

Avoid:

```javascript
const [total, setTotal] = useState(0);

useEffect(() => {
  setTotal(price * quantity);
}, [price, quantity]);
```

Prefer:

```javascript
const total = price * quantity;
```

Use effects for:

- Subscriptions.
- Event listeners.
- Timers.
- External APIs.
- Browser integrations.

