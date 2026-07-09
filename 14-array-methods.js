/*
========================================
Module 10: Advanced Array Methods
========================================

Topics Covered:
 * - forEach()
 * - map()
 * - filter()
 * - reduce()
 * - find()
 * - findIndex()
 * - every()
 * - some()
 * - flat()
 * - flatMap()

------------------------------------------------------
How to use this file:
1. Read the theory for each topic (add your notes below each heading).
2. Write small code examples under each topic.
3. Run this file with Node.js (node 14-array-methods.js) or in the browser console.
4. Add the console output as a comment under each example.
5. Add interview-relevant notes at the bottom.
========================================
*/


// ==========================================
// JavaScript Array Methods
// ==========================================

// Higher Order Array Methods
// Ye methods arrays ke saath kaam karne ko easy banate hain.

// ==========================================
// 1. forEach()
// ==========================================

// forEach() array ke har element par function execute karta hai.
// Ye new array return nahi karta.

let numbers = [10, 20, 30, 40];

numbers.forEach(function (value, index) {
    console.log(index, value);
});

// Arrow Function

numbers.forEach((value) => {
    console.log(value);
});

// ==========================================
// 2. map()
// ==========================================

// map() new array return karta hai.

let nums = [1, 2, 3, 4, 5];

let square = nums.map((num) => {
    return num * num;
});

console.log(square);

// Output
// [1,4,9,16,25]

// ==========================================
// 3. filter()
// ==========================================

// Condition true hone wale elements return karta hai.

let ages = [12, 18, 20, 15, 25];

let adults = ages.filter((age) => {
    return age >= 18;
});

console.log(adults);

// Output
// [18,20,25]

// ==========================================
// 4. reduce()
// ==========================================

// Sabhi values ko ek value me convert karta hai.

let arr = [1, 2, 3, 4];

let sum = arr.reduce((acc, curr) => {
    return acc + curr;
}, 0);

console.log(sum);

// Output
// 10

// ==========================================
// 5. find()
// ==========================================

// Pehla matching element return karta hai.

let marks = [25, 40, 80, 60];

let result = marks.find((mark) => {
    return mark > 50;
});

console.log(result);

// Output
// 80

// ==========================================
// 6. findIndex()
// ==========================================

// Matching element ka index return karta hai.

let index = marks.findIndex((mark) => {
    return mark > 50;
});

console.log(index);

// Output
// 2

// ==========================================
// 7. some()
// ==========================================

// Agar ek bhi element condition satisfy kare to true.

let values = [2, 4, 6, 7];

console.log(values.some(num => num % 2 !== 0));

// Output
// true

// ==========================================
// 8. every()
// ==========================================

// Sabhi elements condition satisfy kare tabhi true.

console.log(values.every(num => num > 0));

// Output
// true

// ==========================================
// 9. sort()
// ==========================================

let nums1 = [5, 2, 9, 1];

nums1.sort((a, b) => a - b);

console.log(nums1);

// Output
// [1,2,5,9]

// Descending

nums1.sort((a, b) => b - a);

console.log(nums1);

// Output
// [9,5,2,1]

// ==========================================
// 10. flat()
// ==========================================

let nested = [1, 2, [3, 4], [5, [6]]];

console.log(nested.flat());
console.log(nested.flat(2));

// ==========================================
// 11. flatMap()
// ==========================================

let words = ["Hello World", "JavaScript Notes"];

let output = words.flatMap(word => word.split(" "));

console.log(output);

// ==========================================
// 12. Array.from()
// ==========================================

let name = "Tushar";

console.log(Array.from(name));

// ==========================================
// 13. Array.isArray()
// ==========================================

console.log(Array.isArray([1, 2]));
console.log(Array.isArray("Hello"));

// ==========================================
// Practice Examples
// ==========================================

// Double Numbers

let data = [1, 2, 3, 4];

let doubled = data.map(num => num * 2);

console.log(doubled);

// Even Numbers

let even = data.filter(num => num % 2 === 0);

console.log(even);

// Maximum Number

let max = data.reduce((acc, curr) => {
    return acc > curr ? acc : curr;
});

console.log(max);