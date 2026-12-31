# Caching

Redis Caching & Cache Invalidation — 3 Senior Developer Scenarios
These questions test whether you understand cache consistency, invalidation strategies, and when caching actually improves system performance. 11. Users receive outdated data after updates while Redis is enabled. What might be causing it?
Cache consistency issue
Understand the problem
Imagine a user updates their profile.

- Database contains the new name: Sudhir Kumar.
- Redis still contains the old name: Sudhir.
- API reads Redis and returns outdated information.
  This is called a stale cache problem.
  Step 1: Identify common causes
  Cause Explanation
  Missing invalidation Cache wasn't deleted after an update
  Incorrect TTL Cached data lives too long
  Race condition Concurrent requests overwrite newer values
  Multiple cache keys One key is updated, another remains stale
  Event delay Cache update event hasn't been processed
  Multiple Redis instances Different cache nodes contain different values
  Step 2: Understand the incorrect implementation
  async function updateUser(userId, data) {
  await db.user.update({
  where: { id: userId },
  data
  });

  // Redis cache was not invalidated
  }

The database is updated, but Redis still holds the previous value.
Step 3: Fix using cache invalidation
async function updateUser(userId, data) {
const updatedUser = await db.user.update({
where: { id: userId },
data
});

await redis.del(`user:${userId}`);

return updatedUser;
}

Now the next request retrieves fresh data from the database and repopulates Redis.
Step 4: Understand the race condition
Consider this scenario:

1. Request A reads old data from the database.
2. Request B updates the database.
3. Request B deletes the Redis key.
4. Request A writes its old database result into Redis.
   Redis now contains stale data again.

This is a cache-aside race condition.

Possible solutions include:

- Versioned cache keys.
- Cache generation/version counters.
- Coordinated cache updates.
- Short TTLs as an additional safeguard.
- Preventing old in-flight reads from overwriting newer cache entries.
  Interview answer:

"I would first check whether cache invalidation happens after database updates. Then I would investigate TTL configuration, multiple cache keys, asynchronous invalidation events and concurrent read/write race conditions. I would also verify whether the application is reading from the primary database or a lagging read replica." 12. How would you design an effective cache invalidation strategy?
Answer: Choose the invalidation strategy based on the data's freshness requirements and update frequency.

There are several approaches.
Strategy 1: Cache-aside pattern
prepflix.co.in

This is one of the most common caching patterns.

Read:
async function getUser(userId) {
const key = `user:${userId}`;

const cached = await redis.get(key);

if (cached) {
return JSON.parse(cached);
}

const user = await db.user.findUnique({
where: { id: userId }
});

if (!user) return null;

await redis.set(
key,
JSON.stringify(user),
{ EX: 300 }
);

return user;
}

Write:
async function updateUser(userId, data) {
const user = await db.user.update({
where: { id: userId },
data
});

await redis.del(`user:${userId}`);

return user;
}

Advantages:

- Simple to implement.
- Database remains the source of truth.
- Cache is populated only when needed.
  Disadvantages:
- Potential stale-data race conditions.
- Cache misses increase database traffic.
  Strategy 2: TTL-based expiration
  Set an expiration time for cached data.
  await redis.set(
  "products:featured",
  JSON.stringify(products),
  { EX: 300 }
  );

Here, the cache expires after five minutes.
Data Example TTL
User profile 5 minutes
Product catalog 10 minutes
Dashboard summary 1 minute
Static configuration Longer, depending on requirements
These are illustrative values, not universal recommendations.

TTL alone does not guarantee immediate consistency after an update.
Strategy 3: Write-through caching
Update the database and cache as part of the write workflow.
async function updateUser(userId, data) {
const user = await db.user.update({
where: { id: userId },
data
});

await redis.set(
`user:${userId}`,
JSON.stringify(user),
{ EX: 300 }
);

return user;
}

Advantage: Cache is refreshed immediately after a successful database update.

Disadvantage: Database and Redis are separate systems. A Redis failure after the database commits can leave stale cache data.
Strategy 4: Event-driven invalidation
Useful in microservices architectures.
User Service
|
Update Database
|
Publish UserUpdated event
|
Message Broker
|
Cache Invalidation Consumer
|
Delete Redis key

Possible technologies:

- AWS SNS/SQS
- Kafka
- RabbitMQ
  A reliable implementation should use a transactional outbox so a committed database update cannot silently lose its corresponding event.

