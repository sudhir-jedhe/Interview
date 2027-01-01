# Method 1: JSDoc Comments with swagger-jsdoc and swagger-ui-express

### Method 1: JSDoc Comments with `swagger-jsdoc` and `swagger-ui-express`

This approach scans your route files for OpenAPI YAML blocks written inside JSDoc comments (`/** @openapi ... */`) and serves Swagger UI.

**Step 1: Install Dependencies**

```bash
npm install swagger-ui-express swagger-jsdoc express
npm install --save-dev typescript @types/express @types/swagger-ui-express @types/swagger-jsdoc ts-node

```

**Step 2: Configure OpenAPI Definition & Scanner (`src/swagger.ts`)**

```typescript
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { Express } from 'express';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'Task Management API',
      version: '1.0.0',
      description: 'Auto-generated API documentation using JSDoc comments',
    },
    servers: [
      {
        url: 'http://localhost:3000/api/v1',
        description: 'Local Development Server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
  // Path to scan for JSDoc documentation comments
  apis: ['./src/routes/*.ts'],
};

const swaggerSpec = swaggerJsdoc(options);

export function setupSwagger(app: Express): void {
  // 1. Serve interactive Swagger UI
  app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  // 2. Expose raw OpenAPI JSON spec for tooling/CI
  app.get('/docs.json', (_req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(swaggerSpec);
  });
}

```

**Step 3: Document Routes with JSDoc (`src/routes/tasks.ts`)**

```typescript
import { Router, Request, Response } from 'express';

const router = Router();

/**
 * @openapi
 * components:
 *   schemas:
 *     Task:
 *       type: object
 *       required:
 *         - title
 *       properties:
 *         id:
 *           type: string
 *           example: "tsk_109283"
 *         title:
 *           type: string
 *           example: "Implement automated API docs"
 *         completed:
 *           type: boolean
 *           example: false
 *     CreateTaskInput:
 *       type: object
 *       required:
 *         - title
 *       properties:
 *         title:
 *           type: string
 *           example: "Implement automated API docs"
 */

/**
 * @openapi
 * /tasks:
 *   get:
 *     summary: Retrieve all tasks
 *     tags:
 *       - Tasks
 *     responses:
 *       200:
 *         description: A list of tasks
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Task'
 *   post:
 *     summary: Create a new task
 *     tags:
 *       - Tasks
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateTaskInput'
 *     responses:
 *       201:
 *         description: Task created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Task'
 */
router.get('/tasks', (_req: Request, res: Response) => {
  res.json([{ id: 'tsk_109283', title: 'Implement automated API docs', completed: false }]);
});

router.post('/tasks', (req: Request, res: Response) => {
  const newTask = { id: 'tsk_109283', title: req.body.title, completed: false };
  res.status(201).json(newTask);
});

export default router;

```

**Step 4: Mount in Server (`src/app.ts`)**

```typescript
import express from 'express';
import taskRouter from './routes/tasks';
import { setupSwagger } from './swagger';

const app = express();
app.use(express.json());

// Mount routes & docs
app.use('/api/v1', taskRouter);
setupSwagger(app);

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
  console.log('API Documentation available at http://localhost:3000/docs');
});

```

---

