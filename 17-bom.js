/*
========================================
Module 16: BOM (Browser Object Model)
========================================

Topics Covered:
 * - window
 * - history
 * - location
 * - navigator
 * - screen
 * - setTimeout()
 * - setInterval()
 * - clearTimeout()
 * - clearInterval()

------------------------------------------------------
How to use this file:
1. Read the theory for each topic (add your notes below each heading).
2. Write small code examples under each topic.
3. Run this file with Node.js (node 17-bom.js) or in the browser console.
4. Add the console output as a comment under each example.
5. Add interview-relevant notes at the bottom.
========================================
*/


// ============================
// THEORY NOTES
// ============================
// (Write short notes for each topic here)



// ==========================================
// JavaScript BOM (Browser Object Model)
// ==========================================

// BOM Browser ko JavaScript se control karne ki
// facility deta hai.

// Browser Objects:
// window
// document
// navigator
// location
// history
// screen

// ==========================================
// 1. window Object
// ==========================================

// Global object

console.log(window);

// alert()

alert("Welcome to JavaScript!");

// confirm()

let result = confirm("Are you sure?");

console.log(result);

// prompt()

let name = prompt("Enter your name");

console.log(name);

// ==========================================
// 2. window Properties
// ==========================================

console.log(window.innerWidth);

console.log(window.innerHeight);

// ==========================================
// 3. location Object
// ==========================================

// Current URL

console.log(location.href);

// Host Name

console.log(location.hostname);

// Path

console.log(location.pathname);

// Protocol

console.log(location.protocol);

// Reload Page

// location.reload();

// Redirect

// location.href = "https://google.com";

// ==========================================
// 4. navigator Object
// ==========================================

// Browser Information

console.log(navigator.userAgent);

console.log(navigator.language);

console.log(navigator.onLine);

// ==========================================
// 5. history Object
// ==========================================

// Previous Page

// history.back();

// Next Page

// history.forward();

// Go to specific page

// history.go(-1);

// ==========================================
// 6. screen Object
// ==========================================

console.log(screen.width);

console.log(screen.height);

console.log(screen.colorDepth);

// ==========================================
// 7. setTimeout()
// ==========================================

// Executes once

setTimeout(() => {
    console.log("Hello after 3 seconds");
}, 3000);

// ==========================================
// 8. clearTimeout()
// ==========================================

let timer = setTimeout(() => {
    console.log("This will not run");
}, 5000);

clearTimeout(timer);

// ==========================================
// 9. setInterval()
// ==========================================

// Executes repeatedly

let interval = setInterval(() => {
    console.log("Running...");
}, 1000);

// ==========================================
// 10. clearInterval()
// ==========================================

clearInterval(interval);

// ==========================================
// Practice Examples
// ==========================================

// Show Welcome Message

alert("Welcome Tushar!");

// Ask User Name

let username = prompt("Enter Your Name");

alert("Hello " + username);

// Check Internet

console.log(navigator.onLine);