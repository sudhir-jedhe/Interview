# Real-Time Updates

Instead of polling:

## WebSocket

```text
Frontend
   │
WebSocket
   │
Backend
```

Backend pushes:

```json
{
  "transactionId": "TXN001",
  "status": "SUCCESS"
}
```

Benefits:

* Faster updates
* Less network traffic

***

