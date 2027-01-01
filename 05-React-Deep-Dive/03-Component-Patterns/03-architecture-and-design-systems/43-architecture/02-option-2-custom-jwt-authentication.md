# Option 2: Custom JWT Authentication

#### **Option 2: Custom JWT Authentication**

1. Set up a backend endpoint for authentication using **Node.js** or any backend framework.
2. Store JWT in **HttpOnly cookies** for security.
3. Use Axios interceptors to add the token to requests:

   ```javascript
   axios.interceptors.request.use((config) => {
     const token = localStorage.getItem("token");
     if (token) config.headers.Authorization = `Bearer ${token}`;
     return config;
   });
   ```

---

### **4. Deployment**

#### **Vercel**

1. Run `npm run build`.
2. Deploy via CLI:

   ```bash
   npx vercel --prod
   ```

#### **Netlify**

1. Run `npm run build`.
2. Drag and drop the `build` folder to Netlify dashboard.

---

### **5. Routing with React Router**

1. Define routes in `src/routes/index.js`:

   ```javascript
   import { Routes, Route } from "react-router-dom";
   import HomePage from "../pages/HomePage";
   import LoginPage from "../pages/LoginPage";
   import PrivateRoute from "./PrivateRoute";

   const AppRoutes = () => (
     <Routes>
       <Route path="/" element={<HomePage />} />
       <Route path="/login" element={<LoginPage />} />
       <Route
         path="/dashboard"
         element={
           <PrivateRoute>
             <Dashboard />
           </PrivateRoute>
         }
       />
     </Routes>
   );

   export default AppRoutes;
   ```

2. Implement `PrivateRoute` for authenticated access:

   ```javascript
   import { Navigate } from "react-router-dom";
   import { useAuth } from "../hooks/useAuth";

   const PrivateRoute = ({ children }) => {
     const { isAuthenticated } = useAuth();
     return isAuthenticated ? children : <Navigate to="/login" />;
   };

   export default PrivateRoute;
   ```

---

### **6. State Management**

#### **Redux Toolkit**

1. Create a slice:

   ```javascript
   import { createSlice } from "@reduxjs/toolkit";

   const authSlice = createSlice({
     name: "auth",
     initialState: { user: null, isAuthenticated: false },
     reducers: {
       login: (state, action) => {
         state.user = action.payload;
         state.isAuthenticated = true;
       },
       logout: (state) => {
         state.user = null;
         state.isAuthenticated = false;
       },
     },
   });

   export const { login, logout } = authSlice.actions;
   export default authSlice.reducer;
   ```

---

### **7. Testing**

#### **Testing Components**

Use Jest and React Testing Library:

1. Install:

   ```bash
   npm install --save-dev jest @testing-library/react
   ```

2. Example Test:

   ```javascript
   import { render, screen } from "@testing-library/react";
   import Button from "../components/Button/Button";

   test("renders button correctly", () => {
     render(<Button label="Click Me" />);
     expect(screen.getByText(/Click Me/i)).toBeInTheDocument();
   });
   ```

---

These setups provide a solid foundation for a scalable, maintainable, and secure React project. Let me know if you'd like further clarification or additions!

### **Adding Cypress for Component and E2E Testing**

Cypress is a powerful tool for both end-to-end (E2E) and component testing. Below is a detailed guide on how to integrate Cypress into your React project for both testing types.

---

### **1. Install Cypress**

1. Add Cypress to your project:

   ```bash
   npm install cypress --save-dev
   ```

2. Open Cypress:

   ```bash
   npx cypress open
   ```

   This will create a `cypress/` folder in your project.

---

### **2. Configure Cypress**

#### **Folder Structure for Testing**

```plaintext
cypress/
├── e2e/              # End-to-end test files
│   ├── login.cy.js
│   ├── dashboard.cy.js
│   └── ...
├── fixtures/         # Mock data for testing
│   ├── users.json
│   └── ...
├── support/          # Custom commands and global hooks
│   ├── commands.js
│   ├── e2e.js
│   └── ...
└── cypress.config.js # Cypress configuration
```

