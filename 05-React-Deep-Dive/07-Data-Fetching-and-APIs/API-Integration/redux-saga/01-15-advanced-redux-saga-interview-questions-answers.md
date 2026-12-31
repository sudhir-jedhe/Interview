# **15 Advanced Redux Saga Interview Questions – Answers**

These questions are particularly relevant for a Senior React Developer interview. Below are practical explanations, real-world scenarios, and code examples.

## **1. How would you prevent duplicate API calls when multiple components dispatch the same Saga action?**

**Scenario:** Header, Profile, and Account Summary components all request the same customer details.

<details><summary>Show Answer</summary>


I would implement request deduplication using a combination of Redux state and Saga logic.

Before making an API request, check whether:

* Customer data is already available.
* A request for the same customer is already in progress.
* The cached data is still valid.

Example:

```javascript
import { call, put, select, takeEvery } from 'redux-saga/effects';

function* fetchCustomerSaga(action) {
  const customerId = action.payload;

  const customer = yield select(
    state => state.customers.byId[customerId]
  );

  const loading = yield select(
    state => state.customers.loadingById[customerId]
  );

  if (customer || loading) return;

  try {
    yield put({
      type: 'CUSTOMER_LOADING',
      payload: customerId,
    });

    const response = yield call(
      api.get,
      `/customers/${customerId}`
    );

    yield put({
      type: 'CUSTOMER_SUCCESS',
      payload: response.data,
    });
  } catch (error) {
    yield put({
      type: 'CUSTOMER_FAILURE',
      payload: {
        customerId,
        message: 'Unable to fetch customer',
      },
    });
  }
}
```

**Senior-level point:** The loading check and request registration must be coordinated carefully. A plain `takeEvery` worker can allow two workers to pass the loading check before either updates Redux state. For robust deduplication, use a centralized in-flight request registry or a keyed request coordinator.


</details>

## **2. How would you implement API request deduplication in Redux Saga?**

<details><summary>Show Answer</summary>


I would maintain an in-flight request registry using a `Map`, where the key identifies the API request.

```javascript
const inFlightRequests = new Map();

function* fetchCustomer(action) {
  const customerId = action.payload;

  if (inFlightRequests.has(customerId)) {
    return;
  }

  inFlightRequests.set(customerId, true);

  try {
    const response = yield call(
      api.get,
      `/customers/${customerId}`
    );

    yield put({
      type: 'CUSTOMER_SUCCESS',
      payload: response.data,
    });
  } catch (error) {
    yield put({
      type: 'CUSTOMER_FAILURE',
      payload: error.message,
    });
  } finally {
    inFlightRequests.delete(customerId);
  }
}
```

**Important:** This simple example prevents duplicate requests but does not let multiple consumers await the same result. A production implementation should coordinate subscribers or use a query cache such as RTK Query or TanStack Query.


</details>

## **3. What is the difference between **`fork`**, **`spawn`**, and **`call`**?**

| Effect  | Behaviour                                           | Use case                                   |
| ------- | --------------------------------------------------- | ------------------------------------------ |
| `call`  | Blocking; waits for the function or Saga to finish. | API requests and dependent operations.     |
| `fork`  | Non-blocking; creates a cancellable attached task.  | Background tasks managed by a parent Saga. |
| `spawn` | Non-blocking; creates a detached task.              | Independent background processes.          |

Example:

```javascript
import { call, fork, spawn } from 'redux-saga/effects';

function* workerSaga() {
  console.log('Worker started');
}

function* rootSaga() {
  // Waits until worker finishes
  yield call(workerSaga);

  // Starts worker without waiting
  yield fork(workerSaga);

  // Starts independent detached worker
  yield spawn(workerSaga);
}
```

**Interview tip:**

* `call` = wait.
* `fork` = start and manage.
* `spawn` = start independently.

A forked task's errors can propagate to its parent and its cancellation is linked to the parent task. A spawned task is detached from that parent lifecycle.

## **4. How would you implement parallel API calls using **`all`**?**

**Scenario:** A banking dashboard needs customer details, account balances, and transaction history.

These APIs are independent, so they can execute simultaneously.

```javascript
import { all, call, put } from 'redux-saga/effects';

function* fetchDashboard() {
  try {
    const [customer, accounts, transactions] = yield all([
      call(api.get, '/customer'),
      call(api.get, '/accounts'),
      call(api.get, '/transactions'),
    ]);

    yield put({
      type: 'DASHBOARD_SUCCESS',
      payload: {
        customer: customer.data,
        accounts: accounts.data,
        transactions: transactions.data,
      },
    });
  } catch (error) {
    yield put({
      type: 'DASHBOARD_FAILURE',
      payload: error.message,
    });
  }
}
```

**Benefits:**

