# Last duplicate element in a sorted array

```js
/*
Input : arr[] = {1, 5, 5, 6, 6, 7}
Output :
Last index: 4
Last duplicate item: 6

Input : arr[] = {1, 2, 3, 4, 5}
Output : No duplicate found
*/

function findLastDuplicate(sortedNumbers, arrayLength) 
{
    // if array is null or size is less 
    // than equal to 0 return
    if (sortedNumbers == null || arrayLength <= 0) 
        return;
       
    // compare elements and return last
    // duplicate and its index
    for (let index = arrayLength - 1; index > 0; index--) 
    {
        if (sortedNumbers[index] == sortedNumbers[index - 1]) 
        {
        document.write("Last index:" + index + "<br/>");
        document.write("Last duplicate item: "
                          + sortedNumbers[index] + "<br/>");
        return;
        }
    }
       
    // If we reach here, then no duplicate
    // found.
    document.write("no duplicate found");
}

// Driver code

    let sortedNumbers = [1, 5, 5, 6, 6, 7, 9];
    let arrayLength = sortedNumbers.length;
    findLastDuplicate(sortedNumbers, arrayLength);

    /***************************************** */
    var sampleNumbers = [1, 5, 5, 6, 6, 7];
 
    function findLastDuplicateIndex(numbers) {
        var lastDuplicateIndex = numbers.reduce((lastFoundIndex, currentValue, currentIndex)=> 
                    numbers.indexOf(currentValue)!= currentIndex ? currentIndex : lastFoundIndex, -1);
        return lastDuplicateIndex;
    }
 
    let duplicateIndex = findLastDuplicateIndex(sampleNumbers);
    if( duplicateIndex != -1){
        console.log('Last index: ',duplicateIndex);
        console.log('Last duplicate item : ',sampleNumbers[duplicateIndex])
    }
    else{
        console.log('no duplicate found')
    }
```
