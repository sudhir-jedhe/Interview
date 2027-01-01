# TypeScript Configuration

Implementing type-safe error handling with `Error.cause` in TypeScript requires aligning your `tsconfig.json` compiler options, normalizing `unknown` caught values, and structuring generic error classes so domain metadata and nested causes remain strongly typed.

### 1. TypeScript Configuration

Ensure your `tsconfig.json` includes `"ES2022"` (or newer) in `lib` or `target` so TypeScript natively types `Error.cause` and `ErrorOptions`.

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM"],
    "strict": true,
    "useUnknownInCatchVariables": true
  }
}

```

### 2. Type-Safe `AppError` Base Class

Because `Error.cause` is typed as `unknown` by default in ES2022, you can use a generic parameter `TCause = unknown` on your base `AppError` class. This preserves strict type safety when a specific layer knows the exact type of its underlying cause.

```typescript
export interface AppErrorOptions<TCause = unknown> extends ErrorOptions {
  cause?: TCause;
  code?: string;
  statusCode?: number;
  isOperational?: boolean;
  context?: Record<string, unknown>;
}

export class AppError<TCause = unknown> extends Error {
  public override readonly cause?: TCause;
  public readonly code: string;
  public readonly statusCode: number;
  public readonly isOperational: boolean;
  public readonly context?: Record<string, unknown>;

  constructor(message: string, options: AppErrorOptions<TCause> = {}) {
    super(message, { cause: options.cause });

    this.name = new.target.name;
    this.cause = options.cause;
    this.code = options.code ?? 'INTERNAL_ERROR';
    this.statusCode = options.statusCode ?? 500;
    this.isOperational = options.isOperational ?? true;
    this.context = options.context;

    // Restore prototype chain (critical when targeting older ES versions)
    Object.setPrototypeOf(this, new.target.prototype);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, new.target);
    }
  }
}

```

### 3. Domain-Specific Error Subclasses

Extend `AppError` to lock in default HTTP status codes, error codes, and typed context objects.

```typescript
export class ValidationError extends AppError {
  public readonly fieldErrors: Record<string, string[]>;

  constructor(
    message: string,
    fieldErrors: Record<string, string[]>,
    options: Omit<AppErrorOptions, 'code' | 'statusCode'> = {}
  ) {
    super(message, {
      ...options,
      code: 'VALIDATION_ERROR',
      statusCode: 400,
    });
    this.fieldErrors = fieldErrors;
  }
}

export class ExternalServiceError<TCause = unknown> extends AppError<TCause> {
  public readonly serviceName: string;

  constructor(
    serviceName: string,
    message: string,
    options: Omit<AppErrorOptions<TCause>, 'code' | 'statusCode'> = {}
  ) {
    super(message, {
      ...options,
      code: 'EXTERNAL_SERVICE_ERROR',
      statusCode: 502,
      context: { serviceName, ...options.context },
    });
    this.serviceName = serviceName;
  }
}

```

### 4. Type-Safe Error Utilities

In TypeScript with `useUnknownInCatchVariables: true`, every `catch (err)` block types `err` as `unknown`. Use type guards and normalizers to safely wrap and inspect `cause` chains without resorting to `any` or unsafe type assertions.

#### Normalizing `unknown` to `Error`

```typescript
/**
 * Ensures any thrown value (string, object, primitive, or Error)
 * is safely normalized into an Error instance before wrapping.
 */
export function ensureError(value: unknown): Error {
  if (value instanceof Error) {
    return value;
  }

  let stringified = '[Unable to stringify thrown value]';
  try {
    stringified = typeof value === 'string' ? value : JSON.stringify(value);
  } catch {
    // Fallback for circular references
    stringified = String(value);
  }

  return new Error(`Non-Error thrown: ${stringified}`);
}

```

#### Searching the `cause` Chain with Type Predicates

When catching a high-level error, you often need to check if a specific error type (like a database timeout or `ValidationError`) exists anywhere down the causal chain.

```typescript
type ErrorConstructor<T extends Error> = abstract new (...args: any[]) => T;

/**
 * Traverses the Error.cause chain and returns the first instance matching
 * the target Error class, preserving full TypeScript type inference.
 */
export function findCauseByType<T extends Error>(
  error: unknown,
  errorClass: ErrorConstructor<T>
): T | undefined {
  const seen = new Set<unknown>();
  let current: unknown = error;

  while (current && !seen.has(current)) {
    if (current instanceof errorClass) {
      return current;
    }

    seen.add(current);
    current = current instanceof Error ? current.cause : undefined;
  }

  return undefined;
}

```

### 5. Putting It Together in Practice

```typescript
interface PaymentGatewayResponse {
  declineCode: string;
  transactionId: string;
}

