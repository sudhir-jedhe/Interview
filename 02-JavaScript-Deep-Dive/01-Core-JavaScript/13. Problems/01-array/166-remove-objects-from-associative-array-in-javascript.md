# remove-objects-from-associative-array-in-javascript

```js
function removeEntryUsingDeleteBracket() {
 // Declaring an associative
 // array of objects
 let associativeMap = new Object();

 // Adding objects in array
 associativeMap['key'] = 'Value';
 associativeMap['geeks'] = 'GeeksforGeeks';
 associativeMap['name'] = 'Rajnish';

 // Checking object exist or not
 console.log(associativeMap['name']);

 // Removing object from
 // associative array
 delete associativeMap['name'];

 // It gives result as undefined
 // as object is deleted
 console.log(associativeMap['name']);
}

// Calling function
removeEntryUsingDeleteBracket();

/***************************************************** */


function removeEntryUsingDeleteDot() {
 // Declaring an associative
 // array of objects
 let associativeMap = new Object();

 // Adding objects in array
 associativeMap['key'] = 'Value';
 associativeMap['geeks'] = 'GeeksforGeeks';
 associativeMap['name'] = 'Rajnish';

 // Checking object exist or not
 console.log(associativeMap['geeks']);

 // Removing object from
 // associative array
 delete associativeMap.geeks;

 // It gives result as undefined
 // as object is deleted
 console.log(associativeMap['geeks']);
}

// Calling function
removeEntryUsingDeleteDot();

/************************************ */
function removeEntryUsingObjectEntries() {
 // Declaring an associative
 // array of objects
 let associativeMap = new Object();

 // Adding objects in array
 associativeMap['key'] = 'Value';
 associativeMap['geeks'] = 'GeeksforGeeks';
 associativeMap['name'] = 'JavaScript';

 // Checking object exist or not
 console.log(associativeMap['name']);

 // Removing object from
 // associative array
 const filteredMap = Object.fromEntries(
 Object.entries(associativeMap).filter(([entryKey]) => entryKey !== 'name')
 );

 // It gives result as undefined
 // as object is deleted
 return filteredMap;
}

// Calling function
console.log(removeEntryUsingObjectEntries());


/****************************** */
function removeEntryUsingLodashOmit() {
    const lodash = require("lodash"); 
    
        // Declaring an associative
        // array of objects
        let associativeMap = new Object();
    
        // Adding objects in array
        associativeMap['key'] = 'Value';
        associativeMap['geeks'] = 'GeeksforGeeks';
        associativeMap['name'] = 'JavaScript';
    
        // Checking object exist or not
        console.log(associativeMap['key']);
    
        // Removing object from
        // associative array
        const filteredMap = lodash.omit(associativeMap, 'key');
    
        // It gives result as undefined
        // as object is deleted
        return filteredMap;
    }
    
    // Calling function
    console.log(removeEntryUsingLodashOmit());
```
