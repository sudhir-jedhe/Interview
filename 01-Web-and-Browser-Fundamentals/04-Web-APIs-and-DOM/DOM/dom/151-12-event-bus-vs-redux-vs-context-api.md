# 12. Event Bus vs Redux vs Context API

| Criteria                     | DOM Custom Event Bus | Redux                                   | Context API            |
| ---------------------------- | -------------------- | --------------------------------------- | ---------------------- |
| Best for                     | Cross-MFE events     | Shared application state                | React tree state       |
| Coupling                     | Low                  | Medium/High                             | Medium                 |
| Framework-agnostic           | Yes                  | Mostly JS, but store integration needed | No, React-specific     |
| Persistent state             | No                   | Yes                                     | Yes, within React tree |
| Debugging                    | Limited              | Strong with DevTools                    | Limited                |
| Replay/history               | No                   | Yes, with tooling                       | No                     |
| Setup cost                   | Low                  | Medium                                  | Low                    |
| Use across React/Angular/Vue | Good                 | Possible but needs architecture         | Poor                   |
| Good for transient events    | Excellent            | Overkill                                | Not ideal              |

---

