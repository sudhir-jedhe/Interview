# **Scenario 4: Design a Real-Time Notification System**

[Notifications Popover Design for Cryptocurrency Exchange by Ufuk Yilmaz on Dribbble](https://images.openai.com/static-rsc-4/mu7n_RNEETSoaPej3Azhw50b4SEl4z-PD6iTlQOSKTihw2E-aJ0nuxAgNfWxM99karlUEQcCaqIfe9rGc5KPE2LmuDjYf9Hwm-HZa_lApqebcVIHq2LOGoYUoszxxnS8Mc32Z6Ie-kXLQsxbzGBUYA0X8ERJwhh4eSdUu54VPw8?purpose=inline)

[dribbble.com](https://dribbble.com/shots/23878545-Notifications-Popover-Design-for-Cryptocurrency-Exchange?utm_source=chatgpt.com)

## **4.1 Business requirements**

Imagine a banking application that needs to notify customers about:

- Successful transactions.
- Failed transactions.
- Login activity.
- Account balance changes.
- Investment price alerts.
- Payment reminders.
- Security alerts.

Notifications should appear without requiring users to refresh the page.

### **Functional requirements**

1. Display unread notification count.
2. Show notification list.
3. Receive real-time notifications.
4. Mark notifications as read.
5. Mark all notifications as read.
6. Support notification categories.
7. Persist notifications across sessions.
8. Support reconnecting after network failure.

## **4.2 Architecture**

**React Application**

Notification Bell · Notification Panel

**WebSocket / SSE Connection**

Real-time event delivery

**Notification Service**

Event processing · Persistence · Delivery

**Backend Event Infrastructure**

Message broker · Database · Business services

## **4.3 WebSocket vs Server-Sent Events**

| WebSocket                                       | Server-Sent Events (SSE)          |
| ----------------------------------------------- | --------------------------------- |
| Two-way communication                           | Server-to-client communication    |
| Client and server send messages                 | Server sends events               |
| Suitable for interactive real-time applications | Suitable for notification streams |
| More connection management                      | Simpler browser API               |
| Uses WebSocket protocol                         | Uses HTTP streaming               |

**Which would you choose?**

- Choose SSE when the browser primarily receives notifications.
- Choose WebSocket when both browser and server need continuous, bidirectional communication.

For a notification center, SSE can be sufficient. For chat, collaborative editing, or interactive trading interfaces, WebSocket may be more suitable.

## **4.4 WebSocket implementation in React**

```js
import { useEffect, useState } from "react";

export function useNotifications(userId) {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (!userId) return;

    const socket = new WebSocket(
      "wss://example.com/notifications"
    );

    socket.onmessage = event => {
      const notification = JSON.parse(event.data);

      setNotifications(previous => [
        notification,
        ...previous
      ]);
    };

    socket.onerror = error => {
      console.error("Notification connection error", error);
    };

    return () => {
      socket.close();
    };
  }, [userId]);

  return notifications;
}
```

This is a basic connection example. A production implementation also needs authentication, reconnect handling, message validation, connection status, and duplicate-event protection.

## **4.5 Notification data structure**

```json
{
  "id": "notification-101",
  "type": "TRANSACTION_SUCCESS",
  "title": "Transaction successful",
  "message": "Your transaction was completed.",
  "createdAt": "2026-12-22T10:30:00Z",
  "isRead": false
}
```

The backend should persist notifications so that users can retrieve missed events after reconnecting.

### **Handling duplicate notifications**

Real-time systems can deliver duplicate events because of retries, reconnections, or message redelivery.

Use a stable notification ID and deduplicate before updating UI state.

```js
function addNotification(previous, incoming) {
  const exists = previous.some(
    item => item.id === incoming.id
  );

  if (exists) return previous;

  return [incoming, ...previous];
}
```

### **Handling reconnection**

A robust design should:

1. Detect connection loss.
2. Reconnect using exponential backoff.
3. Authenticate the new connection.
4. Fetch missed notifications from the backend.
5. Deduplicate incoming events.
6. Update connection status.

Example backoff:

```js
function getReconnectDelay(attempt) {
  const base = 1000;
  const max = 30000;

  return Math.min(base * 2 ** attempt, max);
}
```

Add random jitter in production to prevent many clients reconnecting simultaneously.

## **4.6 State management**

| State                         | Approach                         |
| ----------------------------- | -------------------------------- |
| Notification list             | Server state                     |
| Unread count                  | Derived or server-provided state |
| Connection status             | Local/shared client state        |
| Notification panel visibility | `useState`                       |
| Read/unread updates           | Server mutation                  |

### **Interview questions**

1. How do you implement real-time notifications in React?
2. What is the difference between WebSocket and SSE?
3. How do you handle duplicate messages?
4. How do you reconnect after a network failure?
5. How do you maintain notifications when the user refreshes?
6. How do you secure a WebSocket connection?

**Senior-level insight:** Do not treat the WebSocket connection as the notification database. The backend remains the source of truth; the real-time channel delivers updates, while an API retrieves persistent notification history.

