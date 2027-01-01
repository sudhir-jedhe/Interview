# React Re Render 6 Context

````js
// This is a React Quiz from BFE.dev

import * as React from 'react'
import { useState, createContext, useEffect, useContext} from 'react'
import { createRoot } from 'react-dom/client'

const MyContext = createContext(0);

function B({children}) {
  const count = useContext(MyContext)
  console.log('B')
  return children
}

const A = ({children}) => {
  const [state, setState] = useState(0)
  console.log('A')
  useEffect(() => {
    setState(state => state + 1)
  }, [])
  return <MyContext.Provider value={state}>
    {children}
  </MyContext.Provider>
}

function C() {
  console.log('C')
  return null
}

function D() {
  console.log('D')
  return null
}
function App() {
  console.log('App')
  return <A><B><C/></B><D/></A>
}

const root = createRoot(document.getElementById('root'));
root.render(<App/>)



    ```


```text
"App"
"A"
"B"
"C"
"D"
"A"
"B"

````

### Step-by-Step Breakdown

**1. Initial Render**

- **`App`** renders and logs **`"App"`**.
- **`A`** renders with `state = 0`, logs **`"A"`**, and queues its `useEffect`.
- **`B`** renders, subscribes to `MyContext` (`0`), and logs **`"B"`**.
- **`C`** (as `children` of `B`) renders and logs **`"C"`**.
- **`D`** (sibling child of `A`) renders and logs **`"D"`**.

**2. Effect & State Update**

- `A`'s `useEffect` runs on mount and triggers `setState(state => state + 1)`.

**3. Re-render & Context Propagation**

- **`A`** re-renders with `state = 1` and logs **`"A"`**.
- **`App`** did not re-render, so all React elements passed as `children` retain their exact object references (`prevProps.children === nextProps.children`).
- **`B`** consumes `MyContext` via `useContext`. Because the context provider's value changed from `0` to `1`, React forces **`B`** to re-render, logging **`"B"`**.
- **`C`** is passed into `B` as `children`. Because `children` is referentially identical and `C` does not consume the context, React bails out of re-rendering **`C`**.
- **`D`** is a child of `A` that does not consume `MyContext`. Because its element reference is unchanged, React bails out of re-rendering **`D`** as well.
