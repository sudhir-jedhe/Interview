Here are more meaningful, descriptive variable and function names for all three approaches.

## **1. Using&#x20;**`split()`

```javascript
const filePath = "folder_1/folder_2/file.html";

function getLastSegmentFromPath() {
  const pathSegments = filePath.split("/");

  const lastSegment = pathSegments[pathSegments.length - 1];

  console.log(lastSegment);
}

getLastSegmentFromPath();

// Output: file.html
```

## **2. Using&#x20;**`substring()`**&#x20;and&#x20;**`lastIndexOf()`

```javascript
const filePath = "folder_1/folder_2/file.html";

function getLastSegmentFromPath() {
  const lastSlashIndex = filePath.lastIndexOf("/");

  const lastSegment = filePath.substring(lastSlashIndex + 1);

  console.log(lastSegment);
}

getLastSegmentFromPath();

// Output: file.html
```

## **3. Using&#x20;**`split()`**&#x20;and&#x20;**`pop()`

```javascript
const filePath = "folder_1/folder_2/file.html";

function getLastSegmentFromPath() {
  const lastSegment = filePath.split("/").pop();

  console.log(lastSegment);
}

getLastSegmentFromPath();

// Output: file.html
```

## **4. Recommended reusable function**

Instead of using a global variable and `console.log()`, pass the path as an argument and return the result.

```javascript
const getLastPathSegment = (filePath) => {
  return filePath.substring(filePath.lastIndexOf("/") + 1);
};

console.log(getLastPathSegment("folder_1/folder_2/file.html"));

// "file.html"
```

## **Naming improvements**

| Original name          | Recommended name       |
| ---------------------- | ---------------------- |
| `str`                  | `filePath`             |
| `GFG_FUN()`            | `getLastPathSegment()` |
| `str` after split      | `pathSegments`         |
| `str[str.length - 1]`  | `lastSegment`          |
| `str.lastIndexOf("/")` | `lastSlashIndex`       |

**Recommendation:** Use `getLastPathSegment()` because it clearly describes the function's purpose and can be reused with different file paths.