async function chargeCustomer(amount: number): Promise<void> {
  try {
    // Simulate a low-level SDK failure
    throw { declineCode: 'INSUFFICIENT_FUNDS', transactionId: 'tx_991' };
  } catch (rawErr) {
    // Normalize unknown catch variable, or pass typed cause directly
    throw new ExternalServiceError<PaymentGatewayResponse>(
      'Stripe',
      `Failed to charge $${amount}`,
      { cause: rawErr as PaymentGatewayResponse }
    );
  }
}

async function checkout() {
  try {
    await chargeCustomer(49.99);
  } catch (err) {
    // Safely inspect the chain without manual casting
    const serviceErr = findCauseByType(err, ExternalServiceError);

    if (serviceErr) {
      console.error(`Service ${serviceErr.serviceName} failed:`, serviceErr.cause);
    } else {
      const normalized = ensureError(err);
      console.error('Unexpected failure:', normalized.message);
    }
  }
}

```

monad alternative to try/catch" query="Show how to implement a type-safe Result

Instead of relying on untyped `throw` and `try/catch` blocks for expected domain failures, the `Result<T, E>` (or `Either`) pattern treats errors as explicit return values. Combining `Result<T, E>` for predictable business logic with `Error.cause` for unexpected system boundaries gives you end-to-end compile-time safety without losing stack traces.

### 1. Core `Result<T, E>` Type and Constructors

Define a discriminated union using a `ok` boolean literal so TypeScript narrows `value` and `error` automatically.

```typescript
export type Result<T, E = Error> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: E };

export const ok = <T>(value: T): Result<T, never> => ({
  ok: true,
  value,
});

export const err = <E>(error: E): Result<never, E> => ({
  ok: false,
  error,
});

```

### 2. Bridging `try/catch` Boundaries with `Error.cause`

External libraries (`fetch`, Prisma, Stripe, `JSON.parse`) still throw exceptions. Wrap those boundaries in a helper that captures the thrown exception inside `cause` and converts it into a typed `Result`.

```typescript
import { AppError, ensureError } from './errors'; // From previous step

/**
 * Wraps an async throwing operation into a Result, preserving the
 * original exception in Error.cause.
 */
export async function tryCatchAsync<T, E extends Error = AppError>(
  fn: () => Promise<T>,
  mapError: (cause: Error) => E
): Promise<Result<T, E>> {
  try {
    const value = await fn();
    return ok(value);
  } catch (rawError) {
    const normalizedCause = ensureError(rawError);
    return err(mapError(normalizedCause));
  }
}

/**
 * Synchronous version for operations like JSON.parse or schema validation.
 */
export function tryCatchSync<T, E extends Error = AppError>(
  fn: () => T,
  mapError: (cause: Error) => E
): Result<T, E> {
  try {
    return ok(fn());
  } catch (rawError) {
    const normalizedCause = ensureError(rawError);
    return err(mapError(normalizedCause));
  }
}

```

### 3. Composing `Result` Chains Cleanly

To avoid nested `if (!res.ok)` pyramids, add lightweight combinators (`map`, `flatMap`, `mapErr`) that propagate failures and enrich `cause` chains across service layers.

```typescript
export function map<T, U, E>(
  result: Result<T, E>,
  fn: (value: T) => U
): Result<U, E> {
  return result.ok ? ok(fn(result.value)) : result;
}

export function flatMap<T, U, E1, E2>(
  result: Result<T, E1>,
  fn: (value: T) => Result<U, E2>
): Result<U, E1 | E2> {
  return result.ok ? fn(result.value) : result;
}

/**
 * Transforms an error at a layer boundary while preserving the original
 * error as the new Error.cause.
 */
export function wrapErr<T, EIn extends Error, EOut extends Error>(
  result: Result<T, EIn>,
  wrapFn: (cause: EIn) => EOut
): Result<T, EOut> {
  return result.ok ? result : err(wrapFn(result.error));
}

```

### 4. End-to-End Application Example

Here is how a repository, service, and HTTP controller interact using discriminated union errors—forcing the caller to handle every specific failure case at compile time.

```typescript
// 1. Define explicit domain errors
class UserNotFoundError extends AppError {
  constructor(userId: string) {
    super(`User ${userId} not found`, { code: 'USER_NOT_FOUND', statusCode: 404 });
  }
}

class BillingChargeError extends AppError<Error> {
  constructor(message: string, cause: Error) {
    super(message, { code: 'BILLING_FAILED', statusCode: 502, cause });
  }
}

type SubscriptionError = UserNotFoundError | BillingChargeError;

// 2. Repository layer converts thrown DB errors into Result
async function findUserById(id: string): Promise<Result<{ id: string; stripeId: string }, UserNotFoundError>> {
  const dbRes = await tryCatchAsync(
    () => db.users.findUnique({ where: { id } }),
    (cause) => new AppError('Database query failed', { cause })
  );

  if (!dbRes.ok || !dbRes.value) {
    return err(new UserNotFoundError(id));
  }

  return ok(dbRes.value);
}

