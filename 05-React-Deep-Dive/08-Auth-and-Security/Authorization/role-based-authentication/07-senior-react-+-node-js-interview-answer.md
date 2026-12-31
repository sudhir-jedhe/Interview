# **Senior React + Node.js Interview Answer**

The main problem is a **refresh-token rotation race condition**.

Both browser tabs share the same authentication session and refresh cookie. If both tabs attempt refresh simultaneously, one request may rotate the refresh token while the other request tries to use the old token.

If the backend treats the second request as malicious token reuse, it might revoke the entire session and force the user to log in again.

I would solve this using **three layers: frontend coordination, backend idempotency, and database atomicity.**

## **1. Understand the race condition**

**Browser Tab A**

Refresh request

**Browser Tab B**

Refresh request

**Backend receives both requests**

Both present refresh token R1.

**Tab A**

Success

R1 → R2

**Tab B**

Potential failure

R1 already rotated

The backend must distinguish a legitimate concurrent retry from actual refresh-token theft.

## **2. Frontend solution – Web Locks API**

Use the Web Locks API to ensure only one tab performs the refresh operation at a time.

```javascript
async function refreshAccessToken() {
  return navigator.locks.request(
    "auth-refresh-lock",
    async () => {
      // Check whether another tab already refreshed.
      if (authStore.getAccessToken()) {
        return authStore.getAccessToken();
      }

      const response = await api.post(
        "/auth/refresh",
        {},
        { withCredentials: true }
      );

      const newToken = response.data.accessToken;

      authStore.setAccessToken(newToken);

      return newToken;
    }
  );
}
```

**Important correction:** Checking only whether an access token exists is insufficient. It may still be expired. Maintain an expiry timestamp or token generation/version and verify that another tab has published a newer, valid token since the original request failed.

Also, don't store access tokens in localStorage just to share them between tabs. Each tab can obtain its own access token through the shared refresh cookie.

## **3. Cross-tab communication – BroadcastChannel**

After Tab A successfully refreshes the token, it can notify Tab B.

```javascript
const authChannel = new BroadcastChannel("auth-channel");

authChannel.postMessage({
  type: "TOKEN_REFRESHED",
  tokenVersion: 12,
});
```

Tab B listens:

```javascript
authChannel.onmessage = (event) => {
  if (event.data.type === "TOKEN_REFRESHED") {
    authStore.updateTokenVersion(
      event.data.tokenVersion
    );
  }
};
```

The receiving tab can retry its failed API request after obtaining a valid access token.

**Security rule:** Never broadcast refresh tokens or session cookies. Prefer broadcasting only a token version or notification. If the access token is shared through a message, understand that every same-origin script able to access that channel may receive it.

## **4. Backend solution – Atomic refresh-token rotation**

Frontend locking is helpful, but it is not sufficient.

Consider:

- Web Locks are unavailable in some browsers.
- A tab can crash during refresh.
- Requests can come from multiple devices.
- Network retries can duplicate requests.

Therefore, the backend must handle concurrency safely.

Use a session model:

```javascript
const SessionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  refreshTokenHash: {
    type: String,
    required: true,
  },

  tokenVersion: {
    type: Number,
    default: 1,
  },

  revokedAt: {
    type: Date,
    default: null,
  },

  expiresAt: {
    type: Date,
    required: true,
  },
});
```

### **Atomic rotation**

The backend should conditionally update the session only if the presented token hash is still current.

Conceptually:

```javascript
const session = await Session.findOneAndUpdate(
  {
    _id: sessionId,
    refreshTokenHash: oldTokenHash,
    revokedAt: null,
    expiresAt: { $gt: new Date() },
  },
  {
    $set: {
      refreshTokenHash: newTokenHash,
    },
    $inc: {
      tokenVersion: 1,
    },
  },
  {
    new: true,
  }
);
```

Only one request can successfully rotate the same old token.

However, this alone does not solve the second request. The second request needs a safe way to recover the result of the first rotation.

## **5. Backend solution – Idempotent refresh handling**

I would introduce a short-lived refresh-operation record.

For example:

| Field             | Purpose                      |
| ----------------- | ---------------------------- |
| sessionId         | Identify the session         |
| operationId       | Identify the refresh attempt |
| oldTokenHash      | Identify the previous token  |
| newTokenHash      | Identify the rotated token   |
| encryptedResponse | Recover the same response    |
| expiresAt         | Limit recovery window        |

The backend workflow:

1. Receive refresh request.
2. Validate the refresh token.
3. Check whether this refresh operation was already processed.
4. If processed, return the same rotation result within the permitted retry window.
5. Otherwise, atomically rotate the token and save the operation result.
6. Return the new access token and set the new refresh cookie.

The operation record and session rotation should be committed in the same MongoDB transaction.

**Important:** Don't store raw refresh tokens in the operation record. If a retry needs the original newly issued refresh token, store its encrypted response temporarily with strict access controls and a short expiry. An alternative is a carefully designed token-family grace protocol.

Also, bind retries to the session and operation identity. Do not treat every presentation of an old token as a legitimate retry.

## **6. Axios interceptor – Retry failed API requests**

The React application should coordinate refresh and retry requests.

```javascript
api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url?.includes("/auth/refresh")
    ) {
      originalRequest._retry = true;

      try {
        const token = await refreshAccessToken();

        originalRequest.headers.Authorization =
          `Bearer ${token}`;

        return api(originalRequest);
      } catch (refreshError) {
        authStore.clearAuth();

        window.location.href = "/login";

        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);
```

For a production implementation, also:

- Avoid retrying indefinitely.
- Exclude login and refresh endpoints.
- Don't automatically retry non-idempotent mutations unless they use an idempotency key.
- Handle refresh failure consistently across tabs.
- Ensure the refresh operation itself is never intercepted recursively.

## **7. Complete architecture**

**Tab A + Tab B**

Both receive 401

**Web Locks**

One tab performs refresh

**Backend atomic rotation**

Session update + idempotency record

**New access token + rotated refresh cookie**

**BroadcastChannel notification**

Other tab learns that authentication changed

Both tabs retry their API requests

## **8. Interview-ready conclusion**

I would implement Web Locks to coordinate refresh requests across tabs, BroadcastChannel to notify other tabs, and atomic refresh-token rotation with backend idempotency to handle duplicate requests safely.

The backend remains the source of truth. Frontend coordination improves efficiency, but security must never depend on browser locking.

## **Next senior-level challenge**

**Scenario: Refresh token theft detection**

A legitimate user logs in from their laptop. The refresh token is stolen by an attacker.

1. The legitimate user refreshes and receives a new token.
2. The attacker later presents the old refresh token.
3. The backend detects that the token has already been rotated.
4. The legitimate user is still actively using the application.

**Question:** How would you detect token reuse, revoke the compromised session safely, and avoid unnecessarily logging the user out from their other devices?

This tests refresh-token families, reuse detection, session revocation, device-level sessions and security auditing.

