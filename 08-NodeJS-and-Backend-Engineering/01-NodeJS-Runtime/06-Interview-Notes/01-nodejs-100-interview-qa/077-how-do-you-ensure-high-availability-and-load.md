# How do you ensure high availability and load balancing for a Node.js service?

### 77. How do you ensure high availability and load balancing for a Node.js service?

* Deploy multiple instances across distinct availability zones.
* Place a reverse proxy / layer 7 load balancer (NGINX, AWS ALB) in front to handle SSL termination, health checking, and traffic distribution.
* Use container orchestrators (Kubernetes) with liveness and readiness probes to replace unhealthy pods automatically.

---

