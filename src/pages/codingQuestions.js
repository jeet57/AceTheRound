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
  {
    qID: 41,
    question: `Flatten a Deeply Nested Array
      Problem: Convert [1, [2, [3, 4]], 5] → [1, 2, 3, 4, 5]. `,
    answer: `Explanation:
Recursively check if element is array → flatten deeper.
Otherwise, push directly.
Complexity: O(n) (n = total number of elements).
Alternative: Use arr.flat(Infinity) in modern JS`,
    code: `function flatten(arr) {
  const result = [];
  for (let item of arr) {
    if (Array.isArray(item)) {
      result.push(...flatten(item));
    } else {
      result.push(item);
    }
  }
  return result;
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
  if (obj === null || typeof obj !== "object") return obj;
  if (map.has(obj)) return map.get(obj); // handle circular refs

  let clone = Array.isArray(obj) ? [] : {};
  map.set(obj, clone);

  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      clone[key] = deepClone(obj[key], map);
    }
  }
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
  let called = false;
  let result;
  return function(...args) {
    if (!called) {
      result = fn.apply(this, args);
      called = true;
    }
    return result;
  };
}

// Example
const logOnce = once(() => console.log("Run!"));
logOnce(); // Run!
logOnce(); // ignored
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
  return new Promise((resolve, reject) => {
    let results = [];
    let completed = 0;

    promises.forEach((p, index) => {
      Promise.resolve(p).then(
        value => {
          results[index] = value;
          completed++;
          if (completed === promises.length) resolve(results);
        },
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
    code: `Function.prototype.myBind = function(context, ...args) {
  const fn = this;
  return function(...rest) {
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
  const cache = new Map();
  return function(...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn.apply(this, args);
    cache.set(key, result);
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
  return function(...args) {
    return new Promise((resolve, reject) => {
      fn(...args, (err, result) => {
        if (err) reject(err);
        else resolve(result);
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
    this.capacity = capacity;
    this.map = new Map();
  }

  get(key) {
    if (!this.map.has(key)) return -1;
    const value = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, value); // move to end
    return value;
  }

  put(key, value) {
    if (this.map.has(key)) this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.capacity) {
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
  const freq = {};
  for (let ch of str) freq[ch] = (freq[ch] || 0) + 1;
  for (let ch of str) if (freq[ch] === 1) return ch;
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
    this.events = {};
  }

  on(event, listener) {
    if (!this.events[event]) this.events[event] = [];
    this.events[event].push(listener);
  }

  off(event, listener) {
    if (!this.events[event]) return;
    this.events[event] = this.events[event].filter(l => l !== listener);
  }

  emit(event, ...args) {
    if (!this.events[event]) return;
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
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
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
    code: `Solution
function throttle(fn, delay) {
  let last = 0;
  return function (...args) {
    const now = Date.now();
    if (now - last >= delay) {
      last = now;
      fn.apply(this, args);
    }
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
  useEffect(() => {
    const handleScroll = () => {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
        loadMore();
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loadMore]);

  return <div>Content...</div>;
} `,
  },
  {
    qID: 54,
    question: `Autocomplete Search Box (with Debounce)
  Problem: Call API only after user stops typing.`,
    answer: "",
    code: `import { useState, useCallback } from "react";
  
  function debounce(fn, delay) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  }
  
  export default function Autocomplete() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
  
    const fetchData = useCallback(
      debounce(async (text) => {
        if (!text) {
          setResults([]);
          return;
        }
        const res = await fetch(\`/api/search?q=\${encodeURIComponent(text)}\`);
        if (res.ok) {
          setResults(await res.json());
        }
      }, 500),
      []
    );
  
    return (
      <div>
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            fetchData(e.target.value);
          }}
          placeholder="Search..."
        />
        <ul>
          {results.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ul>
      </div>
    );
  }`,
  },
  {
    qID: 55,
    question: `Virtualized List (Render 10,000 items efficiently)
Problem: Avoid DOM overload. `,
    answer: "",
    code: `import { useState } from "react";

function VirtualList({ items, rowHeight = 30, height = 300 }) {
  const [scrollTop, setScrollTop] = useState(0);
  const totalHeight = items.length * rowHeight;
  const visibleCount = Math.ceil(height / rowHeight);
  const start = Math.floor(scrollTop / rowHeight);
  const visibleItems = items.slice(start, start + visibleCount);

  return (
    <div
      style={{ height, overflow: "auto" }}
      onScroll={e => setScrollTop(e.target.scrollTop)}
    >
      <div style={{ height: totalHeight, position: "relative" }}>
        {visibleItems.map((item, i) => (
          <div
            key={start + i}
            style={{ position: "absolute", top: (start + i) * rowHeight }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
} `,
  },
  {
    qID: 56,
    question: `Drag-and-Drop List Reorder
Problem: Allow list items to be rearranged. `,
    answer: "",
    code: `import { useState } from "react";

function DraggableList({ initial }) {
  const [items, setItems] = useState(initial);

  const onDragStart = (e, index) => e.dataTransfer.setData("index", index);
  const onDrop = (e, index) => {
    const from = e.dataTransfer.getData("index");
    const list = [...items];
    const [moved] = list.splice(from, 1);
    list.splice(index, 0, moved);
    setItems(list);
  };

  return (
    <ul>
      {items.map((item, i) => (
        <li
          key={i}
          draggable
          onDragStart={(e) => onDragStart(e, i)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => onDrop(e, i)}
        >
          {item}
        </li>
      ))}
    </ul>
  );
} `,
  },
  {
    qID: 57,
    question: `Multi-Step Form with Validation
Problem: Form split across steps, with validation.`,
    answer: "",
    code: `import { useState } from "react";

function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({ name: "", email: "" });

  const next = () => setStep(step + 1);
  const prev = () => setStep(step - 1);

  return (
    <div>
      {step === 1 && (
        <input
          placeholder="Name"
          value={data.name}
          onChange={e => setData({ ...data, name: e.target.value })}
        />
      )}
      {step === 2 && (
        <input
          placeholder="Email"
          value={data.email}
          onChange={e => setData({ ...data, email: e.target.value })}
        />
      )}
      {step === 3 && <div>Summary: {JSON.stringify(data)}</div>}

      <button disabled={step === 1} onClick={prev}>Back</button>
      {step < 3 && <button onClick={next}>Next</button>}
    </div>
  );
} `,
  },
  {
    qID: 58,
    question: `Dark/Light Theme Toggle
Problem: Persist user theme preference. `,
    answer: "",
    code: `import { useEffect, useState } from "react";

function ThemeToggle() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    document.body.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
      {theme === "light" ? "🌞" : "🌙"}
    </button>
  );
} `,
  },
  {
    qID: 59,
    question: `Custom Hook for API Fetching
Problem: Reusable API hook with loading & error state. `,
    answer: "",
    code: `import { useEffect, useState } from "react";

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancel = false;
    setLoading(true);
    fetch(url)
      .then(res => res.json())
      .then(json => !cancel && setData(json))
      .catch(e => !cancel && setError(e))
      .finally(() => !cancel && setLoading(false));
    return () => { cancel = true; };
  }, [url]);

  return { data, loading, error };
}

// Example
const App = () => {
  const { data, loading } = useFetch("/api/users");
  if (loading) return <p>Loading...</p>;
  return <pre>{JSON.stringify(data)}</pre>;
}; `,
  },
  {
    qID: 60,
    question: `File Uploader with Progress Bar
Problem: Upload file with progress + cancel.
 `,
    answer: "",
    code: `import { useState } from "react";

function FileUploader() {
  const [progress, setProgress] = useState(0);

  const uploadFile = (file) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/upload");

    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) {
        setProgress((e.loaded / e.total) * 100);
      }
    };

    xhr.send(file);
  };

  return (
    <div>
      <input
        type="file"
        onChange={(e) => uploadFile(e.target.files[0])}
      />
      <progress value={progress} max="100" />
    </div>
  );
} `,
  },
  {
    qID: 61,
    question: `Two Sum
Problem: Given an array and a target, return indices of two numbers that add up to target. `,
    answer: "",
    code: `function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    let complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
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
  let set = new Set();
  let left = 0, maxLen = 0;

  for (let right = 0; right < s.length; right++) {
    while (set.has(s[right])) {
      set.delete(s[left]);
      left++;
    }
    set.add(s[right]);
    maxLen = Math.max(maxLen, right - left + 1);
  }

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
  const stack = [];
  const map = { ")": "(", "}": "{", "]": "[" };

  for (let ch of s) {
    if (["(", "{", "["].includes(ch)) stack.push(ch);
    else {
      if (stack.pop() !== map[ch]) return false;
    }
  }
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
  if (!intervals.length) return [];
  intervals.sort((a, b) => a[0] - b[0]);

  const result = [intervals[0]];
  for (let i = 1; i < intervals.length; i++) {
    const last = result[result.length - 1];
    if (intervals[i][0] <= last[1]) {
      last[1] = Math.max(last[1], intervals[i][1]);
    } else {
      result.push(intervals[i]);
    }
  }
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
  let left = 0, right = nums.length - 1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);

    if (nums[mid] === target) return mid;

    if (nums[left] <= nums[mid]) {
      if (nums[left] <= target && target < nums[mid]) right = mid - 1;
      else left = mid + 1;
    } else {
      if (nums[mid] < target && target <= nums[right]) left = mid + 1;
      else right = mid - 1;
    }
  }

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
  const dp = new Array(nums.length).fill(1);
  let maxLen = 1;

  for (let i = 1; i < nums.length; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[i] > nums[j]) {
        dp[i] = Math.max(dp[i], dp[j] + 1);
      }
    }
    maxLen = Math.max(maxLen, dp[i]);
  }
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
  let maxSoFar = nums[0], current = nums[0];

  for (let i = 1; i < nums.length; i++) {
    current = Math.max(nums[i], current + nums[i]);
    maxSoFar = Math.max(maxSoFar, current);
  }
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
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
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
  const freq = {};
  nums.forEach(n => freq[n] = (freq[n] || 0) + 1);

  const sorted = Object.entries(freq).sort((a, b) => b[1] - a[1]);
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
    code: `class TrieNode {
  constructor() {
    this.children = {};
    this.isEnd = false;
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode();
  }

  insert(word) {
    let node = this.root;
    for (let ch of word) {
      if (!node.children[ch]) node.children[ch] = new TrieNode();
      node = node.children[ch];
    }
    node.isEnd = true;
  }

  search(word) {
    let node = this.root;
    for (let ch of word) {
      if (!node.children[ch]) return false;
      node = node.children[ch];
    }
    return node.isEnd;
  }

  startsWith(prefix) {
    let node = this.root;
    for (let ch of prefix) {
      if (!node.children[ch]) return false;
      node = node.children[ch];
    }
    return true;
  }
}

// Example
const trie = new Trie();
trie.insert("apple");
console.log(trie.search("apple"));   // true
console.log(trie.startsWith("app")); // true
console.log(trie.search("app"));     // false `,
  },
];
