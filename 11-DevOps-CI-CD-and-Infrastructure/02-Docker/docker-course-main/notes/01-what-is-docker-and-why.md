# Why Docker Exists: The Core Problems It Solves

Docker is an open-source platform designed to build, package, ship, and run applications inside lightweight, portable units called **containers**.

A container packages an application alongside everything it needs to execute—source code, runtime, system libraries, configuration files, and dependencies—isolated from the host operating system.

---

### Why Docker Exists: The Core Problems It Solves

* **Eliminates "It works on my machine":** Code that runs locally runs identically across testing, staging, and production servers because dependencies and environment configurations are baked directly into the image.
* **Lightweight vs. Virtual Machines:** VMs bundle an entire guest operating system (gigabytes in size) and require a hypervisor. Docker containers share the host machine’s OS kernel via Linux namespaces and cgroups, spinning up in milliseconds with megabytes of overhead rather than gigabytes.
* **Predictable Microservices Architecture:** Enables spinning up independent services (such as a Node/React backend, Redis cache, and PostgreSQL database) without dependency version collisions on the host machine.
* **Portability Across Environments:** A Docker image runs on local macOS/Linux/Windows, bare-metal servers, and cloud container runtimes (AWS ECS/EKS, Google Cloud Run, Azure Container Instances).
* **Simplified CI/CD Workflows:** Automated build pipelines can construct an immutable image artifact on commit, run integration tests against it, and deploy that exact same artifact straight to production.

---

### Core Concepts

* **Dockerfile:** A text file containing sequential instructions to build an image (e.g., base OS runtime, files to copy, commands to execute).
* **Image:** A read-only, layered snapshot created from a Dockerfile. It serves as the template for containers.
* **Container:** A runnable, isolated runtime instance of an image.
* **Docker Registry:** A repository for sharing and pulling images, such as Docker Hub or private cloud registries (ECR, Artifact Registry).
