# **5. Comparison: Memoize vs Debounce vs Throttle vs Once**

| Feature        | Memoize                | Debounce        | Throttle        | Once                |
| -------------- | ---------------------- | --------------- | --------------- | ------------------- |
| Main purpose   | Cache result           | Delay execution | Limit frequency | Execute once        |
| Uses closure   | Yes                    | Yes             | Yes             | Yes                 |
| Uses timer     | No                     | Yes             | Yes             | No                  |
| Repeated calls | Reuse result           | Reset timer     | Limit calls     | Return first result |
| Common use     | Expensive calculations | Search input    | Scroll/resize   | Initialization      |

## **Real-world React use cases**

| Scenario                               | Best technique            |
| -------------------------------------- | ------------------------- |
| Search input API                       | Debounce                  |
| Window scroll handler                  | Throttle                  |
| Expensive calculations                 | Memoize                   |
| One-time initialization                | Once                      |
| Prevent duplicate concurrent API calls | Async memoize / onceAsync |

