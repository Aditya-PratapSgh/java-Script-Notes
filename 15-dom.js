/*
========================================
Module 14: DOM (Document Object Model)
========================================

Topics Covered:
 * - getElementById()
 * - querySelector()
 * - querySelectorAll()
 * - getElementsByClassName()
 * - innerHTML
 * - innerText
 * - textContent
 * - style
 * - classList
 * - setAttribute()
 * - removeAttribute()
 * - Create Elements
 * - Append
 * - Remove
 * - Replace

------------------------------------------------------
How to use this file:
1. Read the theory for each topic (add your notes below each heading).
2. Write small code examples under each topic.
3. Run this file with Node.js (node 15-dom.js) or in the browser console.
4. Add the console output as a comment under each example.
5. Add interview-relevant notes at the bottom.
========================================
*/


// ============================
// THEORY NOTES
// ============================
// (Write short notes for each topic here)



// ==========================================
// JavaScript DOM (Document Object Model)
// ==========================================

// DOM (Document Object Model)
// Browser HTML page ko JavaScript Object ke form me represent karta hai.

// JavaScript ki help se hum HTML elements ko
// Access, Modify, Add aur Delete kar sakte hain.

// ==========================================
// 1. Selecting Elements
// ==========================================

// By ID

let heading = document.getElementById("heading");

console.log(heading);

// ------------------------------------------

// By Class Name

let boxes = document.getElementsByClassName("box");

console.log(boxes);

// ------------------------------------------

// By Tag Name

let paragraphs = document.getElementsByTagName("p");

console.log(paragraphs);

// ------------------------------------------

// querySelector()

let title = document.querySelector("#heading");

console.log(title);

// First matching element return karta hai.

// ------------------------------------------

// querySelectorAll()

let allParagraphs = document.querySelectorAll("p");

console.log(allParagraphs);

// Sabhi matching elements return karta hai.

// ==========================================
// 2. Change Content
// ==========================================

heading.innerHTML = "<h2>Welcome</h2>";

heading.innerText = "Hello JavaScript";

heading.textContent = "DOM Tutorial";

// ==========================================
// 3. Change CSS
// ==========================================

heading.style.color = "blue";
heading.style.backgroundColor = "yellow";
heading.style.fontSize = "30px";

// ==========================================
// 4. Get and Set Attributes
// ==========================================

let image = document.querySelector("img");

console.log(image.getAttribute("src"));

image.setAttribute("alt", "Nature Image");

// ==========================================
// 5. classList
// ==========================================

heading.classList.add("active");

heading.classList.remove("active");

heading.classList.toggle("dark");

// ==========================================
// 6. Create New Element
// ==========================================

let newPara = document.createElement("p");

newPara.innerText = "This is a new paragraph.";

document.body.appendChild(newPara);

// ==========================================
// 7. Remove Element
// ==========================================

newPara.remove();

// ==========================================
// 8. Append Elements
// ==========================================

let div = document.querySelector("div");

let button = document.createElement("button");

button.innerText = "Click Me";

div.appendChild(button);

// ==========================================
// 9. prepend()
// ==========================================

let h1 = document.createElement("h1");

h1.innerText = "Welcome";

document.body.prepend(h1);

// ==========================================
// 10. before() and after()
// ==========================================

let para = document.querySelector("p");

let hr = document.createElement("hr");

para.before(hr);

let br = document.createElement("br");

para.after(br);

// ==========================================
// 11. parentElement
// ==========================================

console.log(para.parentElement);

// ==========================================
// 12. children
// ==========================================

console.log(div.children);

// ==========================================
// 13. firstElementChild
// ==========================================

console.log(div.firstElementChild);

// ==========================================
// 14. lastElementChild
// ==========================================

console.log(div.lastElementChild);

// ==========================================
// 15. nextElementSibling
// ==========================================

console.log(para.nextElementSibling);

// ==========================================
// 16. previousElementSibling
// ==========================================

console.log(para.previousElementSibling);

document.getElementById()

document.getElementsByClassName()

document.getElementsByTagName()

document.querySelector()

document.querySelectorAll()

document.createElement()

appendChild()

prepend()

remove()

before()

after()

getAttribute()

setAttribute()

classList.add()

classList.remove()

classList.toggle()