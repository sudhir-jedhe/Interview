# How Containers Work Under the Hood

A **Docker container** is a runnable, isolated runtime instance created from a Docker image.

It packages the application code together with its runtime, system tools, libraries, and configurations, running as an isolated process directly on the host operating system's kernel.

---

### How Containers Work Under the Hood

Unlike virtual machines, containers do not package a guest operating system or run on top of a hypervisor. Instead, Docker leverages native Linux kernel primitives:

* **Namespaces (Isolation):** Isolate what a process can *see*.
* `pid`: Process trees and IDs.
* `net`: Network interfaces, IP routes, and port mappings.
* `mnt`: Filesystem mount points.
* `ipc`: Inter-process communication resources.
* `uts`: Hostname and domain name.

* **Control Groups / cgroups (Resource Limiting):** Enforce hard and soft boundaries on what a process can *use* (CPU cycles, memory ceiling, disk I/O, network bandwidth).
* **Union File System (UnionFS / Overlay2):** Creates a lightweight copy-on-write (CoW) layer on top of the underlying read-only image layers, ensuring only modified or newly created files consume disk space.

---

### Containers vs. Virtual Machines

| Feature | Docker Container | Virtual Machine (VM) |
| --- | --- | --- |
| **Architecture** | Shares host OS kernel | Bundles full Guest OS + Hypervisor |
| **Startup Time** | Milliseconds | Minutes |
| **Size Overhead** | Tens of megabytes | Several gigabytes |
| **Resource Efficiency** | High (near-native host performance) | Medium to low (hypervisor overhead) |
| **Isolation Level** | Process-level isolation | Hardware-level virtualization |

---

### Lifecycle of a Container

```text
[ Docker Image ] ---> docker run ---> [ Running Container ]
                                              |
                                     docker pause / unpause
                                              |
                                        docker stop
                                              |
                                        [ Stopped ]
                                              |
                                         docker rm
                                              |
                                         [ Deleted ]

```

* **Create & Run:** `docker run -d --name web -p 80:80 nginx` instantiates and executes a container from the `nginx` image.
* **Inspect & Shell:** `docker exec -it web sh` accesses a running container's isolated shell.
* **Stop & Delete:** `docker stop web && docker rm web` halts the process and tears down its isolated namespace and writable layer.
