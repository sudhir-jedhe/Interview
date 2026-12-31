# **9. How do you handle scaling a Node.js app horizontally?**

### **Scenario**

Suppose your Node.js application initially runs on one server and handles 1,000 requests per second.

As users increase, one server cannot handle the traffic efficiently.

Horizontal scaling means adding more application instances rather than only increasing the resources of one server.

### **Architecture**

**Incoming requests**

**Load Balancer**

**Node Instance 1**

Docker container

**Node Instance 2**

Docker container

**Node Instance 3**

Docker container

**Redis**

**Database**

### **Implementation approaches**

**1. Node.js Cluster**

Uses multiple Node.js processes on a single machine to utilize multiple CPU cores.

**2. Docker containers**

Package the Node.js application into independently deployable instances.

**3. Kubernetes**

Deploy multiple replicas and automatically manage scheduling, health checks and scaling.

Example:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: node-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: node-api
  template:
    metadata:
      labels:
        app: node-api
    spec:
      containers:
        - name: node-api
          image: node-api:latest
          ports:
            - containerPort: 3000
```

This declares three replicas. A production deployment would also configure resource requests and limits, readiness and liveness probes, rolling updates and image versioning.

### **Important: Why should the application be stateless?**

Imagine a user logs in through Node Instance 1.

If session information is stored only in Instance 1's memory, the next request might reach Instance 2, which does not know about that session.

Solution:

- Use Redis or a shared session store.
- Use properly validated access tokens where appropriate.
- Store shared business data in a database.
- Avoid depending on local process memory for shared state.

### **Senior-level considerations**

- Configure health checks and readiness probes.
- Use graceful shutdown and connection draining.
- Configure autoscaling based on meaningful metrics.
- Keep application instances stateless.
- Use database connection pooling carefully across replicas.
- Make scheduled tasks and background jobs safe to run across multiple instances.
- Use distributed coordination only where required.

**Interview answer:**

I would scale a Node.js application horizontally by deploying multiple stateless instances behind a load balancer. Each instance would handle requests independently, while shared state such as sessions and cache data would be stored in Redis or a database.

I would use Docker and Kubernetes for container deployment and orchestration, configure health checks and autoscaling, and implement graceful shutdown. I would also monitor database connection usage and ensure that background jobs are not accidentally executed multiple times by different instances.

