# **Quick revision sheet**

| Question                    | Best answer                                                      |
| --------------------------- | ---------------------------------------------------------------- |
| Incompatible React versions | Common version or runtime isolation                              |
| Secure authentication       | Central auth + BFF + HttpOnly session                            |
| Remote entry unavailable    | Retry + Error Boundary + fallback                                |
| Shared React Query cache    | Same QueryClient instance and compatible package                 |
| Memory leaks                | Cleanup listeners, sockets, timers and subscriptions             |
| Banking security isolation  | Module Federation for integration, iframe for stronger isolation |
| Canary deployment           | Versioned remotes + gradual rollout + manifest rollback          |

## **Test yourself: Senior architect follow-up**

**Senior React knowledge check**

0/4 answered

**1. Two microfrontends use the same React Query package but create separate QueryClient instances. Will they share cached data?**

Yes, because the package is shared

No, because the cache belongs to each QueryClient instance

Yes, if query keys are identical

Only when React.memo is used

**2. A remote entry fails to load. Which mechanism alone is insufficient to handle every remote loading failure?**

Error Boundary

Dynamic import error handling

Retry mechanism

Fallback UI

**3. Which credential should generally never be exposed to individual microfrontends?**

Customer display name

Permission list

Refresh token

Customer ID

**4. What is the main benefit of a stable canary assignment?**

Every refresh selects a random version

The same user consistently receives the assigned release

It removes the need for monitoring

It prevents API errors

Submit answers