* Reduces total waiting time.
* Executes independent API calls concurrently.
* Makes the code easier to maintain.

**Senior-level point:** If one request fails, the normal `all` effect rejects and cancels the other running Saga effects. If individual widgets should succeed or fail independently, catch errors inside each worker instead.

## **5. How would you implement dependent API calls using **`call`**?**

**Scenario:**

1. Fetch customer details.
2. Get the customer ID from the response.
3. Fetch the customer's accounts.
4. Fetch transactions for the selected account.

```javascript
function* fetchCustomerDetails() {
  try {
    const customerResponse = yield call(
      api.get,
      '/customer'
    );

    const customerId = customerResponse.data.id;

    const accountResponse = yield call(
      api.get,
      `/accounts/${customerId}`
    );

    const accountId = accountResponse.data[0].id;

    const transactionResponse = yield call(
      api.get,
      `/transactions/${accountId}`
    );

    yield put({
      type: 'CUSTOMER_DETAILS_SUCCESS',
      payload: {
        customer: customerResponse.data,
        accounts: accountResponse.data,
        transactions: transactionResponse.data,
      },
    });
  } catch (error) {
    yield put({
      type: 'CUSTOMER_DETAILS_FAILURE',
      payload: error.message,
    });
  }
}
```

**Key difference:**

* Parallel API calls: use `all`.
* Dependent API calls: use sequential `call`.

## **6. How would you handle pagination and infinite scrolling using Redux Saga?**

**Scenario:** A transaction history page loads 20 records initially and fetches more when the user scrolls.

```javascript
function* fetchTransactions(action) {
  const { page } = action.payload;

  try {
    const response = yield call(
      api.get,
      `/transactions?page=${page}&limit=20`
    );

    yield put({
      type: 'TRANSACTIONS_SUCCESS',
      payload: {
        items: response.data.items,
        page,
        hasMore: response.data.hasMore,
      },
    });
  } catch (error) {
    yield put({
      type: 'TRANSACTIONS_FAILURE',
      payload: error.message,
    });
  }
}
```

Reducer:

```javascript
const initialState = {
  items: [],
  page: 1,
  hasMore: true,
  loading: false,
};

function transactionReducer(state = initialState, action) {
  switch (action.type) {
    case 'TRANSACTIONS_REQUEST':
      return { ...state, loading: true };

    case 'TRANSACTIONS_SUCCESS':
      return {
        ...state,
        loading: false,
        items: [...state.items, ...action.payload.items],
        page: action.payload.page,
        hasMore: action.payload.hasMore,
      };

    case 'TRANSACTIONS_FAILURE':
      return { ...state, loading: false };

    default:
      return state;
  }
}
```

**Important considerations:**

* Prevent duplicate page requests.
* Track the current page.
* Stop requesting when `hasMore` is false.
* Avoid appending the same records twice.
* Consider virtual scrolling for large lists.

## **7. How would you implement optimistic updates with rollback?**

**Scenario:** A user updates their profile name. Instead of waiting for the API, update the UI immediately.

If the API fails, restore the previous value.

```javascript
function* updateProfileSaga(action) {
  const { userId, newName } = action.payload;

  const previousProfile = yield select(
    state => state.profile.data
  );

  try {
    yield put({
      type: 'PROFILE_OPTIMISTIC_UPDATE',
      payload: { name: newName },
    });

    yield call(
      api.put,
      `/profile/${userId}`,
      { name: newName }
    );

    yield put({
      type: 'PROFILE_UPDATE_SUCCESS',
    });
  } catch (error) {
    yield put({
      type: 'PROFILE_ROLLBACK',
      payload: previousProfile,
    });
  }
}
```

**Interview explanation:**

Optimistic updates improve perceived performance because the UI responds immediately. Rollback restores the previous state if the server rejects the update.

**Production consideration:** For concurrent updates, use mutation IDs or version numbers. Blindly restoring an old snapshot can overwrite a newer successful update.

## **8. How would you prevent an older API response from overwriting newer Redux state?**

**Scenario:**

A user searches for:

* `John`
* `John Smith`
* `John Smith Banking`

The first request completes last and overwrites the latest search results.

**Solution:** Use `takeLatest` and cancellation.

```javascript
import { takeLatest, call, put } from 'redux-saga/effects';

function* searchCustomerSaga(action) {
  try {
    const response = yield call(
      api.get,
      `/customers?q=${encodeURIComponent(action.payload)}`
    );

    yield put({
      type: 'SEARCH_SUCCESS',
      payload: response.data,
    });
  } catch (error) {
    yield put({
      type: 'SEARCH_FAILURE',
      payload: error.message,
    });
  }
}

function* rootSaga() {
  yield takeLatest(
    'SEARCH_REQUEST',
    searchCustomerSaga
  );
}
```

For stronger protection, use a request ID:

