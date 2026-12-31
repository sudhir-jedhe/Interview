# What Are The Different Ways To Create Sparse

30. ### What are the different ways to create sparse arrays?

     There are 4 different ways to create sparse arrays in JavaScript
     1. **Array literal:** Omit a value when using the array literal

        ```js
        const justiceLeague = ["Superman", "Aquaman", , "Batman"];
        console.log(justiceLeague); // ['Superman', 'Aquaman', empty ,'Batman']
        ```

     2. **Array() constructor:** Invoking Array(length) or new Array(length)

        ```js
        const array = Array(3);
        console.log(array); // [empty, empty ,empty]
        ```

     3. **Delete operator:** Using delete array[index] operator on the array

        ```js
        const justiceLeague = ["Superman", "Aquaman", "Batman"];
        delete justiceLeague[1];
        console.log(justiceLeague); // ['Superman', empty, ,'Batman']
        ```

     4. **Increase length property:** Increasing length property of an array

        ```js
        const justiceLeague = ["Superman", "Aquaman", "Batman"];
        justiceLeague.length = 5;
        console.log(justiceLeague); // ['Superman', 'Aquaman', 'Batman', empty, empty]
        ```

     **[⬆ Back to Top](#table-of-contents)**

