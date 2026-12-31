***index.md***

```js
import { Evaluator } from './evaluator.js';

const evaluators = [];
const methodListElement = document.getElementById('methodList');

function addNewMethod(event, dropdownValue, inputValue) {
  const evaluator = new Evaluator(dropdownValue, inputValue);

  const methodHolder = document.createElement('div');
  const userInput = document.createElement('div');
  userInput.appendChild(evaluator.dropdown);
  userInput.appendChild(evaluator.input);

  const userOutput = document.createElement('div');
  userOutput.appendChild(evaluator.output);

  methodHolder.appendChild(userInput);
  methodHolder.appendChild(userOutput);
  methodListElement.appendChild(methodHolder);
  evaluators.push(evaluator);
}

function onEvaluation() {
  const array = convertStringToArray(document.querySelector('[name="array_values"]').value);

  evaluators.reduce((array, evaluator) => {
    const result = evaluator.evaluate(array);
    evaluator.setOutput(result);
    return result;
  }, array);
}

function convertStringToArray(string) {
  return string.split(',');
}

document.getElementById('add').addEventListener('click', addNewMethod);
document.getElementById('evaluate').addEventListener('click', onEvaluation);

// code
addNewMethod(null, 'filter', 'index > 3');
addNewMethod(null, 'map', 'value / 5');


```

This JavaScript code implements a **Dynamic Array Method Evaluator**.

Users can add multiple array operations, such as `filter` and `map`, provide expressions, and execute the operations sequentially.

Let's understand the existing code and convert it into React.

# **1. Understand the vanilla JavaScript functionality**

The application works as follows:

1. Creates an array of `Evaluator` instances.
2. Each evaluator contains:
   - A dropdown for selecting an array method.
   - An input for entering an expression.
   - An output element for displaying results.
3. Clicking **Add** creates a new evaluator.
4. Clicking **Evaluate** executes all evaluators sequentially.
5. Each evaluator receives the previous evaluator's output.

Example:

**Input array**

`[10, 20, 30, 40, 50, 60]`

**Operation 1**

filter

`index > 3`

Output: `[50, 60]`

**Operation 2**

map

`value / 5`

Output: `[10, 12]`

**Final result**

# **[10, 12]**

# **2. Understand the Evaluator class**

Your code imports:

```javascript
import { Evaluator } from './evaluator.js';
```

The implementation of `evaluator.js` was not included, so I'll define a safe React-friendly equivalent.

One important security issue: do not use `eval()` or `new Function()` to execute arbitrary user expressions. Use a controlled expression parser or explicitly supported operations.

# **3. React implementation**

We can replace direct DOM manipulation with React state.

**Component architecture:**

```plaintext

ArrayEvaluator
│
├── ArrayInput
│
├── MethodList
│   └── MethodEvaluator
│       ├── MethodDropdown
│       ├── ExpressionInput
│       └── Output
│
├── AddMethodButton
└── EvaluateButton

```