```javascript
case 'SEARCH_SUCCESS':
  if (action.meta.requestId !== state.currentRequestId) {
    return state;
  }

  return {
    ...state,
    results: action.payload,
  };
```

**Important:** `takeLatest` cancels the previous Saga task. Connect Saga cancellation to an `AbortController` to cancel the actual HTTP request too.

## **9. How would you implement polling with Saga and stop it when the user navigates away?**

**Scenario:** A banking dashboard checks transaction status every five seconds.

```javascript
import {
  call,
  put,
  delay,
  take,
  fork,
  cancel,
} from 'redux-saga/effects';

function* pollTransactions() {
  try {
    while (true) {
      const response = yield call(
        api.get,
        '/transactions/status'
      );

      yield put({
        type: 'TRANSACTION_STATUS_SUCCESS',
        payload: response.data,
      });

      yield delay(5000);
    }
  } finally {
    console.log('Polling stopped');
  }
}

function* watchPolling() {
  while (true) {
    yield take('START_POLLING');

    const task = yield fork(pollTransactions);

    yield take('STOP_POLLING');

    yield cancel(task);
  }
}
```

**Benefits:**

* Avoids unnecessary background requests.
* Prevents polling after leaving the page.
* Gives control over starting and stopping polling.

For production, also consider request cancellation, polling failures, exponential backoff, and preventing multiple polling tasks from starting.

## **10. How would you handle WebSocket connections using Redux Saga?**

**Scenario:** A trading dashboard receives live stock prices.

Redux Saga can manage the WebSocket lifecycle.

```javascript
import {
  eventChannel,
} from 'redux-saga';

import {
  call,
  put,
  take,
  fork,
  cancel,
} from 'redux-saga/effects';

function createSocketChannel(socket) {
  return eventChannel(emit => {
    socket.onmessage = event => {
      emit(JSON.parse(event.data));
    };

    socket.onerror = error => {
      emit({ type: 'SOCKET_ERROR', error: true });
    };

    return () => socket.close();
  });
}

function* watchSocket() {
  const socket = new WebSocket(
    'wss://example.com/prices'
  );

  const channel = yield call(
    createSocketChannel,
    socket
  );

  try {
    while (true) {
      const message = yield take(channel);

      yield put({
        type: 'PRICE_UPDATE',
        payload: message,
      });
    }
  } finally {
    channel.close();
  }
}
```

**Interview points:**

* `eventChannel` connects external event sources to Redux Saga.
* Saga listens to incoming messages.
* `put` updates Redux state.
* Channel cleanup closes the connection.

Production implementations should also handle reconnection, heartbeat/ping-pong, authentication expiry, and subscription cleanup.

## **11. What happens if a Saga worker throws an uncaught exception?**

<details><summary>Show Answer</summary>


If a worker throws an error and does not catch it:

* The current Saga task fails.
* With an attached `fork`, the error can propagate to the parent Saga and cancel its attached tasks.
* With `spawn`, the task is detached from the parent.
* An uncaught error in the root Saga can terminate the root task.

**Solution:** Use `try/catch` inside workers and implement a root-level supervisor for critical long-running tasks.

```javascript
function* safeWorker() {
  try {
    yield call(api.get, '/users');
  } catch (error) {
    yield put({
      type: 'API_FAILURE',
      payload: {
        message: 'Something went wrong',
      },
    });
  }
}
```


</details>

## **12. How would you test a Saga without making actual API requests?**

<details><summary>Show Answer</summary>


Use generator step testing or integration testing with mocked HTTP requests.

Example using Jest:

```javascript
import { call, put } from 'redux-saga/effects';
import { api } from './api';

function* fetchUsersSaga() {
  try {
    const response = yield call(api.get, '/users');

    yield put({
      type: 'FETCH_USERS_SUCCESS',
      payload: response.data,
    });
  } catch (error) {
    yield put({
      type: 'FETCH_USERS_FAILURE',
      payload: error.message,
    });
  }
}

test('fetchUsersSaga calls API', () => {
  const generator = fetchUsersSaga();

  expect(generator.next().value).toEqual(
    call(api.get, '/users')
  );

  const mockResponse = {
    data: [{ id: 1, name: 'John' }],
  };

  expect(
    generator.next(mockResponse).value
  ).toEqual(
    put({
      type: 'FETCH_USERS_SUCCESS',
      payload: mockResponse.data,
    })
  );

  expect(generator.next().done).toBe(true);
});
```

Other testing tools:

* Jest
* React Testing Library
* MSW (Mock Service Worker)
* `runSaga` for executing Saga tasks in tests

**Senior-level point:** Generator tests verify the effects yielded by the Saga. Integration tests with MSW verify the complete behavior without depending on a real backend.


</details>

