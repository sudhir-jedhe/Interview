# typeof String Constructor vs. Primitive String (10.48.26 PM.png)

### 2. `typeof` String Constructor vs. Primitive String (`10.48.26 PM.png`)

```javascript
console.log(typeof new String(""));
console.log(typeof String(""));

```

* **`new String("")`:** Using `new` creates a wrapper object instance $\rightarrow$ `"object"`.
* **`String("")`:** Called without `new`, it performs type conversion and returns a primitive string $\rightarrow$ `"string"`.
* **Output:**

```text
object
string

```

---