Consumers should be idempotent and tolerate duplicate or delayed events.
Strategy 5: Version-based cache keys
Instead of repeatedly overwriting the same key, include a version.
const key = `user:${userId}:v${version}`;

After an update, increment the version.

Older cache entries become unreachable through the current version.

This can help avoid stale-write races, but requires reliable version management and eventual cleanup of old keys.
Comparison
Strategy Best suited for
Cache-aside General application caching
TTL Data with acceptable bounded staleness
Write-through Frequently read and updated data
Event-driven Distributed services
Versioned keys Data requiring stronger cache version control
Senior-level recommendation
For a typical Node.js application, I would start with cache-aside and TTL.

For distributed applications with multiple services, I would consider event-driven invalidation using a transactional outbox.

For data requiring strict correctness, such as financial balances, I would not depend on Redis as the source of truth. 13. When is caching not the right solution?
Caching is not always beneficial.

The important question is:

Does caching reduce the overall cost without violating data freshness or correctness requirements?
Scenario 1: Frequently changing data
Imagine a live account balance.

If the balance changes frequently, Redis may return outdated information.

For critical financial operations, use the database as the authoritative source and perform appropriate transactional reads and writes.
Scenario 2: Rarely requested data
Imagine a report requested once every six months.

Caching it may waste memory without providing meaningful benefits.
Scenario 3: Highly personalized data
Imagine a dashboard with user-specific information:
const key = "dashboard";

This is dangerous because multiple users could receive the same cached response.

Instead, the key must include the relevant user and authorization scope:
const key = `dashboard:${userId}`;

For sensitive data, also consider tenant boundaries, permission changes and whether caching is appropriate at all.
Scenario 4: Small datasets
If a database query takes 2ms and Redis lookup plus serialization takes 5ms, caching may actually make the request slower.
Scenario 5: Strict consistency requirements
Examples:

- Financial transactions.
- Inventory reservation.
- Payment status.
- Account balances.
- Permission changes.
  These require carefully defined consistency guarantees. A stale cache must not be allowed to authorize an incorrect business operation.
  Scenario 6: Cache stampede risk
  Imagine a popular cache key expires while thousands of users request it simultaneously.
  Redis cache expires
  |
  10,000 requests
  |
  Cache miss for all
  |
  10,000 DB queries
  |
  Database overloaded

Possible solutions:

- Request coalescing.
- Distributed locks where appropriate.
- TTL jitter.
- Stale-while-revalidate.
- Controlled background refresh.
- Database concurrency limits.
  Decision table
  Situation Cache?
  Frequently read product catalog Yes
  Static configuration Yes
  Frequently read dashboard summaries Usually
  Live financial balance Avoid stale cache
  Rarely accessed records Usually unnecessary
  Highly personalized data Careful key design
  Permission checks Strict invalidation required

1.  Senior-level practical architecture
    Consider a wealth-management dashboard with customer profiles, portfolio summaries and transactions.
    React Dashboard

Node.js API

Redis

Cached profiles and summaries

Database

Authoritative data

Outbox / Event Consumer

Reliable cache invalidation events

My caching decisions:
Data Strategy
Customer profile Cache-aside + invalidation
Portfolio summary Short TTL + event invalidation
Transaction history Paginated queries; selective caching
Account balance Authoritative database reads
Static configuration Longer TTL + versioning 15. Interview practice — Test yourself
5 interview questions
4/5 hints viewed

1. Redis contains an old value even after the database update succeeds. What would you inspect?
   Hide answerInvalidation logic, key consistency, TTL, asynchronous event delivery and concurrent read/write races.

2. Two services update the same customer's cached profile. How would you prevent stale overwrites?
   Hide answerUse reliable versioning, coordinated writes and idempotent invalidation events.

3. Redis goes down. Should your application stop working?
   Hide answerFor noncritical cached data, use a controlled database fallback, timeouts and concurrency protection. Preserve correctness for critical operations.

4. A cache key expires and 5,000 requests arrive simultaneously. What can happen?
   Hide answerA cache stampede can overwhelm the database. Use request coalescing, TTL jitter and controlled refresh.

5. Would you cache an authorization decision for 30 minutes?
   Reveal answer

Key senior-level takeaway: Redis is a performance optimization, not the source of truth. A good caching design must address freshness, consistency, failure handling, concurrency and invalidation—not just cache hit ratio.