## **13. How would you coordinate token refresh across multiple browser tabs?**

**Scenario:** A user opens the banking application in three tabs. The access token expires, and all three tabs receive a 401 response.

**Problem:** All tabs might independently call the refresh API.

<details><summary>Show Solution</summary>


1. Use a shared refresh coordination mechanism.
2. Use `BroadcastChannel` to communicate authentication status between tabs.
3. Use Web Locks or another cross-tab locking mechanism where supported.
4. Allow only one tab to refresh at a time.
5. Notify other tabs when refresh succeeds or fails.
6. Retry their pending requests after successful refresh.

Example communication:

```javascript
const authChannel = new BroadcastChannel('auth');

authChannel.postMessage({
  type: 'TOKEN_REFRESHED',
});

authChannel.onmessage = event => {
  if (event.data.type === 'TOKEN_REFRESHED') {
    console.log('Another tab refreshed authentication');
  }
};
```

**Security point:** Avoid broadcasting access tokens unnecessarily. With an HttpOnly cookie-based session, tabs can coordinate refresh completion without exposing tokens to JavaScript messages. Server-side refresh-token rotation and reuse detection are also important.


</details>

## **14. How would you prevent duplicate payment submissions?**

**Scenario:** A customer clicks the Pay button multiple times because the API response is slow.

<details><summary>Show Solution</summary>


Use frontend button disabling, Saga concurrency control, and backend idempotency.

React:

```javascript
<button
  disabled={loading}
  onClick={() => dispatch({
    type: 'PAYMENT_REQUEST',
    payload: paymentData,
  })}
>
  {loading ? 'Processing...' : 'Pay Now'}
</button>
```

Saga:

```javascript
import { takeLeading, call, put } from 'redux-saga/effects';

function* paymentSaga(action) {
  try {
    const response = yield call(
      api.post,
      '/payments',
      action.payload
    );

    yield put({
      type: 'PAYMENT_SUCCESS',
      payload: response.data,
    });
  } catch (error) {
    yield put({
      type: 'PAYMENT_FAILURE',
      payload: error.message,
    });
  }
}

function* rootSaga() {
  yield takeLeading('PAYMENT_REQUEST', paymentSaga);
}
```

**Most important:** Frontend protection alone is not enough. The backend must support idempotency keys so duplicate submissions cannot create duplicate payments.

```javascript
api.post('/payments', paymentData, {
  headers: {
    'Idempotency-Key': paymentRequestId,
  },
});
```

Use the same key when retrying the same logical payment. Do not generate a new key for every retry.


</details>

## **15. When would you choose Redux Toolkit Query or TanStack Query instead of Redux Saga?**

<details><summary>Show Answer</summary>


I would choose based on the application's requirements.

| Requirement                           | Recommended tool           |
| ------------------------------------- | -------------------------- |
| API fetching and caching              | RTK Query / TanStack Query |
| Server-state synchronization          | RTK Query / TanStack Query |
| Cache invalidation                    | RTK Query / TanStack Query |
| Complex background workflows          | Redux Saga                 |
| WebSocket orchestration               | Redux Saga                 |
| Complex multi-step business processes | Redux Saga                 |
| API retries and request lifecycle     | RTK Query / TanStack Query |
| Global client-side state              | Redux Toolkit              |

**My senior-level approach:**

* Use Redux Toolkit for global client-side state.
* Use RTK Query or TanStack Query for server state.
* Use Redux Saga when the application needs complex side-effect orchestration, such as multi-step banking workflows, WebSocket coordination, or long-running background processes.

Redux Saga is not automatically the best choice for every API integration. For standard CRUD applications, RTK Query or TanStack Query often requires less boilerplate.


</details>

## **5. Important topics to revise before the interview**

**Redux Saga effects**

`call`, `put`, `take`, `takeEvery`, `takeLatest`, `takeLeading`, `fork`, `spawn`, `cancel`, `select`, `all`, `race`, `delay`, `cancelled`, `retry`, `eventChannel`.

**Real-world architecture**

* Request deduplication
* API cancellation
* Token refresh queues
* Error normalization
* Optimistic updates
* Pagination
* Polling
* WebSocket integration
* Idempotency
* Cross-tab authentication

  **Testing and performance**
* Jest
* React Testing Library
* MSW
* Redux DevTools
* Memoized selectors
* Race-condition handling

**My recommendation:** For a senior React interview, don't just memorize Saga effects. Be ready to explain why you would choose `takeLatest` instead of `takeEvery`, how you cancel the underlying HTTP request, and when you would avoid Redux Saga altogether.

## **Senior React Interview – Solution**

I would solve this using **Redux Saga request deduplication + centralized Redux state + customer ID-based caching**.

Instead of allowing every component to make an independent API call, I would maintain customer information in one Redux store and let all components read from that shared state.