```javascript

import React, { useState } from "react";

const initialMethods = [
  {
    id: crypto.randomUUID(),
    method: "filter",
    expression: "index > 3",
    output: null
  },
  {
    id: crypto.randomUUID(),
    method: "map",
    expression: "value / 5",
    output: null
  }
];

function ArrayEvaluator() {
  const [input, setInput] = useState(
    "10,20,30,40,50,60"
  );

  const [methods, setMethods] = useState(initialMethods);

  const [finalResult, setFinalResult] = useState(null);

  const addMethod = () => {
    setMethods(prev => [
      ...prev,
      {
        id: crypto.randomUUID(),
        method: "filter",
        expression: "",
        output: null
      }
    ]);
  };

  const updateMethod = (id, field, value) => {
    setMethods(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, [field]: value, output: null }
          : item
      )
    );

    setFinalResult(null);
  };

  // Only supports the explicitly defined expressions.
  const executeMethod = (array, item) => {
    const expression = item.expression.trim();

    switch (item.method) {
      case "filter":
        if (expression === "index > 3") {
          return array.filter((value, index) => index > 3);
        }
        if (expression === "value > 30") {
          return array.filter(value => value > 30);
        }
        throw new Error("Unsupported filter expression");

      case "map":
        if (expression === "value / 5") {
          return array.map(value => value / 5);
        }
        if (expression === "value * 2") {
          return array.map(value => value * 2);
        }
        throw new Error("Unsupported map expression");

      default:
        throw new Error("Unsupported method");
    }
  };

  const evaluate = () => {
    try {
      let currentArray = input
        .split(",")
        .map(value => Number(value.trim()));

      if (
        currentArray.some(value => !Number.isFinite(value))
      ) {
        throw new Error("Enter valid numbers");
      }

      const updatedMethods = methods.map(item => {
        currentArray = executeMethod(currentArray, item);

        return {
          ...item,
          output: [...currentArray]
        };
      });

      setMethods(updatedMethods);
      setFinalResult(currentArray);
    } catch (error) {
      setFinalResult(null);
      alert(error.message);
    }
  };

  return (
    <div>
      <h2>Array Method Evaluator</h2>

      <label>Input Array</label>

      <input
        value={input}
        onChange={event => setInput(event.target.value)}
      />

      {methods.map(item => (
        <div key={item.id} className="method-holder">
          <select
            value={item.method}
            onChange={event =>
              updateMethod(
                item.id,
                "method",
                event.target.value
              )
            }
          >
            <option value="filter">Filter</option>
            <option value="map">Map</option>
          </select>

          <input
            value={item.expression}
            onChange={event =>
              updateMethod(
                item.id,
                "expression",
                event.target.value
              )
            }
            placeholder="Enter expression"
          />

          <div>
            Output: {JSON.stringify(item.output)}
          </div>
        </div>
      ))}

      <button onClick={addMethod}>
        Add Method
      </button>

      <button onClick={evaluate}>
        Evaluate
      </button>

      <h3>Final Result</h3>
      <pre>{JSON.stringify(finalResult)}</pre>
    </div>
  );
}

export default ArrayEvaluator;

```

# **4. Important differences between vanilla JavaScript and React**

| Vanilla JavaScript         | React                       |
| -------------------------- | --------------------------- |
| `document.createElement()` | JSX                         |
| `appendChild()`            | `.map()`                    |
| `evaluators` array         | `useState`                  |
| `addEventListener()`       | React event handlers        |
| `setOutput()`              | State update                |
| DOM-based output           | Declarative rendering       |
| Evaluator instances        | Plain configuration objects |

# **5. Senior React interview questions**

1. Why should we use `useState` instead of directly manipulating DOM elements?
2. Why is a unique ID important when rendering multiple evaluators?
3. Why should we use functional state updates in `addMethod`?
4. How would you execute 100 methods sequentially without unnecessary renders?
5. How would you implement undo and redo for method configurations?
6. How would you support drag-and-drop reordering of methods?
7. How would you handle an invalid expression without stopping the entire pipeline?
8. How would you prevent an older evaluation result from overwriting a newer result?
9. How would you optimize evaluation for an array containing one million records?
10. How would you safely support user-defined expressions without `eval()`?

# **6. Advanced senior-level challenge**

**Scenario: Enterprise data transformation pipeline**

Imagine you are building a banking data transformation tool.

The user can create a pipeline:

```plaintext
Input Transactions
       |
       ▼
    Filter
       |
       ▼
      Map
       |
       ▼
    Sort
       |
       ▼
    Group
       |
       ▼
    Aggregate
       |
       ▼
   Final Output
```

Requirements:

1. Users can add, remove, and reorder operations.
2. Each operation receives the previous operation's output.
3. Users can edit operations while execution is running.
4. The dataset contains one million records.
5. An operation can fail without losing previous results.
6. Users can cancel execution.
7. Users can undo and redo pipeline changes.
8. Execution should not block the React UI.
9. Results should be cached when the operation configuration has not changed.
10. Users must not be able to execute arbitrary JavaScript.

**Interview question:** How would you design this React pipeline using custom hooks, Web Workers, immutable state, execution IDs, cancellation, and caching?

This is a strong senior-level problem combining React architecture, asynchronous execution, performance, and application security.

# **Senior React solution: Enterprise data transformation pipeline**

