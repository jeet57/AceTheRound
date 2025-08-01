export const codingQuestions = [
  {
    qID: 1,
    question: "sort-array-bubble-sort",
    answer: ``,
    code: `const sortArray = (arr) => {
        let arrLength = arr.length;
      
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
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
      };
      let arr1 = [1, 5, 0, 11, 8, 3, 9];
      
      let sortedArr = sortArray(arr1);
      console.log(sortedArr);`,
  },
  {
    qID: 2,
    question: "get sum of amount",
    answer: ``,
    code: `let obj = [{id: 1, amount: 20},{id: 3, amount: 30},{id: 2, amount: 50}]
    let rslt = obj.reduce((total,{amount})=>total + amount,0)
    console.log(rslt)`,
  },
  {
    qID: 3,
    question: "Manual String Reverse",
    answer: ``,
    code: `function manualReverse(str) {
        let result = '';
        for (let i = str.length - 1; i >= 0; i--) {
          result += str[i];
        }
        return result;
      }
      
      console.log(manualReverse("world"));
      
      function reverseStr(str) {
        return str.split('').reverse().join('');
      }
      
      console.log(reverseStr("hello"));`,
  },
  {
    qID: 4,
    question: "Reverse Array Without Built-In reverse()",
    answer: ``,
    code: `function reverseArray(arr) {
        let newArr = [];
        for (let i = arr.length - 1; i >= 0; i--) {
          newArr.push(arr[i]);
        }
        return newArr;
      }
      
      console.log(reverseArray([10, 20, 30]));`,
  },
  {
    qID: 5,
    question: "string is a palindrome",
    answer: ``,
    code: `function isPalindrome(str) {
        const reversed = str.split("").reverse().join("");
        return str === reversed;
    }
    
    console.log(isPalindrome("GFG"));//true`,
  },
  {
    qID: 6,
    question: "Find the largest number",
    answer: ``,
    code: `function findLargest(arr) {
        //Suppose first element is the largest
        let largest = arr[0]; 
        for (let i = 1; i < arr.length; i++) {
            if (arr[i] > largest) {
                // Update the largest if a bigger element is found
                largest = arr[i]; 
            }
        }
        return largest;
    }
    
    console.log(findLargest([99, 5, 3, 100, 1]));//100`,
  },
  {
    qID: 7,
    question: "What will be the output of the given code?",
    answer: ``,
    code: `console.log(null == undefined); //true
    console.log(1 === '1');//false`,
  },
  {
    qID: 8,
    question: "sum of an array",
    answer: ``,
    code: `function sumArray(arr) {
        let sum = 0;
        for (let i = 0; i < arr.length; i++) {
            sum += arr[i];
        }
        return sum;
    }
    
    console.log(sumArray([15, 6, 10, 2]));//33`,
  },
  {
    qID: 9,
    question: "check if a number is prime or not?",
    answer: ``,
    code: `function isPrime(num) {
        if (num <= 1) 
            return false;
        for (let i = 2; i < num; i++) 
        {
            if (num % i === 0) 
                return false;
        }
        return true;
    }
    
    console.log(isPrime(7));//true`,
  },
  {
    qID: 10,
    question: "Fibonacci sequence up to n terms",
    answer: ``,
    code: `function fibonacci(n) {
        let num1 = 0, num2 = 1, nextNum;
    
        console.log("Fibonacci Sequence:");
    let result = [];
        for (let i = 1; i <= n; i++) {
            console.log(num1);
            result?.push(num1)
            nextNum = num1 + num2;
            num1 = num2;
            num2 = nextNum;
        }
        return result;
    }
    
    fibonacci(7);//Fibonacci Sequence:
    0
    1
    1
    2
    3
    5
    8`,
  },
  {
    qID: 11,
    question: "print the frequency of elements",
    answer: ``,
    code: `function frequency(arr) {
        const freq = {};
        for (let i = 0; i < arr.length; i++) {
            if (freq[arr[i]]) {
                freq[arr[i]] += 1;
            } else {
                freq[arr[i]] = 1;
            }
        }
        return freq;
    }
    
    console.log(frequency([1, 1, 2, 3, 3, 4]));//{ '1': 2, '2': 1, '3': 2, '4': 1 }`,
  },
  {
    qID: 12,
    question: "count the occurrences of a character",
    answer: ``,
    code: `function countChar(str, char) {
        let count = 0;
        for (let i = 0; i < str.length; i++) {
            if (str[i] === char) {
                count++;
            }
        }
        return count;
    }
    
    console.log(countChar('GeeksForGeeks', 'G'));//2`,
  },
  {
    qID: 14,
    question: "Get the last element of an array",
    answer: ``,
    code: `function lastElement(arr) 
    {
      return arr[arr.length - 1];
    }
    
    console.log(lastElement([6, 2, 9, 5]));//5`,
  },
  {
    qID: 15,
    question: "Calculate the factorial of a number using recursion",
    answer: ``,
    code: `function factorial(n) 
    {
      if (n === 0 || n === 1) return 1;
      return n * factorial(n - 1);
    }
    
    console.log(factorial(4));//24`,
  },
  {
    qID: 16,
    question: "Convert a string to an array of words",
    answer: ``,
    code: `let sentence = "Geeks For Geeks";
    let wordsArray = sentence.split(" ");
    console.log(wordsArray);//[ 'Geeks', 'For', 'Geeks' ]`,
  },
  {
    qID: 17,
    question: "Remove Duplicates from an Array",
    answer: ``,
    code: `function removeDuplicates(arr) 
    {
      const uniqueArray = [];
      for (let i = 0; i < arr.length; i++) 
      {
          if (!uniqueArray.includes(arr[i]))
          {
              uniqueArray.push(arr[i]);
          }
      }
      return uniqueArray;
    }
    
    console.log(removeDuplicates([5, 2, 5, 6, 6, 7]));//[ 5, 2, 6, 7 ]`,
  },
  {
    qID: 18,
    question: "Count Vowels in a String",
    answer: ``,
    code: `function countVowels(str) {
        let count = 0;
        // Include both lowercase and uppercase vowels
        const vowels = 'aeiouAEIOU'; 
        for (let i = 0; i < str.length; i++) {
            if (vowels.includes(str[i])) {
                count++;
            }
        }
    
        return count;
    }
    
    console.log(countVowels("hello geek"));//4`,
  },
  {
    qID: 19,
    question: "Get Unique Characters from a String in JavaScript",
    answer: ``,
    code: `function uniqueCharacters(str) {
        const uniqueChars = [];
        for (let i = 0; i < str.length; i++) {
            if (!uniqueChars.includes(str[i])) {
                uniqueChars.push(str[i]);
            }
        }
        return uniqueChars.join('');
    }
    
    console.log(uniqueCharacters("geeksforgeeks"));//geksfor`,
  },
  {
    qID: 20,
    question: "React Context",
    answer: ``,
    code: `import { createContext } from "react";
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
    ######################
    
    import Component2 from "./Component2";

const Component1 = () => {
  return (
    <>
      <h1>Component 1</h1>
      <Component2 />
    </>
  );
};
export default Component1;
#######################

import { useContext } from "react";
import { UserContext } from "./App";
const Component2 = () => {
  const userName = useContext(UserContext);

  return (
    <>
      <h1>Component 2 - {userName}</h1>
    </>
  );
};
export default Component2;`,
  },
  {
    qID: 21,
    question: "fetch-first2-then-loadmore",
    answer: ``,
    code: `import "./styles.css";
    import React, { useEffect, useState } from "react";
    import axios from "axios";
    
    export default function App() {
      const [data, setData] = useState([]);
      const [index, setIndex] = useState(2);
      const [completed, setCompleted] = useState(false);
      const initialList = data?.slice(0, index);
    
      useEffect(() => {
        getData();
      }, []);
      const getData = () => {
        axios
          .get("https://jsonplaceholder.typicode.com/users")
          .then((res) => setData(res?.data))
          .catch((err) => console.log(err));
      };
      const handleList = () => {
        setIndex((prev) => prev + 3);
        if (index >= data?.length) {
          setCompleted(true);
        } else {
          setCompleted(false);
        }
      };
      return (
        <div className="App">
          <h1>Hello CodeSandbox</h1>
          {initialList?.map((item) => (
            <h2>{item?.id}</h2>
          ))}
    
          {completed ? "Over" : <button onClick={handleList}>Load More</button>}
        </div>
      );
    }`,
  },
  {
    qID: 22,
    question: "HOC",
    answer: ``,
    code: `import ClickCounter from "./ClickCounter";
    import "./styles.css";
    import HoverCounter from "./HoverCounter";
    
    export default function App() {
      return (
        <div className="App">
          <h1>Hello CodeSandbox</h1>
          <ClickCounter />
          <HoverCounter />
        </div>
      );
    }
    ##########
    
    import React from "react";
import wrapperComponent from "./wrapperComponent";

const ClickCounter = ({ count, handleCounter }) => {
  return (
    <div>
      <button onClick={handleCounter}>Click Increment</button>
      <p>Clicked: {count}</p>
    </div>
  );
};
export default wrapperComponent(ClickCounter);
#########

import React from "react";
import wrapperComponent from "./wrapperComponent";

const HoverCounter = ({ count, handleCounter }) => {
  return (
    <div>
      {/*If the user hovers over this button, then increment 'count'*/}
      <button onMouseOver={handleCounter}>Hover Increment</button>
      <p>Clicked: {count}</p>
    </div>
  );
};
export default wrapperComponent(HoverCounter);
########

import React, { useState } from "react";

const wrapperComponent = (PassedComponent) => {
  const WrapperComponent = (props) => {
    const [count, setCount] = useState(0);
    const handleCounter = () => {
      setCount((prev) => prev + 1);
    };
    return <PassedComponent count={count} handleCounter={handleCounter} />;
  };
  return WrapperComponent;
};

export default wrapperComponent;`,
  },
  {
    qID: 23,
    question: "on click if even then plus else minus count",
    answer: ``,
    code: `import "./styles.css";
    import React, { useState } from "react";
    
    export default function App() {
      const [count, setCount] = useState(100);
      const handleClick = () => {
        setCount((prev) => (prev % 2 === 0 ? prev + 1 : prev - 1));
      };
      return (
        <div className="App">
          <h1>Hello CodeSandbox</h1>
    
          <button onClick={handleClick}>Click Me</button>
          <h1> {count}</h1>
        </div>
      );
    }
    `,
  },
  {
    qID: 24,
    question: "custom hook useFetch",
    answer: ``,
    code: `import React, { useState, useEffect } from 'react';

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
          const data = await fetch(apiURL);
          const result = await data.json();
          setListData(result);
        } catch (err) {
          setError(err);
        } finally {
          setLoading(false);
        }
      };
      return { listData, error, loading };
    };
    export default useFetch;
    #################################
    
    import React, { useState, useEffect } from 'react';

import useFetch from './useFetch';
export default function App() {
  const { listData, loading, error } = useFetch(
    'https://jsonplaceholder.typicode.com/todos'
  );
  return (
<>
       
        {listData &&
          listData?.map((item) => {
            return <p key={item.id}>{item.title}</p>;
          })}
    </>
  );
}
`,
  },
  {
    qID: 25,
    question: "Print common numbers present in both array",
    answer: ``,
    code: `// input: [1,2,3,4,1], [1,4,2,5]
    // Output: [1,2,4]
    function common(arr1, arr2) {
      // write logic here
      const commonArr = [];
      for (i = 0; i < arr1.length; i++) {
        for (j = 0; j < arr2.length; j++) {
          if (arr1[i] === arr2[j]) {
            if (!commonArr.includes(arr1[i])) {
              commonArr?.push(arr1[i]);
            }
          }
        }
      }
      return commonArr;
    }
    console.log(common([1, 2, 3, 4, 1], [1, 4, 2, 5]));`,
  },
  {
    qID: 26,
    question: "Display list of items matching by typed string",
    answer: ``,
    code: `import React, { useState } from 'react';
    import './style.css';
    const arrayToDisplay = ['apple', 'mango', 'banana'];
    
    export default function App() {
      const [data, setData] = useState(arrayToDisplay);
      const handleChange = (e) => {
        let changeVal = e.target.value;
        let fillteredData = arrayToDisplay?.filter((item) =>
          item.includes(changeVal)
        );
        setData(fillteredData);
      };
      return (
        <div>
          <input name="listName" onChange={handleChange} />
          {data &&
            data?.map((item) => {
              return <li>{item}</li>;
            })}
        </div>
      );
    }
    `,
  },
  {
    qID: 27,
    question:
      "Implement global state using Context API + useReducer. Manage a simple cart with actions like ADD_ITEM, REMOVE_ITEM.",
    answer: ``,
    code: `1. Create the Context and Reducer
    // CartContext.js
import React, { createContext, useReducer, useContext } from 'react';

// Initial state
const initialState = {
  cart: [],
};

// Reducer function
function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM':
      return {
        ...state,
        cart: [...state.cart, action.payload],
      };
    case 'REMOVE_ITEM':
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload.id),
      };
    default:
      return state;
  }
}

// Create Context
const CartContext = createContext();

// Provider component
export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

// Custom hook for easy access
export function useCart() {
  return useContext(CartContext);
}

2. Wrap your App in CartProvider
// App.js
import React from 'react';
import { CartProvider } from './CartContext';
import ProductList from './ProductList';
import Cart from './Cart';

function App() {
  return (
    <CartProvider>
      <h1>My Shop</h1>
      <ProductList />
      <Cart />
    </CartProvider>
  );
}

export default App;

3. Dispatch Actions in Components
// ProductList.js
import React from 'react';
import { useCart } from './CartContext';

const sampleProducts = [
  { id: 1, name: 'Shoes' },
  { id: 2, name: 'Hat' },
];

function ProductList() {
  const { dispatch } = useCart();

  const addToCart = (product) => {
    dispatch({ type: 'ADD_ITEM', payload: product });
  };

  return (
    <div>
      {sampleProducts.map(product => (
        <div key={product.id}>
          {product.name}
          <button onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;

🛒 View & Remove from Cart
// Cart.js
import React from 'react';
import { useCart } from './CartContext';

function Cart() {
  const { state, dispatch } = useCart();

  const removeFromCart = (item) => {
    dispatch({ type: 'REMOVE_ITEM', payload: item });
  };

  return (
    <div>
      <h2>Cart</h2>
      {state.cart.length === 0 && <p>Cart is empty</p>}
      {state.cart.map(item => (
        <div key={item.id}>
          {item.name}
          <button onClick={() => removeFromCart(item)}>Remove</button>
        </div>
      ))}
    </div>
  );
}

export default Cart;
`,
  },
  {
    qID: 28,
    question:
      "You have a large list (10,000+ items). Optimize rendering and avoid unnecessary re-renders when only one item is updated.",
    answer: ``,
    code: `import React, { useCallback } from "react";
    import { FixedSizeList as List } from "react-window";
    
    const Row = React.memo(({ index, style, data }) => (
      <div style={style}>{data[index]}</div>
    ));
    
    function VirtualizedList({ items }) {
      const itemData = useCallback(() => items, [items]);
    
      return (
        <List height={400} itemCount={items.length} itemSize={35} width={300} itemData={items}>
          {Row}
        </List>
      );
    }
    
    export default VirtualizedList;`,
  },
  {
    qID: 29,
    question:
      "Create a modal component that can be triggered globally and supports stacking, close-on-backdrop-click, and keyboard escape.",
    answer: ``,
    code: `import React, { createContext, useContext, useState } from "react";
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
          <div className="modal" onClick={e => e.stopPropagation()}>
            {children}
            <button onClick={onClose}>Close</button>
          </div>
        </div>
      );
    }`,
  },
  {
    qID: 30,
    question:
      "Implement a theme toggle with React Context + localStorage persistence.",
    answer: ``,
    code: `import React, { createContext, useContext, useState, useEffect } from "react";

    const ThemeContext = createContext();
    
    export const ThemeProvider = ({ children }) => {
      const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");
    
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
    
    export const useTheme = () => useContext(ThemeContext);`,
  },
  {
    qID: 31,
    question:
      "Extract city and code using destructuring",
    answer: ``,
    code: `// Example data
    const user = {
  name: "Alice",
  address: {
    city: "Wonderland",
    zip: {
      code: 12345
    }
  }
};
    
    // output:-
const {address:{city,zip:{code}}}=user
console.log(city); // "Wonderland"
console.log(code); // 12345
`,
  },
   {
    qID: 32,
    question:"flatten a nested JavaScript object so that all nested keys are brought to the top level, with their key paths represented as strings using dot notation.",
    answer: ``,
    code: `function flattenObject(obj, prefix = '', result = {}) {
  for (const key in obj) {
    const value = obj[key];
    const newKey = prefix ? `${prefix}.${key}` : key;

    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      flattenObject(value, newKey, result);
    } else {
      result[newKey] = value;
    }
  }
  return result;
}

// Example usage:
const input = {
  a: 5,
  b: 6,
  c: {
    f: 9,
    g: {
      m: 17,
      n: 3,
    },
  },
};

const flattened = flattenObject(input);
console.log(flattened);
//Output:
// {
//   a: 5,
//   b: 6,
//   "c.f": 9,
//   "c.g.m": 17,
//   "c.g.n": 3
// }
`,
  },
   {
    qID: 33,
    question:"What is output of this?",
    answer: `🔢 Execution Order
Synchronous (runs immediately):
1.console.log('1') → prints: 1
2.Inside Promise constructor:
    console.log('4') → prints: 4
3.console.log('8') → prints: 8
    All this happens before any setTimeout runs.

Asynchronous (setTimeouts + microtasks):
After ~300ms:
    console.log('3') → prints: 3
    reject() → promise is rejected (first to settle)
    .catch() is queued

After ~500ms:
    console.log('2') → prints: 2
    resolve() is ignored because the promise is already settled (rejected)

Then:
    .catch() runs: console.log('6') → prints: 6
    .finally() runs: console.log('7') → prints: 7`,
  code: `console.log('1'); // (A)

// Create a new Promise
(new Promise((resolve, reject) => {
  setTimeout(() => {
    console.log('2'); // (E)
    resolve(); 
  }, 500);

  setTimeout(() => {
    console.log('3'); // (D)
    reject();
  }, 300);

  console.log('4'); // (B)
})
  .then(() => {
    console.log('5'); // (F)
  })
  .catch(() => {
    console.log('6'); // (F-alt)
  })
  .finally(() => {
    console.log('7'); // (G)
  }));

console.log('8'); // (C)
//Output
// 1
// 4
// 8
// 3
// 2
// 6
// 7
`,
  },
  {
    qID: 34,
    question:"Flatten Deeply Nested Array",
    answer: `Given a multi-dimensional array arr and a depth n, return a flattened version of that array.

A multi-dimensional array is a recursive data structure that contains integers or other multi-dimensional arrays.

A flattened array is a version of that array with some or all of the sub-arrays removed and replaced with the actual elements in that sub-array. This flattening operation should only be done if the current depth of nesting is less than n. The depth of the elements in the first array are considered to be 0.

Please solve it without the built-in Array.flat method.

 

Example 1:

Input
arr = [1, 2, 3, [4, 5, 6], [7, 8, [9, 10, 11], 12], [13, 14, 15]]
n = 0
Output
[1, 2, 3, [4, 5, 6], [7, 8, [9, 10, 11], 12], [13, 14, 15]]

Explanation
Passing a depth of n=0 will always result in the original array. This is because the smallest possible depth of a subarray (0) is not less than n=0. Thus, no subarray should be flattened. 
Example 2:

Input
arr = [1, 2, 3, [4, 5, 6], [7, 8, [9, 10, 11], 12], [13, 14, 15]]
n = 1
Output
[1, 2, 3, 4, 5, 6, 7, 8, [9, 10, 11], 12, 13, 14, 15]

Explanation
The subarrays starting with 4, 7, and 13 are all flattened. This is because their depth of 0 is less than 1. However [9, 10, 11] remains unflattened because its depth is 1.
Example 3:

Input
arr = [[1, 2, 3], [4, 5, 6], [7, 8, [9, 10, 11], 12], [13, 14, 15]]
n = 2
Output
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]

Explanation
The maximum depth of any subarray is 1. Thus, all of them are flattened.
 

Constraints:

0 <= count of numbers in arr <= 105
0 <= count of subarrays in arr <= 105
maxDepth <= 1000
-1000 <= each number <= 1000
0 <= n <= 1000`,
    code: `function flattenToDepth(arr, depth, maxDepth) {
  const result = [];

  for (const item of arr) {
    if (Array.isArray(item) && depth < maxDepth) {
      // Recurse deeper
      result.push(...flattenToDepth(item, depth + 1, maxDepth));
    } else {
      result.push(item);
    }
  }

  return result;
}

// Wrapper function
function flatten(arr, n) {
  return flattenToDepth(arr, 0, n);
}
const arr1 = [1, 2, 3, [4, 5, 6], [7, 8, [9, 10, 11], 12], [13, 14, 15]];

console.log(flatten(arr1, 0));
// ➞ [1, 2, 3, [4, 5, 6], [7, 8, [9, 10, 11], 12], [13, 14, 15]]

console.log(flatten(arr1, 1));
// ➞ [1, 2, 3, 4, 5, 6, 7, 8, [9, 10, 11], 12, 13, 14, 15]

console.log(flatten(arr1, 2));
// ➞ [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]

`,
  },
  {
    qID: 35,
    question:`Article Sorting -You're given an articles prop: an array of objects where each object includes:

title (string),
upvotes (number),
date (string in YYYY-MM-DD format).
By default, articles must be displayed sorted by descending upvotes.
Clicking "Most Upvoted" sorts by upvotes descending, while "Most Recent" sorts by date descending`,
    answer: ``,
    code: `import "h8k-components";
import { useState, useEffect } from "react";
import Articles from "./components/Articles";

function App({ articles }) {
  const [filtered, setFiltered] = useState(articles || []);

  const handleMostUpvoted = () =>
    setFiltered([...articles].sort((a, b) => b.upvotes - a.upvotes));

  const handleMostRecent = () =>
    setFiltered([...articles].sort((a, b) => new Date(b.date) - new Date(a.date)));

  useEffect(() => {
    handleMostUpvoted(); // initialize with most-upvoted on mount
  }, []);

  return (
    <>
      <h8k-navbar header="Sorting Articles" />
      <div className="navigation">
        <button data-testid="most-upvoted-link" onClick={handleMostUpvoted}>Most Upvoted</button>
        <button data-testid="most-recent-link" onClick={handleMostRecent}>Most Recent</button>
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
        {articles.map(article => (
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
];
