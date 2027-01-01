# How do you handle inter-service communication in a microservices architecture?

### 63. How do you handle inter-service communication in a microservices architecture?

* **Synchronous:** gRPC (high-throughput, schema-enforced Protobufs) or REST over HTTPS.
* **Asynchronous (Event-Driven):** Event buses / Message Brokers (Apache Kafka, RabbitMQ, AWS SQS/SNS) to decouple producers and consumers and provide resilience against transient outages.

---

