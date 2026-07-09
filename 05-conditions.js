// ========================================
// JavaScript Conditions
// ========================================

// Conditions ka use decision lene ke liye hota hai.
// Agar condition true hai to code chalega, warna nahi.

// ----------------------------------------
// 1. if Statement
// ----------------------------------------

let age = 20;

if (age >= 18) {
    console.log("You can vote.");
}

// ----------------------------------------
// 2. if...else Statement
// ----------------------------------------

let marks = 40;

if (marks >= 33) {
    console.log("Pass");
} else {
    console.log("Fail");
}

// ----------------------------------------
// 3. else if Statement
// ----------------------------------------

let score = 85;

if (score >= 90) {
    console.log("Grade A");
}
else if (score >= 75) {
    console.log("Grade B");
}
else if (score >= 60) {
    console.log("Grade C");
}
else {
    console.log("Fail");
}

// ----------------------------------------
// 4. Nested if
// ----------------------------------------

let isLoggedIn = true;
let isAdmin = false;

if (isLoggedIn) {

    if (isAdmin) {
        console.log("Welcome Admin");
    } else {
        console.log("Welcome User");
    }

}

// ----------------------------------------
// 5. Comparison Operators
// ----------------------------------------

console.log(10 > 5);     // true
console.log(10 < 5);     // false
console.log(10 >= 10);   // true
console.log(10 <= 5);    // false
console.log(10 == "10"); // true (only value)
console.log(10 === "10");// false (value + datatype)
console.log(10 != 5);    // true
console.log(10 !== "10");// true

// ----------------------------------------
// Difference between == and ===
// ----------------------------------------

console.log(5 == "5");   // true
console.log(5 === "5");  // false

// == checks only value
// === checks value + datatype

// ----------------------------------------
// 6. Logical Operators
// ----------------------------------------

let a = true;
let b = false;

console.log(a && b); // false
console.log(a || b); // true
console.log(!a);     // false

// && -> All conditions must be true
// || -> At least one condition true
// !  -> Opposite value

// ----------------------------------------
// 7. Ternary Operator
// ----------------------------------------

let num = 8;

let result = (num % 2 === 0) ? "Even" : "Odd";

console.log(result);

// Syntax:
// condition ? trueValue : falseValue

// ----------------------------------------
// 8. Switch Statement
// ----------------------------------------

let day = 3;

switch (day) {

    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    case 4:
        console.log("Thursday");
        break;

    default:
        console.log("Invalid Day");
}

// ----------------------------------------
// 9. Truthy and Falsy Values
// ----------------------------------------

// Falsy Values
// false
// 0
// ""
// null
// undefined
// NaN

if ("Hello") {
    console.log("Truthy");
}

if (0) {
    console.log("Won't execute");
}

// ----------------------------------------
// 10. Short Circuit
// ----------------------------------------

console.log(true && "Hello");   // Hello
console.log(false && "Hello");  // false

console.log(true || "World");   // true
console.log(false || "World");  // World

// ----------------------------------------
// Practice Examples
// ----------------------------------------

// Example 1

let temperature = 35;

if (temperature > 30) {
    console.log("Hot Weather");
} else {
    console.log("Cool Weather");
}

// Example 2

let username = "Tushar";
let password = "12345";

if (username === "Tushar" && password === "12345") {
    console.log("Login Successful");
} else {
    console.log("Invalid Credentials");
}

// Example 3

let number = -10;

if (number > 0) {
    console.log("Positive");
}
else if (number < 0) {
    console.log("Negative");
}
else {
    console.log("Zero");
}