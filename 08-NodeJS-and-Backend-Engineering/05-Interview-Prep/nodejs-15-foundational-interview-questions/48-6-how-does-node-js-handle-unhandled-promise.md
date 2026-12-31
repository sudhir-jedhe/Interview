# **6. How does Node.js handle unhandled Promise rejections?**

### **Definition**

An unhandled Promise rejection occurs when a Promise is rejected and no rejection handler is attached within the relevant event-loop turn.

Example:

```javascript
async function getUser() {
  throw new Error("Database unavailable");
}

getUser();
```

The Promise returned by `getUser()` rejects, but nobody handles the rejection.

### **How can we detect it?**

Node.js provides the `unhandledRejection` process event.

```javascript
process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled rejection:", reason);
});
```

### **What happens in production?**

Modern Node.js defaults to throwing an unhandled rejection as an uncaught exception, which can terminate the process.

The exact behavior can also be influenced by the `--unhandled-rejections` command-line option.

### **Best practice: Handle errors near their source**

```javascript
async function getUser() {
  try {
    const user = await userService.findUser();

    return user;
  } catch (error) {
    logger.error({
      message: "Failed to fetch user",
      error
    });

    throw error;
  }
}
```

### **Production-level process handling**

A process-level handler can be used for last-resort logging and shutdown coordination:

```javascript
process.on("unhandledRejection", (reason) => {
  logger.fatal({
    message: "Unhandled Promise rejection",
    reason
  });

  initiateGracefulShutdown();
});
```

The shutdown function should stop accepting new work, drain active operations and terminate the process within a deadline.

Do not simply log the error and continue operating as if the application were healthy.

### **Difference between two events**

| Event                | Meaning                                                 |
| -------------------- | ------------------------------------------------------- |
| `unhandledRejection` | A Promise rejection has no handler.                     |
| `uncaughtException`  | An exception escaped normal application error handling. |

**Senior-level point:** Process-level handlers are not replacements for proper `try/catch`, `.catch()` and centralized application error handling. After an uncaught exception, the process may be in an inconsistent state, so graceful termination and restart are generally safer.

**Interview answer:**

Node.js provides the unhandledRejection event to detect Promise rejections that do not have a rejection handler.

My first preference is to handle errors close to their source using try/catch or Promise catch handlers. At the process level, I use a last-resort handler to log the error and initiate graceful shutdown.

I would not continue running an application indefinitely after an unhandled rejection or uncaught exception. I would let the process manager or orchestrator restart the application after it exits.