### **1. Prevent duplicate API calls**

I would use a centralized Saga worker with an in-flight request registry.

The registry tracks which customer IDs are currently being fetched.

* If the customer data is already available, don't call the API again.
* If a request for the same customer ID is already in progress, don't start another request.
* Otherwise, make the API call.

### **2. Redux state structure**

I would maintain customer data by ID.

```javascript
const initialState = {
  customers: {
    byId: {},
    loadingById: {},
    errorById: {},
  },
};
```

This makes it easy to cache multiple customers independently.

### **3. Redux Saga implementation**

```javascript
import { call, put, select, takeEvery } from 'redux-saga/effects';
import { api } from './api';

const inFlightRequests = new Map();

function* fetchCustomerSaga(action) {
  const customerId = action.payload;

  // Check whether customer data already exists
  const customer = yield select(
    state => state.customers.byId[customerId]
  );

  if (customer) return;

  // Prevent duplicate requests
  if (inFlightRequests.has(customerId)) return;

  inFlightRequests.set(customerId, true);

  try {
    yield put({
      type: 'CUSTOMER_LOADING',
      payload: customerId,
    });

    const response = yield call(
      api.get,
      `/customers/${customerId}`
    );

    yield put({
      type: 'CUSTOMER_SUCCESS',
      payload: {
        customerId,
        data: response.data,
      },
    });

  } catch (error) {
    yield put({
      type: 'CUSTOMER_FAILURE',
      payload: {
        customerId,
        message: error.response?.data?.message ||
          'Unable to fetch customer details',
      },
    });

  } finally {
    inFlightRequests.delete(customerId);
  }
}

export function* customerSaga() {
  yield takeEvery(
    'FETCH_CUSTOMER_REQUEST',
    fetchCustomerSaga
  );
}
```

**Important senior-level correction:** This example demonstrates the concept, but a simple `Map` that skips duplicate requests does not make the second component wait for the first request. In a production implementation, I would use a centralized request coordinator or a cache such as RTK Query so all consumers can share the same in-flight result. Also, the in-flight registration must be atomic with respect to other Saga workers; avoid relying on a Redux loading update alone.

### **4. Reducer implementation**

```javascript
const initialState = {
  byId: {},
  loadingById: {},
  errorById: {},
};

function customerReducer(state = initialState, action) {
  switch (action.type) {
    case 'CUSTOMER_LOADING':
      return {
        ...state,
        loadingById: {
          ...state.loadingById,
          [action.payload]: true,
        },
        errorById: {
          ...state.errorById,
          [action.payload]: null,
        },
      };

    case 'CUSTOMER_SUCCESS': {
      const { customerId, data } = action.payload;

      return {
        ...state,
        byId: {
          ...state.byId,
          [customerId]: data,
        },
        loadingById: {
          ...state.loadingById,
          [customerId]: false,
        },
      };
    }

    case 'CUSTOMER_FAILURE': {
      const { customerId, message } = action.payload;

      return {
        ...state,
        loadingById: {
          ...state.loadingById,
          [customerId]: false,
        },
        errorById: {
          ...state.errorById,
          [customerId]: message,
        },
      };
    }

    default:
      return state;
  }
}
```

### **5. Share API response across components**

All three components read from the same Redux store.

**Header component**

```javascript
const customer = useSelector(
  state => state.customers.byId[customerId]
);
```

**Profile component**

```javascript
const customer = useSelector(
  state => state.customers.byId[customerId]
);
```

**Account Summary component**

```javascript
const customer = useSelector(
  state => state.customers.byId[customerId]
);
```

Each component dispatches the same request action, but the shared cache and request coordinator prevent unnecessary API calls.

### **6. Handle loading and error states**

```javascript
const loading = useSelector(
  state => state.customers.loadingById[customerId]
);

const error = useSelector(
  state => state.customers.errorById[customerId]
);
```

Rendering:

```javascript
if (loading) return <p>Loading customer...</p>;

if (error) return <p>{error}</p>;

if (!customer) return null;

return <h2>{customer.name}</h2>;
```

In a real dashboard, I would also consider keeping previously fetched customer data visible while refreshing it.

### **7. What if customer ID changes?**

Suppose the user switches from customer ID `101` to `102`.

I would dispatch the request with the new ID.

```javascript
useEffect(() => {
  dispatch({
    type: 'FETCH_CUSTOMER_REQUEST',
    payload: customerId,
  });
}, [customerId, dispatch]);
```

The Saga checks the cache for customer `102`.

* If cached, use existing data.
* If already loading, share the in-flight request.
* Otherwise, make a new API request.

Because data is stored by customer ID, the response for customer `101` cannot overwrite customer `102`'s record.

## **8. Ideal senior-level interview conclusion**

A strong way to explain the solution in an interview:

> I would avoid making API calls independently from each component. Instead, I would centralize API orchestration using Redux Saga and maintain customer information in a normalized Redux store using customer ID as the key.
>
> I would implement request deduplication using an in-flight request registry, cache successful responses, and maintain loading and error states per customer ID.
>
> All components would subscribe to the same Redux state using `useSelector`, so they receive the same customer data without making duplicate requests.
>
> If the customer ID changes, I would check the cache for the new ID and fetch only if the data is not already available.
>
> For production, I would also consider RTK Query because it provides request deduplication, caching, subscriptions, and cache invalidation out of the box.

## **9. Follow-up interview question**

Advanced scenario

Suppose three components dispatch `FETCH_CUSTOMER_REQUEST` for customer ID `101`.

Your Saga uses `takeEvery`, and the first request is still running.

**How would you ensure that all three components receive the result of the same API request instead of simply ignoring the second and third actions?**

This is the key difference between **preventing duplicate requests** and **sharing an in-flight request**.

The best solution is to implement **in-flight request deduplication with a shared Promise registry**.

Instead of ignoring the second and third requests, all three components should use the result of the same API request.

## **1. Approach**

Maintain a JavaScript `Map` where:

* Key = Customer ID.
* Value = Promise representing the ongoing API request.

When three components request customer `101`:

1. First request creates an API Promise and stores it in the Map.
2. Second request finds the existing Promise and waits for it.
3. Third request also finds the same Promise and waits for it.
4. When the API responds, all three Saga workers receive the same result.
5. Remove the Promise from the Map after completion.

## **2. Implementation using Redux Saga + Axios**

**customerService.js**

```javascript
import { api } from './api';

const inFlightRequests = new Map();

export function fetchCustomer(customerId) {
  // Return existing Promise if request is already running
  if (inFlightRequests.has(customerId)) {
    return inFlightRequests.get(customerId);
  }

  // Create a new API request
  const request = api
    .get(`/customers/${customerId}`)
    .then(response => response.data)
    .finally(() => {
      inFlightRequests.delete(customerId);
    });

  // Store Promise
  inFlightRequests.set(customerId, request);

  return request;
}
```

**customerSaga.js**

```javascript
import { call, put, takeEvery } from 'redux-saga/effects';
import { fetchCustomer } from './customerService';

function* handleFetchCustomer(action) {
  const customerId = action.payload;

  try {
    const customer = yield call(
      fetchCustomer,
      customerId
    );

    yield put({
      type: 'CUSTOMER_SUCCESS',
      payload: {
        customerId,
        data: customer,
      },
    });

  } catch (error) {
    yield put({
      type: 'CUSTOMER_FAILURE',
      payload: {
        customerId,
        message: error.message,
      },
    });
  }
}

export function* customerSaga() {
  yield takeEvery(
    'FETCH_CUSTOMER_REQUEST',
    handleFetchCustomer
  );
}
```

## **3. How does it work?**

**Three components request customer 101**

**Header**

Request 101

**Profile**

Request 101

**Account**

Request 101

**Shared Promise Registry**

Map.get(101)

One API request

**Axios GET /customers/101**

Backend called once

**Header**

Same result

**Profile**

Same result

**Account**

Same result

## **4. Important senior-level considerations**

* **Promise cleanup:** Use `finally()` so failed requests are also removed from the registry.
* **Caching:** Store successful responses in Redux so future requests don't need another API call.
* **Errors:** All waiting workers receive the same rejection and can dispatch failure actions.
* **Request identity:** Include relevant parameters in the registry key, not just customer ID, if filters or permissions change the response.
* **Cancellation:** One component unmounting should not cancel the shared request while other components still need it. Shared requests require subscriber-aware cancellation.
* **Freshness:** Add a cache expiration or invalidation strategy so outdated customer data isn't reused indefinitely.

**One important distinction:** This implementation shares the HTTP Promise, but each Saga worker still dispatches its own success action. In a refined design, I would centralize the success/failure dispatch in the request coordinator or use a shared cache to avoid redundant Redux actions.

## **5. Next senior-level interview question**

**Scenario:**

Three components share the same customer API request. The Profile component unmounts while the API is still running, but Header and Account Summary are still mounted.

**How would you implement cancellation so that the API request is aborted only when all three components have stopped needing the data?**

This tests shared-request lifecycle management, reference counting, and `AbortController` integration with Redux Saga.

Scenario:

Three components share the same customer API request. The Profile component unmounts while the API is still running, but Header and Account Summary are still mounted.

How would you implement cancellation so that the API request is aborted only when all three components have stopped needing the data?

This tests shared-request lifecycle management, reference counting, and AbortController integration with Redux Saga.

I would implement **shared request deduplication + a single retry sequence + reference counting + AbortController**.