// 3. Service layer composes Results and wraps external SDK failures with { cause }
async function renewSubscription(userId: string, amount: number): Promise<Result<{ receiptId: string }, SubscriptionError>> {
  const userRes = await findUserById(userId);
  if (!userRes.ok) {
    return userRes; // Type-safe early return (UserNotFoundError)
  }

  return tryCatchAsync(
    () => stripe.charges.create({ customer: userRes.value.stripeId, amount }),
    (cause) => new BillingChargeError(`Failed to charge user ${userId}`, cause)
  );
}

// 4. Controller layer handles exhaustive error cases cleanly
async function handleRenewalRequest(req: Request, res: Response) {
  const result = await renewSubscription(req.body.userId, 2900);

  if (!result.ok) {
    // result.error is strictly typed as UserNotFoundError | BillingChargeError
    logger.error({ err: result.error, cause: result.error.cause }, result.error.message);
    return res.status(result.error.statusCode).json({
      code: result.error.code,
      message: result.error.message,
    });
  }

  return res.status(200).json({ receiptId: result.value.receiptId });
}

```

### When to Use `Result<T, E>` vs. `throw` + `Error.cause`

* **Use `Result<T, E>**` for **expected domain outcomes** (validation failures, missing records, insufficient balance, permission denials) where the caller must branch on the failure type.
* **Use `throw` + `Error.cause**` for **unrecoverable/unexpected bugs** (corrupted state, missing environment variables, programming errors) that should bubble straight up to your global error boundary.

Chaining sequential async operations with plain `Result<T, E>` objects quickly creates boilerplate (`const a = await step1(); if (!a.ok) return a;`). Wrapping a `Promise<Result<T, E>>` inside a chainable `ResultAsync<T, E>` class lets you compose synchronous and asynchronous steps linearly while accumulating union error types and preserving `Error.cause` at each layer.

### 1. The `ResultAsync<T, E>` Wrapper Class

By implementing `PromiseLike<Result<T, E>>`, an instance of `ResultAsync` can be `await`ed directly at the end of a pipeline just like a native `Promise`, while exposing `.map()`, `.andThen()` (flatMap), and `.mapErr()` methods in between.

```typescript
import { Result, ok, err } from './result';
import { AppError, ensureError } from './errors';

export class ResultAsync<T, E extends Error = AppError> implements PromiseLike<Result<T, E>> {
  private constructor(private readonly promise: Promise<Result<T, E>>) {}

  // --- Constructors ---

  static ok<T>(value: T): ResultAsync<T, never> {
    return new ResultAsync(Promise.resolve(ok(value)));
  }

  static err<E extends Error>(error: E): ResultAsync<never, E> {
    return new ResultAsync(Promise.resolve(err(error)));
  }

  static fromPromise<T, E extends Error = AppError>(
    promise: Promise<T>,
    mapError: (cause: Error) => E
  ): ResultAsync<T, E> {
    const wrapped = promise.then(
      (value) => ok(value),
      (rawErr) => err(mapError(ensureError(rawErr)))
    );
    return new ResultAsync(wrapped);
  }

  static fromResult<T, E extends Error>(result: Result<T, E>): ResultAsync<T, E> {
    return new ResultAsync(Promise.resolve(result));
  }

  // --- Transformations & Chaining ---

  /**
   * Transforms the success value synchronously. Skips execution on error.
   */
  map<U>(fn: (value: T) => U | Promise<U>): ResultAsync<U, E> {
    const next = this.promise.then(async (res) =>
      res.ok ? ok(await fn(res.value)) : res
    );
    return new ResultAsync(next);
  }

  /**
   * Chains another operation that returns either a Result or ResultAsync.
   * Automatically merges error types into a union (E | E2).
   */
  andThen<U, E2 extends Error>(
    fn: (value: T) => Result<U, E2> | ResultAsync<U, E2> | Promise<Result<U, E2>>
  ): ResultAsync<U, E | E2> {
    const next = this.promise.then(async (res): Promise<Result<U, E | E2>> => {
      if (!res.ok) return res;
      return await fn(res.value);
    });
    return new ResultAsync(next);
  }

  /**
   * Wraps or transforms an error at a layer boundary, keeping the original
   * error attached via Error.cause.
   */
  mapErr<E2 extends Error>(fn: (cause: E) => E2): ResultAsync<T, E2> {
    const next = this.promise.then((res) =>
      res.ok ? res : err(fn(res.error))
    );
    return new ResultAsync(next);
  }

  /**
   * Runs a side effect (e.g., logging or metrics) without altering the Result.
   */
  tap(fn: (value: T) => void | Promise<void>): ResultAsync<T, E> {
    const next = this.promise.then(async (res) => {
      if (res.ok) await fn(res.value);
      return res;
    });
    return new ResultAsync(next);
  }

