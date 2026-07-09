/*
========================================
Module 8: Strings
========================================

Topics Covered:
 * - length
 * - slice()
 * - substring()
 * - replace()
 * - replaceAll()
 * - toUpperCase()
 * - toLowerCase()
 * - trim()
 * - includes()
 * - startsWith()
 * - endsWith()
 * - split()
 * - concat()
 * - Template Literals

------------------------------------------------------
How to use this file:
1. Read the theory for each topic (add your notes below each heading).
2. Write small code examples under each topic.
3. Run this file with Node.js (node 09-strings.js) or in the browser console.
4. Add the console output as a comment under each example.
5. Add interview-relevant notes at the bottom.
========================================
*/


// ==========================================
// JavaScript Strings
// ==========================================

// String characters ka collection hota hai.
// String ko single quotes (''),
// double quotes ("") ya backticks (``) me likha ja sakta hai.

// ==========================================
// 1. Creating Strings
// ==========================================

let str1 = "Hello";
let str2 = 'JavaScript';
let str3 = `Welcome`;

console.log(str1);
console.log(str2);
console.log(str3);

// ==========================================
// 2. String Length
// ==========================================

let language = "JavaScript";

console.log(language.length);

// ==========================================
// 3. Access Characters
// ==========================================

console.log(language[0]);
console.log(language[4]);

// ==========================================
// 4. toUpperCase()
// ==========================================

console.log(language.toUpperCase());

// ==========================================
// 5. toLowerCase()
// ==========================================

console.log(language.toLowerCase());

// ==========================================
// 6. trim()
// ==========================================

let user = "   Tushar   ";

console.log(user.trim());

// ==========================================
// 7. slice()
// ==========================================

let text = "JavaScript";

console.log(text.slice(0, 4));
console.log(text.slice(4));

// ==========================================
// 8. substring()
// ==========================================

console.log(text.substring(0, 4));

// ==========================================
// 9. replace()
// ==========================================

let sentence = "I love Java";

console.log(sentence.replace("Java", "JavaScript"));

// ==========================================
// 10. replaceAll()
// ==========================================

let msg = "Hi Hi Hi";

console.log(msg.replaceAll("Hi", "Hello"));

// ==========================================
// 11. includes()
// ==========================================

console.log(text.includes("Script"));
console.log(text.includes("Python"));

// ==========================================
// 12. startsWith()
// ==========================================

console.log(text.startsWith("Java"));

// ==========================================
// 13. endsWith()
// ==========================================

console.log(text.endsWith("Script"));

// ==========================================
// 14. indexOf()
// ==========================================

console.log(text.indexOf("S"));

// ==========================================
// 15. lastIndexOf()
// ==========================================

let word = "banana";

console.log(word.lastIndexOf("a"));

// ==========================================
// 16. concat()
// ==========================================

let first = "Hello";
let second = "World";

console.log(first.concat(" ", second));

// ==========================================
// 17. repeat()
// ==========================================

console.log("JS ".repeat(3));

// ==========================================
// 18. split()
// ==========================================

let names = "Ram,Shyam,Mohan";

console.log(names.split(","));

// ==========================================
// 19. Template Literals
// ==========================================

let name = "Tushar";
let age = 20;

console.log(`My name is ${name} and I am ${age} years old.`);

// ==========================================
// 20. Escape Characters
// ==========================================

console.log("Hello\nWorld");
console.log("Hello\tWorld");
console.log("He said \"Hello\"");

// ==========================================
// Loop Through String
// ==========================================

let city = "Delhi";

for (let ch of city) {
    console.log(ch);
}

// ==========================================
// Practice Examples
// ==========================================

// Reverse String

let original = "Java";
let reverse = "";

for (let i = original.length - 1; i >= 0; i--) {
    reverse += original[i];
}

console.log(reverse);

// Palindrome Check

let str = "madam";

let rev = "";

for (let i = str.length - 1; i >= 0; i--) {
    rev += str[i];
}

if (str === rev) {
    console.log("Palindrome");
} else {
    console.log("Not Palindrome");
}
///////////

length          // Length of string

toUpperCase()   // Uppercase

toLowerCase()   // Lowercase

trim()          // Remove extra spaces

slice()         // Extract part of string

substring()     // Extract characters

replace()       // Replace first occurrence

replaceAll()    // Replace all occurrences

includes()      // Check text exists

startsWith()    // Check beginning

endsWith()      // Check ending

indexOf()       // First index

lastIndexOf()   // Last index

concat()        // Join strings

repeat()        // Repeat string

split()         // Convert string into array