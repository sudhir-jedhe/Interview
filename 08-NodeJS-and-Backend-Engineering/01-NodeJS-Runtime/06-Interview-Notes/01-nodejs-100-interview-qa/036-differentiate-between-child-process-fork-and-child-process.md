# Differentiate between child_process.fork() and child_process.spawn() in the child process 

### 36. Differentiate between `child_process.fork()` and `child_process.spawn()` in the child process module

* **`child_process.spawn()`:** Launches a new process with an arbitrary shell command (e.g., `ls`, `ffmpeg`). Streams stdin, stdout, and stderr.
* **`child_process.fork()`:** A specialized variant of `spawn()` tailored specifically for Node.js instances. It opens an IPC (Inter-Process Communication) channel to exchange serialized messages via `.send()` and `.on('message')`.

```javascript
const { fork, spawn } = require('child_process');

// spawn: generic binary
const ls = spawn('ls', ['-lh', '/usr']);
ls.stdout.on('data', data => console.log(`Output: ${data}`));

// fork: Node module with IPC
const child = fork('./heavy_computation.js');
child.send({ task: 'computePrimes', limit: 1000000 });
child.on('message', result => console.log('Result from child:', result));

```

---

