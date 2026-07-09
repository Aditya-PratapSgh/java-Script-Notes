// ==========================================
// JavaScript Loops
// ==========================================

// Loops ka use ek hi code ko baar-baar execute karne ke liye hota hai.

// Example:
// Agar hume "Hello" 10 baar print karna ho,
// to 10 baar console.log() likhne ki zarurat nahi.
// Hum loop ka use karte hain.

// ==========================================
// 1. for Loop
// ==========================================

// Syntax

for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// Output
// 1
// 2
// 3
// 4
// 5

// ==========================================
// Print Hello 5 Times
// ==========================================

for (let i = 1; i <= 5; i++) {
    console.log("Hello");
}

// ==========================================
// Even Numbers
// ==========================================

for (let i = 2; i <= 20; i += 2) {
    console.log(i);
}

// ==========================================
// Odd Numbers
// ==========================================

for (let i = 1; i <= 20; i += 2) {
    console.log(i);
}

// ==========================================
// Reverse Loop
// ==========================================

for (let i = 10; i >= 1; i--) {
    console.log(i);
}

// ==========================================
// while Loop
// ==========================================

// Syntax

let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}

// ==========================================
// do...while Loop
// ==========================================

// do...while loop kam se kam ek baar execute hota hai.

let num = 1;

do {
    console.log(num);
    num++;
}
while (num <= 5);

// ==========================================
// Infinite Loop
// ==========================================

// while(true){
//     console.log("Infinite Loop");
// }

// Hamesha condition ko false hone ka chance do.

// ==========================================
// break Statement
// ==========================================

for (let i = 1; i <= 10; i++) {

    if (i == 6) {
        break;
    }

    console.log(i);
}

// Output
// 1 2 3 4 5

// ==========================================
// continue Statement
// ==========================================

for (let i = 1; i <= 10; i++) {

    if (i == 5) {
        continue;
    }

    console.log(i);
}

// Output
// 1 2 3 4 6 7 8 9 10

// ==========================================
// Nested Loop
// ==========================================

for (let i = 1; i <= 3; i++) {

    for (let j = 1; j <= 3; j++) {
        console.log(i, j);
    }

}

// ==========================================
// Multiplication Table
// ==========================================

let table = 5;

for (let i = 1; i <= 10; i++) {
    console.log(`${table} x ${i} = ${table * i}`);
}

// ==========================================
// Sum of Numbers
// ==========================================

let sum = 0;

for (let i = 1; i <= 10; i++) {
    sum += i;
}

console.log(sum);

// Output
// 55

// ==========================================
// Factorial
// ==========================================

let fact = 1;

for (let i = 1; i <= 5; i++) {
    fact *= i;
}

console.log(fact);

// Output
// 120

// ==========================================
// Loop Through String
// ==========================================

let name = "Tushar";

for (let i = 0; i < name.length; i++) {
    console.log(name[i]);
}

// ==========================================
// Loop Through Array
// ==========================================

let fruits = ["Apple", "Banana", "Mango"];

for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

// ==========================================
// for...of Loop
// ==========================================

// Array aur String ke liye use hota hai.

let colors = ["Red", "Green", "Blue"];

for (let color of colors) {
    console.log(color);
}

// String Example

let language = "JavaScript";

for (let ch of language) {
    console.log(ch);
}

// ==========================================
// for...in Loop
// ==========================================

// Object ki properties iterate karne ke liye.

let student = {
    name: "Tushar",
    age: 20,
    city: "Delhi"
};

for (let key in student) {
    console.log(key, student[key]);
}