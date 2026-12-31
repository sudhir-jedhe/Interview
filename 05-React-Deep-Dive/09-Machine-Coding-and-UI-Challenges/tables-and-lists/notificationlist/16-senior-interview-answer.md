# Senior Interview Answer

> I would build the notifications list as a reusable component with separate NotificationItem and NotificationList layers. State would store notifications and unread counts, while actions would support mark-as-read, delete, and mark-all-read. For production use, I would add WebSocket-based real-time updates, pagination or virtualisation for large feeds, and accessibility support with proper ARIA roles.