For a banking transformation application processing **one million transactions**, I would separate the application into three layers:

1. **Pipeline configuration:** React manages operations, ordering, editing, and history.
2. **Execution engine:** A Web Worker executes transformations outside the main UI thread.
3. **Execution management:** A custom hook manages execution IDs, cancellation, caching, and result updates.

The most important architectural principle is:

**React should manage the pipeline configuration, not execute the heavy data transformations on the main thread.**

## **1. Proposed architecture**

```plaintext

TransformationApplication
│
├── PipelineEditor
│   ├── OperationList
│   ├── AddOperation
│   ├── RemoveOperation
│   └── ReorderOperation
│
├── ExecutionPanel
│   ├── Run
│   ├── Cancel
│   ├── Progress
│   └── Results
│
├── Custom Hooks
│   ├── usePipeline
│   ├── usePipelineExecution
│   ├── usePipelineHistory
│   └── usePipelineCache
│
├── Execution Manager
│   ├── Execution ID
│   ├── Cancellation
│   └── Cache management
│
└── Web Worker
    ├── Filter
    ├── Map
    ├── Sort
    ├── Group
    └── Aggregate

```

## **2. Design immutable pipeline configuration**

Every operation should have a stable ID and an explicit configuration.

```javascript
const initialPipeline = [
  {
    id: "operation-1",
    type: "filter",
    config: {
      field: "amount",
      operator: "greaterThan",
      value: 1000
    }
  },
  {
    id: "operation-2",
    type: "map",
    config: {
      field: "amount",
      operation: "multiply",
      value: 2
    }
  },
  {
    id: "operation-3",
    type: "sort",
    config: {
      field: "amount",
      direction: "ascending"
    }
  }
];
```

Notice that expressions are represented as structured configuration, not executable JavaScript strings.

This makes the pipeline easier to validate, serialize, cache, audit, and execute safely.

## **3. Create a custom hook for pipeline management**

The hook manages adding, removing, editing, and reordering operations.

```javascript

import { useCallback, useState } from "react";

function usePipeline(initialPipeline = []) {
  const [operations, setOperations] =
    useState(initialPipeline);

  const addOperation = useCallback((type) => {
    const operation = {
      id: crypto.randomUUID(),
      type,
      config: {}
    };

    setOperations(previous => [
      ...previous,
      operation
    ]);
  }, []);

  const removeOperation = useCallback((id) => {
    setOperations(previous =>
      previous.filter(item => item.id !== id)
    );
  }, []);

  const updateOperation = useCallback(
    (id, config) => {
      setOperations(previous =>
        previous.map(item =>
          item.id === id
            ? { ...item, config: {
                ...item.config,
                ...config
              }}
            : item
        )
      );
    },
    []
  );

  const reorderOperations = useCallback(
    (sourceIndex, targetIndex) => {
      setOperations(previous => {
        const next = [...previous];

        const [moved] = next.splice(sourceIndex, 1);

        next.splice(targetIndex, 0, moved);

        return next;
      });
    },
    []
  );

  return {
    operations,
    addOperation,
    removeOperation,
    updateOperation,
    reorderOperations
  };
}

```

Because each update creates a new array and new changed operation object, React can identify which parts of the configuration changed.

For drag-and-drop, I would use a library or pointer-based interaction and keep operation IDs stable.

## **4. Execute operations inside a Web Worker**

A million records can make sorting, filtering, and grouping expensive.

Running those operations on the main thread can freeze the UI.

A Web Worker moves the computation to another thread.

```javascript

// pipeline.worker.js

self.onmessage = async (event) => {
  const {
    executionId,
    operations,
    data
  } = event.data;

  try {
    let result = data;

    for (const operation of operations) {
      result = executeOperation(
        result,
        operation
      );

      self.postMessage({
        executionId,
        type: "PROGRESS",
        operationId: operation.id
      });
    }

    self.postMessage({
      executionId,
      type: "SUCCESS",
      result
    });

  } catch (error) {
    self.postMessage({
      executionId,
      type: "ERROR",
      error: error.message
    });
  }
};

function executeOperation(data, operation) {
  switch (operation.type) {
    case "filter":
      return data.filter(item =>
        applyFilter(item, operation.config)
      );

    case "map":
      return data.map(item =>
        applyMap(item, operation.config)
      );

    case "sort":
      return [...data].sort(
        createComparator(operation.config)
      );

    case "group":
      return groupData(data, operation.config);

    case "aggregate":
      return aggregateData(data, operation.config);

    default:
      throw new Error(
        `Unsupported operation: ${operation.type}`
      );
  }
}

```

