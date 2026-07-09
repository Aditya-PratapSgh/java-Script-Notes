/*
===========================================================
                    JavaScript Variables
===========================================================

Author  : Tushar Chauhan
Language: JavaScript
File    : 02-variables.js

===========================================================
What is a Variable?
===========================================================

A variable is a container used to store data.

Example:

let name = "Tushar";

Here,
name      -> Variable Name
"Tushar"  -> Value

===========================================================
Types of Variables
===========================================================

JavaScript provides three ways to declare variables.

1. var
2. let
3. const

===========================================================
1. var
===========================================================

Features

✔ Function Scoped
✔ Can be Redeclared
✔ Can be Reassigned
✔ Hoisted
✔ Avoid using in modern JavaScript

Example
===========================================================
*/

var student = "Tushar";

console.log(student);

student = "Rahul";

console.log(student);

var student = "Aman";

console.log(student);

/*
Output

Tushar
Rahul
Aman

===========================================================
2. let
===========================================================

Features

✔ Block Scoped
✔ Cannot be Redeclared
✔ Can be Reassigned
✔ Hoisted but in Temporal Dead Zone (TDZ)

===========================================================
*/

let age = 22;

console.log(age);

age = 23;

console.log(age);

// let age = 25;
// Error: Identifier 'age' has already been declared

/*
Output

22
23

===========================================================
3. const
===========================================================

Features

✔ Block Scoped
✔ Cannot be Redeclared
✔ Cannot be Reassigned
✔ Must be Initialized

===========================================================
*/

const country = "India";

console.log(country);

// country = "USA";
// Error

/*
Output

India

===========================================================
Difference Between var, let and const
===========================================================

                var      let      const

Redeclare        Yes      No        No
Reassign         Yes      Yes       No
Scope          Function  Block    Block
Hoisting         Yes      Yes       Yes
Initialization   No       No        Yes

===========================================================
Naming Rules
===========================================================

Valid

studentName
student_name
student123
_name
$price

Invalid

123student
student-name
student name

===========================================================
Examples
===========================================================
*/

let firstName = "Tushar";
let lastName = "Chauhan";

console.log(firstName);
console.log(lastName);

const PI = 3.14159;

console.log(PI);

var marks = 95;

console.log(marks);

/*
===========================================================
Block Scope Example
===========================================================
*/

{
    let city = "Moradabad";
    console.log(city);
}

// console.log(city);
// Error

/*
===========================================================
Function Scope Example
===========================================================
*/

function demo() {

    var x = 100;

    console.log(x);

}

demo();

// console.log(x);
// Error

/*
===========================================================
Reassignment
===========================================================
*/

let score = 80;

console.log(score);

score = 95;

console.log(score);

/*
Output

80
95

===========================================================
Multiple Variables
===========================================================
*/

let a = 10;
let b = 20;
let c = 30;

console.log(a);
console.log(b);
console.log(c);

/*
===========================================================
Variable Declaration
===========================================================
*/

let language;

language = "JavaScript";

console.log(language);

/*
===========================================================
Best Practices
===========================================================

✔ Use const whenever possible.
✔ Use let when value changes.
✔ Avoid var in modern JavaScript.
✔ Use meaningful variable names.
✔ Follow camelCase naming convention.

Examples

studentName
totalMarks
userAge
currentPrice

===========================================================
Common Mistakes
===========================================================

1. Using var everywhere.

2. Redeclaring let variables.

3. Forgetting initialization in const.

Wrong

const x;

Correct

const x = 10;

===========================================================
Interview Questions
===========================================================

1. What is a variable?

2. Difference between var, let and const?

3. What is block scope?

4. What is function scope?

5. What is hoisting?

6. What is Temporal Dead Zone?

7. Can const object be modified?

8. Can const array be modified?

9. Why should we avoid var?

10. What are naming rules?

11. Difference between declaration and initialization?

12. Can let be redeclared?

13. Can const be reassigned?

14. Why use camelCase?

15. Which keyword should be preferred in ES6?

===========================================================
Practice Questions
===========================================================

Q1 Create a variable to store your name.

Q2 Store your age.

Q3 Store your college name.

Q4 Store your branch.

Q5 Store your CGPA.

Q6 Store your city.

Q7 Create three variables and print them.

Q8 Try reassigning a let variable.

Q9 Try reassigning a const variable.

Q10 Create variables for length and width, then print area.

Q11 Create a variable called isStudent.

Q12 Print your favorite programming language.

Q13 Create five variables and print them.

Q14 Declare a variable first, assign later.

Q15 Create a constant PI and print it.

===========================================================
Mini Exercise
===========================================================

let length = 20;
let width = 10;

let area = length * width;

console.log("Area =", area);

/*
Output

Area = 200

/*
===========================================================
End of File
===========================================================
*/