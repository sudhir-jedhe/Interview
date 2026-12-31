# **5. React rendering decision table**

| Reason                           | Can component render again?                       |
| -------------------------------- | ------------------------------------------------- |
| Its state changes                | Yes                                               |
| Its parent renders               | Normally yes                                      |
| Its props change                 | Yes                                               |
| Its consumed context changes     | Yes                                               |
| External store snapshot changes  | Yes                                               |
| `React.memo` props are unchanged | Can skip parent-driven rendering                  |
| State update uses the same value | React can bail out                                |
| Unrelated sibling state changes  | Not necessarily, depending on component structure |

Remember:

**A component rendering again does not necessarily mean the DOM is updated.**

React may calculate the next output and determine that there are no host changes to commit.