`applyFilter`, `applyMap`, `createComparator`, `groupData`, and `aggregateData` are trusted functions implemented by the application. They must validate configuration and handle data types correctly.

**Important:** This is an architectural example, not a complete production worker. It also needs cancellation, input validation, worker lifecycle management, and memory limits.

## **5. Prevent older execution results from overwriting newer results**

Consider this scenario:

1. User starts execution A.
2. User edits the pipeline.
3. User starts execution B.
4. Execution B finishes first.
5. Execution A finishes later.

Without protection, execution A could overwrite the newer result.

I would use a monotonically increasing execution ID.

```javascript
const executionIdRef = useRef(0);

async function runPipeline() {
  const executionId = ++executionIdRef.current;

  const pipelineSnapshot = structuredClone(operations);

  const result = await executeInWorker(
    inputData,
    pipelineSnapshot,
    executionId
  );

  // Ignore results from older executions.
  if (executionId !== executionIdRef.current) {
    return;
  }

  setResult(result);
}
```

I would also capture an immutable snapshot of the input data and pipeline configuration when execution starts.

This ensures that an execution always works against a consistent configuration, even if the user edits the pipeline while it is running.

## **6. Implement cancellation correctly**

There are two approaches.

**Approach A: Terminate the worker**

For a dedicated worker handling one execution, terminating it is straightforward.

```javascript
const workerRef = useRef(null);

function cancelExecution() {
  workerRef.current?.terminate();
  workerRef.current = null;

  executionIdRef.current++;

  setStatus("cancelled");
}
```

Incrementing the execution ID ensures that any already queued result from an earlier execution is treated as stale.

**Approach B: Cooperative cancellation**

For a reusable worker or worker pool, send a cancellation message and let the worker check a cancellation flag between processing chunks.

Important: A worker executing a long synchronous `Array.sort()` cannot process a cancellation message until that operation finishes. For responsive cancellation, use chunked algorithms where practical, or terminate the dedicated worker.

For a reusable worker, a simplified approach is:

```javascript
const cancelledExecutions = new Set();

self.onmessage = (event) => {
  const { type, executionId } = event.data;

  if (type === "CANCEL") {
    cancelledExecutions.add(executionId);
    return;
  }

  if (type === "RUN") {
    runExecution(event.data);
  }
};
```

The worker's execution loop checks this set between chunks.

## **7. Handle errors without losing previous results**

Suppose the pipeline is:

```plaintext
Filter → Map → Sort → Group → Aggregate
```

If Group fails, the previous successful results should remain available.

I would maintain execution results per operation.

```javascript
const executionResults = {
  "operation-1": {
    status: "success",
    result: []
  },

  "operation-2": {
    status: "success",
    result: []
  },

  "operation-3": {
    status: "success",
    result: []
  },

  "operation-4": {
    status: "error",
    error: "Invalid grouping field"
  }
};
```

My default policy would be:

- Preserve successful intermediate outputs.
- Mark the failed operation as failed.
- Mark dependent operations as blocked.
- Allow the user to correct the failed configuration and resume from the last valid checkpoint.

This is safer than silently continuing with incomplete or invalid data.

For independent branches in a more advanced pipeline, unrelated operations could continue. For a strictly sequential pipeline, downstream operations must wait for their input.

## **8. Implement caching for each operation**

Caching only the final result is inefficient.

Suppose the pipeline is:

```plaintext
Filter → Map → Sort → Group → Aggregate
```

The user changes only the Aggregate configuration.

There is no reason to repeat Filter, Map, Sort, and Group.

I would cache the output of each operation using a key derived from:

- Input data version or content hash.
- Operation type.
- Operation configuration.
- Operation implementation version.
- Relevant execution options.

Conceptually:

