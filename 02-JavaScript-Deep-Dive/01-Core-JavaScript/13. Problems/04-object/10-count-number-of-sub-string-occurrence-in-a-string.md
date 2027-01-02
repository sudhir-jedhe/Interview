# count-number-of-sub-string-occurrence-in-a-string

```js
Input:
String:- 'aaa'
Sub-string:- 'aa'

Output:
//Overlapping (Will check at every next character)
2    
//'aa' found at first and second position and 'aa' also found at second and third position

//Non-Overlapping (Will check at an interval of sub-strings length)
1
//'aa' found at first and second position then it will check for 3 and 4 the position, as 4 the elements does not exit so it returns 1 count only.


//For case sensitive
var caseSensitiveText = "Checking in regular expressions.";
var caseSensitiveMatchCount = (caseSensitiveText.match(/in/g) || []).length;  // /g checks whole string till end
console.log(caseSensitiveMatchCount);

//For case - insensitive 
var caseInsensitiveText = "Checking IN regular expressions In case - iNsensitive.";
var caseInsensitiveMatchCount = (caseInsensitiveText.match(/in/gi) || []).length; // /gi check whole string and ignores case sensitivity
console.log(caseInsensitiveMatchCount);




function countSubStrings(sourceText, targetSubstring) {
    //if string and sub-string is undefined then append it with blank strings as we are going to use string method.
    sourceText += "";  
    targetSubstring += "";

    if (targetSubstring.length <= 0) return (sourceText.length + 1);

    var occurrenceCount = 0, searchIndex = 0, advanceStep = targetSubstring.length;

    while (true){
        searchIndex = sourceText.indexOf(targetSubstring, searchIndex);
        if (searchIndex >= 0) {
            ++occurrenceCount;
            searchIndex += advanceStep;
        } else{ 
           break;
        }
    }
    return occurrenceCount;
}



function countSubStrings(sourceText, targetSubstring) {
    //if string and sub-string is undefined then append it with blank strings as we are going to use string method.
    sourceText += "";  
    targetSubstring += "";

    if (targetSubstring.length <= 0) return (sourceText.length + 1);

    var occurrenceCount = 0, searchIndex = 0, advanceStep = 1;

    while (true){
        searchIndex = sourceText.indexOf(targetSubstring, searchIndex);
        if (searchIndex >= 0) {
            ++occurrenceCount;
            searchIndex += advanceStep;
        } else{ 
           break;
        }
    }
    return occurrenceCount;
}
```
