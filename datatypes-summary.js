// ==========================================
// JAVASCRIPT DATA TYPES - SUMMARY
// ==========================================


// ------------------------------------------
// 1. PRIMITIVE DATA TYPES
// ------------------------------------------

// JavaScript has 7 primitive data types:

// 1. String
// 2. Number
// 3. Boolean
// 4. Null
// 5. Undefined
// 6. Symbol
// 7. BigInt


// BigInt
const bigNumber = 345678901232435646464n;


// Number
const score = 100;
const scoreValue = 100.5;


// Boolean
const isLoggedIn = false;


// Null
const outsideTemp = null;


// Undefined
let userEmail;


// Symbol
const id = Symbol("123");
const anotherID = Symbol("123");

// Both Symbols are unique,
// even though their descriptions are the same.

console.log(id === anotherID); // false


// ------------------------------------------
// 2. REFERENCE / NON-PRIMITIVE DATA TYPES
// ------------------------------------------

// Main reference data types:

// 1. Arrays
// 2. Objects
// 3. Functions


// Array
const heros = ["shaktiman", "naagaraj", "doga"];


// Object
let myObj = {
    name: "hitesh",
    age: 22
};


// Function
const myFunction = function () {
    console.log("hello world");
};


// Checking data type
console.log(typeof heros); // object


// ------------------------------------------
// IMPORTANT NOTES
// ------------------------------------------

// 1. typeof null returns "object".
//    This is a historical JavaScript behaviour.

// 2. typeof an array returns "object".

// 3. typeof a function returns "function".

// 4. Symbol always creates a unique value.

// 5. BigInt is used for large integers.
//    Add n at the end of the number.

// ==========================================
// END OF SUMMARY
// ==========================================


// +++++++++++++++++++++++++++++++++++++++++++++++++++++

// stack memory (primitive) and 
// heap memory (non-primitive)

let myYoutubename="Pratham_Raichura"

let anothername=myYoutubename
anothername="Pratham_Creates"

console.log(myYoutubename)
console.log(anothername)

let userOne={
    email:"user@google.com",
    upi:"user@upi"
}

let userTwo=userOne

userTwo.email="pratham@google.com"
console.log(userOne.email)
console.log(userTwo.email)