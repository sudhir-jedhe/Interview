# **4. Real-world senior interview scenarios**

These are the scenarios I would practise.

| Scenario                             | What interviewer expects         |
| ------------------------------------ | -------------------------------- |
| Accounts remote is down              | Failure isolation                |
| Shell v1 loads Accounts v2           | Contract compatibility           |
| React versions differ                | Shared dependency strategy       |
| User logs out while remote is active | Central session handling         |
| Payments needs selected account      | Cross-MFE communication          |
| Remote deployment breaks production  | Rollback strategy                |
| Browser caches old remote entry      | Cache/version strategy           |
| Payments API returns 401             | Central authentication recovery  |
| One remote takes 15 seconds to load  | Timeout and performance strategy |
| Remote loads but component crashes   | Error Boundary                   |

## **5. Test your understanding**

**Senior architecture quiz**

0/6 answered

**1. What is the primary purpose of remoteEntry.js?**

It contains the entire remote application's source code

It provides the remote container interface for initialization and exposed module loading

It stores authentication tokens

It manages React Router

**2. What does singleton: true do?**

Makes the application a singleton page

Requests one shared instance of a dependency in the federation scope

Prevents remote deployments

Shares Redux state automatically

**3. Who should own top-level banking routes?**

Every remote independently

The Shell

The backend database

The CDN

**4. Payments needs an account selected in Accounts. Which approach is best?**

Import the Accounts internal Redux store

Read another remote's localStorage directly

Use a documented Shell-owned state contract or URL state

Duplicate the entire Accounts application

**5. What is the safest way to deploy a new remote version?**

Overwrite every existing JavaScript file

Delete the previous remote version immediately

Publish immutable assets, validate compatibility, then switch the approved manifest

Rebuild all remotes for every change

**6. Does React Suspense automatically handle a failed remote network request?**

Yes, always

No, use error handling and a remote-loading recovery strategy

Only in production

Only when Redux is used

Submit answers

