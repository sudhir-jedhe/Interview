# Explain the concept of clustering in Node.js for handling multiple instances

### 50. Explain the concept of clustering in Node.js for handling multiple instances

The built-in `cluster` module forks multiple worker processes that share server ports. A master/primary process listens on the network port and uses an internal round-robin algorithm to distribute incoming connections across workers, utilizing all CPU cores.

```javascript
const cluster = require('cluster');
const http = require('http');
const os = require('os');

if (cluster.isPrimary) {
  const numCPUs = os.cpus().length;
  console.log(`Primary ${process.pid} running; forking ${numCPUs} workers...`);
  for (let i = 0; i < numCPUs; i++) cluster.fork();

  cluster.on('exit', (worker) => {
    console.log(`Worker ${worker.process.pid} died. Replacing...`);
    cluster.fork();
  });
} else {
  http.createServer((req, res) => {
    res.writeHead(200);
    res.end(`Handled by worker ${process.pid}`);
  }).listen(8000);
}

```

---

