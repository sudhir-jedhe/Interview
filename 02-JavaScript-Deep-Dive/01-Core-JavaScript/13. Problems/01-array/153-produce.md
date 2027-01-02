# produce

```js
function deepCopy(sourceObject) {
    if (Array.isArray(sourceObject)) {
      const copiedArray = Array.isArray ? [] : {};
    
      for (const currentItem of sourceObject) {
        if (typeof currentItem === 'object') {
          copiedArray.push(deepCopy(currentItem));
        } else {
          copiedArray.push(currentItem);
        }
      }
      return copiedArray;
    }
    const copiedObject = {};
    const objectKeys = Object.keys(sourceObject);
    for (const propertyKey of objectKeys) {
      const propertyValue = sourceObject[propertyKey];
      if (typeof propertyValue === 'object') {
        copiedObject[propertyKey] = deepCopy(propertyValue);
      } else {
        copiedObject[propertyKey] = propertyValue;
      }
    }
    return copiedObject;
  }
  function compareAndReuse(baseValue, copiedValue) {
    let areEqual = true;
    if (typeof baseValue !== typeof copiedValue) {
      return false;
    }
    if (typeof copiedValue !== 'object') {
      return copiedValue === baseValue;
    }
    for (const propertyKey in copiedValue) {
      if (baseValue.hasOwnProperty(propertyKey)) {
        if (compareAndReuse(baseValue[propertyKey], copiedValue[propertyKey])) {
          copiedValue[propertyKey] = baseValue[propertyKey];
        } else {
          areEqual = false;
        }
      } else {
        areEqual = false;
      }
    }
    for (const propertyKey in baseValue) {
      if (!copiedValue.hasOwnProperty(propertyKey)) {
        areEqual = false;
      }
    }
    return areEqual;
  }
  /**
   * @param {any} baseState
   * @param {(draft: any) => any} recipe
   * @returns {any}
   */
  function produce(baseState, recipe) {
    const draftCopy = deepCopy(baseState);
    recipe(draftCopy);
    if (compareAndReuse(baseState, draftCopy)) {
      return baseState;
    }
    return draftCopy;
  }

  /************************************* */


  /**
 * @param {any} baseState
 * @param {(draft: any) => any} recipe
 * @returns {any}
 */
function produce(baseState, recipe) {
    // your code here
    let draftClone = JSON.parse(JSON.stringify(baseState));
    recipe(draftClone);
    if (JSON.stringify(draftClone) === JSON.stringify(baseState)) return baseState;
    reuseUnchangedBranches(baseState, draftClone);
    return draftClone;
  }
  function reuseUnchangedBranches(baseState, draftClone) {
    if (!baseState || !draftClone) return;
    const objectKeys = Object.keys(draftClone);
    for (let propertyKey of objectKeys) {
      if (JSON.stringify(baseState[propertyKey]) === JSON.stringify(draftClone[propertyKey])) {
        draftClone[propertyKey] = baseState[propertyKey];
      }
      if (typeof draftClone[propertyKey] === 'object') {
        reuseUnchangedBranches(baseState[propertyKey], draftClone[propertyKey]);
      }
    }
  }

  
  
```