  // --- Terminal Methods ---

  /**
   * Exhaustively handles both success and failure branches into a single value.
   */
  async match<U>(handlers: { ok: (value: T) => U; err: (error: E) => U }): Promise<U> {
    const res = await this.promise;
    return res.ok ? handlers.ok(res.value) : handlers.err(res.error);
  }

  /**
   * Implements PromiseLike so `await resultAsync` resolves directly to Result<T, E>.
   */
  then<TResult1 = Result<T, E>, TResult2 = never>(
    onfulfilled?: ((value: Result<T, E>) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null
  ): PromiseLike<TResult1 | TResult2> {
    return this.promise.then(onfulfilled, onrejected);
  }
}

```

### 2. Multi-Step Pipeline Example with `Error.cause`

Notice how every step in `processOrderPipeline` reads top-to-bottom without a single `try/catch` or `if (!res.ok)` check, yet TypeScript infers the exact union of every possible failure (`OrderValidationError | InventoryError | PaymentError`).

```typescript
// Domain errors with Error.cause support
class OrderValidationError extends AppError {
  constructor(message: string) {
    super(message, { code: 'INVALID_ORDER', statusCode: 400 });
  }
}

class InventoryError extends AppError<Error> {
  constructor(itemId: string, cause: Error) {
    super(`Failed to reserve inventory for ${itemId}`, { code: 'INVENTORY_LOCK_FAILED', statusCode: 409, cause });
  }
}

class PaymentError extends AppError<Error> {
  constructor(orderId: string, cause: Error) {
    super(`Payment declined for order ${orderId}`, { code: 'PAYMENT_FAILED', statusCode: 402, cause });
  }
}

// Individual steps return Result or ResultAsync
function validateOrder(input: { orderId: string; itemId: string; amount: number }) {
  return input.amount > 0
    ? ok(input)
    : err(new OrderValidationError('Order amount must be positive'));
}

function reserveInventory(order: { orderId: string; itemId: string; amount: number }) {
  return ResultAsync.fromPromise(
    inventoryService.lock(order.itemId),
    (cause) => new InventoryError(order.itemId, cause) // Preserves low-level DB/Redis cause
  ).map((reservation) => ({ ...order, reservationId: reservation.id }));
}

function chargePayment(ctx: { orderId: string; reservationId: string; amount: number }) {
  return ResultAsync.fromPromise(
    stripe.charges.create({ amount: ctx.amount }),
    (cause) => new PaymentError(ctx.orderId, cause) // Preserves Stripe SDK cause
  ).map((charge) => ({ ...ctx, receiptId: charge.id }));
}

// Clean linear composition
export function processOrderPipeline(input: { orderId: string; itemId: string; amount: number }) {
  return ResultAsync.fromResult(validateOrder(input))
    .andThen(reserveInventory)
    .andThen(chargePayment)
    .tap((receipt) => analytics.track('order_completed', receipt))
    .mapErr(
      (cause) =>
        new AppError(`Order pipeline failed for ${input.orderId}`, {
          code: cause.code,
          statusCode: cause.statusCode,
          cause, // Wraps the specific step error while retaining its underlying SDK cause
        })
    );
}

```

### 3. Consuming the Pipeline at the HTTP Boundary

Using `.match()` eliminates conditional branching in your route handler while giving you full access to the causal chain for logging:

```typescript
async function orderController(req: Request, res: Response) {
  return processOrderPipeline(req.body).match({
    ok: (receipt) => res.status(200).json({ receiptId: receipt.receiptId }),
    err: (error) => {
      // `error` is AppError, `error.cause` is OrderValidationError | InventoryError | PaymentError,
      // and `error.cause.cause` is the raw DB/Stripe Error!
      logger.error({ err: error }, error.message);
      return res.status(error.statusCode).json({
        code: error.code,
        message: error.message,
      });
    },
  });
}

```

### 4. Handling Concurrent Operations (`ResultAsync.all`)

For independent async calls (such as fetching a user profile and feature flags in parallel), add a static `.all()` helper that short-circuits on the first failure:

```typescript
static all<T extends readonly ResultAsync<unknown, Error>[]>(
  results: [...T]
): ResultAsync<
  { -readonly [K in keyof T]: T[K] extends ResultAsync<infer V, Error> ? V : never },
  T[number] extends ResultAsync<unknown, infer E> ? E : never
> {
  const combined = Promise.all(results).then((resolved) => {
    const values: unknown[] = [];
    for (const r of resolved) {
      if (!r.ok) return r;
      values.push(r.value);
    }
    return ok(values);
  });

  return new ResultAsync(combined as Promise<Result<any, any>>);
}

```
