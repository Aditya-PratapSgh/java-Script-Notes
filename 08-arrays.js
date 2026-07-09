// ==========================================
// JavaScript Arrays
// ==========================================

// Array ek special object hai jo multiple values
// ko ek hi variable me store karta hai.

// ==========================================
// 1. Creating an Array
// ==========================================

let fruits = ["Apple", "Banana", "Mango"];

console.log(fruits);

// ==========================================
// 2. Access Array Elements
// ==========================================

console.log(fruits[0]); // Apple
console.log(fruits[1]); // Banana
console.log(fruits[2]); // Mango

// ==========================================
// 3. Update Array Element
// ==========================================

fruits[1] = "Orange";

console.log(fruits);

// ==========================================
// 4. Array Length
// ==========================================

console.log(fruits.length);

// ==========================================
// 5. push()
// ==========================================

// Last me element add karta hai.

fruits.push("Pineapple");

console.log(fruits);

// ==========================================
// 6. pop()
// ==========================================

// Last element remove karta hai.

fruits.pop();

console.log(fruits);

// ==========================================
// 7. unshift()
// ==========================================

// Starting me element add karta hai.

fruits.unshift("Kiwi");

console.log(fruits);

// ==========================================
// 8. shift()
// ==========================================

// First element remove karta hai.

fruits.shift();

console.log(fruits);

// ==========================================
// 9. includes()
// ==========================================

console.log(fruits.includes("Apple"));
console.log(fruits.includes("Grapes"));

// ==========================================
// 10. indexOf()
// ==========================================

console.log(fruits.indexOf("Mango"));

// ==========================================
// 11. slice()
// ==========================================

// Original array change nahi hota.

let numbers = [10, 20, 30, 40, 50];

console.log(numbers.slice(1, 4));

// ==========================================
// 12. splice()
// ==========================================

// Original array change hota hai.

let colors = ["Red", "Green", "Blue", "Black"];

colors.splice(1, 2);

console.log(colors);

// Add using splice()

colors.splice(1, 0, "Yellow", "White");

console.log(colors);

// ==========================================
// 13. concat()
// ==========================================

let arr1 = [1, 2];
let arr2 = [3, 4];

let result = arr1.concat(arr2);

console.log(result);

// ==========================================
// 14. join()
// ==========================================

console.log(fruits.join("-"));

// ==========================================
// 15. reverse()
// ==========================================

let nums = [1, 2, 3, 4];

nums.reverse();

console.log(nums);

// ==========================================
// 16. sort()
// ==========================================

let names = ["Rahul", "Tushar", "Aman"];

names.sort();

console.log(names);

// ==========================================
// 17. Loop Through Array
// ==========================================

let cities = ["Delhi", "Mumbai", "Pune"];

for (let i = 0; i < cities.length; i++) {
    console.log(cities[i]);
}

// ==========================================
// 18. for...of Loop
// ==========================================

for (let city of cities) {
    console.log(city);
}

// ==========================================
// 19. Nested Array
// ==========================================

let matrix = [
    [1, 2],
    [3, 4],
    [5, 6]
];

console.log(matrix[1][0]);

// ==========================================
// 20. Array of Objects
// ==========================================

let students = [
    { name: "Tushar", age: 20 },
    { name: "Rahul", age: 21 }
];

console.log(students[0].name);

// ==========================================
// Practice Examples
// ==========================================

// Sum of Array

let values = [10, 20, 30, 40];

let sum = 0;

for (let value of values) {
    sum += value;
}

console.log(sum);

// Maximum Value

let marks = [55, 90, 72, 88];

let max = marks[0];

for (let value of marks) {

    if (value > max) {
        max = value;
    }

}

console.log(max);




push()      // Add element at end
pop()       // Remove last element

unshift()   // Add element at beginning
shift()     // Remove first element

includes()  // Check if element exists

indexOf()   // Find index of element

slice()     // Copy part of array

splice()    // Add / Remove / Replace elements

concat()    // Merge arrays

join()      // Convert array to string

reverse()   // Reverse array

sort()      // Sort array