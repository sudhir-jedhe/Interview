# create-an-array-of-objects-from-multiple-arrays

```js
let booksCatalog = [
  {
    book_id: 1,
    book_name: "Live Life Happily..!!",
    book_author: "Aman",
    book_copies: 10,
  },
  {
    book_id: 2,
    book_name: "Be Energetic Always..!!",
    book_author: "Ram",
    book_copies: 20,
  },
  {
    book_id: 3,
    book_name: "Earn Respect..!!",
    book_author: "Shyam",
    book_copies: 30,
  },
];
console.log(booksCatalog);

/************************************************** */

let bookIds = [1, 2, 3];

let bookNames = [
  "Live Life Happily..!!",
  "Be Energetic Always..!!",
  "Earn Respect..!!",
];

let bookAuthors = ["Aman", "Ram", "Shyam"];

let bookCopies = [10, 20, 30];

let mappedBooks = bookIds.map((bookId, bookIndex) => {
  return {
    id: bookId,
    book_name: bookNames[bookIndex],
    book_author: bookAuthors[bookIndex],
    book_copies: bookCopies[bookIndex],
  };
});
console.log(mappedBooks);

/********************************************************** */
const playerNumbers = [1, 2, 3];
const playerNames = ["Virat kohli", "Ab de villiers", "Glenn Maxwell"];
const playerCountries = ["India", "South africa", "Australia"];

for (let playerIndex = 0; playerIndex < playerNumbers.length; playerIndex++) {
  const playerRecord = {
    no: playerNumbers[playerIndex],
    Player_name: playerNames[playerIndex],
    country_name: playerCountries[playerIndex],
  };
  console.log(playerRecord);
}
```