The most important design decision is that retries must belong to the shared API request, not to individual components.

If three components share one request, they must also share one retry sequence.

## **1. Expected behaviour**

Suppose three components request customer `101`, and the API returns HTTP 503.

**Shared customer request: 101**

**Header**

Subscriber

**Profile**

Subscriber

**Account**

Subscriber

**One shared request manager**

3 subscribers · 1 retry sequence

**Exponential backoff**

Attempt 1 → 503

Wait 1s → Attempt 2

Wait 2s → Attempt 3

Wait 4s → Attempt 4

**One final result**

Delivered to all remaining subscribers

## **2. Implement a shared request manager**

I would maintain a `Map` containing:

* Customer ID.
* Shared Promise.
* AbortController.
* Subscriber count.
* Request lifecycle.

The retry sequence runs inside the shared request, not inside each Saga worker.

**customerService.js**

```javascript
import { api } from './api';

const requests = new Map();

const MAX_RETRIES = 3;
const BASE_DELAY = 1000;

function isRetryable(error) {
  const status = error.response?.status;

  return (
    !error.response || 
    [408, 429, 500, 502, 503, 504].includes(status)
  );
}

function sleep(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new Error('Request cancelled'));
      return;
    }

    const timer = setTimeout(() => {
      cleanup();
      resolve();
    }, ms);

    function onAbort() {
      clearTimeout(timer);
      cleanup();
      reject(new Error('Request cancelled'));
    }

    function cleanup() {
      signal.removeEventListener('abort', onAbort);
    }

    signal.addEventListener('abort', onAbort, {
      once: true,
    });
  });
}

async function fetchWithRetry(customerId, signal) {
  for (let attempt = 0; ; attempt++) {
    if (signal.aborted) {
      throw new Error('Request cancelled');
    }

    try {
      const response = await api.get(
        `/customers/${customerId}`,
        { signal }
      );

      return response.data;

    } catch (error) {
      if (
        signal.aborted ||
        attempt >= MAX_RETRIES ||
        !isRetryable(error)
      ) {
        throw error;
      }

      const backoff = BASE_DELAY * 2 ** attempt;

      // Add jitter to avoid synchronized retries.
      const jitter = Math.random() * 300;

      await sleep(backoff + jitter, signal);
    }
  }
}

export function acquireCustomer(customerId) {
  let entry = requests.get(customerId);

  if (!entry) {
    const controller = new AbortController();

    entry = {
      controller,
      subscribers: 0,
      promise: null,
    };

    requests.set(customerId, entry);

    entry.promise = fetchWithRetry(
      customerId,
      controller.signal
    ).finally(() => {
      if (requests.get(customerId) === entry) {
        requests.delete(customerId);
      }
    });
  }

  entry.subscribers++;

  let released = false;

  return {
    promise: entry.promise,

    release() {
      if (released) return;
      released = true;

      entry.subscribers--;

      if (
        entry.subscribers === 0 &&
        requests.get(customerId) === entry
      ) {
        // Abort current API request or backoff delay.
        entry.controller.abort();
      }
    },
  };
}
```

### **How exponential backoff works**

Example with 1-second base delay, excluding jitter.

| Attempt | Result        | Delay before next attempt |
| ------- | ------------- | ------------------------- |
| 1       | 503           | 1 second                  |
| 2       | 503           | 2 seconds                 |
| 3       | 503           | 4 seconds                 |
| 4       | Final failure | Stop                      |

This means one initial request and up to three retries.

Note that `429` may include a `Retry-After` header. In production, I would respect that server-provided delay instead of blindly applying exponential backoff.

## **3. Connect the shared request to Redux Saga**

Each Saga worker subscribes to the shared Promise.

```javascript
import {
  call,
  put,
  cancelled,
} from 'redux-saga/effects';

import { acquireCustomer } from './customerService';

function* fetchCustomerWorker(action) {
  const customerId = action.payload.customerId;

  const subscription = yield call(
    acquireCustomer,
    customerId
  );

  try {
    yield put({
      type: 'CUSTOMER_LOADING',
      payload: customerId,
    });

    const customer = yield call(
      () => subscription.promise
    );

    yield put({
      type: 'CUSTOMER_SUCCESS',
      payload: {
        customerId,
        data: customer,
      },
    });

  } catch (error) {
    if (!subscription.controllerAborted) {
      yield put({
        type: 'CUSTOMER_FAILURE',
        payload: {
          customerId,
          message: error.message,
        },
      });
    }
  } finally {
    subscription.release();
  }
}
```

The important lifecycle is:

* Three Saga workers acquire the same Promise.
* All three wait for the same result.
* Each worker releases its subscription when finished or cancelled.
* Only the last release aborts the shared request.

