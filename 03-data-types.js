/*
===========================================================
                JavaScript Data Types
===========================================================

Author  : Tushar Chauhan
Language: JavaScript
File    : 03-data-types.js

===========================================================
What is a Data Type?
===========================================================

A Data Type defines the type of value a variable can store.

Example:

let age = 22;

Here,
22 is a Number Data Type.

===========================================================
Types of Data Types
===========================================================

JavaScript has two categories of data types.

1. Primitive Data Types
2. Non-Primitive (Reference) Data Types

===========================================================
Primitive Data Types
===========================================================

There are 7 Primitive Data Types.

1. String
2. Number
3. Boolean
4. Undefined
5. Null
6. BigInt
7. Symbol

===========================================================
1. String
===========================================================

A String is a sequence of characters enclosed in
single quotes (''),
double quotes (""),
or backticks (``).

Examples
===========================================================
*/

let firstName = "Tushar";
let lastName = 'Chauhan';

console.log(firstName);
console.log(lastName);

console.log(typeof firstName);

/*
Output

Tushar
Chauhan
string

===========================================================
2. Number
===========================================================

JavaScript has only one Number type.

It stores

✔ Integer
✔ Decimal
✔ Negative Number

===========================================================
*/

let age = 22;
let price = 199.99;
let marks = -95;

console.log(age);
console.log(price);
console.log(marks);

console.log(typeof age);

/*
Output

22
199.99
-95
number

===========================================================
3. Boolean
===========================================================

Boolean stores only two values.

true
false

===========================================================
*/

let isStudent = true;
let isLoggedIn = false;

console.log(isStudent);
console.log(isLoggedIn);

console.log(typeof isStudent);

/*
Output

true
false
boolean

===========================================================
4. Undefined
===========================================================

If a variable is declared but no value is assigned,
it becomes undefined.

===========================================================
*/

let city;

console.log(city);

console.log(typeof city);

/*
Output

undefined
undefined

===========================================================
5. Null
===========================================================

null means intentionally empty.

===========================================================
*/

let phone = null;

console.log(phone);

console.log(typeof phone);

/*
Output

null

typeof null

object

(This is a historical bug in JavaScript.)

===========================================================
6. BigInt
===========================================================

Used for very large numbers.

===========================================================
*/

let bigNumber = 1234567890123456789012345678901234567890n;

console.log(bigNumber);

console.log(typeof bigNumber);

/*
Output

bigint

===========================================================
7. Symbol
===========================================================

Used to create unique values.

===========================================================
*/

let id1 = Symbol("id");
let id2 = Symbol("id");

console.log(id1 == id2);

console.log(typeof id1);

/*
Output

false

symbol

===========================================================
Non Primitive Data Types
===========================================================

1. Object
2. Array
3. Function

===========================================================
Object
===========================================================
*/

let student = {

    name: "Tushar",

    age: 22,

    city: "Moradabad"

};

console.log(student);

console.log(typeof student);

/*
Output

object

===========================================================
Array
===========================================================
*/

let fruits = [

"Apple",

"Mango",

"Banana",

"Grapes"

];

console.log(fruits);

console.log(typeof fruits);

/*
Output

object

===========================================================
Function
===========================================================
*/

function greet(){

console.log("Welcome");

}

greet();

console.log(typeof greet);

/*
Output

Welcome

function

===========================================================
typeof Operator
===========================================================

Used to find the data type of a variable.

===========================================================
*/

console.log(typeof "Hello");

console.log(typeof 100);

console.log(typeof true);

console.log(typeof undefined);

console.log(typeof null);

console.log(typeof {});

console.log(typeof []);

console.log(typeof function(){});

/*
Output

string

number

boolean

undefined

object

object

object

function

===========================================================
Type Conversion
===========================================================

Convert Number into String

===========================================================
*/

let number = 100;

let str = String(number);

console.log(str);

console.log(typeof str);

/*
Output

100

string

===========================================================
Convert String into Number
===========================================================
*/

let value = "500";

let num = Number(value);

console.log(num);

console.log(typeof num);

/*
Output

500

number

===========================================================
Boolean Conversion
===========================================================
*/

console.log(Boolean(1));

console.log(Boolean(0));

console.log(Boolean("Hello"));

console.log(Boolean(""));

console.log(Boolean(null));

console.log(Boolean(undefined));

/*
Output

true

false

true

false

false

false

===========================================================
Type Coercion
===========================================================

JavaScript automatically converts types.

===========================================================
*/

console.log(10 + "20");

console.log("10" * 2);

console.log("50" - 10);

console.log(true + 1);

/*
Output

1020

20

40

2

===========================================================
Difference between null and undefined
===========================================================

null

✔ Intentionally empty value

undefined

✔ Variable declared but not assigned

===========================================================
Best Practices
===========================================================

✔ Use meaningful data types.

✔ Use null when value is intentionally empty.

✔ Avoid unnecessary type coercion.

✔ Use === instead of ==.

===========================================================
Common Mistakes
===========================================================

1.

console.log(typeof null);

Output

object

This is a JavaScript bug.

2.

Using == instead of ===

===========================================================
Interview Questions
===========================================================

1. What is a Data Type?

2. Primitive Data Types?

3. Non Primitive Data Types?

4. Difference between null and undefined?

5. Why typeof null returns object?

6. What is Symbol?

7. What is BigInt?

8. Difference between Object and Array?

9. Difference between == and ===?

10. What is Type Coercion?

11. What is Type Conversion?

12. What does typeof return for array?

13. Is function an object?

14. Why is array typeof object?

15. Difference between primitive and reference data types?

===========================================================
Practice Questions
===========================================================

Q1 Create one variable of every primitive data type.

Q2 Print typeof of all variables.

Q3 Convert string "100" into number.

Q4 Convert number 500 into string.

Q5 Create an object for your details.

Q6 Create an array of five fruits.

Q7 Create a boolean variable.

Q8 Create a BigInt.

Q9 Create two Symbols.

Q10 Compare null and undefined.

Q11 Print typeof [].

Q12 Print typeof {}.

Q13 Print typeof function(){}.

Q14 Perform type coercion examples.

Q15 Print Boolean values for different inputs.

===========================================================
Mini Exercise
===========================================================
*/

let studentName = "Tushar";
let studentAge = 22;
let studentCGPA = 8.35;
let isPassed = true;

console.log(studentName);
console.log(studentAge);
console.log(studentCGPA);
console.log(isPassed);

console.log(typeof studentName);
console.log(typeof studentAge);
console.log(typeof studentCGPA);
console.log(typeof isPassed);

/*
===========================================================
End of File
===========================================================
*/