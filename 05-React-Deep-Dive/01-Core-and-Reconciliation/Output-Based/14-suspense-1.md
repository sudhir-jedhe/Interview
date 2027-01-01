# Suspense 1

````js
// This is a React Quiz from BFE.dev

import * as React from 'react'
import { useState, memo, createContext, useEffect, useContext} from 'react'
import { createRoot } from 'react-dom/client'

const MyContext = createContext(0);

function B() {
  const count = useContext(MyContext)
  console.log('B')
  return null
}

const A = memo(() => {
  console.log('A')
  return <B/>
})

function C() {
  console.log('C')
  return null
}
function App() {
  const [state, setState] = useState(0)
  useEffect(() => {
    setState(state => state + 1)
  }, [])
  console.log('App')
  return <MyContext.Provider value={state}>
    <A/>
    <C/>
  </MyContext.Provider>
}

const root = createRoot(document.getElementById('root'));
root.render(<App/>)



    ```

```text
"App"
"A1"
"fallback"
"A1"
"A2"

````

### Step-by-Step Breakdown

**1. Initial Render (Suspension)**

- **`App`** renders first and logs **`"App"`**.
- React enters **`<Suspense>`** and begins rendering its child **`A`**.
- **`A`** starts executing and logs **`"A1"`**.
- `resource.get()` is called. Since `status` is `'pending'`, it creates a Promise, updates `status = 'fetching'`, and **throws the Promise**.
- Because the Promise is thrown, execution in `A` halts before reaching `"A2"`.
- The nearest `<Suspense>` boundary catches the thrown Promise, switches to the fallback branch, and renders **`Fallback`**, logging **`"fallback"`**.

**2. Promise Resolution & Re-render**

- After ~100ms, the `setTimeout` finishes: `data` is set to `1`, `status` is set to `'ready'`, and the Promise resolves.
- The resolved Promise notifies React that the suspended subtree is ready to retry rendering.
- React re-renders **`A`**:
- It logs **`"A1"`**.
- `resource.get()` is called again. Because `status === 'ready'`, it returns `1` without throwing.
- It logs **`"A2"`** and returns `<p>1</p>`.
