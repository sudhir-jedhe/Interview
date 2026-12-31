# HTTP/2

Introduces:

```text
Multiplexing
```

Single connection:

```text
Connection
 ├─ Req1
 ├─ Req2
 ├─ Req3
 ├─ Req4
 └─ Req5
```

Multiple requests can share the same connection concurrently.

---

## HTTP/1.1

```text
GET CSS
wait

GET JS
wait

GET Image
wait
```

---

## HTTP/2

```text
GET CSS
GET JS
GET Image

Parallel Streams
```

---

## Features of HTTP/2

### Multiplexing

Multiple requests on one connection.

### Header Compression

```text
Smaller headers
```

### Stream Prioritisation

```text
Important resources
first
```

### Server Push (historically supported)

```text
Send assets proactively
```

---

## Performance Impact

```text
HTTP/1.1

CSS
JS
Image
Fonts

Many connections
```

```text
HTTP/2

Single connection

Multiplexed streams
```

Better resource utilisation and reduced connection overhead.

---

