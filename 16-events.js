/*
========================================
Module 15: Events
========================================

Topics Covered:
 * - Click Events
 * - Mouse Events
 * - Keyboard Events
 * - Input Events
 * - Submit Events
 * - Change Events
 * - Scroll Events
 * - Event Object
 * - Event Bubbling
 * - Event Capturing
 * - Event Delegation

------------------------------------------------------
How to use this file:
1. Read the theory for each topic (add your notes below each heading).
2. Write small code examples under each topic.
3. Run this file with Node.js (node 16-events.js) or in the browser console.
4. Add the console output as a comment under each example.
5. Add interview-relevant notes at the bottom.
========================================
*/


// ============================
// THEORY NOTES
// ============================
// (Write short notes for each topic here)



// ==========================================
// JavaScript Events
// ==========================================

// Event kya hota hai?
// User ke action ko Event kehte hain.
// Jaise:
// Click
// Double Click
// Mouse Hover
// Keyboard Press
// Form Submit

// ==========================================
// 1. onclick Event
// ==========================================

let btn = document.querySelector("#btn");

btn.onclick = function () {
    console.log("Button Clicked");
};

// ==========================================
// 2. addEventListener()
// ==========================================

// Recommended way

btn.addEventListener("click", function () {
    console.log("Button Clicked using addEventListener");
});

// ==========================================
// 3. Arrow Function
// ==========================================

btn.addEventListener("click", () => {
    console.log("Arrow Function Event");
});

// ==========================================
// 4. Double Click Event
// ==========================================

btn.addEventListener("dblclick", () => {
    console.log("Double Click");
});

// ==========================================
// 5. Mouse Events
// ==========================================

btn.addEventListener("mouseenter", () => {
    console.log("Mouse Enter");
});

btn.addEventListener("mouseleave", () => {
    console.log("Mouse Leave");
});

btn.addEventListener("mouseover", () => {
    console.log("Mouse Over");
});

btn.addEventListener("mouseout", () => {
    console.log("Mouse Out");
});

// ==========================================
// 6. Keyboard Events
// ==========================================

let input = document.querySelector("#username");

input.addEventListener("keydown", () => {
    console.log("Key Down");
});

input.addEventListener("keyup", () => {
    console.log("Key Up");
});

input.addEventListener("keypress", () => {
    console.log("Key Press");
});

// ==========================================
// 7. Event Object
// ==========================================

btn.addEventListener("click", (event) => {

    console.log(event);

    console.log(event.type);

    console.log(event.target);

});

// ==========================================
// 8. Input Event
// ==========================================

input.addEventListener("input", () => {
    console.log(input.value);
});

// ==========================================
// 9. Change Event
// ==========================================

input.addEventListener("change", () => {
    console.log("Value Changed");
});

// ==========================================
// 10. Submit Event
// ==========================================

let form = document.querySelector("form");

form.addEventListener("submit", (event) => {

    event.preventDefault();

    console.log("Form Submitted");

});

// ==========================================
// 11. preventDefault()
// ==========================================

// Default browser action stop karta hai.

// Example

document.querySelector("a").addEventListener("click", (event) => {

    event.preventDefault();

    console.log("Link Disabled");

});

// ==========================================
// 12. Event Bubbling
// ==========================================

let parent = document.querySelector(".parent");
let child = document.querySelector(".child");

parent.addEventListener("click", () => {
    console.log("Parent Clicked");
});

child.addEventListener("click", () => {
    console.log("Child Clicked");
});

// ==========================================
// 13. stopPropagation()
// ==========================================

child.addEventListener("click", (event) => {

    event.stopPropagation();

    console.log("Propagation Stopped");

});

// ==========================================
// 14. Remove Event Listener
// ==========================================

function greet() {
    console.log("Hello");
}

btn.addEventListener("click", greet);

// Remove

btn.removeEventListener("click", greet);

