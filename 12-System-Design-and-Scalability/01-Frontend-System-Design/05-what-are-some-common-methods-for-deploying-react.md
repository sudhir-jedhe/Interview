# Static hosting

React applications can be deployed using different hosting platforms and deployment strategies depending on application size, infrastructure, scalability, security, and business requirements.

The most common methods include **static hosting, cloud hosting, container-based deployment, server-based deployment, and CDN-based deployment.**

## **1. Static hosting**

React applications built with tools such as Vite or Create React App can be deployed as static files.

First, generate the production build:

```bash
npm run build
```

This generates a production output directory:

- Vite: `dist/`
- Create React App: `build/`

Upload these files to a static hosting platform.

**Popular platforms:**

- Netlify
- Vercel
- GitHub Pages
- Firebase Hosting

[\[2025년 최신\] 넷리파이(Netlify) 사용법 A to Z: 초보자도 5분 만에 웹사이트 배포?](https://images.openai.com/static-rsc-4/pxUpYA3DoSoz-RcA8V_X97CmR8Zg68RIJ3k4Kp6ZzS1EN59d_dKRQiFhdNsDOMGhaitN2lvpygVRWdlKjW3Pwm7MXROlKq9uc3iVOFJbzvNW_q_nip23Kz1OHS5UUCGhnJ0i1ATzqgxZtyz_55OE3kCAURT8UY13GCgk8x-bEzw?purpose=inline)

[Migrate to Vercel from Netlify | Vercel Knowledge Base](https://images.openai.com/static-rsc-4/RFklhAvOpTUmDRDrFRjPgA2iiZZv_GNEXfrVbYZUxb8o5H5DBdMznmTQt9Vy36HeSO-X1PPCkzOlnZeqK_oLJrZt-bgPmsCkORUya-DV94Ik--We-K5tXtLIq7wgZReezDJ4Y1_IjVzfJQWpK08ntlJxZF22w-x8elVm0H_UY-U?purpose=inline)

[Connect a custom domain with Firebase | by Aisha Khan | Medium](https://images.openai.com/static-rsc-4/zM0kAMkVB_43rKuOxil2P1ghxr96HjIhEeKsXOV2t0Y6_-YU2ETTUeGFMM2_8fu-pTy9bLQSQnCJzXyTEMFq0-asfNpQjHsaNYJ8L7DreOABePBS0I0ZGkoJNJ0KbBwqFn9AoZPEQMw44MxM5dbMqJ3GNkkYreOyOsIcR_byZos?purpose=inline)

7

**Advantages:**

- Easy deployment.
- Low infrastructure management.
- CDN support.
- Suitable for SPAs and static websites.

**Example:** Deploying a React portfolio or banking customer portal frontend.

## **2. Cloud-based deployment**

React applications can be deployed using cloud providers.

Popular services include:

- Amazon Web Services – S3, CloudFront, Amplify.
- Microsoft Azure – Azure Static Web Apps, App Service.
- Google Cloud – Cloud Storage, Cloud CDN, Firebase Hosting.

[Secure Your AWS Apps: CloudFront VPC Origins + Internal ALB Setup | by Sarabpreet Singh | Medium](https://images.openai.com/static-rsc-4/RTukoXDS8Ra2cP_RzmliQZzJyQyGOPedVfv3jENciKNE1qFJpcPsdOK3-6wNEjdITamleTH3zURGV7VTrY57vWj9CV9OVCMHIJ_x109S6xyKDBOJf0SSYPuq--x6MhN1Antd0FyIduHYmtHQGHxqjh0nxgjWEALtXlSyt90giuQ?purpose=inline)

[#01: Introducing SWA | Azure Static Web Apps](https://images.openai.com/static-rsc-4/bMIQ7-cb5eTsWbNg6uR93tjGoq2YUOq8xX8q9p2Kd14E-c3h4mdUVUtAVGFOf2b07wqwjwjoChIBBopapJr_QZuzfzJIueobM5zMPVy1lxS2JpzPLKfNAmoM_SqcTCLB8z-Wii_hmNa4KS_zsYEqzUYSMCYoO2i7GC3d3CIrNPU?purpose=inline)

[GCP - Cloud CDN 概述](https://images.openai.com/static-rsc-4/ItnKQ1ZHogS82x7nXeEDWCkw0txdw1OskYAfYk2bpN0K96h9IF3UTi4M1il4-W2qkIcjUvQMZzEp1fhBtl3g_R9A16VRLROq4PPlkqRCxtPHxg3EmPwKYwtxGVAszvwjuamdZU-Z4cQejbUcAeOt3mNB3Ocn6k_9gapcGrVFsEE?purpose=inline)

9

**Example AWS deployment:**

1. Generate the React production build.
2. Upload build files to an S3 bucket.
3. Configure CloudFront as the CDN.
4. Configure HTTPS and a custom domain.
5. Configure SPA routing fallback to `index.html`.
6. Configure cache policies for static assets.

**Advantages:**

- Scalability.
- High availability.
- CDN integration.
- Control over infrastructure and security.

## **3. Server-based deployment**

React applications can also be hosted on web servers such as:

- Nginx
- Apache HTTP Server
- Node.js

Example Nginx configuration for a React SPA:

```nginx
server {
    listen 80;

    root /var/www/react-app/dist;

    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

The `try_files` configuration ensures that React Router routes resolve correctly after refreshing the browser.

**Advantages:**

- Greater server configuration control.
- Reverse proxy support.
- Custom caching and security configurations.
- Suitable for enterprise infrastructure.

## **4. Container-based deployment using Docker**

React applications can be packaged into Docker containers and deployed using container platforms.

Example Dockerfile:

```dockerfile
FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

The build stage generates the production files, and the Nginx stage serves them.

Deploy the container using:

- Docker
- Kubernetes
- Amazon ECS or Azure Container Apps.

**Advantages:**

- Consistent deployment environments.
- Easy integration with CI/CD.
- Scalability and orchestration.
- Useful for microservices and enterprise applications.

## **5. CI/CD-based automated deployment**

In enterprise applications, deployments are commonly automated using CI/CD pipelines.

Popular tools include:

- Jenkins
- GitHub Actions
- GitLab CI/CD
- Azure DevOps

Typical deployment workflow:

**Developer pushes code**

GitHub / GitLab / Bitbucket

**CI pipeline**

Install dependencies and run linting and tests

**Production build**

Generate optimized React assets

**Deploy**

Upload to hosting, CDN, or container platform

**Production monitoring**

Health checks, errors, performance and rollback

**Advantages:**

- Reduces manual deployment effort.
- Ensures consistent builds.
- Supports automated testing.
- Enables faster releases and rollback.

## **6. Deployment strategies**

Apart from hosting methods, enterprise applications use different deployment strategies.

| Strategy                 | Explanation                                                         |
| ------------------------ | ------------------------------------------------------------------- |
| Rolling deployment       | Gradually replaces old application instances with new ones.         |
| Blue-Green deployment    | Maintains two environments and switches traffic to the new version. |
| Canary deployment        | Releases the new version to a small percentage of users first.      |
| Zero-downtime deployment | Deploys updates without interrupting service availability.          |

For example, a banking application can use canary deployment to release a new dashboard to a small group of users before making it available to everyone.

## **7. Comparison of deployment methods**

| Method           | Best suited for                       | Complexity          |
| ---------------- | ------------------------------------- | ------------------- |
| Static hosting   | Small and medium React applications   | Low                 |
| Cloud hosting    | Scalable enterprise applications      | Medium              |
| Server-based     | Custom infrastructure requirements    | Medium              |
| Docker           | Containerized enterprise applications | Medium–High         |
| CI/CD automation | Continuous releases                   | Depends on pipeline |

## **8. Real-world banking application example**

Suppose you are developing a banking application with React frontend and Node.js backend.

I might choose this architecture:

[Designing a 3-Tier Infrastructure on AWS: A Food Delivery App | by Yemi | Feb, 2026 | Medium](https://images.openai.com/static-rsc-4/yDz8hn6zGdKvwLQKcB_QausmJRuUcHxs_5VoDUz6jt-woPwL9zmugf8kgPHpsNjlhU-Nbu_IW8cHxRRPMCWK9-FGkDTyPYhW_81vYoRUTDkvFO-4IGTgfrgBruWR2TcJyh1AW2UL5_A9QniWI3e75oSx3Qr9lPTpShifoktcYbk?purpose=inline)

[medium.com](https://medium.com/%40olasehindeo3/designing-a-3-tier-infrastructure-on-aws-a-food-delivery-app-f124ba53cdfe?utm_source=chatgpt.com)

- React frontend: S3 + CloudFront.
- Node.js backend: Docker containers.
- CI/CD: Jenkins or GitHub Actions.
- API communication: HTTPS.
- Monitoring: Application and infrastructure monitoring.
- Deployment: Blue-Green or Canary, depending on infrastructure.

This separates frontend delivery from backend deployment and allows each application layer to scale independently.

## **Interview-ready senior-level answer**

"There are several ways to deploy React applications. For simple applications, I can use static hosting platforms such as Netlify, Vercel, or Firebase Hosting.

For enterprise applications, I can deploy the production build to AWS S3 with CloudFront, Azure, or Google Cloud. We can also package React applications using Docker and deploy them through Kubernetes or other container platforms.

In my projects, I prefer CI/CD automation using Jenkins or GitHub Actions to run tests, generate production builds, and deploy automatically.

For production releases, I consider Blue-Green or Canary deployment strategies to reduce deployment risks and avoid service interruptions."

**Senior developer tip:** Remember the distinction:

- **Hosting method** – Where and how the React application runs.
- **CI/CD** – How the application is built, tested, and deployed.
- **Deployment strategy** – How a new version is released to users.
- 