```javascript
function createCacheKey(
  inputHash,
  operation
) {
  return hash({
    inputHash,
    type: operation.type,
    config: operation.config,
    engineVersion: "1"
  });
}
```

The execution engine would work as follows:

```plaintext

Input Data
    |
    ▼
Calculate Input Hash
    |
    ▼
Check Filter Cache
    |
    ├── Hit  → Reuse Result
    |
    └── Miss → Execute Filter
                    |
                    ▼
                Store Result
                    |
                    ▼
               Check Map Cache
                    |
                    ▼
               Continue Pipeline

```

If an operation changes, its cache key changes. Downstream cache keys also change because their input hash changes.

For large datasets, avoid keeping every intermediate result in browser memory. Use bounded caches, IndexedDB where appropriate, or server-side materialized results.

## **9. Undo and redo pipeline configuration**

I would maintain three immutable history states:

```javascript
const history = {
  past: [],
  present: [],
  future: []
};
```

When the user edits or reorders an operation:

1. Push the previous configuration into `past`.
2. Set the new configuration as `present`.
3. Clear `future`.

Undo restores the previous pipeline configuration. Redo restores the next configuration.

I would also separate configuration history from execution history.

- Configuration history: what operations the user designed.
- Execution history: what ran, against which input version, and what result was produced.

Undoing a configuration should not pretend that a previous banking transaction or server-side operation was reversed.

## **10. Prevent arbitrary JavaScript execution**

This is particularly important in a banking application.

Never execute user-entered expressions using:

```javascript
eval(userExpression);
```

or:

```javascript
new Function(userExpression);
```

Instead, define a controlled operation language.

For example:

```json
{
  "type": "filter",
  "config": {
    "field": "amount",
    "operator": "greaterThan",
    "value": 1000
  }
}
```

Allow only supported operations:

| Operation | Allowed configuration             |
| --------- | --------------------------------- |
| Filter    | Field, operator, value            |
| Map       | Field, transformation, parameters |
| Sort      | Field, direction                  |
| Group     | Grouping field                    |
| Aggregate | Sum, count, min, max              |

Validate the configuration with a schema before execution.

Additional protections:

- Allowlist field names.
- Validate data types.
- Restrict expression complexity.
- Limit dataset size and execution duration.
- Enforce user permissions on the backend.
- Never treat a Web Worker as a security boundary.

The backend must independently validate any transformation that affects banking records or financial decisions.

## **11. Custom hook: usePipelineExecution**

This hook coordinates worker execution, cancellation, execution IDs, and stale-result protection.

```javascript

import {
  useCallback,
  useEffect,
  useRef,
  useState
} from "react";

function usePipelineExecution() {
  const workerRef = useRef(null);
  const executionIdRef = useRef(0);

  const [status, setStatus] = useState("idle");
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [progress, setProgress] = useState(null);

  const run = useCallback((data, operations) => {
    // Cancel the previous execution.
    workerRef.current?.terminate();

    const executionId = ++executionIdRef.current;

    const worker = new Worker(
      new URL("./pipeline.worker.js", import.meta.url),
      { type: "module" }
    );

    workerRef.current = worker;

    setStatus("running");
    setError(null);
    setProgress(null);

    worker.onmessage = (event) => {
      const message = event.data;

      // Ignore stale execution messages.
      if (message.executionId !== executionIdRef.current) {
        return;
      }

      if (message.type === "PROGRESS") {
        setProgress(message.operationId);
      }

      if (message.type === "SUCCESS") {
        setResult(message.result);
        setStatus("success");
        worker.terminate();
        workerRef.current = null;
      }

      if (message.type === "ERROR") {
        setError(message.error);
        setStatus("error");
        worker.terminate();
        workerRef.current = null;
      }
    };

    worker.onerror = (event) => {
      if (executionId !== executionIdRef.current) {
        return;
      }

      setError(event.message || "Worker execution failed");
      setStatus("error");

      worker.terminate();
      workerRef.current = null;
    };

    worker.postMessage({
      executionId,
      data,
      operations
    });

    return executionId;
  }, []);

  const cancel = useCallback(() => {
    executionIdRef.current++;

    workerRef.current?.terminate();
    workerRef.current = null;

    setStatus("cancelled");
  }, []);

  useEffect(() => {
    return () => {
      executionIdRef.current++;
      workerRef.current?.terminate();
      workerRef.current = null;
    };
  }, []);

  return {
    run,
    cancel,
    result,
    error,
    progress,
    status
  };
}

export default usePipelineExecution;

```

