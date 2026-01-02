export const javascriptQuestions = [
  {
    qID: 1,
    question: "Web Storage",
    answer: `Web Storage (also known as DOM Storage) is a feature of JavaScript provided by modern web browsers.
  
  1. sessionStorage
     - Data persists only for the duration of the page session (until the tab or window is closed).
     - Example: sessionStorage.setItem("key", "value");
     - Each website (origin) can store up to 5 megabytes of string data in sessionStorage.
  
  2. localStorage
     - Data persists even after the browser is closed.
     - Gets cleared only through JavaScript or by clearing browser cache/locally stored data.
     - Example: localStorage.setItem("key", "value");`,
    code: `// Store data
  localStorage.setItem("username", "Alice");
  
  // Retrieve data
  let user = localStorage.getItem("username");
  
  // Remove specific item
  localStorage.removeItem("username");
  
  // Clear all data
  localStorage.clear();`,
  },
  {
    qID: 2,
    question: "Web Apis",
    answer: `Web APIs are browser-provided interfaces that allow JavaScript to interact with various aspects of the web browser and the environment.
    They are not part of the JavaScript language itself, but they are accessible through JavaScript in the browser.
    
    Web APIs (Application Programming Interfaces) are built-in browser features that let you do things like:
    Manipulate the HTML and CSS (DOM API)
    Store data (Web Storage API)
    Send network requests (Fetch API / XMLHttpRequest)
    Work with user inputs like mouse or keyboard (Events API)
    Access device hardware (Geolocation, Camera API, etc.)
    `,
    code: `   📚 Common Web APIs
    | Web API               | Purpose                                                  |
    | --------------------- | -------------------------------------------------------- |
    | **DOM API**           | Manipulate HTML and CSS (e.g. document.querySelector)  |
    | **Web Storage API**   | Store data in browser (localStorage, sessionStorage) |
    | **Fetch API**         | Make HTTP requests (fetch(url))                        |
    | **Canvas API**        | Draw graphics and animations on web pages                |
    | **Geolocation API**   | Get the user's location                                  |
    | **WebSockets API**    | Create real-time two-way communication with a server     |
    | **Notifications API** | Send push notifications to the user                      |
    | **Media Devices API** | Access camera and microphone                             |`,
  },
  {
    qID: 3,
    question: "Cookies",
    answer: `Cookies are small pieces of data that a server sends to the user's browser. The browser may store these and send them back with future requests 
    to the same server. 

    They're typically used to:
    Maintain sessions (e.g., staying logged in)
    Store user preferences
    Track user behavior (e.g., analytics)
    
    Cookies are usually set using the Set-Cookie header from a server response:
    Set-Cookie: session_id=abc123; Expires=Wed, 30 Jul 2025 12:00:00 GMT; HttpOnly; Secure; SameSite=Strict
   
    Key parts:
    session_id=abc123: The name and value
    Expires or Max-Age: Lifetime of the cookie
    HttpOnly: Not accessible via JavaScript (for security)
    Secure: Only sent over HTTPS
    SameSite: Controls cross-site request behavior (Strict, Lax, or None)
   
    🔹 Common Use Cases
Authentication tokens (JWTs)
User tracking/analytics
Remembering UI preferences`,
    code: `🔹 Accessing/Setting Cookies in Code
    // Set a cookie
    document.cookie = "username=JohnDoe; path=/; expires=Fri, 31 Dec 2025 23:59:59 GMT";
    
    // Read cookies
    console.log(document.cookie); // "username=JohnDoe"`,
  },
  {
    qID: 4,
    question:
      "What is hoisting, and how does it work with let, var, and const?",
    answer: `Hoisting is a JavaScript behavior where variable and function declarations are moved to the top of their containing scope during the compile phase, before the code is actually executed
    
    🔹 var — Hoisted and initialized as undefined
    🔹 let and const — Hoisted but not initialized

Both let and const are hoisted, but they are not initialized. This means they are in a temporal dead zone (TDZ) from the start of the block until the declaration is encountered.
Trying to access them before their declaration results in a ReferenceError.

Key differences between let and const:
Both are block-scoped.
const requires an immediate initialization and can’t be reassigned.
Always use let and const to avoid bugs caused by var hoisting. Use const by default unless you need to reassign.`,
    code: `console.log(x); // undefined
    var x = 10;
    console.log(x); // 10
    
    //Behind the scenes:
    var x;           // declaration hoisted
    console.log(x);  // undefined
    x = 10;
    console.log(x);  // 10
    console.log(y); // ReferenceError
    let y = 20;`,
  },
  {
    qID: 5,
    question: "Explain closure and provide a real-world React example.",
    answer: `In JavaScript, a closure is a function that "remembers" the variables from its outer (enclosing) scope, even after that scope has finished executing.
    A closure is created when a function is defined inside another function, and it accesses variables from the outer function’s scope.
    A Closure is the combination of function bundled together with references to it's surrounding state
    Feature in JS where an inner function has access to outer function variable
    
    💡 Why Closures Matter in React
They keep state and logic encapsulated in functional components.
Event handlers, timers, and async operations often depend on closures to maintain references to values or functions.
Understanding closures helps avoid bugs like stale state or unexpected behavior in loops or async calls.`,
    code: `const outer = () => {
        let count = 0;
        const inner = () => {
          count++;
          console.log(count);
        };
      
        return inner;
      };
      
      const increment = outer();  // outer() returns inner()
      increment(); // 1
      increment(); // 2
      Here, inner is a closure that retains access to count defined in outer().`,
  },
  {
    qID: 6,
    question: "How do promises, async/await, and the event loop work together?",
    answer: `🔗 1. Promises: Foundation of async behavior
    A Promise represents the eventual result of an asynchronous operation.
    const promise = new Promise((resolve, reject) => {
      setTimeout(() => resolve("done"), 1000);
    });
    then() and catch() are called after the promise resolves or rejects.
    Promises are non-blocking — they don’t stop the rest of the code from running.
    
    ⏳ 2. async/await: Syntactic sugar over Promises
    async/await makes asynchronous code look and behave like synchronous code, while still being non-blocking.
    async function fetchData() {
      const result = await fetch('/api/data');
      const data = await result.json();
      console.log(data);
    }
    
    await pauses execution in the async function until the promise resolves.
    But the function doesn't block the main thread — it's paused and resumed later.
    
    🔄 3. Event Loop: The orchestrator
    The event loop is the engine behind how JavaScript handles async tasks.
    
    🧠 How it works (simplified):
    Executes synchronous code first (call stack).
    Then:
    Handles microtasks (like Promise.then() and await callbacks).
    Then macrotasks (like setTimeout, setInterval).
    `,
    code: `🔁 Putting it all together
    console.log("1");
    setTimeout(() => console.log("2"), 0); // macrotask
    Promise.resolve().then(() => console.log("3")); // microtask
    async function asyncFunc() {
      console.log("4");
      await null;
      console.log("5");
    }
    asyncFunc();
    console.log("6");
    
    📋 Output order:
    1
    4
    6
    3
    5
    2
    Why?
    1, 4, and 6: synchronous → run first.
    await in asyncFunc pauses after 4 → 5 goes to microtask queue.
    Promise.then() is also a microtask → 3 and 5 run after sync code.
    setTimeout is a macrotask → runs last.`,
  },
  {
    qID: 7,
    question: "What are shallow vs deep copies, and how do you implement them?",
    answer: `Shallow and deep copies refer to two different ways of copying data structures, especially collections like lists, dictionaries, or custom objects in programming.
    
    🔸 Shallow Copy - 
      A shallow copy creates a new object, but does not create copies of the objects that the original contains. Instead, it copies references to those objects.
      A shallow copy means the top-level properties are copied, but nested objects/arrays are still referenced, not cloned. So, changes to nested structures affect the original.

      🔸 Deep Copy in JavaScript -
      A deep copy clones all levels of the object or array, ensuring complete independence from the original.
      A deep copy creates a new object and recursively copies all nested objects, so the original and copy are entirely independent.`,
    code: `✅ Ways to Create a Shallow Copy:
    1. Using the Spread Operator (...)
      const original = { a: 1, b: { c: 2 } };
        const shallow = { ...original };
        shallow.b.c = 99;
        console.log(original.b.c); // Output: 99 — nested object affected
    2. Using Object.assign()
      const original = { a: 1, b: { c: 2 } };
      const shallow = Object.assign({}, original);
      shallow.b.c = 88;
      console.log(original.b.c); // Output: 88 — still affects original
    3. Array Shallow Copy
      const original = [[1, 2], [3, 4]];
      const shallow = original.slice();  // or [...original]
      shallow[0][0] = 42;
      console.log(original[0][0]); // Output: 42
      
      ✅ Ways to Create a Deep Copy:
        1. Using structuredClone() (Modern and robust)
          const original = { a: 1, b: { c: 2 } };
          const deep = structuredClone(original);
          deep.b.c = 100;
          console.log(original.b.c); // Output: 2 — unaffected
✔️ structuredClone() supports many types including Date, Map, Set, but not functions or DOM nodes.
        2. Using JSON.parse(JSON.stringify(...)) (Legacy method)
          const original = { a: 1, b: { c: 2 } };
          const deep = JSON.parse(JSON.stringify(original));
          deep.b.c = 50;
          console.log(original.b.c); // Output: 2 — safe
 Limitations:Drops functions, undefined, Date, Map, Set, Symbol, and circular references.
        3. Manual Recursive Copy - If you want full control (e.g. to include Date, Map, etc.), you can implement a custom deep copy:
          function deepClone(obj) {
              if (obj === null || typeof obj !== 'object') return obj;
              if (obj instanceof Date) return new Date(obj.getTime());
              if (Array.isArray(obj)) return obj.map(deepClone);
              const copy = {};
              for (let key in obj) {
                if (obj.hasOwnProperty(key)) {
                  copy[key] = deepClone(obj[key]);
                }
              }
              return copy;
            }
            const original = { a: 1, b: { c: new Date() } };
            const deep = deepClone(original);`,
  },
  {
    qID: 8,
    question: "Explain this binding and how it works in arrow functions.",
    answer: `In JavaScript, the value of this depends on how a function is called, not where it’s defined.`,
    code: `const obj = {
        name: "Alice",
        sayHi: function() {
          console.log(this.name); // "Alice"
        }
      };
      Here, this refers to obj because sayHi is called as a method on obj.`,
  },
  {
    qID: 9,
    question: "Arrow Functions and this",
    answer: `Arrow functions do not have their own this. Instead, they "capture" the this value from their lexical scope — that is, the value of this in the surrounding non-arrow function or context where the arrow function is defined.
    `,
    code: `const obj = {
        name: "Alice",
        sayHi: function() {
          const arrow = () => {
            console.log(this.name);
          };
          arrow();
        }
      };
      
      obj.sayHi(); // "Alice"
      In this example:
      sayHi is a regular function, so this inside it refers to obj.
      The arrow function arrow doesn't define its own this, so it uses the this from sayHi, which is obj.`,
  },
  {
    qID: 10,
    question: "What is the difference between `==` and `===`?",
    answer:
      (`In JavaScript, the difference between == and === lies in type coercion:
    '==' check only value but '===' checks both type and value
    
    | Operator | Checks Value | Checks Type | Performs Type Conversion |
| -------- | ------------ | ----------- | ------------------------ |
| ` ==
        `     | ✅ Yes        | ❌ No        | ✅ Yes                    |
| `) ===
      `    | ✅ Yes        | ✅ Yes       | ❌ No                     |
`,
    code: `'5' == 5      // true   → because '5' (string) is coerced to 5 (number)
    '5' === 5     // false  → different types: string vs number
    
    0 == false    // true   → type coercion: false becomes 0
    0 === false   // false  → different types: number vs boolean
    
    null == undefined   // true   → special case in JavaScript
    null === undefined  // false  → different types
    `,
  },
  {
    qID: 11,
    question: "What is the difference between `null` and `undefined`?",
    answer: `In JavaScript, null and undefined are both primitive values that represent the absence of a value — but they are not the same.
    
    🔹 undefined
A variable that has been declared but not assigned a value is undefined.

It’s the default value for:
Uninitialized variables
Missing function parameters
Missing return from a function

🔹 null
Represents the intentional absence of any object value.
You typically assign null to a variable to indicate that it should be empty.`,
    code: `let a;
    console.log(a); // undefined
    
    function greet(name) {
      console.log(name);
    }
    greet(); // undefined

    let b = null;
console.log(b); // null

undefined == null     // true     (loose equality)
undefined === null    // false    (strict equality)
    `,
  },
  {
    qID: 12,
    question:
      "Can you explain the `this` keyword in JavaScript and how it behaves in different contexts?",
    answer: `In JavaScript, this refers to the object that is executing the current function. Its value is dynamic — determined by the call site (how the function is invoked), not where it's defined.`,
    code: `1. Global Context (non-strict mode)
    console.log(this); // In browser: \`window\`
    In the global scope (outside any function), this refers to the global object.
    
    In browsers: window
    In Node.js: global
    
    2. Inside a Regular Function

    function show() {
      console.log(this);
    }
    show(); // In non-strict mode: global object (window in browser)
    // In strict mode: \`undefined\`
    Non-strict mode: this is the global object
    Strict mode: this is undefined
    
    3. Inside a Method (Object Context)
    const user = {
      name: "Alice",
      greet() {
        console.log(this.name);
      }
    };
    
    user.greet(); // "Alice"
    this refers to the object that owns the method (here: user).
    
    4. Arrow Functions
    const user = {
      name: "Alice",
      greet: () => {
        console.log(this.name);
      }
    };
    
    user.greet(); // \`undefined\` (or global.name if defined)
    Arrow functions do not have their own this.
    
    They inherit this from the surrounding lexical scope.
    
    5. Inside Event Handlers

    button.addEventListener("click", function() {
      console.log(this); // the button element
    });
    
    button.addEventListener("click", () => {
      console.log(this); // \`this\` from outer scope (likely \`window\`)
    });
    Regular function: this refers to the element.
    Arrow function: this refers to the outer context.
    
    6. Using bind(), call(), apply()
    function greet() {
      console.log(this.name);
    }
    
    const person = { name: "Bob" };
    
    greet.call(person);  // "Bob"
    greet.apply(person); // "Bob"
    const bound = greet.bind(person);
    bound();             // "Bob"
    These methods allow you to explicitly set this.
    
    7. Constructor Functions
    function Person(name) {
      this.name = name;
    }
    const p = new Person("Alice");
    console.log(p.name); // "Alice"
    When using new, this refers to the newly created object.
    
    8. Class Methods

    class User {
      constructor(name) {
        this.name = name;
      }
      greet() {
        console.log(this.name);
      }
    }
    
    const u = new User("Alice");
    u.greet(); // "Hello, Alice"
    Similar to object methods: this refers to the instance. `,
  },
  {
    qID: 14,
    question:
      "What are the new features introduced in ES6 and how do they improve JavaScript development?",
    answer: `ECMAScript 2015 (commonly known as ES6) introduced a major upgrade to JavaScript, adding features that made the language more modern, readable, maintainable, and powerful.

    Here's a breakdown of the most important ES6 features and how they improve JavaScript development:
    🔹 1. let and const (Block Scoped Variables)
🔸 Before (ES5):
var x = 10; // Function-scoped
🔸 ES6:
let y = 20;   // Block-scoped
const z = 30; // Immutable

✅ Why it's better:
Prevents accidental variable leaks.
Encourages better scoping and fewer bugs.
const improves immutability and intent clarity.

🔹 2. Arrow Functions (=>)
🔸 Example:
const add = (a, b) => a + b;
✅ Benefits:

Shorter syntax.
Lexically binds this, avoiding common pitfalls in callbacks.

🔹 3. Template Literals (\`\`)
🔸 Example:

const name = "Alice";
console.log(\`Hello, ${name}!\`);

✅ Benefits:
Easier string interpolation.
Supports multi-line strings without concatenation.

🔹 4. Destructuring Assignment
🔸 Arrays:
const [a, b] = [1, 2];
🔸 Objects:
const {name, age} = {name: "Alice", age: 30};

✅ Why it's helpful:
Makes code cleaner when unpacking arrays/objects.
Reduces repetitive access code.

🔹 5. Default Parameters
🔸 Example:
function greet(name = "Guest") {
  console.log(name);
}

✅ Benefit:
Avoids manual defaulting inside functions.

🔹 6. Rest & Spread Operators (...)
🔸 Rest (collect args):

function sum(...numbers) {
  return numbers.reduce((a, b) => a + b);
}
🔸 Spread (expand arrays/objects):

const arr = [1, 2];
const newArr = [...arr, 3]; // [1, 2, 3]

✅ Benefit:
Flexible handling of function arguments and array/object operations.

🔹 7. Classes
🔸 Example:

class Person {
  constructor(name) {
    this.name = name;
  }

  greet() {
    console.log(this.name);
  }
}
✅ Why it's better:
Cleaner OOP syntax.
Easier inheritance (extends) and method definition.

🔹 8. Promises
🔸 Example:

const fetchData = () =>
  new Promise((resolve, reject) => {
    setTimeout(() => resolve("Data loaded"), 1000);
  });

fetchData().then(console.log);
✅ Why it helps:
Better async flow control.
Avoids callback hell.
Works well with async/await (introduced in ES2017).

🔹 9. Modules (Import/Export)
🔸 math.js

export const add = (a, b) => a + b;
🔸 app.js

import { add } from './math.js';

✅ Why it's useful:
Enables modular, reusable code.
Native module support in browsers and Node.js.

🔹 10. for...of Loop

for (const item of [1, 2, 3]) {
  console.log(item);
}

✅ Why it helps:
Simplifies iterating over arrays, strings, maps, etc.
More readable than for and forEach.`,
    code: ``,
  },
  {
    qID: 15,
    question:
      "What is the spread operator (`...`) and how is it different from `Object.assign()`?",
    answer: `Both the spread operator (...) and Object.assign() are used for copying and merging objects and arrays in JavaScript. But they have key differences in usage, behavior, and readability.
    
    🔹 What is the Spread Operator (...)?
The spread operator ... unpacks (spreads) elements of an array, object, or iterable into another array/object.

🔸 What is Object.assign()?
Object.assign(target, ...sources) copies properties from one or more source objects into a target object and returns the target.`,
    code: ` Example (Array):
    const a = [1, 2];
    const b = [...a, 3, 4]; // [1, 2, 3, 4]
    📌 Example (Object):
    const obj1 = { name: "Alice" };
    const obj2 = { ...obj1, age: 25 }; // { name: "Alice", age: 25 }
    
    const obj1 = { name: "Alice" };
const obj2 = Object.assign({}, obj1, { age: 25 }); // { name: "Alice", age: 25 }

🧪 Examples Side by Side
✅ Merge Two Objects
const obj1 = { a: 1 };
const obj2 = { b: 2 };

// Spread
const merged1 = { ...obj1, ...obj2 }; // { a: 1, b: 2 }

// Object.assign
const merged2 = Object.assign({}, obj1, obj2); // { a: 1, b: 2 }

⚠️ Arrays: Spread is Better
const arr1 = [1, 2];
const arr2 = [3, 4];

const combined = [...arr1, ...arr2]; // [1, 2, 3, 4]

// Object.assign is wrong here:
const broken = Object.assign([], arr1, arr2); // [3, 4] — unexpected!
`,
  },
  {
    qID: 16,
    question:
      "Can you explain destructuring assignment in JavaScript and where you would use it?",
    answer: `Absolutely! Destructuring assignment in JavaScript is a convenient way to extract values from arrays or properties from objects and assign them to variables in a single, readable statement.
    
    🔹 Types of Destructuring
1. Array Destructuring
2. Object Destructuring`,
    code: `const arr = [10, 20, 30];
    const [a, b, c] = arr;
    
    console.log(a); // 10
    console.log(b); // 20

    const person = { name: "Alice", age: 25 };
const { name, age } = person;

console.log(name); // "Alice"
console.log(age);  // 25
`,
  },
  {
    qID: 17,
    question:
      "What are Higher-Order Functions in JavaScript? Can you give examples of how they are used?",
    answer: `A higher-order function is a function that does at least one of the following:

    Takes another function as an argument, or
    Returns a function as its result
    
    ✅ In short: Functions that operate on other functions.`,
    code: `📌 Common Built-in HOFs in JavaScript
    
    1. .map()

    const nums = [1, 2, 3];
    const squared = nums.map(n => n * n);
    console.log(squared); // [1, 4, 9]
   
    2. .filter()

    const nums = [1, 2, 3, 4];
    const evens = nums.filter(n => n % 2 === 0);
    console.log(evens); // [2, 4]
   
    3. .reduce()
    
    const nums = [1, 2, 3, 4];
    const sum = nums.reduce((acc, n) => acc + n, 0);
    console.log(sum); // 10
   
    ✅ Example: Function as Argument

    function greet(name) {
      return name;
    }
    
    function processUserInput(callback) {
      const name = "Alice";
      console.log(callback(name));
    }
    
    processUserInput(greet); // Hello, Alice
   
    ✅ Example: Returning a Function
   
    function multiplier(factor) {
      return function (num) {
        return num * factor;
      };
    }
    
    const double = multiplier(2);
    console.log(double(5)); // 10`,
  },
  {
    qID: 18,
    question: "Debounce Function Implementation",
    answer: `Implement a custom debounce function in JavaScript. This function limits the rate at which a given function can fire. The debounced function should delay the execution of the target function until after delay milliseconds have passed since the last time it was invoked`,
    code: `// Implement debounce
    function debounce(fn, delay) {
      // your code here
    }
    
    // Example usage:
    const log = debounce(() => console.log('Called!'), 1000);
    log(); // Will delay
    log(); // Resets timer
    setTimeout(log, 500);  // Resets again
    setTimeout(log, 1200); // Executes after 1200ms
    
    Only one console.log('Called!') will be triggered — 1200ms after the last call.`,
  },
  {
    qID: 19,
    question: "Debounce in JavaScript",
    answer: `Debouncing is a technique used to limit how often a function is executed. It's especially useful for performance optimization—like limiting how often an input field triggers an API call while typing.
    
    🔹 Real-World Use Case
Say you have a search input that fetches data from the server. Without debouncing, it fires a request every keystroke. Debounce ensures it only triggers after the user stops typing for a given time (e.g., 300ms).`,
    code: `function debounce(func, delay) {
  let timer;
  return function (...args) {
    const context = this;
    clearTimeout(timer);
    timer = setTimeout(() => {
      func.apply(context, args);
    }, delay);
  };
}

📌 How to Use It
function handleResize() {
  console.log('Window resized at:', new Date().toISOString());
}

window.addEventListener('resize', debounce(handleResize, 300));

🔹 Debounce in React
✅ React + Debounce with Input Field
import React, { useState, useEffect } from 'react';

function debounce(fn, delay) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
}

function SearchInput() {
  const [query, setQuery] = useState('');

  const handleChange = debounce((e) => {
    console.log('API Call with:', e.target.value);
  }, 500);

  return <input onChange={(e) => {
    setQuery(e.target.value);
    handleChange(e);
  }} />;
}


🔹 Using lodash.debounce (Production-grade)
import debounce from 'lodash.debounce';

function SearchInput() {
  const [query, setQuery] = useState('');

  const debouncedSearch = React.useMemo(() => debounce((val) => {
    console.log('API call with:', val);
  }, 400), []);

  useEffect(() => {
    debouncedSearch(query);
    return () => debouncedSearch.cancel();
  }, [query]);

  return <input value={query} onChange={(e) => setQuery(e.target.value)} />;
}
`,
  },
  {
    qID: 20,
    question: "Throttle in JavaScript",
    answer: `Throttling is a technique that limits the number of times a function is executed over time. Unlike debounce, which waits for a pause in activity, throttle ensures the function is called at regular intervals, no matter how frequently the event fires.
    🔹 Real-World Use Case
Scroll listeners
Window resize events
Mouse movement tracking
Button spam prevention`,
    code: `function throttle(func, limit) {
      let inThrottle = false;
      return function (...args) {
        if (!inThrottle) {
          func.apply(this, args);
          inThrottle = true;
          setTimeout(() => {
            inThrottle = false;
          }, limit);
        }
      };
    }
    
    function onResize() {
      console.log('Resized at:', new Date().toISOString());
    }
    
    window.addEventListener('resize', throttle(onResize, 1000));
    ➡️ The onResize function will only run once per second, no matter how fast you resize the window.
    
    🔹 React + Throttle Example
    
    import React, { useState } from 'react';

function throttle(fn, limit) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

function ScrollTracker() {
  const [scrollY, setScrollY] = useState(0);

  const handleScroll = throttle(() => {
    setScrollY(window.scrollY);
  }, 300);

  React.useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return <div>Scrolled: {scrollY}px</div>;
}

🔹 Throttle vs Debounce (Quick Comparison)
| Feature      | Debounce                               | Throttle                     |
| ------------ | -------------------------------------- | ---------------------------- |
| When it runs | After user **stops** performing action | At **regular intervals**     |
| Use cases    | Search input, text validation          | Scroll, resize, drag events  |
| Frequency    | Fires **once** after delay             | Fires **every X ms**         |
| Example      | Wait 500ms after typing stops          | Run every 1s while scrolling |
`,
  },
  {
    qID: 21,
    question: "what is Promises?",
    answer: `A Promise represents a value that is not available yet, but will be resolved (or rejected) in the future.
    🔁 States of a Promise
A Promise has three possible states:
Pending – initial state, not yet fulfilled or rejected.
Fulfilled – the operation completed successfully.
Rejected – the operation failed.`,
    code: `🔧 Creating a Promise
    const promise = new Promise((resolve, reject) => {
  // Simulate async operation (e.g. network request)
  setTimeout(() => {
    const success = true;
    if (success) {
      resolve("Data loaded");
    } else {
      reject("Failed to load data");
    }
  }, 1000);
});

📥 Using a Promise
promise
  .then((result) => {
    console.log("Success:", result); // Success: Data loaded
  })
  .catch((error) => {
    console.error("Error:", error);
  });
.then() handles success.
.catch() handles failure.

✅ Real-World Example
fetch("https://api.example.com/data") // returns a Promise
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(err => console.error("Fetch error:", err));
`,
  },
  {
    qID: 20,
    question: "Throttle in JavaScript",
    answer: `Throttling is a technique that limits the number of times a function is executed over time. Unlike debounce, which waits for a pause in activity, throttle ensures the function is called at regular intervals, no matter how frequently the event fires.
    🔹 Real-World Use Case
Scroll listeners
Window resize events
Mouse movement tracking
Button spam prevention`,
    code: `function throttle(func, limit) {
      let inThrottle = false;
      return function (...args) {
        if (!inThrottle) {
          func.apply(this, args);
          inThrottle = true;
          setTimeout(() => {
            inThrottle = false;
          }, limit);
        }
      };
    }
    
    function onResize() {
      console.log('Resized at:', new Date().toISOString());
    }
    
    window.addEventListener('resize', throttle(onResize, 1000));
    ➡️ The onResize function will only run once per second, no matter how fast you resize the window.
    
    🔹 React + Throttle Example
    
    import React, { useState } from 'react';

function throttle(fn, limit) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

function ScrollTracker() {
  const [scrollY, setScrollY] = useState(0);

  const handleScroll = throttle(() => {
    setScrollY(window.scrollY);
  }, 300);

  React.useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return <div>Scrolled: {scrollY}px</div>;
}

🔹 Throttle vs Debounce (Quick Comparison)
| Feature      | Debounce                               | Throttle                     |
| ------------ | -------------------------------------- | ---------------------------- |
| When it runs | After user **stops** performing action | At **regular intervals**     |
| Use cases    | Search input, text validation          | Scroll, resize, drag events  |
| Frequency    | Fires **once** after delay             | Fires **every X ms**         |
| Example      | Wait 500ms after typing stops          | Run every 1s while scrolling |
`,
  },
  {
    qID: 22,
    question: "What is the difference between package dependencies and dev dependencies in software development?",
    answer: `In software development, particularly in package management (like npm, yarn, pip, etc.), dependencies are categorized into two main types: package dependencies (often just called "dependencies") and development dependencies (or "dev dependencies").

✅ Package Dependency (dependencies)
These are essential for your application to run in production.
Used at runtime
Installed both in development and production environments
Required by the actual functioning of your app

📌 Examples:
In a Node.js web server: express, react, axios
In Python: requests, flask

🧪 Dev Dependency (devDependencies)
These are only needed during development or testing. They are not used in production runtime.
Used for building, testing, linting, or transpiling code
Installed only in development environments
Not bundled or required when your app is deployed to production

📌 Examples:
Testing tools: jest, mocha
Linters/formatters: eslint, prettier
Build tools: webpack, babel

🎯 Best Practices
Always install runtime libraries as dependencies.
Use devDependencies for anything related to development, build, or test workflows.
In npm, use flags to install properly:
npm install <package> → as a dependency
npm install <package> --save-dev → as a devDependency
`,
    code: `"dependencies": {
  "express": "^4.18.2"
}

"devDependencies": {
  "jest": "^29.7.0",
  "eslint": "^8.56.0"
}

🆚 Key Differences Table:
| Feature                  | 'dependencies'                     | 'devDependencies'           |
| ------------------------ | ---------------------------------- | --------------------------- |
| Used in production?      | ✅ Yes                              | ❌ No                        |
| Used during development? | ✅ Yes                              | ✅ Yes                       |
| Installed in production? | ✅ Yes ('npm install --production') | ❌ No                        |
| Examples                 | 'react', 'express'                 | 'eslint', 'jest', 'webpack' |
`,
  },
 {
  qID: 23,
  question: "What is Webpack and how does it help in modern web development?",
  answer: `Webpack is a popular open-source JavaScript module bundler. It's commonly used in modern web development to bundle JavaScript files along with CSS, images, fonts, and more, into a smaller number of files that are easier to manage and serve efficiently in the browser.

🔧 What Does Webpack Do?
At its core, Webpack:
- Takes your project files (JavaScript, CSS, images, etc.)
- Analyzes the dependencies between them
- Bundles them into one or more optimized output files

🚀 Why Use Webpack?
- Combines many assets into optimized bundles
- Supports code splitting and lazy loading
- Works with any front-end framework (React, Vue, Angular, etc.)
- Highly configurable and extensible
`,
  code: `
// 🛠 Key Concepts
// | Concept     | Description                                                                 |
// | ----------- | --------------------------------------------------------------------------- |
// | Entry       | The starting point of your app (e.g., 'index.js')                           |
// | Output      | Where to emit the bundled files (e.g., './dist')                            |
// | Loaders     | Transform files before bundling (e.g., Babel for JS, CSS loader for styles) |
// | Plugins     | Extend functionality (e.g., 'HtmlWebpackPlugin', 'MiniCssExtractPlugin')    |
// | Mode        | Can be 'development' or 'production' — controls optimization levels         |

// 📦 Example webpack.config.js
const path = require('path');

module.exports = {
  entry: './src/index.js',         // Entry point
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
  },
  mode: 'development',             // or 'production'
  module: {
    rules: [
      {
        test: /\\.js$/,            // Use Babel for JS files
        exclude: /node_modules/,
        use: 'babel-loader',
      },
      {
        test: /\\.css$/,           // Load CSS
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
  plugins: [],
};
`
},
    {
    qID: 24,
    question: "What is the difference between a named export and a default export in JavaScript",
    answer: `Named imports/exports allow you to export multiple values from a module and import only the ones you need by their names.
    Named imports/exports allow you to export multiple values from a module and import only the ones you need by their names.
    
    🧠 Key Rules
    | Rule                                     | Example                      |
| ---------------------------------------- | ---------------------------- |
| Names must **match exactly**             | 'import { add }' — not 'Add' |
| You can import **some, not all** exports | 'import { multiply }'        |
| You can rename using 'as'                | 'import { add as sum }'      |
`,
    code: `📤 Named Export
You export variables, functions, or classes using their names:
// utils.js
export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;

Or all at once:
const multiply = (a, b) => a * b;
const divide = (a, b) => a / b;

export { multiply, divide };


📥 Named Import
You import them by using curly braces with the exact exported names:

// main.js
import { add, subtract } from './utils.js';

console.log(add(2, 3));       // 5
console.log(subtract(5, 2));  // 3
`,
  },
  {
    qID: 25,
    question: "What is the difference between require and import in JavaScript",
    answer: `In JavaScript (and related environments like Node.js), require and import are both used to load modules, but they belong to different module systems.

🔹 require – CommonJS Module System
Used in: Node.js (traditionally)
Syntax: const module = require('module-name')
Synchronous: Loads modules at runtime, blocking execution until the module is loaded.
File extension support: Can load .js, .json, .node files automatically.
Exports using: module.exports or exports

🔸 import – ES Modules (ESM)
Used in: Modern JavaScript (ES6+), browsers, and supported in Node.js with .mjs or package settings.
Syntax: import module from 'module-name'
Asynchronous: Works asynchronously (especially in browsers); supports tree shaking (removing unused code).
Must use export in module: Named or default exports

✅ Key Differences:
| Feature           | 'require'                    | 'import'                            |
| ----------------- | ---------------------------- | ----------------------------------- |
| Module System     | CommonJS                     | ES Modules (ESM)                    |
| Synchronous/Async | Synchronous                  | Asynchronous                        |
| Environment       | Node.js (legacy)             | Modern JS (browsers & Node.js)      |
| When Loaded       | At runtime                   | At parse time (before code runs)    |
| Export Style      | 'module.exports' / 'exports' | 'export', 'export default'          |
| Dynamic Import?   | Not natively                 | Use 'import()' function dynamically |
| Tree Shaking      | ❌ No                         | ✅ Yes (with bundlers)               |

⚠️ Can you mix require and import?
Not recommended unless you understand the environment.
You cannot use import without proper setup in Node.js unless:
The file has .mjs extension, or
type: "module" is set in package.json
`,
    code: `// math.js
module.exports = {
  add: (a, b) => a + b,
};

// app.js
const math = require('./math');
console.log(math.add(2, 3)); // 5

// math.js
export function add(a, b) {
  return a + b;
}

// app.js
import { add } from './math.js';
console.log(add(2, 3)); // 5

✅ When to use what?
| Use Case                   | Recommended Module System |
| -------------------------- | ------------------------- |
| Node.js (legacy project)   | 'require' (CommonJS)      |
| New web project (frontend) | 'import' (ESM)            |
| Node.js (modern)           | Prefer 'import' (ESM)     |
If you're working in a Node.js environment, it's becoming increasingly common to use ES Modules (import) for better compatibility with modern JS tools and syntax.
`,
  },
    {
    qID: 26,
    question: "JavaScript array methods",
    answer: `🔍 Access & Inspection

length – number of elements
indexOf(item) – first index of item
lastIndexOf(item) – last index
includes(item) – true / false
find(fn) – first element that matches
findIndex(fn) – index of first match

🔁 Iteration (looping)
forEach(fn) – run function on each item
map(fn) – transform each item → new array
filter(fn) – keep matching items → new array
reduce(fn, initial) – reduce to single value
some(fn) – at least one match?
every(fn) – all match?

✂️ Add / Remove Items (mutates array)

push(item) – add to end
pop() – remove from end
shift() – remove from start
unshift(item) – add to start
splice(start, deleteCount, ...items) – add/remove anywhere

🧩 Non-Mutating Modifications

slice(start, end) – copy portion
concat(arr) – merge arrays
flat(depth) – flatten nested arrays
flatMap(fn) – map + flatten

🔄 Ordering

sort(fn) – sort elements
reverse() – reverse order

🔤 Conversion

join(separator) – array → string
toString() – array → string

🧪 Utility / Creation

Array.isArray(value) – check if array
Array.from(iterable) – create from iterable
Array.of(a, b, c) – create array from values

⚠️ Mutating vs Non-Mutating (important!)

Mutates original array:
push, pop, shift, unshift, splice, sort, reverse

Returns new array:
map, filter, slice, concat, flat`,
  },
    {
    qID: 27,
    question: "JavaScript string methods",
    answer: `🔍 Inspection & Search

length – number of characters
charAt(index) – character at index
includes(substr) – contains substring?
startsWith(substr) – starts with?
endsWith(substr) – ends with?
indexOf(substr) – first index
lastIndexOf(substr) – last index
search(regex) – search using regex
match(regex) – returns matches
matchAll(regex) – iterator of matches

✂️ Extracting Parts

slice(start, end) – extract part
substring(start, end) – similar to slice
substr(start, length) ⚠️ deprecated

🔁 Modify Strings (returns new string)

toUpperCase()
toLowerCase()
replace(old, new)
replaceAll(old, new)
trim() – remove spaces
trimStart() / trimEnd()
padStart(len, char)
padEnd(len, char)
repeat(n)

🔄 Splitting & Joining

split(separator) – string → array
concat(str) – combine strings

🔤 Unicode & Characters

charCodeAt(index) – UTF-16 code
codePointAt(index) – full Unicode
fromCharCode() – static
normalize() – Unicode normalization

🧪 Comparison

localeCompare(str) – compare strings with locale rules

⚠️ Important Notes

Strings are immutable → methods return new strings

Use slice() over substr() (deprecated)

🔑 Most Commonly Used (Must-Know)
str.length
str.includes()
str.split()
str.replace()
str.toUpperCase()
str.trim()
 `,
  }
];




