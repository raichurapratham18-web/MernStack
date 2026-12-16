// ==========================================
// JAVASCRIPT ARRAYS - PART 1 (BASICS & METHODS)
// ==========================================

const myArr =;
const myHeroes = ["shaktiman", "krish"];
const myArr2 = new Array(1, 2, 3, 4);

console.log(myArr[0]); // Access element at index 0 -> 0

// --- Basic Array Methods ---
myArr.push(5);      // Adds 5 at the end
myArr.push(7);      // Adds 7 at the end
myArr.pop();        // Removes the last element (7)

myArr.unshift(0);   // Adds 0 at the very beginning (shifts all elements)
myArr.shift();      // Removes the first element

console.log(myArr.includes(9)); // Checks if 9 exists -> false (boolean)
console.log(myArr.indexOf(3));  // Returns index of 3 -> 3 (returns -1 if not found)

// join() converts the entire array into a comma-separated string
const newArr = myArr.join();
console.log(myArr);             // [0, 1, 2, 3, 4, 5] (Original array)
console.log(typeof newArr);     // "string"

// --- slice() vs splice() (Interview Favorite) ---
console.log("Original A:", myArr);

// slice(start, end): Extracts a copy (end index excluded), DOES NOT modify original array
const myn1 = myArr.slice(1, 3);
console.log("Slice result:", myn1);   // [1, 2]
console.log("After Slice B:", myArr); // [0, 1, 2, 3, 4, 5] (Unchanged)

// splice(start, deleteCount): Cuts elements out, PERMANENTLY MODIFIES original array
const myn2 = myArr.splice(1, 3);
console.log("Splice result:", myn2);  // [1, 2, 3]
console.log("After Splice C:", myArr);// [0, 4, 5] (Original array mutated)


// ==========================================
// JAVASCRIPT ARRAYS - PART 2 (MERGING & CONVERSION)
// ==========================================

const marvel_heroes = ["thor", "ironman", "spiderman"];
const dc = ["superman", "flash", "batman"];

// Avoid push() for merging: it creates a nested array inside marvel_heroes
// marvel_heroes.push(dc);
// console.log(marvel_heroes[3][1]); // "flash"

// Method 1: concat() merges arrays and returns a new array
const allHeroes = marvel_heroes.concat(dc);
console.log(allHeroes);

// Method 2: Spread Operator (...) - Industry standard for merging arrays
const all_new_heroes = [...marvel_heroes, ...dc];
console.log(all_new_heroes);

// flat(Infinity): Flattens deeply nested arrays into a single 1D array
const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]];
const real_another_array = another_array.flat(Infinity);
console.log(real_another_array); // [1, 2, 3, 4, 5, 6, 7, 6, 7, 4, 5]

// --- Data Checking & Conversion into Arrays ---
console.log(Array.isArray("pratham"));          // false (checks if value is an array)
console.log(Array.from("pratham"));             // ['p', 'r', 'a', 't', 'h', 'a', 'm']
console.log(Array.from({ name: "pratham" }));   // [] (Interview trap: returns empty array unless keys/values are specified)

// Array.of(): Creates a new array from a set of variables/elements
let score1 = 100;
let score2 = 200;
let score3 = 300;
console.log(Array.of(score1, score2, score3));  // [100, 200, 300]


// ==========================================
// PRACTICE TASKS (SOLVED)
// ==========================================

// --- Task 1: VIP Queue (unshift, pop, includes) ---
let queue = ["rahul", "priya", "amit", "neha"];
queue.unshift("VIP_Guest"); // Add to start
queue.pop();                // Remove from end

console.log(queue);                  // ["VIP_Guest", "rahul", "priya", "amit"]
console.log(queue.includes("amit")); // true


// --- Task 2: Playlist Slicer (slice vs splice) ---
let songs = ["Song1", "Song2", "Song3", "Song4", "Song5", "Song6"];

let miniplaylist = songs.slice(1, 4);   // Copy without changing original
let deletedSongs = songs.splice(2, 2);  // Permanently remove 2 items starting at index 2

console.log("Mini Playlist:", miniplaylist); // ["Song2", "Song3", "Song4"]
console.log("Deleted Songs:", deletedSongs); // ["Song3", "Song4"]
console.log("Final Songs:", songs);          // ["Song1", "Song2", "Song5", "Song6"]


// --- Task 3: Merging Cricket Squads (Spread & join) ---
const batters = ["Rohit", "Virat", "Surya"];
const bowlers = ["Bumrah", "Arshdeep", "Kuldeep"];

const playingXI = [...batters, ...bowlers];
const teamString = playingXI.join();

console.log(playingXI);         // ["Rohit", "Virat", "Surya", "Bumrah", "Arshdeep", "Kuldeep"]
console.log(teamString);        // "Rohit,Virat,Surya,Bumrah,Arshdeep,Kuldeep"
console.log(typeof playingXI);  // "object"
console.log(typeof teamString); // "string"


// --- Task 4: Cleaning Messy API Data (flat) ---
const messyCategories = [101, [102, 103], 104, [105, [106, 107]]];
const cleanCategories = messyCategories.flat(Infinity);
console.log(cleanCategories); // [101, 102, 103, 104, 105, 106, 107]


// --- Task 5: Scoreboard Builder (Array.of & Array.isArray) ---
let match1 = 45;
let match2 = 82;
let match3 = 19;

const scores = Array.of(match1, match2, match3);
console.log(scores);                // [45, 82, 19]
console.log(Array.isArray(scores)); // true


// --- Task 6: Username Generator (Array.from & indexOf) ---
const creatorName = "pratham";
const charArray = Array.from(creatorName);
const indexOfT = charArray.indexOf("t");

console.log(charArray); // ["p", "r", "a", "t", "h", "a", "m"]
console.log(indexOfT);  // 3
