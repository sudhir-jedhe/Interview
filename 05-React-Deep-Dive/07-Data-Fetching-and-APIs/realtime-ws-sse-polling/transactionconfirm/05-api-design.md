# API Design

## Initiate Transaction

```http
POST /transactions
```

Request

```json
{
  "amount": 5000,
  "recipientId": "user123"
}
```

Response

```json
{
  "transactionId": "TXN001",
  "status": "PENDING"
}
```

***

## Check Transaction Status

```http
GET /transactions/TXN001
```

Response

```json
{
  "transactionId": "TXN001",
  "status": "SUCCESS"
}
```

***

