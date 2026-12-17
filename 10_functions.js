/* ============================================================================
   CHAI AUR JAVASCRIPT - VIDEOS 19 & 20: FUNCTIONS, REST OPERATOR & OBJECTS/ARRAYS
   ============================================================================ */

// ----------------------------------------------------------------------------
// 1. FUNCTIONS, PARAMETERS, ARGUMENTS & RETURN
// ----------------------------------------------------------------------------
// Definition:
// - Function: A reusable block of code designed to perform a specific task.
// - Parameters: Placeholder variables listed inside the parentheses () in the function definition.
// - Arguments: The actual values passed to the function when it is called.
// - Return: Sends a final value back to where the function was called and immediately stops execution.

function addTwoNumbers(number1, number2) { // number1 & number2 are Parameters
    return number1 + number2; // Returns the sum and exits the function
    console.log("Unreachable code"); // Anything written after 'return' will never execute
}

const result = addTwoNumbers(3, 3); // 3 & 3 are Arguments
console.log("Result:", result); // Output: Result: 6


// ----------------------------------------------------------------------------
// 2. DEFAULT PARAMETERS
// ----------------------------------------------------------------------------
// Definition: Allows named parameters to be initialized with default values 
// if no value or 'undefined' is passed during the function call.

function justLoggedIn(username = "pratham") { // "pratham" is the fallback default value
    if (!username) { // Checks if username is undefined or an empty string
        console.log("Please enter a username");
        return; // Stops the function early if validation fails
    }
    return `${username} just logged in`;
}

console.log(justLoggedIn("piyush")); // Output: piyush just logged in (overrides default)
console.log(justLoggedIn());         // Output: pratham just logged in (uses default)


// ----------------------------------------------------------------------------
// 3. REST OPERATOR (...)
// ----------------------------------------------------------------------------
// Definition: Represented by three dots (...), the rest operator collects an 
// indefinite number of arguments and packs them into a single Array.

function addCartPrice(...num1) { // Collects all passed arguments into an array named 'num1'
    return num1;
}

console.log(addCartPrice(2, 3, 4, 5)); // Output: [2, 3, 4, 5]

// Interview Trap Example: Mixing fixed parameters with the rest operator
function cartItems(val1, val2, ...items) {
    // val1 takes 100, val2 takes 200, and ...items packs the rest [300, 400, 500]
    return items;
}
console.log(cartItems(100, 200, 300, 400, 500)); // Output: [300, 400, 500]


// ----------------------------------------------------------------------------
// 4. PASSING OBJECTS INTO FUNCTIONS
// ----------------------------------------------------------------------------
// Rule: Always invoke (call) the function using the FUNCTION NAME, not the parameter name.

const user = {
    username: "pratham",
    address: "morbi"
};

function details(anyObject) { // 'anyObject' is a generic parameter placeholder for any object
    console.log(`My name is ${anyObject.username} and my hometown is ${anyObject.address}`);
}

details(user); // Passing an existing object variable
details({      // Passing a new object directly inside the function call
    username: "sam",
    address: "rajkot"
});


/* ============================================================================
   PRACTICE TASKS (VIDEOS 19 & 20)
   ============================================================================ */

// --- Task 1: Basic Return & Default Parameter ---
function calculateTotal(price, tax = 18) {
    return price + tax;
}
console.log(calculateTotal(500, 50)); // Output: 550
console.log(calculateTotal(500));     // Output: 518


// --- Task 3: Passing an Object into a Function ---
const reel = {
    title: "Comedy Sketch",
    views: 546000
};

function printReelStats(anyObject) {
    console.log(`The video ${anyObject.title} has ${anyObject.views} views`);
}

printReelStats(reel); // Output: The video Comedy Sketch has 546000 views
printReelStats({      // Output: The video Funny Reel has 15000 views
    title: "Funny Reel",
    views: 15000
});


// --- Task 4: Passing an Array into a Function ---
// Rule: Pass the array directly inside () when calling the function, and use index [1] for the 2nd item.
function getSecondElement(anyArray) {
    return anyArray[1]; // Index 1 accesses the second element (0-based indexing)
}

console.log(getSecondElement([100, 200, 300, 400])); // Output: 200