#### **Cypress Configuration (`cypress.config.js`)**

Update the `cypress.config.js` file:

```javascript
const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://localhost:3000", // Base URL for your app
    setupNodeEvents(on, config) {
      // Implement node event listeners if needed
    },
  },
  component: {
    devServer: {
      framework: "react",
      bundler: "webpack",
    },
  },
});
```

---

### **3. Component Testing with Cypress**

#### **Setup for Component Testing**

1. Install necessary plugins for React:

   ```bash
   npm install @cypress/react @cypress/webpack-dev-server --save-dev
   ```

2. Add a sample component test:
   - Create a component test file (e.g., `Button.cy.jsx`) in `cypress/component/`.

   ```js
   import React from "react";
   import Button from "../../src/components/Button/Button";

   describe("Button Component", () => {
     it("renders with correct label", () => {
       cy.mount(<Button label="Click Me" />);
       cy.get("button").should("contain.text", "Click Me");
     });

     it("handles click events", () => {
       const onClick = cy.stub();
       cy.mount(<Button label="Click Me" onClick={onClick} />);
       cy.get("button").click();
       expect(onClick).to.have.been.calledOnce;
     });
   });
   ```

---

### **4. End-to-End Testing with Cypress**

#### **Write an E2E Test**

1. Create an E2E test file (e.g., `login.cy.js`) in `cypress/e2e/`:

   ```javascript
   describe("Login Page", () => {
     it("logs in with valid credentials", () => {
       cy.visit("/login"); // Navigate to the login page
       cy.get('input[name="email"]').type("test@example.com");
       cy.get('input[name="password"]').type("password123");
       cy.get('button[type="submit"]').click();
       cy.url().should("include", "/dashboard"); // Verify navigation to dashboard
     });

     it("shows an error for invalid credentials", () => {
       cy.visit("/login");
       cy.get('input[name="email"]').type("wrong@example.com");
       cy.get('input[name="password"]').type("wrongpassword");
       cy.get('button[type="submit"]').click();
       cy.get(".error-message").should("contain", "Invalid credentials");
     });
   });
   ```

#### **Use Fixtures for Mock Data**

- Add a `users.json` file in `cypress/fixtures/`:

  ```json
  {
    "validUser": {
      "email": "test@example.com",
      "password": "password123"
    },
    "invalidUser": {
      "email": "wrong@example.com",
      "password": "wrongpassword"
    }
  }
  ```

- Update the test to use the fixture:

  ```javascript
  describe("Login Page with Fixtures", () => {
    beforeEach(() => {
      cy.fixture("users").as("users");
    });

    it("logs in with valid credentials", function () {
      cy.visit("/login");
      cy.get('input[name="email"]').type(this.users.validUser.email);
      cy.get('input[name="password"]').type(this.users.validUser.password);
      cy.get('button[type="submit"]').click();
      cy.url().should("include", "/dashboard");
    });
  });
  ```

---

### **5. CI Integration with Cypress**

#### **Run Cypress in CI (GitHub Actions)**

1. Add the following step to your CI workflow:

   ```yaml
   jobs:
     e2e-tests:
       runs-on: ubuntu-latest
       steps:
         - name: Checkout Repository
           uses: actions/checkout@v2

         - name: Set up Node.js
           uses: actions/setup-node@v2
           with:
             node-version: 18

         - name: Install Dependencies
           run: npm install

         - name: Start Application
           run: npm start &
           env:
             CI: true

         - name: Run Cypress Tests
           run: npx cypress run
   ```

---

### **6. Debugging and Best Practices**

1. **Record Videos**: Cypress records videos of test runs by default. Check the `cypress/videos/` directory for playback.
2. **Screenshots on Failure**: Cypress takes screenshots of failed tests automatically, available in `cypress/screenshots/`.
3. **Use Cypress Dashboard**: For advanced debugging, integrate with the [Cypress Dashboard](https://www.cypress.io/dashboard/).

---

With these setups, Cypress ensures robust testing coverage for both component and end-to-end testing scenarios in your React project. Let me know if you need further assistance!
