/* ============================================================================
   JAVASCRIPT OBJECTS MASTER NOTES (Chai aur Code + Practice Tasks)
============================================================================ */

// ----------------------------------------------------------------------------
// PART 1: Object Literals, Symbols, Object.freeze & Methods
// ----------------------------------------------------------------------------

const mySym = Symbol("key1");

const JsUser = {
    name: "Hitesh",
    "full name": "hitesh chaudhary",
    [mySym]: "mykey1",
    age: 18,
    location: "Jaipur",
    email: "hitesh@google.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday"]
};

console.log(JsUser.email);
console.log(JsUser["email"]);
console.log(JsUser["full name"]);
console.log(JsUser[mySym]);

JsUser.email = "hitesh@chatgpt.com";

JsUser.greeting = function() {
    console.log("Hello JS user");
};

JsUser.greetingTwo = function() {
    console.log(`Hello JS user, ${this.name}`);
};

JsUser.greeting();
JsUser.greetingTwo();


// ----------------------------------------------------------------------------
// PART 2: Nested Objects, Merging & Inspection Methods
// ----------------------------------------------------------------------------

const regularUser = {
    email: "sum@gmail.com",
    fullname: {
        username: {
            firstname: "hitesh",
            lastname: "chaudhary"
        }
    }
};
console.log(regularUser.fullname.username.firstname);

const obj1 = { 1: "a", 2: "b" };
const obj2 = { 3: "a", 4: "b" };
const obj4 = { 5: "a", 6: "b" };

const obj3 = { ...obj1, ...obj2, ...obj4 };
console.log(obj3);

const tinderUser = { id: "124abc", name: "Pratham", isLoggedIn: false };

console.log(Object.keys(tinderUser));
console.log(Object.values(tinderUser));
console.log(Object.entries(tinderUser));
console.log(tinderUser.hasOwnProperty("isLoggedIn"));


// ----------------------------------------------------------------------------
// PART 3: Object Destructuring & JSON Concept
// ----------------------------------------------------------------------------

const course = {
    coursename: "js in hindi",
    price: "999",
    courseInstructor: "hitesh"
};

const { courseInstructor: instructor } = course;
console.log(instructor);


/* ============================================================================
   PRACTICE TASKS (Self-Coded Solutions with Problem Definitions)
============================================================================ */

// TASK 1: Symbol & Object.freeze
const dbId = Symbol("id_99");

const account = {
    username: "pratham_dev",
    [dbId]: "Secret_101",
    "account type": "Premium"
};

console.log("Account Type:", account["account type"]);
console.log("Secret ID:", account[dbId]);

Object.freeze(account);
account.username = "new_user";
console.log(account);


// TASK 2: Object Methods & 'this' Keyword
const reelStats = {
    title: "Comedy Sketch",
    views: 1500,
    likes: 200,
    addView: function() {
        this.views++;
        console.log(`Total views on ${this.title}: ${this.views}`);
    }
};

reelStats.addView();
reelStats.addView();


// TASK 3: Deep Nesting & Array Inside Object
const student = {
    name: "Pratham",
    college: {
        name: "RK University",
        department: {
            branch: "CE",
            sem: 5
        }
    },
    skills: ["HTML", "CSS", "JS"]
};

console.log(student.college.department.branch);
student.skills.push("React");
console.log(student);


// TASK 4: Merging Objects & Object.keys / Object.values / hasOwnProperty
const basicInfo = { name: "Pratham", city: "Morbi" };
const techInfo = { role: "Mern Dev", stack: "JS" };

const fullProfile = { ...basicInfo, ...techInfo };
console.log(fullProfile);

console.log(Object.keys(fullProfile));
console.log(Object.values(fullProfile));
console.log(fullProfile.hasOwnProperty("salary"));


// TASK 5: Array of Objects
const courses = [
    { id: 1, title: "course-1", price: 2000 },
    { id: 2, title: "course-2", price: 3000 },
    { id: 3, title: "course-3", price: 4000 }
];

console.log(courses[1].title);
courses[2].price = 0;
console.log(courses);


// TASK 6: Object Destructuring with Alias
const youtubeVideo = {
    videoTitle: "JS objects masterclass",
    channelName: "Chai aur Code",
    durationInMinutes: 45
};

const { videoTitle: title, durationInMinutes: time } = youtubeVideo;
console.log(title, time);
