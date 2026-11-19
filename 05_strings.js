
// ==========================================
// JAVASCRIPT STRINGS - COMPLETE NOTES
// ==========================================

// 1. WHAT IS A STRING?
// A string is a sequence of characters used to store text.
// Strings can be written using single quotes, double quotes or backticks.

const name = "Pratham";
const city = 'Morbi';
const message = `Hello ${name}`;

console.log(name);
console.log(message);

// Template literals allow variables inside strings using ${}.

// ==========================================
// 2. CHARACTER ACCESS AND LENGTH
// ==========================================

const str = "Pratham";

// length: Returns the length of a string.
console.log(str.length); // 7

// at(): Returns character at the given index.
// Supports negative indexes.
console.log(str.at(2));  // a
console.log(str.at(-1)); // m

// charAt(): Returns character at the given index.
// Does not support negative indexes.
console.log(str.charAt(2)); // a

// charCodeAt(): Returns UTF-16 code unit at the index.
console.log(str.charCodeAt(0)); // 80

// codePointAt(): Returns Unicode code point at the index.
console.log(str.codePointAt(0)); // 80

// Important:
// JavaScript string indexes start from 0.
// length counts UTF-16 code units, not always visible characters.

// ==========================================
// 3. SEARCHING METHODS
// ==========================================

const text = "Pratham Raichura";

// indexOf(): Returns the first matching index.
// Returns -1 if not found.
console.log(text.indexOf("a")); // 2

// lastIndexOf(): Returns the last matching index.
console.log(text.lastIndexOf("a")); // 9

// includes(): Checks whether text contains a value.
// Returns true or false.
console.log(text.includes("Raichura")); // true

// startsWith(): Checks whether string starts with given text.
console.log(text.startsWith("Pra")); // true

// endsWith(): Checks whether string ends with given text.
console.log(text.endsWith("ra")); // true

// search(): Searches for a match and returns its index.
// Supports regular expressions.
console.log(text.search("Raichura")); // 8

// match(): Returns matching result or null.
console.log(text.match(/a/g)); // Array of matching characters

// matchAll(): Returns an iterator of all matches.
// Global regular expression (g) is required.
const matches = text.matchAll(/a/g);

for (const match of matches) {
    console.log(match);
}

// Important:
// String searching methods are generally case-sensitive.

// ==========================================
// 4. EXTRACTING AND MODIFYING STRINGS
// ==========================================

const fruits = "Apple Banana Mango";

// slice(start, end):
// Extracts a part of the string.
// End index is excluded.
// Supports negative indexes.
console.log(fruits.slice(0, 5)); // Apple
console.log(fruits.slice(-5));  // Mango

// substring(start, end):
// Extracts a part of the string.
// End index is excluded.
// Negative values are treated as 0.
// If start is greater than end, values are swapped.
console.log(fruits.substring(0, 5)); // Apple

// substr(start, length):
// Extracts characters using starting index and length.
// Deprecated: avoid using in new code.
console.log(fruits.substr(0, 5)); // Apple

// replace(): Replaces the first matching occurrence.
const sentence = "I like JavaScript. JavaScript is useful.";
console.log(sentence.replace("JavaScript", "React"));

// replaceAll(): Replaces all matching occurrences.
console.log(sentence.replaceAll("JavaScript", "React"));

// concat(): Joins two or more strings.
const firstName = "Pratham";
const lastName = "Raichura";

console.log(firstName.concat(" ", lastName));

// ==========================================
// 5. FORMATTING METHODS
// ==========================================

const username = "       pratham       ";

// trim(): Removes whitespace from both ends.
console.log(username.trim()); // "pratham"

// trimStart(): Removes whitespace from the beginning.
console.log(username.trimStart());

// trimEnd(): Removes whitespace from the end.
console.log(username.trimEnd());

// toUpperCase(): Converts string to uppercase.
console.log("pratham".toUpperCase()); // PRATHAM

// toLowerCase(): Converts string to lowercase.
console.log("PRATHAM".toLowerCase()); // pratham

// padStart(targetLength, padString):
// Adds padding at the beginning until target length is reached.
console.log("5".padStart(3, "0")); // 005

// padEnd(targetLength, padString):
// Adds padding at the end until target length is reached.
console.log("5".padEnd(3, "0")); // 500

// repeat(count): Repeats a string a specified number of times.
console.log("Hello ".repeat(3)); // Hello Hello Hello

// ==========================================
// 6. OTHER STRING METHODS
// ==========================================

// split(): Divides a string into an array.
const fullName = "Pratham Raichura";

console.log(fullName.split(" "));
// ["Pratham", "Raichura"]

console.log("Hello".split(""));
// ["H", "e", "l", "l", "o"]

// If separator is omitted, the complete string becomes one array item.
console.log("Hello World".split());
// ["Hello World"]

// localeCompare(): Compares two strings according to locale rules.
// Returns negative, zero or positive number.
console.log("apple".localeCompare("banana"));

// normalize(): Returns Unicode normalized form of a string.
const unicodeText = "café";
console.log(unicodeText.normalize("NFC"));

// isWellFormed(): Checks whether a string contains
// any unpaired UTF-16 surrogates.
console.log("Hello".isWellFormed()); // true

// toWellFormed(): Returns a well-formed string.
// Replaces unpaired surrogates with replacement character U+FFFD.
console.log("Hello".toWellFormed()); // Hello

// ==========================================
// 7. IMPORTANT STRING CONCEPTS
// ==========================================

// Strings are IMMUTABLE.
// This means original strings cannot be changed directly.

let myName = "Pratham";

myName.toUpperCase();

console.log(myName); // Pratham

// To store the modified string, assign the result.
myName = myName.toUpperCase();

console.log(myName); // PRATHAM

// String concatenation:
console.log("Hello" + " " + "World");

// Template literals:
const user = "Pratham";
const age = 21;

console.log(`My name is ${user} and my age is ${age}.`);

// ==========================================
// 8. QUICK REVISION
// ==========================================

// length        -> Returns string length
// at()          -> Character at index, supports negative index
// charAt()      -> Character at index
// charCodeAt()  -> UTF-16 code unit
// codePointAt() -> Unicode code point
// indexOf()     -> First matching index
// lastIndexOf() -> Last matching index
// includes()    -> Checks whether value exists
// startsWith()  -> Checks beginning
// endsWith()    -> Checks ending
// search()      -> Finds match index
// match()       -> Returns matching result
// matchAll()    -> Returns iterator of all matches
// slice()       -> Extracts using start and end
// substring()   -> Extracts using start and end
// substr()      -> Extracts using start and length (deprecated)
// replace()     -> Replaces first match
// replaceAll()  -> Replaces all matches
// concat()      -> Joins strings
// trim()        -> Removes whitespace from both ends
// trimStart()   -> Removes whitespace from beginning
// trimEnd()     -> Removes whitespace from ending
// toUpperCase() -> Converts to uppercase
// toLowerCase() -> Converts to lowercase
// padStart()    -> Adds padding at beginning
// padEnd()      -> Adds padding at ending
// repeat()      -> Repeats string
// split()       -> Converts string into an array
// localeCompare()-> Compares strings
// normalize()   -> Unicode normalization
// isWellFormed()-> Checks Unicode well-formedness
// toWellFormed()-> Returns well-formed string
