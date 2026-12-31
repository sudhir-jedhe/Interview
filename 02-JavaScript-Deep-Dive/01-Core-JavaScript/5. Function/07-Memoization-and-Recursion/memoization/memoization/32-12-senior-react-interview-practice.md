# **12. Senior React interview practice**

Try these scenario-based questions. They test whether you can apply memoization rather than just define it.

**Memoization knowledge check**

8/8 answered

**Q1. A component filters 10,000 products. Updating an unrelated text input repeats the filtering. What should you consider first?**

React.memo on the input

useMemo for the filtered result

useCallback for every function

useEffect with an empty dependency array

**Incorrect – useMemo for the filtered result**

useMemo caches the derived product list while its dependencies remain unchanged.

**Q2. A React.memo child keeps rendering because the parent passes a new callback every render. What is the relevant optimization?**

useMemo for the JSX

useCallback for the callback

useEffect for the callback

useRef for every prop

**Correct**

useCallback can preserve the callback reference, allowing React.memo to compare props successfully.

**Q3. A memoized JavaScript function returns 0. The next call calculates again because the cache check is if (cache[key]). What is the fix?**

Use cache.has(key)

Use Boolean(cache[key])

Use cache.length

Use JSON.stringify

**Incorrect – Use cache.has(key)**

A cached zero is falsy. Check key existence rather than the cached value's truthiness.

**Q4. A React.memo component consumes a context. The context value changes, but its props remain identical. What happens?**

It can never render again

It still renders due to the context update

React.memo freezes the context

The context update is ignored

**Incorrect – It still renders due to the context update**

React.memo does not block updates from context consumed by the component.

**Q5. A developer uses useMemo for a calculation that takes almost no time. What is the best senior-level response?**

Always memoize every calculation

Memoization is mandatory in React

Measure first; the overhead may outweigh the benefit

Replace it with useEffect

**Correct**

Memoization is a performance optimization, not a requirement.

**Q6. A search field sends an API request on every keystroke. Is useMemo alone the correct solution?**

Yes, it prevents all API calls

No; consider debouncing and request management

Use React.memo on fetch

Use useCallback with an empty array

**Incorrect – No; consider debouncing and request management**

Memoization caches computations; debouncing reduces the frequency of rapidly triggered requests.

**Q7. A memoized function accepts two arguments. Which key strategy is safer than using only the first argument?**

Use args[0]

Use the complete argument tuple with a suitable key strategy

Use the function name

Use the current timestamp

**Correct**

Every argument that affects the result must participate in cache lookup.

**Q8. How should you confirm a React optimization actually helped?**

Count the number of useMemo hooks

Assume React.memo improved performance

Measure with React DevTools Profiler and compare

Add console.log everywhere permanently

**Correct**

Profiling and before-and-after measurement establish whether an optimization helped.

