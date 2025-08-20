export const codingQuestions = [
  {
    qID: 1,
    question: "sort-array-bubble-sort",
    answer: "",
    code: `
const sortArray = (arr) => {
  const arrLength = arr.length;
  for (let i = 0; i < arrLength; i++) {
    for (let j = i + 1; j < arrLength; j++) {
      if (arr[i] > arr[j]) {
        swap(arr, i, j);
      }
    }
  }
  return arr;
};

const swap = (arr, i, j) => {
  const temp = arr[i];
  arr[i] = arr[j];
  arr[j] = temp;
};

const arr1 = [1, 5, 0, 11, 8, 3, 9];
const sortedArr = sortArray(arr1);
console.log(sortedArr);
    `,
  },
  {
    qID: 2,
    question: "get sum of amount",
    answer: "",
    code: `
const obj = [
  { id: 1, amount: 20 },
  { id: 3, amount: 30 },
  { id: 2, amount: 50 }
];
const rslt = obj.reduce((total, { amount }) => total + amount, 0);
console.log(rslt);
    `,
  },
  {
    qID: 3,
    question: "Manual String Reverse",
    answer: "",
    code: `
function manualReverse(str) {
  let result = '';
  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i];
  }
  return result;
}
console.log(manualReverse("world")); // "dlrow"

function reverseStr(str) {
  return str.split('').reverse().join('');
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
  const newArr = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    newArr.push(arr[i]);
  }
  return newArr;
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
  const reversed = str.split('').reverse().join('');
  return str === reversed;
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
  let largest = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }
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
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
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
  if (num <= 1) return false;
  for (let i = 2; i < num; i++) {
    if (num % i === 0) return false;
  }
  return true;
}
console.log(isPrime(7)); // true
    `,
  },
  {
    qID: 10,
    question: "Fibonacci sequence up to n terms",
    answer: "",
    code: `
function fibonacci(n) {
  let [num1, num2] = [0, 1];
  const result = [];
  for (let i = 1; i <= n; i++) {
    console.log(num1);
    result.push(num1);
    [num1, num2] = [num2, num1 + num2];
  }
  return result;
}
console.log(fibonacci(7)); // prints 0 1 1 2 3 5 8
    `,
  },
  {
    qID: 11,
    question: "print the frequency of elements",
    answer: "",
    code: `
function frequency(arr) {
  const freq = {};
  for (const el of arr) {
    freq[el] = (freq[el] || 0) + 1;
  }
  return freq;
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
  let count = 0;
  for (const c of str) {
    if (c === char) count++;
  }
  return count;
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
  if (n === 0 || n === 1) return 1;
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
  const uniqueArray = [];
  for (const el of arr) {
    if (!uniqueArray.includes(el)) {
      uniqueArray.push(el);
    }
  }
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
  const vowels = 'aeiouAEIOU';
  let count = 0;
  for (const c of str) {
    if (vowels.includes(c)) count++;
  }
  return count;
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
  const uniqueSet = new Set();
  for (const c of str) {
    uniqueSet.add(c);
  }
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

export const UserContext = createContext();

export default function App() {
  const userName = "Jitendra";
  return (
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
  const [data, setData] = useState([]);
  const [index, setIndex] = useState(2);
  const [completed, setCompleted] = useState(false);

  const initialList = data.slice(0, index);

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
      const newIndex = prev + 3;
      setCompleted(newIndex >= data.length);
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
      <ClickCounter />
      <HoverCounter />
    </div>
  );
}

/* wrapperComponent.js */
import React, { useState } from "react";

const wrapperComponent = (PassedComponent) => {
  const Wrapper = (props) => {
    const [count, setCount] = useState(0);
    const handleCounter = () => setCount((c) => c + 1);

    return (
      <PassedComponent count={count} handleCounter={handleCounter} {...props} />
    );
  };
  return Wrapper;
};

export default wrapperComponent;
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
  const commonArr = [];
  for (let i = 0; i < arr1.length; i++) {
    for (let j = 0; j < arr2.length; j++) {
      if (arr1[i] === arr2[j] && !commonArr.includes(arr1[i])) {
        commonArr.push(arr1[i]);
      }
    }
  }
  return commonArr;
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
  for (const key in obj) {
    const value = obj[key];
    const newKey = prefix ? \`\${prefix}.\${key}\` : key;

    if (typeof value === "object" && value !== null && !Array.isArray(value)) {
      flattenObject(value, newKey, result);
    } else {
      result[newKey] = value;
    }
  }
  return result;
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
  const result = [];
  for (const item of arr) {
    if (Array.isArray(item) && depth < maxDepth) {
      result.push(...flattenToDepth(item, depth + 1, maxDepth));
    } else {
      result.push(item);
    }
  }
  return result;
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
    if (prices.length < k) return 0;

    // Calculate initial sum
    let total = 0;
    for (let i = 0; i < k; i++) {
        total += prices[i];
    }
    let maxTotal = total;

    // Slide the window
    for (let j = k; j < prices.length; j++) {
        //total+nextIndexPrice-initialIndexPrice
        total += prices[j] - prices[j - k];
        if (total > maxTotal) {
            maxTotal = total;
        }
    }

    return maxTotal;
};
console.log(bestTotalPrice([2, 1, 5, 1, 3, 2], 3));//9
console.log(bestTotalPrice([1, 3, 2, 6, -1, 4, 1, 8, 2], 3)); // 13
`,
  },
  {
    qID: 37,
    question: "anagram",
    answer: "",
    code: `const isAnagram=( s,  t)=> {
        if(s.length!==t.length) return false
       let count = {}   
        for(let i=0;i<s.length;i++){
            count[s[i]] = (count[s[i]] || 0)+1
            count[t[i]] = (count[t[i]] || 0)-1
        }
        for(let key in count){
            if(count[key]!==0) return false
        }
        return true
    }
    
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
    code: `const searchInsert = (nums, target)=> {
  let targetIndex = nums?.indexOf(target)
    if(targetIndex!==-1){
        return targetIndex
    }
    // Find insert position without sorting
    for(let i=0;i<nums.length;i++){
        if(nums[i]>target){
            return i
        }
    }
    // If target is bigger than all elements, insert at end
    return nums.length
};
nums1 = [1,3,5,6], target1 = 4
console.log(searchInsert(nums1,target1)) `,
  },
  {
    qID: 39,
    question: "Create a counter that start on button click and stop on same button click",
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
    code: ` `,
  },
  {
    qID: 41,
    question: "",
    answer: "",
    code: ` const arr1 = [1,2,3,4,5,6]
 const getSum = (arr)=>{
     let result = []
     for(i=0;i<arr?.length;i+=2){
         result?.push(arr[i]+arr[i+1])
     }
     return result
 }
console.log(getSum(arr1));//[3,7,11] `,
  },
];