This is a simplified dedicated-worker implementation. A production implementation should also handle worker startup failures, execution timeouts, result validation, and preserving previous successful results when a new run fails.

## **12. Optimize execution for one million records**

Moving computation to a worker does not automatically solve memory and performance problems.

I would use these optimizations:

| Problem                       | Solution                                        |
| ----------------------------- | ----------------------------------------------- |
| Large dataset                 | Process in chunks where possible                |
| Expensive sorting             | Efficient sorting algorithms and bounded memory |
| Repeated calculations         | Per-operation caching                           |
| Large intermediate results    | Release unused intermediate data                |
| Worker communication overhead | Minimize message frequency                      |
| Large data transfer           | Consider transferable buffers                   |
| Long-running operations       | Progress reporting and cancellation             |
| UI responsiveness             | Keep rendering separate from execution          |

For example, processing data in chunks:

```javascript
async function processInChunks(
  data,
  chunkSize,
  transform,
  isCancelled
) {
  const output = [];

  for (
    let start = 0;
    start < data.length;
    start += chunkSize
  ) {
    if (isCancelled()) {
      throw new Error("Execution cancelled");
    }

    const chunk = data.slice(
      start,
      start + chunkSize
    );

    output.push(...transform(chunk));

    // Yield so the worker can process messages.
    await new Promise(resolve =>
      setTimeout(resolve, 0)
    );
  }

  return output;
}
```

This example works for chunk-independent transformations such as many filters and maps.

Sorting and grouping require additional care:

- Sorting may need a global sort or external merge-sort strategy.
- Grouping needs shared aggregation state across chunks.
- Aggregation can often use partial aggregates followed by a merge phase.

Also, copying a million JavaScript objects to a worker can itself be expensive. I would consider fetching the dataset directly inside the worker or using transferable typed-array buffers where the data format permits it.

## **13. Final architecture**

**React Pipeline Editor**

Add, edit, delete, reorder, undo, redo

**Execution Manager**

Snapshot, execution ID, cancellation, cache

**Web Worker / Worker Pool**

Validated transformations outside the UI thread

Filter

Map

Sort

Group

Aggregate

Cache

**Execution Results**

Progress, errors, checkpoints, final output

## **14. Interview-ready answer**

> I would maintain pipeline configuration as immutable React state and execute transformations through a dedicated Web Worker.
>
> Each execution would receive a unique execution ID and an immutable snapshot of the pipeline and input version. If the user edits the pipeline and starts another execution, the previous execution would be cancelled or invalidated. Results would be accepted only if their execution ID matches the currently active execution.
>
> I would use operation-level caching based on the input hash, operation configuration, and engine version. This allows unchanged upstream operations to reuse their results.
>
> For large datasets, I would process data in chunks where possible, report progress, and implement cooperative cancellation. Operations such as sorting and grouping would need algorithms that handle global state correctly.
>
> I would never execute arbitrary JavaScript. Instead, I would define a validated transformation DSL with allowlisted operations and field names.
>
> Finally, I would keep execution history separate from pipeline configuration history, preserve successful intermediate results, and enforce all financial business rules and permissions on the backend.

## **15. Next challenge: Distributed execution and recovery**

Advanced architecture

Your banking transformation pipeline now runs on a backend worker cluster instead of only browser workers.

Scenario:

1. User starts a transformation containing 10 operations.
2. Operations 1–5 complete successfully.
3. The worker crashes while executing operation 6.
4. Another worker picks up the same job.
5. The user edits operation 8 while recovery is happening.
6. The user clicks Run again.
7. The old worker eventually sends a delayed completion message.

**Interview question:** How would you design job versioning, checkpoints, idempotency, worker leases, fencing tokens, and result publication so that an older execution cannot overwrite a newer pipeline result?
