Since you've asked before for copyable Markdown, here's the response in raw Markdown format so you can paste it directly into your interview notes.

# Frontend System Design: Microsoft Teams / Chat Application Using R.A.D.I.O Framework

## Why Most Candidates Lose Points

When asked:

> "Design a chat app like Microsoft Teams"

Many candidates immediately jump into:

- Sidebar
- Chat window
- Message input
- Emojis
- Attachments

This is implementation-first thinking.

Senior engineers structure their discussion before drawing components.

A useful framework is:

```text
R → Requirements
A → Architecture
D → Data Model
I → API Contracts
O → Optimizations
```

---

# R — Requirements

Before designing anything, clarify requirements.

## Functional Requirements

### Core Messaging

- One-to-one chat
- Group chat
- Create channels
- Send messages
- Edit messages
- Delete messages

### Real-Time Features

- Instant message delivery
- Online/offline presence
- Typing indicators
- Read receipts

### Advanced Features

- File uploads
- Image previews
- Search messages
- Reactions (👍 ❤️ 🎉)
- Mentions (@user)

---

## Non-Functional Requirements

### Performance

- Message send < 200ms
- Infinite scroll
- Fast channel switching

### Scalability

- Millions of users
- Millions of channels
- Multiple concurrent connections

### Reliability

- No message loss
- Message ordering guarantee

### Security

- Authentication
- Authorization
- Encryption

### Accessibility

- WCAG compliance
- Keyboard navigation
- Screen reader support

---

# A — Architecture

## High-Level Architecture

```text
 ┌───────────────┐
 │ React Client  │
 └───────┬───────┘
         │
         │ HTTPS
         │
 ┌───────▼────────┐
 │ API Gateway    │
 └───────┬────────┘
         │
 ┌───────▼────────┐
 │ Chat Service   │
 └───────┬────────┘
         │
 ┌───────▼────────┐
 │ Database       │
 └────────────────┘

         ▲
         │
     WebSocket
         │
 ┌───────▼────────┐
 │ Realtime Hub   │
 └────────────────┘
```

---

## Real-Time Communication Options

