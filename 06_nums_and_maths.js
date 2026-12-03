// ==========================================
// 1. NUMBERS IN JAVASCRIPT
// ==========================================

const score = 400; // Primitive number
const balance = new Number(100); // Number object wrapper

// --- Important Number Methods ---
const num = 123456;

console.log(num.toString()); // "123456" -> Converts number to string (unlocks string properties like .length)
console.log(num.toFixed(2)); // "123456.00" -> Fixes exact number of digits AFTER the decimal point
console.log(num.toExponential()); // "1.23456e+5" -> Converts number into exponential notation
console.log(balance.valueOf()); // 100 -> Extracts the primitive number value from a Number object

const otherNumber = 123.8966;
console.log(otherNumber.toPrecision(4)); // "123.9" -> Formats to a total length of 4 significant digits (rounds off)

const hundreds = 1000000;
console.log(hundreds.toLocaleString()); // "1,000,000" -> Adds commas in US standard format
console.log(hundreds.toLocaleString('en-IN')); // "10,00,000" -> Adds commas in Indian currency format

// --- Type Conversion Trap ---
const invalidNum = Number("pratham");
console.log(typeof invalidNum); // "number" -> Type is number, BUT actual value is NaN (Not a Number)


// ==========================================
// 2. MATHS IN JAVASCRIPT (Built-in Math Object)
// ==========================================

// --- Rounding & Decimal Removal ---
console.log(Math.round(4.6)); // 5 -> Normal rounding (.5 or above goes up, below .5 goes down)
console.log(Math.ceil(4.1));  // 5 -> Always rounds UP to the nearest integer (ceiling)
console.log(Math.floor(4.9)); // 4 -> Always rounds DOWN to the nearest integer (floor)
console.log(Math.trunc(4.98)); // 4 -> Cuts off the decimal part completely (truncates)
// Note: For negative numbers, Math.floor(-4.9) gives -5, whereas Math.trunc(-4.9) gives -4.

// --- Sign, Power & Root ---
console.log(Math.abs(-15)); // 15 -> Converts negative value to positive (positive stays positive)
console.log(Math.pow(2, 3)); // 8 -> Calculates 2 raised to the power of 3
console.log(Math.sqrt(25)); // 5 -> Returns the square root of 25

// --- Min & Max ---
console.log(Math.min(4, 1, 9)); // 1 -> Returns the smallest value
console.log(Math.max(4, 1, 9)); // 9 -> Returns the largest value

// --- Random Numbers (Most Important Formula) ---
console.log(Math.random()); // Generates a random decimal between 0 (inclusive) and 1 (exclusive)
console.log(Math.floor(Math.random() * 10) + 1); // Generates a random integer from 1 to 10

// Custom Range Formula (Inclusive of both min and max)
const min = 10;
const max = 20;
console.log(Math.floor(Math.random() * (max - min + 1)) + min); // Random integer between 10 and 20