The example above illustrates the Saga integration; the `controllerAborted` property would need to be exposed by the service if used. A more reliable implementation uses a dedicated cancellation error type or checks the shared signal.

## **4. Cancel a subscription when a component unmounts**

Each component should have a unique subscription ID.

```javascript
useEffect(() => {
  const subscriptionId = crypto.randomUUID();

  dispatch({
    type: 'FETCH_CUSTOMER_REQUEST',
    payload: {
      customerId,
      subscriptionId,
    },
  });

  return () => {
    dispatch({
      type: 'CANCEL_CUSTOMER_SUBSCRIPTION',
      payload: { subscriptionId },
    });
  };
}, [customerId, dispatch]);
```

The Saga watcher maintains a map of running tasks by subscription ID and cancels the matching worker when it receives `CANCEL_CUSTOMER_SUBSCRIPTION`.

Conceptually:

```javascript
const subscriptionTasks = new Map();

// On request:
const task = yield fork(fetchCustomerWorker, action);
subscriptionTasks.set(subscriptionId, task);

// On unsubscribe:
const task = subscriptionTasks.get(subscriptionId);

if (task) {
  yield cancel(task);
  subscriptionTasks.delete(subscriptionId);
}
```

The worker's `finally` block releases its shared subscription.

**Important:** This watcher is illustrative; production code should also remove completed tasks from the registry and handle cancellation actions arriving before task registration.

## **5. How each requirement is satisfied**

| Requirement                   | Solution                                                               |
| ----------------------------- | ---------------------------------------------------------------------- |
| One retry sequence            | Retry logic lives in the shared request Promise.                       |
| All components receive result | All Saga workers await the same Promise.                               |
| Retry only retryable errors   | Check HTTP status and network errors.                                  |
| Stop when all unsubscribe     | Reference count reaches zero, then abort.                              |
| Don't abort prematurely       | Each worker releases only its own subscription.                        |
| Avoid stale registry entries  | Remove completed entries only if they still refer to the same request. |

## **6. Additional senior-level considerations**

For a real banking application, I would also implement:

1. **Request timeout:** Prevent requests from retrying indefinitely.
2. **Retry jitter:** Avoid multiple clients retrying at exactly the same time.
3. **Retry-After:** Respect server instructions for HTTP 429 and 503 when provided.
4. **Authentication:** Do not retry indefinitely on 401 or 403.
5. **Idempotency:** Be especially careful with retrying payment mutations; GET requests are generally safer to retry.
6. **Observability:** Log retry count, HTTP status, request ID, and final outcome.
7. **Cache invalidation:** Refresh customer data after profile or account updates.

## **7. Ideal interview answer**

> I would implement a centralized shared request manager using a Map keyed by customer ID.
>
> The first component creates the API request and starts the retry sequence. The other components subscribe to the same Promise, so they don't create additional requests or retry loops.
>
> I would implement exponential backoff with jitter, retrying only transient errors such as network failures, 502, 503, and 504, with a maximum retry count.
>
> Each component would have a unique subscription ID. When a component unmounts, its Saga task is cancelled and its subscription is released.
>
> I would maintain a reference count and abort the Axios request using AbortController only when the count reaches zero.
>
> This ensures one shared retry sequence, one API request at a time, and proper cancellation when no component needs the data.

## **8. Next interview question**

**Scenario: Customer switches accounts during retries**

Customer `101` is being fetched. The API returns 503, and the Saga waits for the next retry.

Before the retry happens, the user switches to customer `102`.

**How would you ensure that:**

1. The old customer `101` request is cancelled if nobody needs it anymore.
2. Customer `102` starts fetching immediately.
3. A late response for customer `101` cannot overwrite customer `102`'s data.
4. The shared request for customer `101` continues if another component still needs it?

This tests request isolation, cancellation, reference counting, and stale-response protection.

Scenario: Customer switches accounts during retries

Customer 101 is being fetched. The API returns 503, and the Saga waits for the next retry.

Before the retry happens, the user switches to customer 102.

How would you ensure that:

1. The old customer 101 request is cancelled if nobody needs it anymore.
2. Customer 102 starts fetching immediately.
3. A late response for customer 101 cannot overwrite customer 102's data.
4. The shared request for customer 101 continues if another component still needs it?
This tests request isolation, cancellation, reference counting, and stale-response protection.

I would implement a **centralized request scheduler** between Redux Saga and Axios.

Instead of allowing every customer card to call Axios directly, all requests go through the scheduler. The scheduler controls concurrency, priority, deduplication, and cancellation.

The architecture would look like this:

**100 Customer Cards**

Dispatch FETCH_CUSTOMER_REQUEST

**Redux Saga Request Coordinator**

Deduplication · Subscription tracking

**Priority Queue**

Visible cards

High priority

Off-screen cards

Normal priority

**Concurrency limiter**

