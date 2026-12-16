// ==========================================
// DATES & TIME IN JAVASCRIPT
// ==========================================

let myDate = new Date(); // Creates a Date object for the current date & time
console.log(typeof myDate); // "object" -> Interview question: Date is an object in JS

// --- Date Formatting Methods ---
console.log(myDate.toString());           // "Thu Dec 03 2026 17:55:05 GMT+0530 (India Standard Time)"
console.log(myDate.toDateString());       // "Thu Dec 03 2026" -> Only readable date
console.log(myDate.toTimeString());       // "17:55:05 GMT+0530 (India Standard Time)" -> Only time
console.log(myDate.toISOString());        // "2026-12-03T12:18:32.812Z" -> Standard UTC ISO format (used in APIs/DBs)
console.log(myDate.toJSON());             // Same output as toISOString()
console.log(myDate.toLocaleDateString()); // "03/12/2026" -> Local date format (DD/MM/YYYY in India)
console.log(myDate.toLocaleString());     // "03/12/2026, 5:54:25 pm" -> Local date + time

// --- Creating Custom Dates ---
// Note: Months are 0-indexed in JS when passed as numbers (0 = Jan, 11 = Dec)
let dateOne = new Date(2023, 0, 23);         // Mon Jan 23 2023
let dateTwo = new Date(2023, 0, 23, 5, 3);   // Mon Jan 23 2023, 5:03:00 AM
let dateThree = new Date("2023-01-14");      // YYYY-MM-DD format (1-indexed month)
let dateFour = new Date("01-14-2023");       // MM-DD-YYYY format (commonly used in India/US)

// --- Timestamps (Used in Quizzes, Polls, Hotel Bookings) ---
let myTimeStamp = Date.now(); // Returns total milliseconds elapsed since Jan 1, 1970
console.log(myTimeStamp);
console.log(dateFour.getTime()); // Converts a specific date into milliseconds for easy comparison
console.log(Math.floor(Date.now() / 1000)); // Converts milliseconds to SECONDS (Interview favorite)

// --- Extracting Specific Parts ---
let newDate = new Date();
console.log(newDate.getMonth() + 1); // +1 because months start from 0 (0 = Jan)
console.log(newDate.getDay());       // Day of the week (0 = Sunday, 1 = Monday ... 6 = Saturday)

// --- Customizing Date Output ---
console.log(
  newDate.toLocaleString('default', {
    weekday: "long", // "Thursday"
    month: "long",   // "December"
    day: "numeric"   // "3"
  })
);
