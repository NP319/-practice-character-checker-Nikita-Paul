const readlineSync = require('readline-sync');

// Ask the user for a word or phrase
let phrase = readlineSync.question("Enter a word or phrase: ");

// Ask the user for an index number
let index = readlineSync.question("Enter a number (index): ");

// Convert the input to a number
index = Number(index);

// Use bracket notation to get the character
let character = phrase[index];

// Print out the character
console.log("The character at index " + index + " is: " + character);
