# **4. How do you handle background jobs in Node.js?**

### **Scenario**

Suppose a banking application generates monthly account statements for 500,000 customers.

Generating all PDF statements inside the HTTP request would consume resources and cause slow responses or timeouts.

Instead, move the work into background jobs.

### **Architecture**

**React application**

**Node.js API**

**Job Queue**

BullMQ + Redis / RabbitMQ / SQS

**PDF Worker**

**Email Worker**

**Cloud Storage / Email Provider**

### **Job processing flow**

1. User requests a statement.
2. API creates a job and returns a job ID.
3. Job is stored in the queue.
4. A background worker picks up the job.
5. Worker generates the PDF.
6. PDF is uploaded to cloud storage.
7. User receives a notification.
8. Job status is updated to completed or failed.

### **Example using BullMQ**

Install:

```bash
npm install bullmq ioredis
```

**Producer – add a job**

```javascript
const { Queue } = require("bullmq");

const connection = {
  host: "localhost",
  port: 6379
};

const statementQueue = new Queue(
  "statement-generation",
  { connection }
);

async function requestStatement(userId, month) {
  const job = await statementQueue.add(
    "generate-statement",
    { userId, month },
    {
      attempts: 3,
      backoff: {
        type: "exponential",
        delay: 2000
      },
      removeOnComplete: 1000
    }
  );

  return job.id;
}
```

**Consumer – process the job**

```javascript
const { Worker } = require("bullmq");

const worker = new Worker(
  "statement-generation",
  async (job) => {
    const { userId, month } = job.data;

    const pdf = await generateStatementPdf(
      userId,
      month
    );

    const fileUrl = await uploadToStorage(pdf);

    await notifyUser(userId, fileUrl);

    return { fileUrl };
  },
  { connection }
);
```

### **Important production considerations**

| Concern             | Solution                                             |
| ------------------- | ---------------------------------------------------- |
| Job failure         | Retry with exponential backoff.                      |
| Duplicate execution | Make jobs idempotent.                                |
| Large workloads     | Scale worker instances horizontally.                 |
| Failed jobs         | Dead-letter or failed-job handling and alerts.       |
| Monitoring          | Track queue depth, wait time and processing time.    |
| Job priority        | Separate queues or use job priorities.               |
| Graceful shutdown   | Stop accepting jobs and allow active jobs to finish. |

**Important:** A queue can deliver a job more than once. Do not assume exactly-once processing. Design workers to be idempotent, and use durable storage for important jobs.

**Interview answer:**

I use background job queues for tasks that do not need to complete within the HTTP request, such as PDF generation, email delivery and report processing.

The API creates a job and immediately returns a job ID. A separate worker consumes the job and performs the processing. I use retries with exponential backoff, idempotency, failure handling and monitoring of queue depth and processing time. For important jobs, I choose a durable queue and ensure that job state is not lost during application restarts.

