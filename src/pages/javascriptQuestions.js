export const javascriptQuestions =[
  {
    "qID": 1,
    "question": "What is JavaScript?",
    "answer": "JavaScript is a high-level, interpreted, single-threaded programming language used to build interactive web applications.\n\n1. It is event-driven and asynchronous.\n2. It follows prototype-based inheritance.\n3. It runs in browser and server environments (Node.js).\n4. It is dynamically typed.\n\nSenior Insight:\nModern engines like V8 use JIT compilation to optimize frequently executed code.",
    "code": "console.log(typeof function(){}); // 'function'\n\nfunction greet(name) {\n  return `Hello ${name}`;\n}\n\nconsole.log(greet('Jitendra'));"
  },
  {
    "qID": 2,
    "question": "What are different data types in JavaScript?",
    "answer": "JavaScript has two types of data categories.\n\n1. Primitive Types:\n   - String\n   - Number\n   - Boolean\n   - Undefined\n   - Null\n   - Symbol\n   - BigInt\n\n2. Non-Primitive Type:\n   - Object (Array, Function, Date, etc.)\n\nSenior Insight:\nPrimitive values are stored in stack, while objects are reference types stored in heap memory.",
    "code": "let str = 'Hello';\nlet num = 10;\nlet isActive = true;\nlet obj = { name: 'JS' };\n\nconsole.log(typeof str); // string\nconsole.log(typeof obj); // object"
  },
  {
    "qID": 3,
    "question": "Difference between var, let and const?",
    "answer": "var, let and const are used for variable declarations.\n\n1. var:\n   - Function scoped\n   - Hoisted and initialized with undefined\n   - Can be redeclared\n\n2. let:\n   - Block scoped\n   - Hoisted but in TDZ\n   - Cannot be redeclared\n\n3. const:\n   - Block scoped\n   - Must be initialized\n   - Cannot be reassigned\n\nSenior Insight:\nPrefer const by default, then let. Avoid var in modern codebases.",
    "code": "// var\nconsole.log(a); // undefined\nvar a = 10;\n\n// let\n// console.log(b); // ReferenceError\nlet b = 20;\n\n// const\nconst c = 30;\n// c = 40; // TypeError"
  },
  {
    "qID": 4,
    "question": "What is Hoisting?",
    "answer": "Hoisting is JavaScript's behavior of moving declarations to the top of their scope during the creation phase.\n\n1. var is hoisted and initialized as undefined.\n2. let and const are hoisted but not initialized (TDZ).\n3. Function declarations are fully hoisted.\n\nSenior Insight:\nUnderstanding hoisting prevents undefined and reference errors in large applications.",
    "code": "console.log(x); // undefined\nvar x = 5;\n\n// console.log(y); // ReferenceError\nlet y = 10;\n\nsayHello();\nfunction sayHello() {\n  console.log('Hello');\n}"
  },
  {
    "qID": 5,
    "question": "What is Closure?",
    "answer": "Closure is a function that retains access to variables from its lexical scope even after the outer function has executed.\n\n1. Enables data privacy.\n2. Supports stateful functions.\n3. Common in event handlers and callbacks.\n\nSenior Insight:\nClosures can retain memory references; improper handling may cause memory leaks.",
    "code": "function createCounter() {\n  let count = 0;\n  return function() {\n    count++;\n    return count;\n  };\n}\n\nconst counter = createCounter();\nconsole.log(counter()); // 1\nconsole.log(counter()); // 2"
  },
  {
    "qID": 6,
    "question": "Difference between == and ===?",
    "answer": "== performs type coercion before comparison.\n\n=== compares both value and type without coercion.\n\nSenior Insight:\nAlways prefer === to avoid unexpected type conversion bugs.",
    "code": "console.log(0 == false);  // true\nconsole.log(0 === false); // false\nconsole.log('5' == 5);    // true\nconsole.log('5' === 5);   // false"
  },
  {
    "qID": 7,
    "question": "What is this keyword?",
    "answer": "this refers to the execution context in which a function is called.\n\n1. Global scope → window (browser).\n2. Object method → refers to the object.\n3. Arrow functions → inherit this from parent scope.\n4. Constructor function → refers to new instance.\n\nSenior Insight:\nUnderstanding this binding is critical in event callbacks and class-based components.",
    "code": "const obj = {\n  name: 'JS',\n  show() {\n    console.log(this.name);\n  }\n};\n\nobj.show(); // JS"
  },
  {
    "qID": 8,
    "question": "What is an IIFE?",
    "answer": "IIFE stands for Immediately Invoked Function Expression.\n\n1. Executes immediately after definition.\n2. Creates private scope.\n3. Prevents global namespace pollution.\n\nSenior Insight:\nBefore ES6 modules, IIFE was widely used for encapsulation.",
    "code": "(function() {\n  const message = 'IIFE executed';\n  console.log(message);\n})();"
  },
  {
    "qID": 9,
    "question": "What is Event Delegation?",
    "answer": "Event Delegation is a technique where a parent element handles events for its child elements using event bubbling.\n\n1. Improves performance.\n2. Reduces number of event listeners.\n3. Works with dynamic elements.\n\nSenior Insight:\nUseful in large DOM structures for scalable event handling.",
    "code": "document.getElementById('parent').addEventListener('click', function(e) {\n  if (e.target.tagName === 'BUTTON') {\n    console.log('Button clicked:', e.target.innerText);\n  }\n});"
  },
  {
    "qID": 10,
    "question": "What is Debouncing?",
    "answer": "Debouncing delays execution of a function until a specified delay passes after the last trigger.\n\n1. Used for search inputs.\n2. Prevents excessive API calls.\n3. Improves performance in high-frequency events.\n\nSenior Insight:\nEssential for input optimization in real-world applications.",
    "code": "function debounce(fn, delay) {\n  let timer;\n  return function(...args) {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn.apply(this, args), delay);\n  };\n}"
  },
  {
    "qID": 11,
    "question": "What is Throttling?",
    "answer": "Throttling ensures a function executes at most once in a specified interval.\n\n1. Useful for scroll and resize events.\n2. Controls execution frequency.\n3. Improves performance.\n\nSenior Insight:\nThrottling prevents performance bottlenecks in heavy event listeners.",
    "code": "function throttle(fn, limit) {\n  let inThrottle;\n  return function(...args) {\n    if (!inThrottle) {\n      fn.apply(this, args);\n      inThrottle = true;\n      setTimeout(() => inThrottle = false, limit);\n    }\n  };\n}"
  },
  {
    "qID": 12,
    "question": "Difference between synchronous and asynchronous JavaScript?",
    "answer": "Synchronous code executes line by line and blocks execution.\n\nAsynchronous code runs in background without blocking main thread.\n\n1. Synchronous → Blocking.\n2. Asynchronous → Non-blocking.\n3. Uses callbacks, Promises, async/await.\n\nSenior Insight:\nAsynchronous programming is critical for scalable and responsive web applications.",
    "code": "console.log('Start');\n\nsetTimeout(() => {\n  console.log('Async Task');\n}, 1000);\n\nconsole.log('End');"
  },
  {
    "qID": 13,
    "question": "What is a Promise in JavaScript?",
    "answer": "A Promise is an object that represents the eventual completion or failure of an asynchronous operation.\n\n1. States:\n   - Pending\n   - Fulfilled\n   - Rejected\n2. Improves readability over callbacks.\n3. Supports chaining.\n\nSenior Insight:\nPromises help avoid callback hell and provide better error handling.",
    "code": "const promise = new Promise((resolve, reject) => {\n  setTimeout(() => resolve('Success'), 1000);\n});\n\npromise.then(data => console.log(data))\n       .catch(err => console.error(err));"
  },
  {
    "qID": 14,
    "question": "What is async/await?",
    "answer": "async/await is syntactic sugar over Promises for writing asynchronous code in a synchronous style.\n\n1. async always returns a Promise.\n2. await pauses execution until Promise resolves.\n3. Must be used inside async function.\n\nSenior Insight:\nAlways wrap await in try-catch for proper error handling.",
    "code": "async function fetchData() {\n  try {\n    const response = await Promise.resolve('Data received');\n    console.log(response);\n  } catch (error) {\n    console.error(error);\n  }\n}\n\nfetchData();"
  },
  {
    "qID": 15,
    "question": "What is Callback Hell?",
    "answer": "Callback Hell occurs when multiple nested callbacks make code hard to read and maintain.\n\n1. Reduces readability.\n2. Difficult to debug.\n3. Solved using Promises or async/await.\n\nSenior Insight:\nRefactoring nested callbacks into Promise chains improves maintainability.",
    "code": "setTimeout(() => {\n  console.log('Task 1');\n  setTimeout(() => {\n    console.log('Task 2');\n    setTimeout(() => {\n      console.log('Task 3');\n    }, 1000);\n  }, 1000);\n}, 1000);"
  },
  {
    "qID": 16,
    "question": "What is Event Bubbling and Capturing?",
    "answer": "Event propagation has two phases.\n\n1. Capturing Phase: Event moves from root to target.\n2. Bubbling Phase: Event moves from target back to root.\n\nSenior Insight:\nUse event.stopPropagation() carefully to control propagation.",
    "code": "document.getElementById('child').addEventListener('click', () => {\n  console.log('Child clicked');\n}, false); // false = bubbling"
  },
  {
    "qID": 17,
    "question": "What is the difference between call, apply, and bind?",
    "answer": "call, apply, and bind are used to control 'this' in functions.\n\n1. call(): Invokes function immediately with arguments separately.\n2. apply(): Invokes function immediately with arguments as array.\n3. bind(): Returns new function with bound this.\n\nSenior Insight:\nbind is commonly used in event handlers and React class components.",
    "code": "function greet(city) {\n  console.log(this.name + ' from ' + city);\n}\n\nconst person = { name: 'Jitendra' };\n\ngreet.call(person, 'Delhi');\ngreet.apply(person, ['Mumbai']);\nconst boundFn = greet.bind(person);\nboundFn('Bangalore');"
  },
  {
    "qID": 18,
    "question": "What is the difference between shallow copy and deep copy?",
    "answer": "Shallow copy copies only first level properties.\nDeep copy copies nested objects as well.\n\n1. Shallow copy shares nested references.\n2. Deep copy creates independent clones.\n\nSenior Insight:\nUse structuredClone or libraries for safe deep copying in production.",
    "code": "const obj = { a: 1, b: { c: 2 } };\n\nconst shallow = { ...obj };\nshallow.b.c = 10;\n\nconsole.log(obj.b.c); // 10 (shared reference)"
  },
  {
    "qID": 19,
    "question": "What is the difference between null and undefined?",
    "answer": "undefined means a variable is declared but not assigned.\nnull is an intentional assignment of no value.\n\nSenior Insight:\nUse null intentionally when clearing values; avoid relying on undefined.",
    "code": "let a;\nconsole.log(a); // undefined\n\nlet b = null;\nconsole.log(b); // null\n\nconsole.log(null == undefined);  // true\nconsole.log(null === undefined); // false"
  },
  {
    "qID": 20,
    "question": "What is the Event Loop?",
    "answer": "Event Loop manages asynchronous execution in JavaScript.\n\n1. Executes synchronous code first.\n2. Processes all microtasks.\n3. Then executes macrotasks.\n\nSenior Insight:\nUnderstanding microtask vs macrotask priority helps debug async issues.",
    "code": "console.log('Start');\n\nsetTimeout(() => console.log('Timeout'), 0);\nPromise.resolve().then(() => console.log('Promise'));\n\nconsole.log('End');"
  },
  {
    "qID": 21,
    "question": "What is Currying?",
    "answer": "Currying transforms a function with multiple arguments into a series of functions each taking one argument.\n\n1. Enables functional composition.\n2. Improves reusability.\n\nSenior Insight:\nUseful in functional programming and higher-order functions.",
    "code": "function add(a) {\n  return function(b) {\n    return a + b;\n  };\n}\n\nconsole.log(add(5)(3)); // 8"
  },
  {
    "qID": 22,
    "question": "What are Higher Order Functions?",
    "answer": "Higher Order Functions are functions that take another function as argument or return a function.\n\n1. Enables abstraction.\n2. Promotes functional programming.\n\nSenior Insight:\nArray methods like map, filter, reduce are common HOFs.",
    "code": "const numbers = [1, 2, 3];\nconst doubled = numbers.map(num => num * 2);\nconsole.log(doubled);"
  },
  {
    "qID": 23,
    "question": "What is Destructuring?",
    "answer": "Destructuring allows extracting values from arrays or objects into variables.\n\n1. Improves readability.\n2. Reduces repetitive code.\n\nSenior Insight:\nCommonly used in React props and API responses.",
    "code": "const user = { name: 'JS', age: 30 };\nconst { name, age } = user;\n\nconst arr = [1, 2];\nconst [first, second] = arr;"
  },
  {
    "qID": 24,
    "question": "What is the difference between map, filter, and reduce?",
    "answer": "map transforms each element.\nfilter returns elements matching condition.\nreduce accumulates values into single result.\n\nSenior Insight:\nreduce is powerful but should be used carefully for readability.",
    "code": "const nums = [1,2,3,4];\n\nconst mapped = nums.map(n => n * 2);\nconst filtered = nums.filter(n => n > 2);\nconst reduced = nums.reduce((acc, n) => acc + n, 0);\n\nconsole.log(mapped, filtered, reduced);"
  },
  {
    "qID": 25,
    "question": "What is Execution Context?",
    "answer": "Execution Context is the environment in which JavaScript code is evaluated and executed.\n\n1. Types:\n   - Global Execution Context\n   - Function Execution Context\n   - Eval Execution Context\n2. Phases:\n   - Creation Phase (memory allocation, scope creation, this binding)\n   - Execution Phase (code execution line by line)\n\nSenior Insight:\nUnderstanding execution context is critical for mastering hoisting and scope behavior.",
    "code": "var a = 10;\n\nfunction test() {\n  var b = 20;\n  console.log(a + b);\n}\n\ntest();"
  },
  {
    "qID": 26,
    "question": "Explain Call Stack in JavaScript.",
    "answer": "Call Stack is a LIFO (Last In First Out) data structure that manages execution contexts.\n\n1. Each function call pushes a new frame.\n2. After execution, frame is removed.\n3. JavaScript is single-threaded.\n\nSenior Insight:\nRecursive functions without base case cause stack overflow.",
    "code": "function first() {\n  second();\n}\n\nfunction second() {\n  console.log('Inside second');\n}\n\nfirst();"
  },
  {
    "qID": 27,
    "question": "Explain Prototype and Prototype Chain.",
    "answer": "Every JavaScript object has an internal [[Prototype]] reference.\n\n1. Property lookup checks object first.\n2. If not found, searches prototype chain.\n3. Chain continues until null.\n\nSenior Insight:\nPrototype mutation at runtime can cause performance de-optimization.",
    "code": "function Person(name) {\n  this.name = name;\n}\n\nPerson.prototype.greet = function() {\n  return `Hello ${this.name}`;\n};\n\nconst user = new Person('Jitendra');\nconsole.log(user.greet());"
  },
  {
    "qID": 28,
    "question": "What is Temporal Dead Zone (TDZ)?",
    "answer": "TDZ is the time between variable declaration and initialization for let and const.\n\n1. Variable exists but is not accessible.\n2. Accessing it throws ReferenceError.\n\nSenior Insight:\nTDZ prevents accidental variable usage before initialization.",
    "code": "// console.log(a); // ReferenceError\nlet a = 5;"
  },
  {
    "qID": 29,
    "question": "Explain Event Loop internally.",
    "answer": "Event Loop manages asynchronous execution.\n\n1. Call Stack executes synchronous code.\n2. Microtask Queue (Promises) runs next.\n3. Macrotask Queue (setTimeout, I/O) runs after.\n\nSenior Insight:\nMicrotasks always execute before macrotasks, which impacts execution order.",
    "code": "console.log('Start');\n\nsetTimeout(() => console.log('Timeout'), 0);\nPromise.resolve().then(() => console.log('Promise'));\n\nconsole.log('End');"
  },
  {
    "qID": 30,
    "question": "Explain Memory Management and Garbage Collection.",
    "answer": "JavaScript automatically manages memory.\n\n1. Stack stores primitives and references.\n2. Heap stores objects.\n3. Uses Mark-and-Sweep algorithm.\n\nSenior Insight:\nMemory leaks occur due to unused global variables, timers, or event listeners.",
    "code": "let obj = { name: 'JS' };\nobj = null; // eligible for garbage collection"
  },
  {
    "qID": 31,
    "question": "Difference between Map, WeakMap and Object?",
    "answer": "All are used to store key-value pairs.\n\n1. Object:\n   - Keys are strings/symbols.\n   - Insertion order is guaranteed for string keys; integer-like keys come first in ascending numeric order.\n2. Map:\n   - Keys can be any type.\n   - Maintains insertion order.\n3. WeakMap:\n   - Keys must be objects.\n   - Does not prevent garbage collection.\n\nSenior Insight:\nWeakMap is useful for caching without memory leaks.",
    "code": "const map = new Map();\nmap.set('a', 1);\n\nconst weakMap = new WeakMap();\nlet obj = {};\nweakMap.set(obj, 'data');"
  },
  {
    "qID": 32,
    "question": "Explain how JavaScript Engine works (V8).",
    "answer": "JavaScript engines convert code into machine instructions.\n\n1. Parsing: Code → AST.\n2. Interpreter: Converts AST to bytecode.\n3. JIT Compilation: Optimizes frequently executed code.\n4. Uses hidden classes for optimization.\n\nSenior Insight:\nChanging object structure frequently can cause de-optimization.",
    "code": "function createUser(name, age) {\n  return { name, age };\n}\n\ncreateUser('A', 20);\ncreateUser('B', 25);"
  },
  {
    "qID": 33,
    "question": "Explain Promise.all, Promise.allSettled, Promise.race and Promise.any.",
    "answer": "These are Promise concurrency methods.\n\n1. Promise.all:\n   - Fails fast if any reject.\n2. Promise.allSettled:\n   - Waits for all promises.\n3. Promise.race:\n   - Returns first settled promise.\n4. Promise.any:\n   - Returns first fulfilled promise.\n\nSenior Insight:\nUse Promise.all for parallel API calls to improve performance.",
    "code": "const p1 = Promise.resolve('A');\nconst p2 = Promise.resolve('B');\n\nPromise.all([p1, p2]).then(console.log);"
  },
  {
    "qID": 34,
    "question": "What is Memoization?",
    "answer": "Memoization is an optimization technique that caches function results.\n\n1. Prevents repeated calculations.\n2. Improves performance.\n\nSenior Insight:\nCommonly used in heavy computations and React optimization.",
    "code": "function memoizedAdd() {\n  const cache = {};\n  return function(n) {\n    if (cache[n]) return cache[n];\n    cache[n] = n + 10;\n    return cache[n];\n  };\n}\n\nconst add = memoizedAdd();\nconsole.log(add(5));"
  },
  {
    "qID": 35,
    "question": "What is Code Splitting?",
    "answer": "Code Splitting is a performance optimization technique that splits bundle into smaller chunks.\n\n1. Loads code on demand.\n2. Reduces initial bundle size.\n3. Improves page load performance.\n\nSenior Insight:\nCommonly used with dynamic imports and bundlers like Webpack.",
    "code": "import('./module.js')\n  .then(module => {\n    module.default();\n  });"
  },
  {
    "qID": 36,
    "question": "What are JavaScript Performance Optimization Techniques?",
    "answer": "Performance optimization ensures scalable applications.\n\n1. Avoid unnecessary re-renders.\n2. Use debouncing and throttling.\n3. Minimize DOM manipulations.\n4. Use code splitting and lazy loading.\n5. Use profiling tools.\n\nSenior Insight:\nAlways measure performance using Chrome DevTools before optimizing.",
    "code": "console.time('loop');\nfor (let i = 0; i < 1000000; i++) {}\nconsole.timeEnd('loop');"
  }
]



