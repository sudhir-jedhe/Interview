# Balanced Parentheses

```js
# An algorithm to check if an expressions (parentheses) given in a string are balanced or not

Input:
'[{}]'
'[{}{}{}}]'

Output:
true
false

```js
// stack
function ParenthesesStack() {
  var stackItems = [];
  var topIndex = 0;
  //other methods go here

  //Push an item in the Stack
  this.push = function (bracket) {
    stackItems[topIndex++] = bracket;
  };
  //topIndex++, first performs the operation then increments the value

  //Pop an item from the Stack
  this.pop = function () {
    return stackItems[--topIndex];
  };
  //--topIndex, first decrements the value then performs the operation

  //Peek top item from the Stack
  this.peek = function () {
    return stackItems[topIndex - 1];
  };

  //Is Stack empty
  this.isEmpty = function () {
    return topIndex === 0;
  };

  //Clear the Stack
  this.clear = function () {
    topIndex = 0;
  };

  //Size of the Stack
  this.size = function () {
    return topIndex;
  };
}

//Function to check balanced parentheses
let checkBalancedParentheses = (expression) => {
  //Create a stack
  let bracketStack = new ParenthesesStack();

  for (let charIndex = 0; charIndex < expression.length; charIndex++) {
    if (
      expression[charIndex] == "{" ||
      expression[charIndex] == "(" ||
      expression[charIndex] == "["
    ) {
      bracketStack.push(expression[charIndex]);
    }

    if (
      expression[charIndex] == "}" ||
      expression[charIndex] == ")" ||
      expression[charIndex] == "]"
    ) {
      //return false if stack is empty
      if (bracketStack.isEmpty()) {
        return false;
      }

      //Pop an item from the stack and check if it matches the corresponding parentheses
      let lastOpenBracket = bracketStack.pop();
      if (lastOpenBracket == "{" && expression[charIndex] != "}") {
        return false;
      } else if (lastOpenBracket == "[" && expression[charIndex] != "]") {
        return false;
      } else if (lastOpenBracket == "(" && expression[charIndex] != ")") {
        return false;
      }
    }
  }
  //If stack is empty after traversing the string then return true
  if (bracketStack.isEmpty()) {
    return true;
  } else {
    return false;
  }
};

  Input:
console.log(checkBalancedParentheses("[{}]"));
console.log(checkBalancedParentheses("[{}{}{}{]"));
console.log(checkBalancedParentheses("({[]}){}[][({})]"));

Output:
//How it works
/*
   bracketStack = new ParenthesesStack();
   loop
   each character of string
   first character = '['
   if(character == '{' || character == '[' || character == '('){
     bracketStack.push(character)     = ['[']
   }
   second character = '{'
   if(character == '{' || character == '[' || character == '('){
     bracketStack.push(character)     = ['{','[']
   }
   third character = '}'
   if(character == '}' || character == ']' || character == ')'){
     //Condition is false
     if(bracketStack.isEmpty()){
       return false;
     }

     var lastOpenBracket = bracketStack.pop(); lastOpenBracket = '{'
     //Condition is false
     if(lastOpenBracket == '{' && expression[charIndex] != '}'){
      return false
     }
   }

   do the same for all the characters in the string
   in the end, check if the stack is empty or not
   return true if empty else return false;
*/

```

true
false
true
