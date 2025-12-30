export const codingQuestions = [
  {
    qID: 1,
    question: "sort-array-bubble-sort",
    answer: "",
    code: `
// Function to sort an array in ascending order
const sortArray = (arr) => {
  const arrLength = arr.length;

  // Outer loop iterates over each element
  for (let i = 0; i < arrLength; i++) {

    // Inner loop compares current element with all following elements
    for (let j = i + 1; j < arrLength; j++) {

      // If current element is greater than next element, swap them
      if (arr[i] > arr[j]) {
        swap(arr, i, j);
      }
    }
  }

  // Return the sorted array
  return arr;
};

// Helper function to swap two elements in the array
const swap = (arr, i, j) => {
  const temp = arr[i];
  arr[i] = arr[j];
  arr[j] = temp;
};

const arr1 = [1, 5, 0, 11, 8, 3, 9];
const sortedArr = sortArray(arr1);
console.log(sortedArr);

const sortAscending = (arr) => {
  return arr.sort((a, b) => b - a);
};
    `,
  },
  {
    qID: 2,
    question: "get sum of amount",
    answer: "",
    code: `
// Array of objects with id and amount
const obj = [
  { id: 1, amount: 20 },
  { id: 3, amount: 30 },
  { id: 2, amount: 50 }
];

// Use reduce to calculate the sum of the 'amount' property
const rslt = obj.reduce(
  (total, { amount }) => total + amount, // Add each amount to the running total
  0                                     // Initial value of total is 0
);

console.log(rslt); // 100
    `,
  },
  {
    qID: 3,
    question: "Manual String Reverse",
    answer: "",
    code: `
function manualReverse(str) {
  let result = '';                 // Initialize an empty string to store reversed characters

  // Loop from the last character to the first
  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i];              // Append each character to result
  }

  return result;                   // Return the reversed string
}

console.log(manualReverse("world")); // "dlrow"

function reverseStr(str) {
  return str.split('')    // Convert string to array of characters
            .reverse()    // Reverse the array
            .join('');    // Join back into a string
}

console.log(reverseStr("hello")); // "olleh"
    `,
  },
  {
    qID: 4,
    question: "Reverse Array Without Built-In reverse()",
    answer: "",
    code: `
function reverseArray(arr) {
  const newArr = [];                  // Initialize a new array to store reversed elements

  // Loop from the last element to the first
  for (let i = arr.length - 1; i >= 0; i--) {
    newArr.push(arr[i]);              // Append each element to the new array
  }

  return newArr;                      // Return the reversed array
}

console.log(reverseArray([10, 20, 30]));
    `,
  },
  {
    qID: 5,
    question: "string is a palindrome",
    answer: "",
    code: `
function isPalindrome(str) {
  // Step 1: Reverse the string
  const reversed = str.split('')   // Convert string to array of characters
                      .reverse()   // Reverse the array
                      .join('');   // Join back into a string

  // Step 2: Compare original string with reversed string
  return str === reversed;          // True if palindrome, false otherwise
}

console.log(isPalindrome("GFG")); // true
    `,
  },
  {
    qID: 6,
    question: "Find the largest number",
    answer: "",
    code: `
function findLargest(arr) {
  // Initialize 'largest' with the first element of the array
  let largest = arr[0];

  // Loop through the array starting from the second element
  for (let i = 1; i < arr.length; i++) {
    // If current element is greater than 'largest', update 'largest'
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }

  // Return the largest element found
  return largest;
}

console.log(findLargest([99, 5, 3, 100, 1])); // 100
    `,
  },
  {
    qID: 7,
    question: "What will be the output of the given code?",
    answer: "",
    code: `
console.log(null == undefined); // true
console.log(1 === '1'); // false
    `,
  },
  {
    qID: 8,
    question: "sum of an array",
    answer: "",
    code: `
function sumArray(arr) {
  let sum = 0;                  // Initialize sum to 0

  // Loop through each element in the array
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];              // Add current element to sum
  }

  return sum;                   // Return the total sum
}

console.log(sumArray([15, 6, 10, 2])); // 33
    `,
  },
  {
    qID: 9,
    question: "check if a number is prime or not?",
    answer: "",
    code: `
function isPrime(num) {
  // Numbers less than or equal to 1 are not prime
  if (num <= 1) return false;

  // Check divisibility from 2 up to num-1
  for (let i = 2; i < num; i++) {
    if (num % i === 0) return false; // If divisible, not prime
  }

  // If no divisors found, number is prime
  return true;
}

console.log(isPrime(7)); // true
    `,
  },
  {
    qID: 10,
    question: "Fibonacci sequence up to n terms",
    answer:
      "There are multiple ways to generate a Fibonacci sequence in JavaScript. Below are two methods.",
    code: `
// ---------- Method 1: Using Destructuring ----------
function fibonacciLoop(n) {
  let [num1, num2] = [0, 1]; // Initialize first two Fibonacci numbers
  const result = [];          // Array to store the sequence

  // Loop n times to generate Fibonacci numbers
  for (let i = 1; i <= n; i++) {
    console.log(num1);        // Print current Fibonacci number
    result.push(num1);        // Add current number to result array

    // Update numbers for next iteration
    [num1, num2] = [num2, num1 + num2];
  }

  return result;              // Return the full Fibonacci sequence
}

console.log(fibonacciLoop(7)); // [0, 1, 1, 2, 3, 5, 8]

// ---------- Method 2: Using Array ----------
const fibonacciArray = (num) => {
  // Handle the case where num is 0 or less → return empty array
  if (num <= 0) return [];

  // Handle the case where num = 1 → return only the first Fibonacci number
  if (num === 1) return [0];

  // Start with the first two Fibonacci numbers
  const result = [0, 1];

  // Loop from index 2 up to (num - 1)
  // Each new number is the sum of the previous two numbers
  for (let i = 2; i < num; i++) {
    result.push(result[i - 1] + result[i - 2]);
  }

  return result;              // Return the full Fibonacci sequence
};

console.log(fibonacciArray(7)); // [0, 1, 1, 2, 3, 5, 8]
  `,
  },
  {
    qID: 11,
    question: "print the frequency of elements",
    answer: "",
    code: `
function frequency(arr) {
  const freq = {};               // Initialize an empty object to store frequencies

  // Loop through each element in the array
  for (const el of arr) {
    // If element exists in freq, increment it; otherwise, set it to 1
    freq[el] = (freq[el] || 0) + 1;
  }

  return freq;                   // Return the frequency object
}

console.log(frequency([1, 1, 2, 3, 3, 4])); // { '1': 2, '2': 1, '3': 2, '4': 1 }
    `,
  },
  {
    qID: 12,
    question: "count the occurrences of a character",
    answer: "",
    code: `
function countChar(str, char) {
  let count = 0;                // Initialize counter

  // Loop through each character in the string
  for (const c of str) {
    if (c === char) count++;    // Increment count if character matches
  }

  return count;                 // Return the total count
}

console.log(countChar('GeeksForGeeks', 'G')); // 2
    `,
  },
  {
    qID: 14,
    question: "Get the last element of an array",
    answer: "",
    code: `
function lastElement(arr) {
  return arr[arr.length - 1];
}
console.log(lastElement([6, 2, 9, 5])); // 5
    `,
  },
  {
    qID: 15,
    question: "Calculate the factorial of a number using recursion",
    answer: "",
    code: `
function factorial(n) {
  // Base case: factorial of 0 or 1 is 1
  if (n === 0 || n === 1) return 1;

  // Recursive case: n! = n * (n-1)!
  return n * factorial(n - 1);
}

console.log(factorial(4)); // 24
    `,
  },
  {
    qID: 16,
    question: "Convert a string to an array of words",
    answer: "",
    code: `
const sentence = "Geeks For Geeks";
const wordsArray = sentence.split(" ");
console.log(wordsArray); // ['Geeks', 'For', 'Geeks']
    `,
  },
  {
    qID: 17,
    question: "Remove Duplicates from an Array",
    answer: "",
    code: `
function removeDuplicates(arr) {
  const uniqueArray = [];               // Initialize an empty array to store unique elements

  // Loop through each element in the input array
  for (const el of arr) {
    // If the element is not already in the unique array, add it
    if (!uniqueArray.includes(el)) {
      uniqueArray.push(el);
    }
  }

  // Return the array with duplicates removed
  return uniqueArray;
}

console.log(removeDuplicates([5, 2, 5, 6, 6, 7])); // [5, 2, 6, 7]
    `,
  },
  {
    qID: 18,
    question: "Count Vowels in a String",
    answer: "",
    code: `
function countVowels(str) {
  const vowels = 'aeiouAEIOU';   // String containing all vowels (both lowercase and uppercase)
  let count = 0;                 // Initialize counter

  // Loop through each character in the string
  for (const c of str) {
    if (vowels.includes(c)) {    // Check if character is a vowel
      count++;                   // Increment counter if it is
    }
  }

  return count;                  // Return total number of vowels
}

console.log(countVowels("hello geek")); // 4
    `,
  },
  {
    qID: 19,
    question: "Get Unique Characters from a String in JavaScript",
    answer: "",
    code: `
function uniqueCharacters(str) {
  const uniqueSet = new Set();   // Initialize a Set to store unique characters

  // Loop through each character in the string
  for (const c of str) {
    uniqueSet.add(c);            // Add character to Set (duplicates are ignored)
  }

  // Convert Set back to array and join into a string
  return Array.from(uniqueSet).join('');
}

console.log(uniqueCharacters("geeksforgeeks")); // e.g. "geksfor"
    `,
  },
  {
    qID: 20,
    question: "React Context",
    answer: "",
    code:
      `
import { createContext } from "react";
import Component1 from "./Component1";

// Create a Context object
export const UserContext = createContext();

export default function App() {
  const userName = "Jitendra";  // Data to share via context

  return (
    // Provide the context value to all child components
    <UserContext.Provider value={userName}>
      <div className="App">
        <h1>Hello CodeSandbox</h1>
        <h2>Start editing to see some magic happen!</h2>
        <Component1 />
      </div>
    </UserContext.Provider>
  );
}
 ` +
      `
/* Component1.js */
import Component2 from "./Component2";

export default function Component1() {
  return (
    <>
      <h1>Component 1</h1>
      <Component2 />
    </>
  );
}
    ` +
      `
/* Component2.js */
import { useContext } from "react";
import { UserContext } from "./App";

export default function Component2() {
  const userName = useContext(UserContext);
  return <h1>Component 2 - {userName}</h1>;
}
    `,
  },
  // Q21: fetch-first2-then-loadmore
  {
    qID: 21,
    question: "fetch-first2-then-loadmore",
    answer: "",
    code: `
import "./styles.css";
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [data, setData] = useState([]);       // Stores all fetched users
  const [index, setIndex] = useState(2);      // Controls how many items to show initially
  const [completed, setCompleted] = useState(false); // Tracks if all items are loaded


  const initialList = data.slice(0, index);//Only the first index items are displayed.
//Updates automatically when index changes.

  useEffect(() => {
    getData();
  }, []);

  const getData = () => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  };

  const handleList = () => {
    setIndex((prev) => {
      const newIndex = prev + 3;// Increase visible items by 3
      setCompleted(newIndex >= data.length);// Check if all items are loaded
      return newIndex;
    });
  };

  return (
    <div className="App">
      <h1>Hello CodeSandbox</h1>
      {initialList.map((item) => (
        <h2 key={item.id}>{item.id}</h2>
      ))}
      {completed ? "Over" : <button onClick={handleList}>Load More</button>}
    </div>
  );
}
  `,
  },

  // Q22: HOC
  {
    qID: 22,
    question: "HOC",
    answer: "",
    code: `
import ClickCounter from "./ClickCounter";
import HoverCounter from "./HoverCounter";
import "./styles.css";

export default function App() {
  return (
    <div className="App">
      <h1>Hello CodeSandbox</h1>
      <ClickCounter /> {/* Uses shared counter logic */}
      <HoverCounter />{/* Uses shared counter logic */}
    </div>
  );
}

/* wrapperComponent.js */
import React, { useState } from "react";

const wrapperComponent = (PassedComponent) => {
  // Inner Wrapper component provides counter state & handler
  const Wrapper = (props) => {
    const [count, setCount] = useState(0);        // Counter state
    const handleCounter = () => setCount((c) => c + 1); // Increment function

    // Pass counter state and handler as props to the wrapped component
    return (
      <PassedComponent count={count} handleCounter={handleCounter} {...props} />
    );
  };
  return Wrapper; // Return the enhanced component
};

export default wrapperComponent;

// ClickCounter.js
import wrapperComponent from "./wrapperComponent";

function ClickCounter({ count, handleCounter }) {
  return <button onClick={handleCounter}>Clicked {count} times</button>;
}

export default wrapperComponent(ClickCounter);

// HoverCounter.js
import wrapperComponent from "./wrapperComponent";

function HoverCounter({ count, handleCounter }) {
  return <h2 onMouseOver={handleCounter}>Hovered {count} times</h2>;
}

export default wrapperComponent(HoverCounter);
  `,
  },

  // Q23: even/odd click increment/decrement
  {
    qID: 23,
    question: "on click if even then plus else minus count",
    answer: "",
    code: `
import React, { useState } from "react";
import "./styles.css";

export default function App() {
  const [count, setCount] = useState(100);

  const handleClick = () => {
    setCount((prev) => (prev % 2 === 0 ? prev + 1 : prev - 1));
  };

  return (
    <div className="App">
      <h1>Hello CodeSandbox</h1>
      <button onClick={handleClick}>Click Me</button>
      <h1>{count}</h1>
    </div>
  );
}
  `,
  },

  // Q24: custom hook useFetch
  {
    qID: 24,
    question: "custom hook useFetch",
    answer: "",
    code: `
/* useFetch.js */
import React, { useState, useEffect } from "react";

const useFetch = (url) => {
  const [listData, setListData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) return;
    getData(url);
  }, [url]);

  const getData = async (apiURL) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(apiURL);
      const result = await response.json();
      setListData(result);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return { listData, loading, error };
};

export default useFetch;

/* App.js */
import React from "react";
import useFetch from "./useFetch";

export default function App() {
  const { listData, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/todos"
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <>
      {listData.map((item) => (
        <p key={item.id}>{item.title}</p>
      ))}
    </>
  );
}
  `,
  },

  // Q25: common numbers in two arrays
  {
    qID: 25,
    question: "Print common numbers present in both array",
    answer: "",
    code: `
function common(arr1, arr2) {
  const commonArr = [];  // Initialize array to store common elements

  // Loop through each element in arr1
  for (let i = 0; i < arr1.length; i++) {
    // Loop through each element in arr2
    for (let j = 0; j < arr2.length; j++) {
      // If element exists in both arrays and not already in commonArr
      if (arr1[i] === arr2[j] && !commonArr.includes(arr1[i])) {
        commonArr.push(arr1[i]);  // Add element to result
      }
    }
  }

  return commonArr;  // Return array of common elements
}

console.log(common([1, 2, 3, 4, 1], [1, 4, 2, 5])); // [1, 2, 4]
  `,
  },

  // Q26: live filtering list
  {
    qID: 26,
    question: "Display list of items matching by typed string",
    answer: "",
    code: `
import React, { useState } from "react";
import "./style.css";

const items = ["apple", "mango", "banana"];

export default function App() {
  const [data, setData] = useState(items);

  const handleChange = (e) => {
    const value = e.target.value.toLowerCase();
    setData(
      items.filter((item) => item.toLowerCase().includes(value))
    );
  };

  return (
    <div>
      <input onChange={handleChange} />
      <ul>
        {data.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
  `,
  },

  // Q27: context + useReducer cart
  {
    qID: 27,
    question:
      "Implement global state using Context API + useReducer. Manage a simple cart with actions like ADD_ITEM, REMOVE_ITEM.",
    answer: "",
    code: `
/* CartContext.js */
import React, { createContext, useReducer, useContext } from "react";

const initialState = { cart: [] };

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM":
      return { ...state, cart: [...state.cart, action.payload] };
    case "REMOVE_ITEM":
      return {
        ...state,
        cart: state.cart.filter((i) => i.id !== action.payload.id)
      };
    default:
      return state;
  }
}

const CartContext = createContext();

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}

/* App.js */
import React from "react";
import { CartProvider } from "./CartContext";
import ProductList from "./ProductList";
import Cart from "./Cart";

export default function App() {
  return (
    <CartProvider>
      <h1>My Shop</h1>
      <ProductList />
      <Cart />
    </CartProvider>
  );
}

/* ProductList.js */
import React from "react";
import { useCart } from "./CartContext";

export default function ProductList() {
  const { dispatch } = useCart();
  const products = [
    { id: 1, name: "Shoes" },
    { id: 2, name: "Hat" }
  ];

  return (
    <div>
      {products.map((p) => (
        <div key={p.id}>
          {p.name} <button onClick={() => dispatch({ type: "ADD_ITEM", payload: p })}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}

/* Cart.js */
import React from "react";
import { useCart } from "./CartContext";

export default function Cart() {
  const { state, dispatch } = useCart();
  return (
    <div>
      <h2>Cart</h2>
      {state.cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        state.cart.map((item) => (
          <div key={item.id}>
            {item.name} <button onClick={() => dispatch({ type: "REMOVE_ITEM", payload: item })}>Remove</button>
          </div>
        ))
      )}
    </div>
  );
}
  `,
  },
  // Q28: Optimize rendering with large list via virtualization
  {
    qID: 28,
    question:
      "You have a large list (10,000+ items). Optimize rendering and avoid unnecessary re-renders when only one item is updated.",
    answer: "",
    code: `
import React, { useCallback } from "react";
import { FixedSizeList as List } from "react-window";

const Row = React.memo(({ index, style, data }) => (
  <div style={style}>{data[index]}</div>
));

export default function VirtualizedList({ items }) {
  const itemData = useCallback(() => items, [items]);

  return (
    <List
      height={400}
      itemCount={items.length}
      itemSize={35}
      width={300}
      itemData={items}
    >
      {Row}
    </List>
  );
}
  `,
  },

  // Q29: Modal component globally triggered
  {
    qID: 29,
    question:
      "Create a modal component that can be triggered globally and supports stacking, close-on-backdrop-click, and keyboard escape.",
    answer: "",
    code: `
import React, { createContext, useContext, useState } from "react";
import ReactDOM from "react-dom";

const ModalContext = createContext();

export const ModalProvider = ({ children }) => {
  const [modal, setModal] = useState(null);

  return (
    <ModalContext.Provider value={{ modal, setModal }}>
      {children}
      {modal && ReactDOM.createPortal(modal, document.body)}
    </ModalContext.Provider>
  );
};

export const useModal = () => useContext(ModalContext);

export function Modal({ children, onClose }) {
  return (
    <div className="backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {children}
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
  `,
  },

  // Q30: Theme toggle with Context + localStorage
  {
    qID: 30,
    question:
      "Implement a theme toggle with React Context + localStorage persistence.",
    answer: "",
    code: `
import React, { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
  `,
  },

  // Q31: Destructuring city & code from nested object
  {
    qID: 31,
    question: "Extract city and code using destructuring",
    answer: "",
    code: `
const user = {
  name: "Alice",
  address: {
    city: "Wonderland",
    zip: {
      code: 12345
    }
  }
};

const { address: { city, zip: { code } } } = user;

console.log(city); // "Wonderland"
console.log(code); // 12345
  `,
  },

  // Q32: Flatten nested object to dot notation
  {
    qID: 32,
    question: "Flatten a nested JavaScript object with dot-notated paths.",
    answer: "",
    code: `
function flattenObject(obj, prefix = "", result = {}) {
  // Loop through each key in the object
  for (const key in obj) {
    const value = obj[key];
    // Create new key with dot notation if prefix exists
    const newKey = prefix ? \`\${prefix}.\${key}\` : key;

    // If value is an object (but not null or array), recurse
    if (typeof value === "object" && value !== null && !Array.isArray(value)) {
      flattenObject(value, newKey, result);
    } else {
      // Otherwise, assign value to result with new key
      result[newKey] = value;
    }
  }

  return result; // Return the flattened object
}


const input = {
  a: 5,
  b: 6,
  c: { f: 9, g: { m: 17, n: 3 } }
};

console.log(flattenObject(input));
// { a: 5, b: 6, "c.f": 9, "c.g.m": 17, "c.g.n": 3 }
  `,
  },

  // Q33: Promise execution order output
  {
    qID: 33,
    question: "What is output of this promise code?",
    answer: `
Execution Order:
1. Synchronous logs: "1", "4", "8"
2. After ~300ms: logs "3", rejection triggers .catch
3. After ~500ms: logs "2" (resolve ignored)
4. .catch prints "6"
5. .finally prints "7"

Final output sequence: 1, 4, 8, 3, 2, 6, 7
  `,
    code: `
console.log("1");
(new Promise((resolve, reject) => {
  setTimeout(() => { console.log("2"); resolve(); }, 500);
  setTimeout(() => { console.log("3"); reject(); }, 300);

  console.log("4");
})
  .then(() => console.log("5"))
  .catch(() => console.log("6"))
  .finally(() => console.log("7"))
);
console.log("8");
  `,
  },

  // Q34: Flatten nested array by depth n
  {
    qID: 34,
    question:
      "Flatten a multi-dimensional array up to a given depth without Array.flat",
    answer: "",
    code: `
function flattenToDepth(arr, depth, maxDepth) {
  const result = []; // Initialize the array to store flattened elements

  for (const item of arr) {
    // If the item is an array and current depth is less than maxDepth
    if (Array.isArray(item) && depth < maxDepth) {
      // Recursively flatten the item, increasing depth by 1
      result.push(...flattenToDepth(item, depth + 1, maxDepth));
    } else {
      // Otherwise, just add the item to the result
      result.push(item);
    }
  }

  return result; // Return the partially flattened array
}


function flatten(arr, n) {
  return flattenToDepth(arr, 0, n);
}

const arr1 = [1, 2, 3, [4, 5, 6], [7, 8, [9,10,11], 12], [13,14,15]];
console.log(flatten(arr1, 1)); // [1,2,3,4,5,6,7,8,[9,10,11],12,13,14,15]
  `,
  },

  // Q35: HackerRank Article Sorting in React
  {
    qID: 35,
    question: "Article Sorting: sort articles by upvotes or date.",
    answer: "",
    code: `
import "h8k-components";
import React, { useState, useEffect } from "react";
import Articles from "./components/Articles";

function App({ articles }) {
  const [filtered, setFiltered] = useState(articles || []);

  const handleMostUpvoted = () =>
    setFiltered([...articles].sort((a, b) => b.upvotes - a.upvotes));

  const handleMostRecent = () =>
    setFiltered([...articles].sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    ));

  useEffect(() => handleMostUpvoted(), []);

  return (
    <>
      <h8k-navbar header="Sorting Articles" />
      <div className="navigation">
        <button data-testid="most-upvoted-link" onClick={handleMostUpvoted}>
          Most Upvoted
        </button>
        <button data-testid="most-recent-link" onClick={handleMostRecent}>
          Most Recent
        </button>
      </div>
      <Articles articles={filtered} />
    </>
  );
}

export default App;

function Articles({ articles = [] }) {
  return (
    <table>
      <tbody>
        {articles.map((article) => (
          <tr data-testid="article" key={article.title}>
            <td data-testid="article-title">{article.title}</td>
            <td data-testid="article-upvotes">{article.upvotes}</td>
            <td data-testid="article-date">{article.date}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
  `,
  },
  {
    qID: 36,
    question: "Sliding Window",
    answer: "",
    code: `const bestTotalPrice = (prices, k) => {
    if (prices.length < k) return 0;  // Edge case: not enough elements

    // Calculate initial sum of the first 'k' elements
    let total = 0;
    for (let i = 0; i < k; i++) {
        total += prices[i];
    }
    let maxTotal = total; // Store the maximum sum so far

    // Slide the window across the array
    for (let j = k; j < prices.length; j++) {
        // Subtract the element leaving the window and add the new element
        total += prices[j] - prices[j - k];

        // Update maxTotal if the current total is greater
        if (total > maxTotal) {
            maxTotal = total;
        }
    }

    return maxTotal; // Return the maximum sum of 'k' consecutive prices
};

console.log(bestTotalPrice([2, 1, 5, 1, 3, 2], 3));//9
console.log(bestTotalPrice([1, 3, 2, 6, -1, 4, 1, 8, 2], 3)); // 13

//sliding window technique to find the subarray of length limit with the maximum sum.
const getSum = (arr, limit) => {
  let result = [];

  // If the array is shorter than or equal to the limit, return empty result
  if (arr.length <= limit) return { subarray: [], maxSum: 0 };

  // Calculate the sum of the first 'limit' elements
  let sum = 0;
  for (let i = 0; i < limit; i++) {
    sum += arr[i];
  }

  // Initialize maxSum and result with the first window
  let maxSum = sum;
  result = arr.slice(0, limit);

  // Slide the window across the array
  for (let j = limit; j < arr.length; j++) {
    sum += arr[j] - arr[j - limit];

    if (sum > maxSum) {
      maxSum = sum;
      result = arr.slice(j - limit + 1, j + 1);
    }
  }

  return { subarray: result, maxSum };
};

const arr1 = [1, 2, 3, 4, 5, 6, 7];
console.log(getSum(arr1, 3));


`,
  },
  {
    qID: 37,
    question: "anagram",
    answer: "",
    code: `const isAnagram = (s, t) => {
    // If lengths differ, cannot be anagrams
    if (s.length !== t.length) return false;

    let count = {}; // Object to store character counts

    // Loop through both strings simultaneously
    for (let i = 0; i < s.length; i++) {
        count[s[i]] = (count[s[i]] || 0) + 1; // Increment count for s
        count[t[i]] = (count[t[i]] || 0) - 1; // Decrement count for t
    }

    // Check if all counts are zero
    for (let key in count) {
        if (count[key] !== 0) return false;
    }

    return true; // Strings are anagrams
};
    
console.log(isAnagram("anagram", "namaram")); `,
  },
  {
    qID: 38,
    question: `Search Insert Position
    Given a sorted array of distinct integers and a target value, return the index if the target is found. If not, return the index where it would be if it were inserted in order.
    Example 1:

Input: nums = [1,3,5,6], target = 5
Output: 2
Example 2:

Input: nums = [1,3,5,6], target = 2
Output: 1
Example 3:

Input: nums = [1,3,5,6], target = 7
Output: 4`,
    answer: "",
    code: `const searchInsert = (nums, target) => {
  // Check if target exists in the array
  let targetIndex = nums?.indexOf(target);
  if (targetIndex !== -1) {
    return targetIndex; // Target found, return its index
  }

  // If not found, find the position to insert
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > target) {
      return i; // Return first index where element is greater than target
    }
  }

  // If target is larger than all elements, insert at the end
  return nums.length;
};

nums1 = [1,3,5,6], target1 = 4
console.log(searchInsert(nums1,target1)) `,
  },
  {
    qID: 39,
    question:
      "Create a counter that start on button click and stop on same button click",
    answer: "",
    code: `//app.js
    import React, { useState, useCallback, useEffect } from 'react';
import './style.css';
import CounterComponent from './CounterComponent';

export default function App() {
  const [count, setCount] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  useEffect(() => {
    let timer;
    if (isRunning) {
      timer = setInterval(() => {
        setCount((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isRunning]);
  const handleClick = useCallback(
    (e) => {
      setIsRunning((prev) => !prev);
    },
    [isRunning]
  );
  return (
    <div>
      <h1>Hello StackBlitz!</h1>
      <CounterComponent
        handleClick={handleClick}
        count={count}
        isRunning={isRunning}
      />
    </div>
  );
}
//CounterCompoent.js
import React from 'react';
const CounterComponent = ({ handleClick, count, isRunning }) => {
  return (
    <div>
      <button onClick={handleClick}>{isRunning ? 'Stop' : 'Start'}</button>
      <p> {count}</p>
    </div>
  );
};
export default CounterComponent;
`,
  },
  {
    qID: 40,
    question: `Given 
    const arr = [1,2,3,4,5,6];
    //output=[3,7,11]`,
    answer: "",
    code: ` const arr1 = [1,2,3,4,5,6];

const getSum = (arr) => {
    let result = []; // Initialize an array to store sums

    // Loop through array in steps of 2
    for (let i = 0; i < arr?.length; i += 2) {
        // Sum current element and the next element
        result?.push(arr[i] + arr[i + 1]);
    }

    return result; // Return array of sums
};

console.log(getSum(arr1));//[3,7,11] `,
  },
  {
    qID: 41,
    question: `Flatten a Deeply Nested Array
      Problem: Convert [1, [2, [3, 4]], 5] → [1, 2, 3, 4, 5]. `,
    answer: `Explanation:
Recursively check if element is array → flatten deeper.
Otherwise, push directly.
Complexity: O(n) (n = total number of elements).
Alternative: Use arr.flat(Infinity) in modern JS`,
    code: `const flatten = (arr) => {
    let result = []              // final flattened array
    for (let item of arr) {      // loop through each element
        if (Array.isArray(item)) {
            // If element is an array, flatten it recursively
            result.push(...flatten(item))
        } else {
            // If element is not an array, just add it
            result.push(item)
        }
    }
    return result
}
// Example
console.log(flatten([1, [2, [3, 4]], 5])); // [1,2,3,4,5] `,
  },
  {
    qID: 42,
    question: `Deep Clone an Object
Problem: Create a true copy of object including nested objects/arrays (without reference sharing). `,
    answer: `Handles nested arrays/objects.
Uses WeakMap to avoid infinite loops in circular structures.
Complexity: O(n) (n = number of keys).`,
    code: `function deepClone(obj, map = new WeakMap()) {
    // If obj is null OR not an object (primitive), return it directly (base case)
  if (obj === null || typeof obj !== "object") return obj;
  
  // If this object was already cloned before, return the stored clone (handles circular refs)
  if (map.has(obj)) return map.get(obj); // handle circular refs

// Create a new empty clone (array or object depending on input type)
  let clone = Array.isArray(obj) ? [] : {};

  // Store the reference in map before recursion (important for circular refs)
  map.set(obj, clone);

 // Iterate through each own property of the object
  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
    // Recursively deep clone each property and assign it to the clone
      clone[key] = deepClone(obj[key], map);
    }
  }
  // Return the fully cloned object
  return clone;
}

// Example
const a = { x: 1, y: { z: 2 } };
const b = deepClone(a);
b.y.z = 10;
console.log(a.y.z); // 2 (not affected) `,
  },
  {
    qID: 43,
    question: `once(fn) Function
Problem: A function should run only the first time, later calls should do nothing. `,
    answer: `Explanation:
Keeps called flag in closure.
Returns cached result for subsequent calls.`,
    code: `function once(fn) {
    // A flag to track whether the function has already been called
  let called = false;

   // A variable to store the result of the first function call
  let result;

  // Return a new function (closure) that wraps the original function
  return function(...args) {
  // If the function has not been called yet
    if (!called) {
    // Call the original function with the current 'this' context and arguments
      result = fn.apply(this, args);

      // Mark as called, so future calls won't execute 'fn' again
      called = true;
    }
     // Always return the stored result (first execution’s result)
    return result;
  };
}

// Example
const logOnce = once(() => console.log("Run!"));
logOnce(); // Run!
logOnce(); // ignored

const sayHi = once((name) => {
  console.log("Hello " + name);
  return "done";
});

console.log(sayHi("Alice")); // Prints "Hello Alice", returns "done"
console.log(sayHi("Bob"));   // Does NOT print, returns "done" from first call

 `,
  },
  {
    qID: 44,
    question: `Polyfill for Promise.all
Problem: Implement Promise.all manually. `,
    answer: `Key Points:
Preserve order using index.
Reject immediately on first failure.`,
    code: `function promiseAll(promises) {
    // Return a new promise that resolves when all input promises resolve
  return new Promise((resolve, reject) => {
  // Array to store results of resolved promises (in correct order)
    let results = [];
    
     // Counter to track how many promises have completed successfully
    let completed = 0;
    
 // Loop through each promise in the input array
    promises.forEach((p, index) => {
    // Ensure each item is treated as a Promise (in case it’s a value)
      Promise.resolve(p).then(
        value => {
         // Store the resolved value at the correct index
          results[index] = value;

          // Increment the completed counter
          completed++;

           // If all promises are resolved, resolve the final result array
          if (completed === promises.length) resolve(results);
        },
        / If any promise rejects, reject the whole promiseAll immediately
        err => reject(err)
      );
    });
  });
}

// Example
promiseAll([Promise.resolve(1), Promise.resolve(2)])
  .then(console.log); // [1, 2] `,
  },
  {
    qID: 45,
    question: `Polyfill for bind
Problem: Implement Function.prototype.bind. `,
    answer: `Notes:
Needs handling of new operator for full polyfill.
`,
    code: `// Add a custom 'myBind' method to Function's prototype
Function.prototype.myBind = function(context, ...args) {
  // 'this' refers to the function on which 'myBind' is called
  const fn = this;

  // Return a new function (closure) that remembers 'context' and 'args'
  return function(...rest) {
    // Call the original function 'fn' with:
    // - 'context' as the 'this' binding
    // - merged arguments: pre-specified (...args) + new (...rest)
    return fn.apply(context, [...args, ...rest]);
  };
};


// Example
function greet(g, n) { return g + " " + n; }
const hiJohn = greet.myBind(null, "Hi", "John");
console.log(hiJohn()); // "Hi John" `,
  },
  {
    qID: 46,
    question: `Memoize a Function
Problem: Cache results of expensive function for same inputs. `,
    answer: "",
    code: `function memoize(fn) {
  // Create a cache (Map) to store previous results
  const cache = new Map();

  // Return a new function that wraps the original function
  return function(...args) {
    // Convert arguments to a string key (so we can store/retrieve in Map)
    const key = JSON.stringify(args);

    // If result for these arguments is already cached, return it
    if (cache.has(key)) return cache.get(key);

    // Otherwise, call the original function with current 'this' and arguments
    const result = fn.apply(this, args);

    // Store the result in cache for future calls
    cache.set(key, result);

    // Return the computed result
    return result;
  };
}

// Example
const fib = memoize(function(n) {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
});
console.log(fib(40)); // Fast due to memoization `,
  },
  {
    qID: 47,
    question: `Promisify (Convert callback → Promise)
Problem: Convert a Node-style callback ((err, result)) into a promise. `,
    answer: "",
    code: `function promisify(fn) {
  // Return a new function that wraps the original callback-based function
  return function(...args) {
    // Return a new Promise
    return new Promise((resolve, reject) => {
      // Call the original function with all arguments
      // Append a callback function to handle (err, result)
      fn(...args, (err, result) => {
        if (err) reject(err);      // If error occurs, reject the promise
        else resolve(result);      // Otherwise, resolve the promise with result
      });
    });
  };
}
// Example
const fs = require("fs");
const readFileAsync = promisify(fs.readFile);
readFileAsync("test.txt", "utf8").then(console.log); `,
  },
  {
    qID: 48,
    question: `Implement LRU Cache
Problem: Least Recently Used cache with get and put.`,
    answer: "",
    code: `class LRUCache {
  constructor(capacity) {
    // Maximum number of items the cache can hold
    this.capacity = capacity;

    // Use a Map to store key-value pairs
    // Map preserves insertion order, which helps track usage
    this.map = new Map();
  }

  get(key) {
    // If key doesn't exist, return -1
    if (!this.map.has(key)) return -1;

    // Retrieve the value
    const value = this.map.get(key);

    // Remove the key and re-insert it to mark it as most recently used
    this.map.delete(key);
    this.map.set(key, value);

    // Return the value
    return value;
  }

  put(key, value) {
    // If key already exists, remove it first to update its order later
    if (this.map.has(key)) this.map.delete(key);

    // Insert the key-value pair (now it's the most recently used)
    this.map.set(key, value);

    // If the cache exceeds capacity, remove the least recently used item
    if (this.map.size > this.capacity) {
      // The first item in the Map is the oldest (least recently used)
      const oldest = this.map.keys().next().value;
      this.map.delete(oldest);
    }
  }
}


// Example
const cache = new LRUCache(2);
cache.put(1, "A");
cache.put(2, "B");
cache.get(1);   // "A"
cache.put(3, "C"); // evicts key 2
console.log(cache.get(2)); // -1`,
  },
  {
    qID: 49,
    question: `First Non-Repeating Character in a String
Problem: "swiss" → "w" `,
    answer: "",
    code: `function firstNonRepeating(str) {
  // Create an object to store frequency of each character
  const freq = {};

  // Count the occurrences of each character
  for (let ch of str) {
    freq[ch] = (freq[ch] || 0) + 1; // if ch exists, increment; else start with 1
  }

  // Iterate through the string again
  // Return the first character that occurs only once
  for (let ch of str) {
    if (freq[ch] === 1) return ch;
  }

  // If no non-repeating character found, return null
  return null;
}


console.log(firstNonRepeating("swiss")); // "w" `,
  },
  {
    qID: 50,
    question: `Pub-Sub (Event Emitter)
Problem: Implement on, emit, off. `,
    answer: "",
    code: `class EventEmitter {
  constructor() {
    // Object to store event names as keys and arrays of listeners as values
    this.events = {};
  }

  // Subscribe to an event
  on(event, listener) {
    // If event doesn't exist yet, create an empty array
    if (!this.events[event]) this.events[event] = [];

    // Add the listener function to the event's array
    this.events[event].push(listener);
  }

  // Unsubscribe from an event
  off(event, listener) {
    // If event doesn't exist, do nothing
    if (!this.events[event]) return;

    // Filter out the specific listener from the array
    this.events[event] = this.events[event].filter(l => l !== listener);
  }

  // Trigger an event
  emit(event, ...args) {
    // If no listeners exist for this event, do nothing
    if (!this.events[event]) return;

    // Call each listener with the provided arguments
    for (const listener of this.events[event]) {
      listener(...args);
    }
  }
}

// Example
const bus = new EventEmitter();
const greet = (name) => console.log("Hello " + name);
bus.on("hi", greet);
bus.emit("hi", "John"); // Hello John
bus.off("hi", greet);
bus.emit("hi", "John"); // nothing
 `,
  },
  {
    qID: 51,
    question: `Implement debounce Function
Problem: Ensure a function is executed only after a delay since the last call. `,
    answer: `Use Case: Search box, resize events.
Complexity: O(1) per call.`,
    code: `function debounce(fn, delay) {
  // Timer variable to keep track of the timeout
  let timer;

  // Return a new debounced function
  return function (...args) {
    // Clear any existing timer to prevent the previous call
    clearTimeout(timer);

    // Set a new timer to call the function after the delay
    timer = setTimeout(() => {
      // Call the original function with the correct 'this' context and arguments
      fn.apply(this, args);
    }, delay);
  };
}


// Example
const log = debounce(() => console.log("API call"), 500);
window.addEventListener("resize", log); `,
  },
  {
    qID: 52,
    question: `Implement throttle Function
Problem: Execute a function at most once in a given time window. `,
    answer: `Use Case: Scroll, mousemove, API rate-limiting.
Complexity: O(1).`,
    code: `function throttle(fn, delay) {
  // Variable to store the timestamp of the last function call
  let last = 0;

  // Return a new throttled function
  return function (...args) {
    // Get current timestamp
    const now = Date.now();

    // Check if enough time has passed since the last call
    if (now - last >= delay) {
      // Update last call timestamp
      last = now;

      // Call the original function with current 'this' context and arguments
      fn.apply(this, args);
    }
    // If not enough time has passed, do nothing (skip the call)
  };
}


// Example
const logScroll = throttle(() => console.log("Scroll event"), 1000);
window.addEventListener("scroll", logScroll); `,
  },
  {
    qID: 53,
    question: `Infinite Scroll Component
Problem: Load more data when reaching bottom of page. `,
    answer: `Use Case: Social feeds, product listings.
Complexity: O(1) per scroll.
`,
    code: `import { useEffect } from "react";

function InfiniteScroll({ loadMore }) {
  // useEffect runs after the component mounts and whenever 'loadMore' changes
  useEffect(() => {
    // Function to handle scroll events
    const handleScroll = () => {
      // Check if user has scrolled near the bottom (100px threshold)
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
        // Call the loadMore function to fetch/load more content
        loadMore();
      }
    };

    // Add scroll event listener when component mounts
    window.addEventListener("scroll", handleScroll);

    // Cleanup function: remove scroll listener when component unmounts or dependencies change
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loadMore]); // Dependency array ensures effect updates if loadMore changes

  // Render placeholder content
  return <div>Content...</div>;
}
//Example
 function App() {
  const loadMore = () => {
    console.log("Load more data...");
    // Fetch and append more data here
  };

  return <InfiniteScroll loadMore={loadMore} />;
}
`,
  },
  {
    qID: 54,
    question: `Autocomplete Search Box (with Debounce)
  Problem: Call API only after user stops typing.`,
    answer: "",
    code: `import { useState, useCallback } from "react";

// Debounce function: delays execution of 'fn' until 'delay' ms after the last call
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);           // Clear previous timer if still waiting
    timer = setTimeout(() => fn(...args), delay); // Schedule new call
  };
}

export default function Autocomplete() {
  // State for input query
  const [query, setQuery] = useState("");

  // State for search results
  const [results, setResults] = useState([]);

  // Debounced fetch function wrapped in useCallback to preserve reference
  const fetchData = useCallback(
    debounce(async (text) => {
      // If input is empty, clear results
      if (!text) {
        setResults([]);
        return;
      }

      // Fetch results from API
      const res = await fetch(\`/api/search?q=\${encodeURIComponent(text)}\`);
      if (res.ok) {
        // Update results state with JSON response
        setResults(await res.json());
      }
    }, 500), // 500ms debounce delay
    []
  );

  return (
    <div>
      {/* Input field */}
      <input
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);   // Update input state
          fetchData(e.target.value);  // Trigger debounced API call
        }}
        placeholder="Search..."
      />

      {/* Display search results */}
      <ul>
        {results.map((r, i) => (
          <li key={i}>{r}</li>
        ))}
      </ul>
    </div>
  );
}
`,
  },
  {
    qID: 55,
    question: `Virtualized List (Render 10,000 items efficiently)
Problem: Avoid DOM overload. `,
    answer: "",
    code: `import { useState } from "react";

function VirtualList({ items, rowHeight = 30, height = 300 }) {
  // Track the scroll position of the container
  const [scrollTop, setScrollTop] = useState(0);

  // Total height of all rows combined
  const totalHeight = items.length * rowHeight;

  // Number of rows that can fit in the visible container
  const visibleCount = Math.ceil(height / rowHeight);

  // Calculate the index of the first visible item based on scroll position
  const start = Math.floor(scrollTop / rowHeight);

  // Slice the items array to only render the visible items
  const visibleItems = items.slice(start, start + visibleCount);

  return (
    <div
      style={{ height, overflow: "auto" }} // Scrollable container
      onScroll={e => setScrollTop(e.target.scrollTop)} // Update scrollTop on scroll
    >
      <div style={{ height: totalHeight, position: "relative" }}>
        {visibleItems.map((item, i) => (
          <div
            key={start + i}
            style={{
              position: "absolute", // Absolutely position each visible item
              top: (start + i) * rowHeight // Correct vertical position
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
`,
  },
  {
    qID: 56,
    question: `Drag-and-Drop List Reorder
Problem: Allow list items to be rearranged. `,
    answer: "",
    code: `import { useState } from "react";

function DraggableList({ initial }) {
  // State to keep track of the current order of items
  const [items, setItems] = useState(initial);

  // Called when a drag starts
  const onDragStart = (e, index) => {
    // Store the index of the dragged item in the dataTransfer object
    e.dataTransfer.setData("index", index);
  };

  // Called when an item is dropped onto another item
  const onDrop = (e, index) => {
    // Get the index of the dragged item
    const from = e.dataTransfer.getData("index");

    // Copy current items to a new array
    const list = [...items];

    // Remove the dragged item from its original position
    const [moved] = list.splice(from, 1);

    // Insert the dragged item at the drop target's index
    list.splice(index, 0, moved);

    // Update state with the new order
    setItems(list);
  };

  return (
    <ul>
      {items.map((item, i) => (
        <li
          key={i}
          draggable // Make the item draggable
          onDragStart={(e) => onDragStart(e, i)} // Handle drag start
          onDragOver={(e) => e.preventDefault()} // Allow dropping by preventing default
          onDrop={(e) => onDrop(e, i)} // Handle drop event
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
 `,
  },
  {
    qID: 57,
    question: `Multi-Step Form with Validation
Problem: Form split across steps, with validation.`,
    answer: "",
    code: `import { useState } from "react";

function MultiStepForm() {
  // State to track the current step (1, 2, or 3)
  const [step, setStep] = useState(1);

  // State to store form data
  const [data, setData] = useState({ name: "", email: "" });

  // Move to the next step
  const next = () => setStep(step + 1);

  // Move to the previous step
  const prev = () => setStep(step - 1);

  return (
    <div>
      {/* Step 1: Name input */}
      {step === 1 && (
        <input
          placeholder="Name"
          value={data.name}
          onChange={e => setData({ ...data, name: e.target.value })} // Update name in state
        />
      )}

      {/* Step 2: Email input */}
      {step === 2 && (
        <input
          placeholder="Email"
          value={data.email}
          onChange={e => setData({ ...data, email: e.target.value })} // Update email in state
        />
      )}

      {/* Step 3: Summary */}
      {step === 3 && <div>Summary: {JSON.stringify(data)}</div>}

      {/* Navigation buttons */}
      <button disabled={step === 1} onClick={prev}>Back</button>
      {step < 3 && <button onClick={next}>Next</button>}
    </div>
  );
}
 `,
  },
  {
    qID: 58,
    question: `Dark/Light Theme Toggle
Problem: Persist user theme preference. `,
    answer: "",
    code: `import { useEffect, useState } from "react";

function ThemeToggle() {
  // State to track the current theme ('light' or 'dark')
  // Initialize from localStorage or default to 'light'
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  // Effect runs whenever the theme changes
  useEffect(() => {
    // Apply the theme to the document body via data attribute
    document.body.dataset.theme = theme;

    // Save the current theme to localStorage for persistence
    localStorage.setItem("theme", theme);
  }, [theme]); // Dependency array ensures effect runs on theme change

  return (
    // Button toggles theme between light and dark
    <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
      {theme === "light" ? "🌞" : "🌙"} {/* Display sun for light, moon for dark */}
    </button>
  );
}
 `,
  },
  {
    qID: 59,
    question: `Custom Hook for API Fetching
Problem: Reusable API hook with loading & error state. `,
    answer: "",
    code: `import { useEffect, useState } from "react";

function useFetch(url) {
  // State to store fetched data
  const [data, setData] = useState(null);

  // State to track loading status
  const [loading, setLoading] = useState(true);

  // State to track any error
  const [error, setError] = useState(null);

  useEffect(() => {
    // Flag to cancel state updates if component unmounts
    let cancel = false;

    // Set loading true at the start of fetch
    setLoading(true);

    // Fetch data from the URL
    fetch(url)
      .then(res => res.json())             // Parse response as JSON
      .then(json => !cancel && setData(json)) // Update data state if not cancelled
      .catch(e => !cancel && setError(e))     // Update error state if not cancelled
      .finally(() => !cancel && setLoading(false)); // Set loading false when done

    // Cleanup function runs on unmount to cancel state updates
    return () => { cancel = true; };
  }, [url]); // Effect runs whenever 'url' changes

  // Return an object containing data, loading, and error states
  return { data, loading, error };
}

// Example usage
const App = () => {
  // Use the custom hook
  const { data, loading } = useFetch("/api/users");

  // Show loading message if fetching
  if (loading) return <p>Loading...</p>;

  // Display fetched data
  return <pre>{JSON.stringify(data)}</pre>;
};
 `,
  },
  {
    qID: 60,
    question: `File Uploader with Progress Bar
Problem: Upload file with progress + cancel.
 `,
    answer: "",
    code: `import { useState } from "react";

function FileUploader() {
  // State to track upload progress (0-100)
  const [progress, setProgress] = useState(0);

  // Function to handle file upload
  const uploadFile = (file) => {
    // Create a new XMLHttpRequest
    const xhr = new XMLHttpRequest();

    // Open a POST request to the /upload endpoint
    xhr.open("POST", "/upload");

    // Track upload progress
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) {
        // Calculate percentage and update progress state
        setProgress((e.loaded / e.total) * 100);
      }
    };

    // Send the file
    xhr.send(file);
  };

  return (
    <div>
      {/* File input */}
      <input
        type="file"
        onChange={(e) => uploadFile(e.target.files[0])} // Upload selected file
      />

      {/* Progress bar */}
      <progress value={progress} max="100" />
    </div>
  );
}
 `,
  },
  {
    qID: 61,
    question: `Two Sum
Problem: Given an array and a target, return indices of two numbers that add up to target. `,
    answer: "",
    code: `function twoSum(nums, target) {
  // Create a Map to store numbers and their indices
  const map = new Map();

  // Loop through the array
  for (let i = 0; i < nums.length; i++) {
    // Calculate the complement that would sum to target
    let complement = target - nums[i];

    // If the complement exists in the map, return its index and current index
    if (map.has(complement)) {
      return [map.get(complement), i];
    }

    // Otherwise, store the current number and its index in the map
    map.set(nums[i], i);
  }

  // If no solution is found, return an empty array
  return [];
}


// Example
console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1] `,
  },
  {
    qID: 62,
    question: `Longest Substring Without Repeating Characters
Problem: Find the length of the longest substring without repeating characters. `,
    answer: "",
    code: `function lengthOfLongestSubstring(s) {
  // Set to keep track of unique characters in the current window
  let set = new Set();

  // Left pointer for sliding window, and max length variable
  let left = 0, maxLen = 0;

  // Right pointer iterates through the string
  for (let right = 0; right < s.length; right++) {
    // If current character is already in the set, shrink window from the left
    while (set.has(s[right])) {
      set.delete(s[left]); // Remove leftmost character
      left++;              // Move left pointer forward
    }

    // Add current character to the set
    set.add(s[right]);

    // Update max length if current window is larger
    maxLen = Math.max(maxLen, right - left + 1);
  }

  // Return the length of the longest substring without repeating characters
  return maxLen;
}


// Example
console.log(lengthOfLongestSubstring("abcabcbb")); // 3 `,
  },
  {
    qID: 63,
    question: `Valid Parentheses
Problem: Check if string has valid parentheses.
 `,
    answer: "",
    code: `function isValid(s) {
  // Stack to keep track of opening brackets
  const stack = [];

  // Map to match closing brackets to their corresponding opening brackets
  const map = { ")": "(", "}": "{", "]": "[" };

  // Iterate through each character in the string
  for (let ch of s) {
    // If it's an opening bracket, push it onto the stack
    if (["(", "{", "["].includes(ch)) stack.push(ch);
    else {
      // If it's a closing bracket, pop from stack and check if it matches
      if (stack.pop() !== map[ch]) return false;
    }
  }

  // If stack is empty at the end, all brackets were properly closed
  return stack.length === 0;
}


// Example
console.log(isValid("()[]{}")); // true
console.log(isValid("(]"));     // false `,
  },
  {
    qID: 64,
    question: `Merge Intervals
Problem: Merge overlapping intervals. `,
    answer: "",
    code: `function merge(intervals) {
  // If input is empty, return an empty array
  if (!intervals.length) return [];

  // Sort intervals by their start times
  intervals.sort((a, b) => a[0] - b[0]);

  // Initialize result with the first interval
  const result = [intervals[0]];

  // Iterate through the remaining intervals
  for (let i = 1; i < intervals.length; i++) {
    const last = result[result.length - 1]; // Last interval in the result

    // If current interval overlaps with the last, merge them
    if (intervals[i][0] <= last[1]) {
      last[1] = Math.max(last[1], intervals[i][1]);
    } else {
      // Otherwise, add the current interval to result
      result.push(intervals[i]);
    }
  }

  // Return merged intervals
  return result;
}


// Example
console.log(merge([[1,3],[2,6],[8,10],[15,18]]));
// [[1,6],[8,10],[15,18]]`,
  },
  {
    qID: 65,
    question: `Search in Rotated Sorted Array
Problem: Search for target in rotated sorted array.`,
    answer: "",
    code: `function search(nums, target) {
  // Initialize binary search bounds
  let left = 0, right = nums.length - 1;

  // Continue while the search space is valid
  while (left <= right) {
    // Find the middle index
    let mid = Math.floor((left + right) / 2);

    // If mid element is the target, return its index
    if (nums[mid] === target) return mid;

    // Check if the left half is sorted
    if (nums[left] <= nums[mid]) {
      // If target lies in the sorted left half, search left
      if (nums[left] <= target && target < nums[mid]) right = mid - 1;
      else left = mid + 1; // Otherwise, search right
    } else {
      // Right half must be sorted
      // If target lies in the sorted right half, search right
      if (nums[mid] < target && target <= nums[right]) left = mid + 1;
      else right = mid - 1; // Otherwise, search left
    }
  }

  // Target not found
  return -1;
}

// Example
console.log(search([4,5,6,7,0,1,2], 0)); // 4 `,
  },
  {
    qID: 66,
    question: `Longest Increasing Subsequence (LIS)
Problem: Find length of LIS.`,
    answer: "",
    code: `function lengthOfLIS(nums) {
  // dp[i] will store the length of the longest increasing subsequence ending at index i
  const dp = new Array(nums.length).fill(1);

  // Variable to keep track of the overall maximum length
  let maxLen = 1;

  // Iterate through each element in the array
  for (let i = 1; i < nums.length; i++) {
    // Compare nums[i] with all previous elements
    for (let j = 0; j < i; j++) {
      // If nums[i] can extend the subsequence ending at nums[j]
      if (nums[i] > nums[j]) {
        dp[i] = Math.max(dp[i], dp[j] + 1);
      }
    }
    // Update the overall maximum length
    maxLen = Math.max(maxLen, dp[i]);
  }

  // Return the length of the longest increasing subsequence
  return maxLen;
}


// Example
console.log(lengthOfLIS([10,9,2,5,3,7,101,18])); // 4 `,
  },
  {
    qID: 67,
    question: `Maximum Subarray (Kadane’s Algorithm)
Problem: Find maximum sum subarray. `,
    answer: "",
    code: `function maxSubArray(nums) {
  // Initialize maxSoFar and current sum with the first element
  let maxSoFar = nums[0], current = nums[0];

  // Iterate through the array starting from the second element
  for (let i = 1; i < nums.length; i++) {
    // Decide whether to start a new subarray at nums[i] or extend the current subarray
    current = Math.max(nums[i], current + nums[i]);

    // Update the maximum sum found so far
    maxSoFar = Math.max(maxSoFar, current);
  }

  // Return the maximum subarray sum
  return maxSoFar;
}


// Example
console.log(maxSubArray([-2,1,-3,4,-1,2,1,-5,4])); // 6 `,
  },
  {
    qID: 68,
    question: `Binary Search
Problem: Implement binary search. `,
    answer: "",
    code: `function binarySearch(arr, target) {
  // Initialize the search bounds
  let left = 0, right = arr.length - 1;

  // Continue while there is a valid search range
  while (left <= right) {
    // Find the middle index
    let mid = Math.floor((left + right) / 2);

    // If middle element is the target, return its index
    if (arr[mid] === target) return mid;

    // If target is greater, search the right half
    if (arr[mid] < target) left = mid + 1;

    // If target is smaller, search the left half
    else right = mid - 1;
  }

  // Target not found
  return -1;
}

// Example
console.log(binarySearch([1,2,3,4,5,6], 4)); // 3 `,
  },
  {
    qID: 69,
    question: `Top K Frequent Elements
Problem: Find k most frequent elements. `,
    answer: "",
    code: `function topKFrequent(nums, k) {
  // Step 1: Count the frequency of each number
  const freq = {};
  nums.forEach(n => freq[n] = (freq[n] || 0) + 1);

  // Step 2: Convert frequency object into array and sort by frequency descending
  const sorted = Object.entries(freq).sort((a, b) => b[1] - a[1]);

  // Step 3: Take top k elements and map back to numbers
  return sorted.slice(0, k).map(([num]) => Number(num));
}

// Example
console.log(topKFrequent([1,1,1,2,2,3], 2)); // [1,2] `,
  },
  {
    qID: 70,
    question: `Trie (Prefix Tree)
Problem: Implement Trie with insert, search, startsWith.
 `,
    answer: "",
    code: `// Node of the Trie
class TrieNode {
  constructor() {
    this.children = {};  // Stores child nodes for each character
    this.isEnd = false;  // Marks if a word ends at this node
  }
}

// Trie data structure
class Trie {
  constructor() {
    this.root = new TrieNode();  // Root node does not hold any character
  }

  // Insert a word into the Trie
  insert(word) {
    let node = this.root;
    for (let ch of word) {
      // If character path doesn't exist, create a new TrieNode
      if (!node.children[ch]) node.children[ch] = new TrieNode();
      node = node.children[ch]; // Move to the next node
    }
    node.isEnd = true; // Mark end of the word
  }

  // Search for a full word in the Trie
  search(word) {
    let node = this.root;
    for (let ch of word) {
      if (!node.children[ch]) return false; // Word path does not exist
      node = node.children[ch];
    }
    return node.isEnd; // True if exact word exists
  }

  // Check if there is any word starting with a given prefix
  startsWith(prefix) {
    let node = this.root;
    for (let ch of prefix) {
      if (!node.children[ch]) return false; // Prefix path does not exist
      node = node.children[ch];
    }
    return true; // Prefix exists in Trie
  }
}


// Example
const trie = new Trie();
trie.insert("apple");
console.log(trie.search("apple"));   // true
console.log(trie.startsWith("app")); // true
console.log(trie.search("app"));     // false `,
  },
  {
    qID: 71,
    question:
      "Write a function findLongestWord that takes a string as input and returns the longest word in the string. If there are multiple longest words, return the first one encountered.",
    answer: "",
    code: `//* Constraints:
//? The input string may contain alphabetic characters, digits, spaces, and punctuation.
//? The input string is non-empty.
//? The input string may contain multiple words separated by spaces.

//* Note:
//? If the input string is empty or contains only whitespace, the function should return an false.
//? The function should ignore leading and trailing whitespace when determining the longest word.
function findLongestWord(str) {
  const words = str.split(" ");
  let longest = "";

  for (const word of words) {
    if (word.length > longest.length) {
      longest = word;
    }
  }
  return longest;
}
console.log(findLongestWord("The quick brown fox jumped over the lazy dog");
// "jumped"

//🔹 Clean & Functional (reduce)
function findLongestWord(str) {
  return str
    .split(" ")
    .reduce((longest, word) =>
      word.length > longest.length ? word : longest
    , "");
}

)
`,
  },
  {
    qID: 72,
    question: "Hash Tag Generator",
    answer: "",
    code: `const generateHash = (str) => {
  if (str.length > 280 || str.trim().length === 0) {
    return false;
  }

 let newStr = str.split(" ");
 newStr = newStr.map(
    (curElem) =>
      // curElem.replace(curElem[0], curElem[0].toUpperCase())
      curElem.charAt(0).toUpperCase() + curElem.slice(1)
  );
  newStr = "#" + newStr.join("");
  console.log(newStr);
  return newStr;
};

console.log(generateHash("my name is jitendra"));`,
  },
  {
    qID: 73,
    question:
      "Write a function to calculate the sum of squares of all elements in an array. For example, given the array [1, 2, 3], the function should return 14 because 1*1 + 2*2 + 3*3 = 1 + 4 + 9 = 14.",
    answer: "",
    code: `const sumOfSquares = (arr) => {
  //   return arr.reduce((accum, curElem) => (accum = accum + curElem * curElem), 0);

  let sum = 0;
  for (let elem of arr) {
    sum = sum + elem * elem;
  }
  return sum;
};

// Example usage:
console.log(sumOfSquares([1, 2, 3])); // Output: 14`,
  },
  {
    qID: 74,
    question:
      "Write a function findMin that takes an array of numbers as input and returns the minimum value found in the array",
    answer: "",
    code: `const findMin = (arr) => {
  //   arr = arr.sort((a, b) => {
  //     if (b > a) return -1;
  //   });

  //   return arr[0];
  if (arr.length === 0) return "Array is empty";
  return Math.min(...arr);
};

// // Example usage:
console.log(findMin([5, 10, 2, 8])); // Output: 2
console.log(findMin([5, -3, 0, 12, -7])); // Output: -7
console.log(findMin([])); // Output: undefined (or any suitable message for empty array)`,
  },
  {
    qID: 75,
    question: "Write a function to convert a string to camelCase.",
    answer: "",
    code: `const toCamelCase = (str) => {
  return str
    .trim()
    .split(" ")
    .map((curElem, index) => {
      if (index === 0) {
        return curElem.toLowerCase();
      } else {
        return curElem.charAt(0).toUpperCase() + curElem.slice(1).toLowerCase();
      }
    })
    .join("");
};

// Example usage:
console.log(toCamelCase("hello world thApa")); // Output: helloWorld`,
  },
  {
    qID: 76,
    question:
      "Write a function to check if a given string starts with a specific substrin",
    answer: "",
    code: `const startsWith = (str, substr) => {
  //   return str.toLowerCase().startsWith(substr.toLowerCase());
  return str.toLowerCase().slice(0, substr.length) === substr.toLowerCase();
};

// Example usage:
console.log(startsWith("Hello world", "hello")); // Output: true
console.log(startsWith("Hello world", "World")); // Output: false`,
  },
  {
    qID: 77,
    question:
      "Write a function called calculateMean that takes an array of numbers as input and returns the mean (average) of those numbers.",
    answer: "",
    code: `const calculateMean = (arr) => {
  if (arr.length === 0) {
    return 0;
  }
  let sum = arr.reduce((accum, curElem) => accum + curElem, 0);
  //   console.log(sum);
  return sum / arr.length;
};

console.log(calculateMean([1, 2, 3, 4, 5])); // Output: 3
console.log(calculateMean([10, 20, 30])); // Output: 20
console.log(calculateMean([-1, 0, 1])); // Output: 0
console.log(calculateMean([])); // Output: 0`,
  },
  {
    qID: 78,
    question:
      "Write a JavaScript function findMedian(arr) that takes an array of numbers as input and returns the median value. If the array has an even number of elements, return the average of the two middle values.",
    answer: "",
    code: `const findMedian = (arr) => {
  // Step 1: Sort the array
  arr.sort((a, b) => a - b);
  // Step 2: Check if the array length is odd or even
  let length = arr.length;
  let mid = Math.floor(length / 2);
  //   console.log(mid);
  if (length % 2 === 0) {
    // Step 3 for even length array
    return (arr[mid] + arr[mid - 1]) / 2;
  } else {
    // Step 4 for odd length array
    return arr[mid];
  }
};

console.log(findMedian([5, 3, 9, 1, 7])); // Output: 5
console.log(findMedian([2, 4, 6, 8])); // Output: 5
console.log(findMedian([1, 3, 5, 7, 9, 11])); // Output: 6`,
  },
  {
    qID: 79,
    question:
      "Write a function called findMode that takes an array of numbers as input and returns the mode of the array (the number that appears most frequently).",
    answer: "",
    code: `function findMode(arr) {
  // Your code here
  let counts = {};
  let maxNum = 0;
  let mode;

  for (let element of arr) {
    counts[element] = (counts[element] || 0) + 1;
    if (counts[element] > maxNum) {
      maxNum = counts[element];
      mode = element;
    }
  }
  console.log(counts);
  return mode;
}

// Example usage:
console.log(findMode([1, 2, 2, 3, 1, 4, 2])); // Output: 2`,
  },
  {
    qID: 80,
    question: "Repeat a String",
    answer: "",
    code: `const repeatString = (str, num) => {
  return num > 0 ? str.repeat(num) : str;
};
// Example usage:
console.log(repeatString("abc", 3)); // Output: "abcabcabcabcabc"`,
  },
  {
    qID: 81,
    question: "Truncate a String",
    answer: "",
    code: `const truncateString = (str, count) => {
  // if (count <= 0) {
  //   return str;
  // } else if (str.length > count) {
  //   return str.slice(0, count).concat("...");
  // }

  return count <= 0 ? str : str.slice(0, count).concat("...");
};

// Example usage:
console.log(truncateString("A-tisket a-tasket A green and yellow basket", 8));
// Output: "A-tisket..."`,
  },
  {
    qID: 82,
    question: "Simple Password Validator",
    answer: "",
    code: `//? password: A string representing the password to be validated.
//? The function should validate the password based on the following criteria:

//? The password must contain at least one lowercase letter, one uppercase letter, and one digit.
//? The length of the password must be at least 8 characters.
//? The function should return true if the password meets all the criteria, otherwise, it should return false.

//* Input:
//? password: A non-empty string representing the password to be validated.

//* Output:
//? true if the password meets all the criteria.
//? false otherwise.

//* Constraints:
//? The input string password will contain only alphanumeric characters and punctuation marks.

const simplePasswordValidator = (password) => {
  let hasLowerCase = false;
  let hasUpperCase = false;
  let hasNumber = false;
  for (let char of password) {
    if (char.charCodeAt(0) >= 65 && char.charCodeAt(0) <= 90) {
      hasUpperCase = true;
    } else if (char.charCodeAt(0) >= 97 && char.charCodeAt(0) <= 122) {
      hasLowerCase = true;
    } else if (!isNaN(Number(char))) {
      hasNumber = true;
    }
  }

  if (!hasLowerCase || !hasUpperCase || !hasNumber || password.length < 8) {
    return false;
  }

  return true;
};

// console.log(!isNaN(5));

console.log(simplePasswordValidator("afkdsfadsf")); // Output: false
console.log(simplePasswordValidator("afkdsfadsf1")); // Output: false
console.log(simplePasswordValidator("afkdsfadsf1A")); // Output: true
console.log(simplePasswordValidator("afkdsfadsf1Aa")); // Output: true`,
  },
  {
    qID: 83,
    question: "Recursive Number Range Generator",
    answer: "",
    code: `//* Input:
//? a: An integer representing the starting number of the range.
//? b: An integer representing the ending number of the range.
//? arr: An optional parameter representing the array to store the numbers in the range. It defaults to an empty array.

//* Output:
//? An array containing consecutive numbers from a to b (inclusive).

//* Constraints:
//? a and b will be integers.
//? a will be less than or equal to b.

const numberRangeRecursive = (a, b, arr = []) => {
  if (a <= b) {
    arr.push(a);
    return numberRangeRecursive(a + 1, b, arr);
  }
  return arr;
};

// [0,1,2,3,4,5]

console.log(numberRangeRecursive(0, 5)); // Output: [0, 1, 2, 3, 4, 5]
console.log(numberRangeRecursive(3, 7)); // Output: [3, 4, 5, 6, 7]
console.log(numberRangeRecursive(-2, 2)); // Output: [-2, -1, 0, 1, 2]`,
  },
  {
    qID: 84,
    question: "Check Object Emptiness",
    answer: "",
    code: `const isEmptyObject = (obj) => {
  // return obj.length === 0 ? 'it's empty' : 'it's not empty';

  // for (let key in obj) {
  //   if (obj.hasOwnProperty(key)) {
  //     return 'it's not empty';
  //   }
  // }
  // return 'it's empty';

  return Object.keys(obj).length === 0;
};

console.log(isEmptyObject({ name: "vinod" })); // Output: "it's not empty"
console.log(isEmptyObject({})); // Output: "it's empty"
console.log(isEmptyObject({ keyWithNull: null })); // Output: "it's empty"
console.log(isEmptyObject({ keyWithUndefined: undefined })); // Output: "it's empty"`,
  },
  {
    qID: 85,
    question: "Convert Object to Array and Vice Versa",
    answer: "",
    code: `const obj = {
  name: "Kodyfier Thapa",
  age: 30,
  city: "Pune",
};

// Convert the object to an array of key-value pairs.
let entries = Object.entries(obj);
console.log(entries);
console.log(entries.flat());

// Convert the array of key-value pairs back to an object.

let newObj = Object.fromEntries(entries);
console.log(newObj);`,
  },
  {
    qID: 86,
    question: "Number of Days Between Two Dates",
    answer: "",
    code: `const calculateDaysBetweenDates = (d1, d2) => {
  let date1 = new Date(d1);
  let date2 = new Date(d2);

  let diff = Math.abs(date2 - date1);
  //   console.log(diff);
  return diff / (24 * 60 * 60 * 1000);
};

console.log(calculateDaysBetweenDates("2024-01-05", "2024-01-31")); // Output: 30`,
  },
  {
    qID: 87,
    question: "Calculate Age from birthDate",
    answer: "",
    code: `const calculateAge = (birthDate) => {
  let todayDate = new Date();
  birthDate = new Date(birthDate);

  // step 2
  let age = todayDate.getFullYear() - birthDate.getFullYear();
  //   console.log(age);

  // step 3
  let monthDiff = todayDate.getMonth() - birthDate.getMonth();

  if (
    monthDiff < 0 ||
    (monthDiff === 0 && todayDate.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  return age;
};

console.log(calculateAge("1990-05-15")); // Output will vary depending on the current date`,
  },
  {
    qID: 88,
    question: "Simple Bar Chart from Array Data",
    answer: "",
    code: `// const generateBarChart = (arr) => {
//   const newArr = arr.map((curElem, index) => {
//     let star = "";
//     let number = 0;
//     while (number < curElem) {
//       star = star + "*";
//       number++;
//     }
//     return index + 1: star;
//   });
//   return newArr.join("\n");
// };

// 2nd alternate solution
const generateBarChart = (arr) => {
  return arr
    .map((curElem, index) => {
      return index + 1: "*"+repeat(curElem);
    })
    .join("\n");
};

console.log(generateBarChart([5, 3, 9, 2]));`,
  },
  {
    qID: 89,
    question: "Simple Currency Converter",
    answer: "",
    code: `const rates = {
  USD: 1, // Base currency
  EUR: 0.9, // 1 USD = 0.9 EUR
  GBP: 0.8, // 1 USD = 0.8 GBP
  INR: 82, // 1 USD = 82 INR
};

// usd = 1   = 0.9
//       100 = ?

const convertCurrency = (amount, fC, tC) => {
  let amountInUSD = 0;
  if (fC !== "USD") {
    amountInUSD = amount / rates[fC];
  } else {
    amountInUSD = amount;
  }

  let convertedAmount = 0;
  if (tC !== "USD") {
    convertedAmount = amountInUSD * rates[tC];
  } else {
    convertedAmount = amountInUSD;
  }

  return convertedAmount;
};

// Example usage:
console.log(convertCurrency(100, "INR", "EUR")); // Output will depend on the rates provided`,
  },
  {
    qID: 90,
    question: "Validate a Credit Card Number (Luhn Algorithm)",
    answer: "",
    code: `//* Requirements:
//? Write a function named validateCreditCard that takes a credit card number as a string.
//? The function should return true if the number is valid according to the Luhn algorithm, and false otherwise.
//? Ensure the function can handle numbers as strings, which may include spaces and dashes.

//* Luhn Algorithm Steps:
// Steps of the Luhn Algorithm
// Prepare the Number:
//? Start with the digits of the number. For example, if validating the number 79927398713.
//? Reverse the Digits:
//? Reverse the digits of the number. For the example, it becomes 31789379297.
//todo Double Every Second Digit:
// Starting from the first digit, double every second digit.
//todo For our example: 3, 1*2, 7, 8*2, 9, 3*2, 7, 9*2, 2, 7*2, 9.
//? Which translates to: 3, 2, 7, 16, 9, 6, 7, 18, 2, 14, 9.
//? Subtract 9 from Numbers Higher Than 9:

// 16 = 16 - 9 = 7
// 16 = 1 + 6 =7

// 14 = 14-9= 5
// 14= 1+4=5

// If doubling the number results in a number greater than 9, subtract 9 from it.
//? Now our series is: 3, 2, 7, 7, 9, 6, 7, 9, 2, 5, 9.
//todo Sum All Digits:
//? Add all the digits together.
//* 3 + 2 + 7 + 7 + 9 + 6 + 7 + 9 + 2 + 5 + 9 = 66.
//todo Check Modulo 10:
//? If the sum modulo 10 is 0, then the number is valid according to the Luhn formula.
// 66 % 10 = 6, which is not 0, so 79927398713 is not a valid number according to Luhn.

const validateCreditCard = (str) => {
  // initial step
  str = str.replace(/\D/g, "");

  // step 1: Reverse the Digits:
  let revNum = "";
  for (let i = str.length - 1; i >= 0; i--) {
    revNum = revNum + str[i];
  }
  // console.log(revNum);

  // step 2: Double Every Second Digit
  let doubleNum = revNum
    .split("")
    .map((curDigit, index) => {
      if (index % 2 !== 0) {
        curDigit = curDigit * 2;

        if (curDigit > 9) {
          curDigit = curDigit - 9;
        } else {
          curDigit = curDigit;
        }
      }
      return curDigit;
    })
    .reduce((accum, curElem) => accum + Number(curElem), 0);
  console.log(doubleNum);

  return doubleNum % 10 === 0;
};

// Example usage:               0123 4567 891011
console.log(validateCreditCard("4539 1488 0343 6467")); // Output: true
console.log(validateCreditCard("8273 1232 7352 0569")); // Output: false`,
  },
  {
    qID: 91,
    question: "FizzBuzz Challenge",
    answer: "",
    code: `//? For each number i in the range from startNum to endNum (both inclusive):
//? If i is divisible by both 3 and 5, include "FizzBuzz" in the result.
//? If i is divisible by only 3, include "Fizz" in the result.
//? If i is divisible by only 5, include "Buzz" in the result.
//? Otherwise, include the number i itself.

const fizzbuzz = (sNum, eNum) => {
  let arr = [];
  for (let i = sNum; i <= eNum; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      arr.push("fizzbuzz");
    } else if (i % 3 === 0) {
      arr.push("fizz");
    } else if (i % 5 === 0) {
      arr.push("buzz");
    } else {
      arr.push(i);
    }
  }
  return arr;
};

// Example 1
console.log(fizzbuzz(1, 15));
//* Output: [1, 2, "Fizz", 4, "Buzz", "Fizz", 7, 8, "Fizz", "Buzz", 11, "Fizz", 13, 14, "FizzBuzz"]

// Example 2
console.log(fizzbuzz(33, 43));
// Output: ["Fizz", 13, 14, "FizzBuzz", 16, 17, "Fizz", 19, "Buzz"]`,
  },
  {
    qID: 92,
    question: "mail Address Validation",
    answer: "",
    code: `//todo 1: The local part of the email address (before the "@") can contain:
//? Alphanumeric characters (A-Z, a-z, 0-9)
//? Special characters: period ".", underscore "_", percent "%", plus "+", or hyphen "-"
//? Consecutive periods are not allowed
//? Special characters cannot appear at the beginning or end of the local part

//todo 2: The domain part of the email address (after the "@") can contain:
//? Alphanumeric characters (A-Z, a-z, 0-9)
//? Hyphen "-"
//? Period "."
//? Must contain at least one period
//? The top-level domain (TLD) must consist of at least two alphabetic characters (e.g., "com", "org", "net", etc.)

const validateEmail = (email) => {
  return /^[A-Za-z0-9]+(?:[.%_+][A-Za-z0-9]+)*@[A-Za-z0-9]+\.[A-Za-z]{2,}$/.test(
    email
  );
};

console.log(validateEmail("john.doe@example.com")); // true
console.log(validateEmail("invalid..dot@domain.com")); // false
console.log(validateEmail("missing@dotcom")); // false
console.log(validateEmail("no@domain")); // false`,
  },
  {
    qID: 93,
    question: "Password Validation Coding Problem",
    answer: "",
    code: `//?todo  Minimum Length: The password must be at least 8 characters long.
//?todo Case Requirements: The password must include at least one uppercase letter and at least one lowercase letter.
//?todo Numerical Requirement: The password must contain at least one digit.
//?todo Special Character Requirement: The password must have at least one special character from the set !@#$%^&*()-_+=.

//* Requirements
//? The function should return true if the password meets all the criteria, and false otherwise.
//? You are to implement this function using JavaScript.

function validatePassword(password) {
  const regex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[\d])(?=.*[\W_]).{8,}$/;
  return regex.test(password);
}

// Example 1
console.log(validatePassword("Pass123!")); // Output: true

// Example 2
console.log(validatePassword("password")); // Output: false (fails due to lack of uppercase, digits, and special characters)

// Example 3
console.log(validatePassword("12345678")); // Output: false (fails due to lack of uppercase, lowercase, and special characters)

// Example 4
console.log(validatePassword("P@ssw0rd")); // Output: true`,
  },
  {
    qID: 94,
    question: " Mobile Number Validation",
    answer: "",
    code: `//* Validation Requirements:
//? Length: An Indian mobile number should have exactly 10 digits.
//? Starting Digit: The number must start with 6, 7, 8, or 9, which are valid starting digits for Indian mobile numbers.

const validateIndianMobileNumber = (number) => {
  return /^[6-9][\d]{9}$/.test(number);
};

// Test Cases
console.log(validateIndianMobileNumber("9876543210")); // Expected output: true
console.log(validateIndianMobileNumber("0123456789")); // Expected output: false
console.log(validateIndianMobileNumber("897654321")); // Expected output: false
console.log(validateIndianMobileNumber("78965432107")); // Expected output: false`,
  },
  {
    qID: 95,
    question: "Extract Numbers from a String",
    answer: "",
    code: `//* Requirements
//? Extract all numbers from a string.
//? Return the numbers as an array.

//* Use Cases
//? Parsing numerical data from text.
//? Extracting numeric values for calculations.
//? Filtering numbers from mixed content.

const extractNumbers = (str) => {
  let regex = /\d+/g;
  return str.match(regex);
};

console.log(extractNumbers("abc123def456")); // Expected output: ["123", "456"]
console.log(extractNumbers("no numbers here")); // Expected output: null
console.log(extractNumbers("1a2b3c4d")); // Expected output: ["1", "2", "3", "4"]
console.log(extractNumbers("100, 200 and 300")); // Expected output: ["100", "200", "300"]
console.log(extractNumbers("")); // Expected output: null`,
  },
  {
    qID: 96,
    question: "get sum of amount",
    answer: "",
    code: ``,
  },
];
