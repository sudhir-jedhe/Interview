# **12. Interview practice — test your understanding**

**Senior JavaScript coding quiz**

7/7 answered

**1. What does map() do when an array contains a hole?**

Calls callback with undefined

Skips the index and preserves the hole

Removes the index

Throws TypeError

**Incorrect — Skips the index and preserves the hole**

map() skips missing properties and creates a corresponding hole in the result.

**2. What happens when reduce() receives an empty array without an initial value?**

Returns undefined

Returns 0

Throws TypeError

Returns an empty array

**Correct**

There is no element to use as the initial accumulator.

**3. What does filter() return when its callback returns a truthy string?**

Throws TypeError

Keeps the element

Keeps only the string

Converts the element to a string

**Correct**

The callback result is evaluated for truthiness.

**4. What does flat(2) do?**

Flattens exactly two nested arrays everywhere

Flattens up to two levels

Flattens only arrays of length two

Flattens everything

**Incorrect — Flattens up to two levels**

Depth specifies the maximum number of nested array levels to flatten.

**5. Which check best distinguishes a hole from an explicit undefined value?**

arr[i] !== undefined

Boolean(arr[i])

i in arr

typeof arr[i]

**Incorrect — i in arr**

The in operator checks whether the property exists, including inherited properties.

**6. What happens if an element is appended during map() execution?**

It is always visited

It is visited only if its value is truthy

It is not visited if its index is beyond the initially captured length

map() throws

**Incorrect — It is not visited if its index is beyond the initially captured length**

The iteration length is captured before callbacks execute.

**7. Which method produces a compact array after skipping holes?**

map()

filter()

reduce()

All of them

**Correct**

filter() adds only accepted existing elements to a new result array.

Submit answers

