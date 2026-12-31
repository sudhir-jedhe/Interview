# **15. Important architecture decisions – interview discussion**

These are the questions an interviewer may ask after you explain the implementation.

| Interview question                     | Expected senior-level answer                                      |
| -------------------------------------- | ----------------------------------------------------------------- |
| Why use Module Federation?             | Runtime composition and independent deployment                    |
| Why use Shell?                         | Centralized layout, authentication and top-level routing          |
| Can remotes work independently?        | Yes, with standalone entry points and their own development setup |
| How do remotes communicate?            | Props, shared contracts, events or URL state                      |
| Should every remote have Redux?        | Only when its complexity requires it                              |
| How do you share React?                | Module Federation singleton dependencies                          |
| What if a remote fails?                | Isolate with boundaries and loading fallbacks                     |
| How do you deploy independently?       | Separate pipelines and versioned assets                           |
| How do you avoid version conflicts?    | Compatibility contracts and tested version combinations           |
| Is Module Federation secure isolation? | No, it is runtime composition                                     |

