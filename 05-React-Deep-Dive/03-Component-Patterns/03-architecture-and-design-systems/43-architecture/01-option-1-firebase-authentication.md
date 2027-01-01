# Option 1: Firebase Authentication

#### **Option 1: Firebase Authentication**

1. Install Firebase SDK:

   ```bash
   npm install firebase
   ```

2. Configure Firebase:

   ```javascript
   import { initializeApp } from "firebase/app";
   import { getAuth } from "firebase/auth";

   const firebaseConfig = {
     apiKey: "YOUR_API_KEY",
     authDomain: "YOUR_AUTH_DOMAIN",
     projectId: "YOUR_PROJECT_ID",
   };

   const app = initializeApp(firebaseConfig);
   export const auth = getAuth(app);
   ```

3. Implement Sign-In:

   ```javascript
   import { signInWithEmailAndPassword } from "firebase/auth";
   import { auth } from "../services/firebase";

   const handleLogin = async (email, password) => {
     try {
       const user = await signInWithEmailAndPassword(auth, email, password);
       console.log(user);
     } catch (error) {
       console.error(error.message);
     }
   };
   ```

---

