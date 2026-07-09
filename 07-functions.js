// ==========================================
// JavaScript Functions
// ==========================================

// Function ek reusable block of code hota hai.
// Ek baar function banao aur jitni baar chahe use karo.

// ==========================================
// 1. Function Declaration
// ==========================================

function greet() {
    console.log("Hello, Welcome to JavaScript!");
}

greet();

// ==========================================
// 2. Function with Parameters
// ==========================================

// Parameters = Function ke input

function greetUser(name) {
    console.log("Hello " + name);
}

greetUser("Tushar");
greetUser("Rahul");

// ==========================================
// 3. Function with Multiple Parameters
// ==========================================

function add(a, b) {
    console.log(a + b);
}

add(10, 20);

// ==========================================
// 4. Function with Return
// ==========================================

// return value ko function ke bahar bhejta hai.

function sum(a, b) {
    return a + b;
}

let result = sum(5, 7);
console.log(result);

// ==========================================
// 5. Function Expression
// ==========================================

// Function ko variable me store karna.

const multiply = function (a, b) {
    return a * b;
};

console.log(multiply(4, 5));

// ==========================================
// 6. Anonymous Function
// ==========================================

// Jiska koi naam nahi hota.

const message = function () {
    console.log("Anonymous Function");
};

message();

// ==========================================
// 7. Default Parameters
// ==========================================

function welcome(name = "Guest") {
    console.log("Welcome " + name);
}

welcome();
welcome("Tushar");

// ==========================================
// 8. Return Statement
// ==========================================

function square(num) {
    return num * num;
}

console.log(square(6));

// ==========================================
// 9. Early Return
// ==========================================

function checkAge(age) {

    if (age < 18) {
        return "Not Eligible";
    }

    return "Eligible";
}

console.log(checkAge(20));

// ==========================================
// 10. Scope
// ==========================================

// Local Scope

function test() {
    let x = 10;
    console.log(x);
}

test();

// console.log(x); // Error

// ==========================================
// Global Scope
// ==========================================

let city = "Delhi";

function showCity() {
    console.log(city);
}

showCity();

// ==========================================
// 11. Nested Function
// ==========================================

function outer() {

    function inner() {
        console.log("Inner Function");
    }

    inner();
}

outer();

// ==========================================
// 12. Callback Function
// ==========================================

function greet(callback) {

    console.log("Hello");

    callback();
}

function bye() {
    console.log("Good Bye");
}

greet(bye);

// ==========================================
// 13. Recursion
// ==========================================

// Function khud ko call karta hai.

function countdown(num) {

    if (num === 0) {
        return;
    }

    console.log(num);

    countdown(num - 1);
}

countdown(5);

// ==========================================
// Practice Examples
// ==========================================

// Even or Odd

function evenOdd(num) {

    if (num % 2 === 0) {
        return "Even";
    }

    return "Odd";
}

console.log(evenOdd(10));

// Maximum Number

function maximum(a, b) {

    if (a > b) {
        return a;
    }

    return b;
}

console.log(maximum(50, 80));

// Factorial

function factorial(n) {

    let fact = 1;

    for (let i = 1; i <= n; i++) {
        fact *= i;
    }

    return fact;
}

console.log(factorial(5));