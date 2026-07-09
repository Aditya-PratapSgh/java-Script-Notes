/*
========================================
Module 11: Objects
========================================

Topics Covered:
 * - Object Creation
 * - Properties
 * - Methods
 * - Nested Objects
 * - Object.keys()
 * - Object.values()
 * - Object.entries()
 * - Object.freeze()
 * - Object.assign()
 * - Destructuring
 * - Spread Operator

------------------------------------------------------
How to use this file:
1. Read the theory for each topic (add your notes below each heading).
2. Write small code examples under each topic.
3. Run this file with Node.js (node 10-objects.js) or in the browser console.
4. Add the console output as a comment under each example.
5. Add interview-relevant notes at the bottom.
========================================
*/


// ==========================================
// JavaScript Objects
// ==========================================

// Object ek collection hota hai key-value pairs ka.

// ==========================================
// 1. Creating an Object
// ==========================================

let student = {
    name: "Tushar",
    age: 20,
    city: "Delhi"
};

console.log(student);

// ==========================================
// 2. Access Object Properties
// ==========================================

// Dot Notation

console.log(student.name);
console.log(student.age);

// Bracket Notation

console.log(student["city"]);

// ==========================================
// 3. Update Property
// ==========================================

student.age = 21;

console.log(student);

// ==========================================
// 4. Add New Property
// ==========================================

student.course = "Full Stack Development";

console.log(student);

// ==========================================
// 5. Delete Property
// ==========================================

delete student.city;

console.log(student);

// ==========================================
// 6. Object Methods
// ==========================================

let person = {

    name: "Rahul",

    greet() {
        console.log("Hello Everyone!");
    }

};

person.greet();

// ==========================================
// 7. this Keyword
// ==========================================

let user = {

    name: "Tushar",

    introduce() {
        console.log("My name is " + this.name);
    }

};

user.introduce();

// ==========================================
// 8. Nested Object
// ==========================================

let employee = {

    name: "Amit",

    address: {

        city: "Noida",
        state: "UP"

    }

};

console.log(employee.address.city);

// ==========================================
// 9. Array of Objects
// ==========================================

let students = [

    {
        name: "Tushar",
        marks: 90
    },

    {
        name: "Rahul",
        marks: 85
    }

];

console.log(students[0].name);

// ==========================================
// 10. Object.keys()
// ==========================================

console.log(Object.keys(student));

// ==========================================
// 11. Object.values()
// ==========================================

console.log(Object.values(student));

// ==========================================
// 12. Object.entries()
// ==========================================

console.log(Object.entries(student));

// ==========================================
// 13. Object.freeze()
// ==========================================

let car = {

    brand: "BMW"

};

Object.freeze(car);

// car.brand = "Audi"; // Not Allowed

console.log(car);

// ==========================================
// 14. Object.seal()
// ==========================================

let mobile = {

    company: "Apple"

};

Object.seal(mobile);

mobile.company = "Samsung";

// mobile.price = 50000; // Not Allowed

console.log(mobile);

// ==========================================
// 15. for...in Loop
// ==========================================

for (let key in student) {

    console.log(key, student[key]);

}

// ==========================================
// 16. Object Destructuring
// ==========================================

let laptop = {

    brand: "Apple",
    model: "MacBook Air M2"

};

let { brand, model } = laptop;

console.log(brand);
console.log(model);

// ==========================================
// 17. Spread Operator
// ==========================================

let obj1 = {

    a: 10,
    b: 20

};

let obj2 = {

    ...obj1,
    c: 30

};

console.log(obj2);

// ==========================================
// Practice Examples
// ==========================================

// Student Object

let student1 = {

    name: "Tushar",
    age: 20,
    marks: 95

};

console.log(student1.name);

// Employee Object

let emp = {

    id: 101,
    salary: 50000,

    details() {
        console.log(this.salary);
    }

};

emp.details();