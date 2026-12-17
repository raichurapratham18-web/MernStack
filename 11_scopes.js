// ==========================================
// JAVASCRIPT NOTES: SCOPE & MINI HOISTING
// (Chai aur JavaScript - Videos 21 & 22)
// ==========================================

// ------------------------------------------
// 1. GLOBAL SCOPE vs BLOCK SCOPE (let, const, var)
// ------------------------------------------
// - Global Scope: Code written outside any {} (accessible everywhere in the program).
// - Block Scope: Code inside {} (such as if, for, while blocks).
// - let & const: Block-scoped (accessing them outside {} throws a ReferenceError).
// - var: Ignores block scope (overwrites the outer variable if declared with the same name).

let a = 300;
var c = 300;

if (true) {
    let a = 10;      // New local variable (exists only inside this block)
    const b = 20;    // New local variable (exists only inside this block)
    var c = 30;      // Overwrites the global 'c' variable
    console.log("INNER a:", a); // 10
}

console.log("OUTER a:", a); // 300 (remains safe)
console.log("OUTER c:", c); // 30 (overwritten, which is why 'var' is avoided)
// console.log("OUTER b:", b); // ReferenceError: b is not defined


// ------------------------------------------
// 2. NESTED SCOPE (Lexical Scope)
// ------------------------------------------
// - Golden Rule: "A child can ask an elder for ice cream, but an elder cannot take from a child."
// - Inner function/block can access variables from its parent (outer) scope.
// - Outer function/block CANNOT access variables declared inside its inner scope.

function one() {
    const username = "hitesh";

    function two() {
        const website = "youtube";
        console.log(username); // Valid: inner scope can access outer scope ("hitesh")
    }

    // console.log(website); // ReferenceError: website is not defined (outer cannot access inner)
    two();
}
one();

// The exact same rule applies to nested 'if' blocks:
if (true) {
    const firstName = "Pratham";
    if (firstName === "Pratham") {
        const lastName = " Raichura";
        console.log(firstName + lastName); // "Pratham Raichura"
    }
    // console.log(lastName); // ReferenceError: lastName is not defined
}
// console.log(firstName); // ReferenceError: firstName is not defined


// ------------------------------------------
// 3. VARIABLE SHADOWING vs RE-ASSIGNMENT
// ------------------------------------------
// - Re-assignment: Updating a variable without let/const (modifies the outer variable directly).
// - Shadowing: Declaring a new variable with let/const using the same name inside an inner block.

let score = 100;
const player = "Virat";

if (true) {
    score = 150;              // Re-assignment (updates global 'score' to 150)
    const player = "Rohit";   // Shadowing (creates a separate local 'player' for this block)
    console.log("INNER:", score, player); // 150 Rohit
}

console.log("OUTER:", score, player); // 150 Virat (outer 'player' remains safe)


// ------------------------------------------
// 4. MINI HOISTING (Function Declaration vs Expression)
// ------------------------------------------

// Type 1: Function Declaration -> Can be called BEFORE its declaration
console.log(addOne(5)); // Output: 6
function addOne(num) {
    return num + 1;
}

// Type 2: Function Expression (stored in a variable) -> Throws ERROR if called before declaration
// console.log(addTwo(5)); // ReferenceError: Cannot access 'addTwo' before initialization
const addTwo = function(num) {
    return num + 2;
};
console.log(addTwo(5)); // Output: 7 (Valid after declaration)


// ------------------------------------------
// 5. TEMPORAL DEAD ZONE (TDZ) - Interview Concept
// ------------------------------------------
// - When a local variable is declared with 'let' or 'const', JS prioritizes it over the global variable.
// - The zone above the declaration line is the TDZ; accessing the variable there throws an error.

let x = 10;

function testScope() {
    // console.log(x); // ReferenceError: Cannot access 'x' before initialization (TDZ)
    let x = 20;
    console.log(x); // 20
}
testScope();
