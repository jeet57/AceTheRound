export const reactQuestions = [
  {
    qID: 1,
    question:
      "What are the main differences between a class component and a functional component?",
    answer: "",
    code: `
  | **Aspect**            | **Class Component**                                                                  | **Functional Component**                                     |
  |-----------------------|----------------------------------------------------------------------------------------|---------------------------------------------------------------|
  | **Definition Syntax** | Uses ES6 \`class\` syntax                                                              | Uses a plain JavaScript function (or arrow function)          |
  | **State Management**  | Uses \`this.state\` and \`this.setState\`                                              | Uses the \`useState\` hook                                    |
  | **Lifecycle Methods** | Uses explicit methods: \`componentDidMount\`, \`componentDidUpdate\`, \`componentWillUnmount\` | Uses the \`useEffect\` hook to mimic lifecycle behavior       |
  | **Hooks Support**     | ❌ Cannot use hooks                                                                     | ✅ Can use hooks (\`useState\`, \`useEffect\`, \`useContext\`, etc.) |
  | **Code Verbosity**    | More verbose (\`constructor\`, \`this\`, method binding)                               | Cleaner and more concise                                      |
  | **Context Usage**     | Uses \`contextType\` or \`Context.Consumer\`                                           | Uses \`useContext\` hook                                      |
  | **'this' Keyword**    | Required for state, props, and methods                                                 | Not needed — simpler syntax                                   |
  | **Performance**       | Slightly heavier due to class overhead                                                 | Generally more performant and modern                          |
  | **Recommended Usage** | Older codebases, legacy components                                                     | Preferred in modern React development                         |
  `,
  },
  {
    qID: 2,
    question: "How does the React rendering lifecycle work?",
    answer: ``,
    code: `MOUNTING PHASE                UPDATING PHASE                UNMOUNTING

    constructor                    getDrivedStateFromProps      componentWillUnmount
    getDrivedStateFromProps        shouldComponentUpdate
    render                         render
    ComponentDidMount              getSnapshotBeforeUpdate
                                   componentDidUpdate
    `,
  },
  {
    qID: 3,
    question:
      "What are React hooks? Can you explain useEffect and its dependencies in depth?",
    answer: `React Hooks are functions that let you “hook into” React state and lifecycle features in functional components. 
    They were introduced in React 16.8 to allow developers to use state and other features without writing class components.
    useState,useEffect,useRef,useMemo,useCallback,useReducer,useContext`,
    code: ``,
  },
  {
    qID: 4,
    question: "useEffect",
    answer: `useEffect allows you to run side effects in your component (like fetching data, subscribing to events, manipulating the DOM, setting timers, etc.).
    useEffect(() => {
      // side effect code
      return () => {
        // cleanup code (optional)
      };
    }, [dependencies]);
    The second argument of useEffect is a dependency array ([dependencies]), which controls when the effect runs.
    Dependency Array	Behavior
    []	Effect runs only once on mount (like componentDidMount).
    [var1, var2]	Effect runs when var1 or var2 changes.
    No array provided	Effect runs after every render, which can be inefficient.
    return () => {}	Cleanup function runs before unmount or before the effect reruns.`,
    code: `useEffect(() => {
      const timer = setInterval(() => {
        console.log('Tick');
      }, 1000);
    
      return () => {
        clearInterval(timer); // cleanup
      };
    }, []); // set up once on mount, clean up on unmount`,
  },
  {
    qID: 5,
    question: "useReducer",
    answer: `useReducer is a React Hook that provides a more powerful alternative to useState for managing complex state logic in functional components. 
    It’s particularly useful when:
    The state depends on previous state.
    The state logic is complex (e.g. involves multiple sub-values or nested objects).
    You want a Redux-like state management pattern within a component.
    
    const [state, dispatch] = useReducer(reducer, initialState);
    
    reducer: A function (state, action) => newState that handles how the state should change.
    initialState: The starting value of the state.
    dispatch: A function used to send actions to the reducer.`,
    code: `import React, { useReducer } from 'react';

    const initialState = { count: 0 };
    function reducer(state, action) {
      switch (action.type) {
        case 'increment':
          return { count: state.count + 1 };
        case 'decrement':
          return { count: state.count - 1 };
        default:
          throw new Error();
      }
    }
    function Counter() {
      const [state, dispatch] = useReducer(reducer, initialState);
     return (
        <div>
          Count: {state.count}
          <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
          <button onClick={() => dispatch({ type: 'increment' })}>+</button>
        </div>
      );
    }
    ✅ When to Use useReducer Over useState
    Use useReducer when:
    State transitions are complex.
    State depends on previous state or multiple related values.
    You want to group related logic.
    You want a predictable update pattern similar to Redux.`,
  },
  {
    qID: 6,
    question: "useCallback",
    answer: `useCallback is a React Hook that memoizes a function—it returns the same function instance between renders unless 
    its dependencies change. This is helpful when passing callbacks to deeply nested or memoized components that rely on reference 
    equality to prevent unnecessary re-renders.
    const memoizedCallback = useCallback(() => {
      // function logic
    }, [dependencies]);
    Returns a memoized version of the callback.
    Only re-creates the function if a dependency has changed.`,
    code: `import { useCallback } from 'react';

    without useCallback Even though handleClick doesn't change, React re-creates it on every render, which may cause unnecessary renders in Child
    function Parent() {
      const handleClick = useCallback(() => {
        console.log('Clicked!');
      }, []); // no dependencies — same function every render
    
      return <Child onClick={handleClick} />;
    }`,
  },
  {
    qID: 7,
    question: "useMemo",
    answer: `useMemo is a React Hook that memoizes a computed value, so it is only recalculated when its dependencies change. 
    It’s useful for optimizing expensive calculations or avoiding unnecessary recalculations on re-render.
    
    const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);
    
    computeExpensiveValue will only be called again if a or b change.
    Returns a cached result until dependencies change.
    
    ✅ When to Use useMemo
    Use it only when:
    You’re dealing with performance issues.
    You want to memoize expensive computations.
    You’re passing computed values to memoized children.
    
    useMemo does not prevent re-renders — it only prevents recalculating the value.
    Don't overuse it — if the calculation is cheap, memoization adds unnecessary complexity.`,
    code: `import { useMemo, useState } from 'react';

    function ExpensiveComponent({ number }) {
      const [count, setCount] = useState(0);
    
      const expensiveCalculation = useMemo(() => {
        console.log('Calculating...');
        let result = 0;
        for (let i = 0; i < 1e7; i++) {
          result += number;
        }
        return result;
      }, [number]);
    
      return (
        <div>
          <div>Expensive Result: {expensiveCalculation}</div>
          <button onClick={() => setCount(count + 1)}>Re-render</button>
          <div>Count: {count}</div>
        </div>
      );
    }
    Changing count re-renders the component.
    But the expensive calculation only runs when number changes (thanks to useMemo).
   `,
  },
  {
    qID: 8,
    question: "What is React.memo? When and how would you use it?",
    answer: `React.memo is a higher-order component (HOC) that memoizes a functional component. It helps optimize performance by preventing unnecessary
    re-renders when the props haven't changed.
    Use React.memo when:
      Your component is pure (i.e., renders the same output given the same props).
      The component is re-rendering often with the same props.
      It has expensive rendering logic (e.g., large lists, complex UI).
      You want to avoid unnecessary renders in parent-child hierarchies.`,
    code: `const MyComponent = React.memo((props) => <div>{props.name}</div>);
    const List = React.memo(function List({ items }) {
      return items.map(item => <Item key={item.id} data={item} />);
    });`,
  },
  {
    qID: 9,
    question: "How would you optimize a large React application?",
    answer: `Here are some common strategies to optimize performance in a large React app:
  
  1. **Code Splitting & Lazy Loading**  
     Use \`React.lazy()\` and \`Suspense\` to load components only when they’re needed.
  
     \`\`\`jsx
     const HeavyComponent = React.lazy(() => import('./HeavyComponent'));
     \`\`\`
  
  2. **Memoization & Preventing Unnecessary Renders**  
     Use \`useMemo\` and \`useCallback\` to avoid recalculating or recreating values/functions unnecessarily.
  
  3. **Virtualization**  
     Render only what's visible in the viewport. Use libraries like \`react-window\` or \`react-virtualized\` for long lists.
  
  4. **Avoiding Prop Drilling**  
     Use the Context API or state management libraries like Redux, Zustand, or Recoil to manage deeply nested state.
  
  5. **Bundle Optimization**  
     Use modern bundlers (e.g., Webpack, Vite, ESBuild) with tree-shaking and code-splitting to reduce bundle size.
  
  6. **Performance Monitoring**  
     Use tools like **Lighthouse**, **Web Vitals**, **Sentry**, or **LogRocket** to monitor and diagnose performance in real-time.
  `,
  },
  {
    qID: 10,
    question:
      "What’s the difference between controlled and uncontrolled components?",
    answer: `Controlled: When you need validation, real-time feedback, conditionally disabled buttons, or complex interactivity.
    Uncontrolled: When you just need to grab the value on submit or want less code overhead.
    Controlled: React state drives inputs.Uncontrolled: use ref to access value at need.`,
    code: ``,
  },
  {
    qID: 11,
    question: "Explain reconciliation in React and how keys help.",
    answer: `When you update a component (via setState, new props, etc.), React re-renders the component and produces a new virtual DOM. 
    The reconciliation algorithm then compares the new virtual DOM with the previous one and calculates the difference (diff). 
    React then updates the real DOM only where changes occurred.
    Keys help React identify which items in a list have changed, been added, or been removed.
    When rendering lists in React (like array.map()), each item needs a unique key:`,
    code: ``,
  },
  {
    qID: 12,
    question: "How do you handle error boundaries in React?",
    answer: `In React, error boundaries are special components that catch JavaScript errors anywhere in their child component tree, 
    log those errors, and display a fallback UI instead of crashing the whole application.
    Error boundaries must be class components because only class components can implement lifecycle methods used for catching errors.`,
    code: `import React from 'react';

    class ErrorBoundary extends React.Component {
      constructor(props) {
        super(props);
        this.state = { hasError: false };
      }
    
      static getDerivedStateFromError(error) {
        // Update state so the next render shows the fallback UI.
        return { hasError: true };
      }
    
      componentDidCatch(error, errorInfo) {
        // You can log the error to an error reporting service
        console.error("ErrorBoundary caught an error", error, errorInfo);
      }
    
      render() {
        if (this.state.hasError) {
          // Fallback UI
          return <h1>Something went wrong.</h1>;
        }
    
        return this.props.children;
      }
    }
    Use your ErrorBoundary to wrap components that might throw errors:
    <ErrorBoundary>
      <MyComponent />
    </ErrorBoundary>
    They catch errors in:Render methods,Lifecycle methods,Constructors
    They don’t catch:Errors inside event handlers ,Asynchronous code (e.g., setTimeout, Promises),Server-side rendering errors`,
  },
  {
    qID: 14,
    question: "React Router & Navigation",
    answer: `React Router is a standard library for routing in React. It enables navigation among views or pages in a single-page application (SPA), 
    allowing you to change the URL and render different components without reloading the page.
    🔁 How React Router Works
    React Router uses a declarative approach. You define routes using components like <Route>, and React Router handles:
    Matching the current URL to the route definitions.
    Rendering the associated components.
    Updating the browser’s URL history (via the History API or hash fragments).
    
    | Feature      | 'BrowserRouter'                       | 'HashRouter                                   |
| ------------ | ------------------------------------- | ---------------------------------------------- |
| URL Format   | Uses clean URLs like '/about'         | Uses hash in the URL like '#/about'            |
| History API  | Uses HTML5 History API ('pushState')  | Uses the hash portion of the URL               |
| Server Setup | Requires proper server-side config    | No server config needed                        |
| Use Case     | Preferred for production & clean URLs | Useful for static file hosting or GitHub Pages |

👩‍💻 When to Use What?
Use BrowserRouter when:
You control the server and can configure it to serve index.html for all paths.
Use HashRouter when:
You're deploying to a static host (like GitHub Pages) where you can’t configure the server.`,
    code: `import { BrowserRouter, Route, Routes } from 'react-router-dom';
    import Home from './Home';
    import About from './About';
    
    function App() {
      return (
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </BrowserRouter>
      );
    }`,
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
    question:
      " How do you pass props to components in a route? Can you explain `useParams` and `useHistory` hooks?",
    answer: ``,
    code: `In React Router v6, you can’t directly pass props via the element prop like in older versions. Instead, you wrap the component and pass props manually.
    const MyComponent = ({ message }) => {
      return <h1>{message}</h1>;
    };
    
    <Route
      path="/example"
      element={<MyComponent message="Hello from route!" />}
    />
    If you need dynamic values (like route params), you can use the useParams hook inside the component instead of passing props manually.
    
    🧭 2. useParams Hook
    The useParams hook lets you access URL parameters in a component.
    <Route path="/users/:id" element={<UserProfile />} />
    In UserProfile.js:
    import { useParams } from 'react-router-dom';
    
    const UserProfile = () => {
      const { id } = useParams(); // 'id' comes from ':id' in the route
      return <div>User ID: {id}</div>;
    };
    
    🔙 3. useNavigate (replacement for useHistory in React Router v6)
    import { useNavigate } from 'react-router-dom';
    
    const Login = () => {
      const navigate = useNavigate();
    
      const handleLogin = () => {
        // Do login logic
        navigate('/dashboard'); // Redirect to dashboard after login
      };
    
      return <button onClick={handleLogin}>Login</button>;
    };
     Note: In React Router v5, you’d use useHistory().push('/path'). In v6, use navigate('/path').`,
  },
  {
    qID: 17,
    question: "Designing a Large‑Scale React‑Redux App with Feature Loading",
    answer: `For huge applications, only load reducers and logic when needed to avoid bundle bloat and speed up startup:

    Use dynamic import (React.lazy / Suspense) for components.
    Dynamically inject reducers at runtime when a feature mounts.
    Unmount and remove reducers if feature is unloaded (optional but clean).`,
    code: `// store.js
    import { configureStore } from '@reduxjs/toolkit'
    
    const store = configureStore({ reducer: {} })
    store.asyncReducers = {}
    
    export const injectReducer = (key, reducer) => {
      if (!store.asyncReducers[key]) {
        store.asyncReducers[key] = reducer
        store.replaceReducer(combineReducers(store.asyncReducers))
      }
    }
    
    // AppRouter.jsx
    import React, { Suspense, useEffect } from 'react'
    const Feature = React.lazy(() => import('./feature/Feature'))
    
    function AppRouter() {
      return (
        <Suspense fallback={<div>Loading…</div>}>
          <Feature />
        </Suspense>
      )
    }
    
    // feature/Feature.jsx
    import React, { useEffect } from 'react'
    import { injectReducer } from '../store'
    import { featureSlice } from './featureSlice'
    import { useSelector, useDispatch } from 'react-redux';
    
    export default function Feature() {
      const dispatch = useDispatch()
      useEffect(() => {
        injectReducer('feature', featureSlice.reducer)
        dispatch(featureSlice.actions.init())
      }, [dispatch])
    
      const data = useSelector(state => state.feature.data)
      return <div>Feature data: {JSON.stringify(data)}</div>
    }
    `,
  },
  {
    qID: 18,
    question: "Preventing Unnecessary Re‑Renders in Connected Components",
    answer: `Use React.memo to wrap presentational components.
    Memoize selectors using reselect (e.g. createSelector).
    Use useSelector with selector functions that only change when needed.`,
    code: `import React from 'react'
    import { useSelector } from 'react-redux'
    import { createSelector } from 'reselect'
    
    const selectTodos = state => state.todos.items
    const selectUncompleted = createSelector(
      [selectTodos],
      items => items.filter(t => !t.done)
    )
    
    const TodoList = React.memo(({ todos }) => {
      console.log('re-render TodoList')
      return (
        <ul>
          {todos.map(t => <li key={t.id}>{t.title}</li>)}
        </ul>
      )
    })
    
    export default function TodoContainer() {
      const todos = useSelector(selectUncompleted)
      return <TodoList todos={todos} />
    }
    Here, TodoList only re-renders when selectUncompleted results change.

`,
  },
  {
    qID: 19,
    question: "Explain React's reconciliation process.",
    answer: `React’s reconciliation process is how React updates the DOM efficiently when a component’s state or props change. It’s the process of figuring out what exactly needs to change in the DOM, rather than re-rendering everything from scratch.

    🔁 What Is Reconciliation?
    When you update state or props in a React component, React:
    Re-renders the component (virtually – in memory, not on the DOM yet).
    Generates a new Virtual DOM tree based on the updated data.
    Compares (diffs) the new Virtual DOM with the previous one.
    Figures out the minimal set of changes.
    Applies those changes to the real DOM.
    
    This process is fast and efficient thanks to the Virtual DOM and diffing algorithm. 
    
    ⚙️ Key Concepts
1. Virtual DOM
A lightweight JS representation of the real DOM.
React uses this to avoid costly DOM operations.

2. Diffing Algorithm
Compares old and new Virtual DOM trees.
Uses heuristics to optimize performance:
Elements of different types (<div> vs <span>) are considered entirely different, so their subtrees are destroyed and rebuilt.
If elements have the same type, React only updates the attributes and children.
Keys help React match elements in lists more accurately and efficiently.

3. Keys in Lists
Keys help React identify which items changed, were added, or removed.
Without keys, React falls back to index-based matching, which can cause bugs or inefficient updates.

🧠 Why Is It Efficient?
React batches and minimizes direct DOM updates.
Updates are predictable and targeted.
React avoids unnecessary re-renders using memoization (React.memo, PureComponent) and hooks like useMemo or useCallback.   `,
    code: `<ul>
    {items.map(item => (
      <li key={item.id}>{item.name}</li>
    ))}
  </ul>
  If items changes, React:

//Uses the keys to match old and new <li> elements.
//Reorders, removes, or updates them only where necessary.

`,
  },
  {
    qID: 20,
    question: "What are React keys, and why are they important in lists?",
    answer: ``,
    code: ``,
  },
  {
    qID: 21,
    question: "What are React keys, and why are they important in lists?",
    answer: `React keys are special string (or number) identifiers you provide to elements in a list to help React identify which items have changed, been added, or removed.

    They are used only by React and must be unique among siblings.
    
    📌 Why Are Keys Important?
Keys are critical for React’s reconciliation process (diffing algorithm) to work efficiently and correctly.

Without keys:

React may re-render more than necessary.
It can mismatch components, leading to bugs, especially when inputs or local component state are involved.

🎯 Rules for Keys
Stable: The key should not change between renders.
Unique among siblings: Don't reuse the same key at the same level.
Prefer unique IDs over indexes, especially if:
The list can change order.
You have user interactions or local component state.`,
    code: `const items = ['Apple', 'Banana', 'Cherry'];

    <ul>
      {items.map(item => (
        <li key={item}>{item}</li>
      ))}
    </ul>
    
    //Here, each <li> has a key equal to its content. If the list changes (e.g., "Banana" is removed), React knows exactly which <li> to remove.`,
  },
   {
    qID: 22,
    question: "react js can we pass props to child or vise versa?",
    answer: `In React, props are used to pass data from parent to child components — but not directly from child to parent. Here's how it works:
    `,
    code: `✅ Passing Props: Parent ➡️ Child
This is the standard direction for data flow in React.

// ChildComponent.jsx
function ChildComponent({ name }) {
  return <h1>Hello, {name}!</h1>;
}

// ParentComponent.jsx
function ParentComponent() {
  return <ChildComponent name="Alice" />;
}

🔄 Can a Child Send Data to a Parent? (Child ➡️ Parent)
Yes, indirectly. You do it by passing a callback function from the parent to the child.
// ChildComponent.jsx
function ChildComponent({ onSend }) {
  return (
    <button onClick={() => onSend('Data from child')}>
      Send to Parent
    </button>
  );
}

// ParentComponent.jsx
function ParentComponent() {
  const handleChildData = (data) => {
    console.log('Received from child:', data);
  };

  return <ChildComponent onSend={handleChildData} />;
}

Explanation:
Parent provides a function handleChildData to the child via props.
Child calls this function to "send" data to the parent.
`,
  },
   {
    qID: 23,
    question: "why used jest. jest and rtl alone sufficient?",
    answer: `Jest is a JavaScript testing framework developed by Meta (Facebook). It's primarily used for unit testing and integration testing.
    
    ✅ What Jest does:
Runs your test files
Provides assertion methods (e.g., expect())
Tracks test coverage
Supports mocking functions, modules, timers, etc.
Fast & works out of the box (especially with React, Babel, TypeScript)

❓ What is RTL (React Testing Library)?
React Testing Library (RTL) is a library for testing React components, focusing on how users interact with your UI — not the internal implementation.
✅ What RTL does:
Renders components in a test environment
Helps simulate user actions (click, type, etc.)
Finds DOM elements the way users do (by text, role, placeholder, etc.)

❌ No, Jest OR RTL alone is not enough for React component testing.
You need both together — because they serve different purposes.

✅ Jest Alone — What it Can & Cannot Do
What Jest can do alone:
Run test files
Provide test functions like describe, it, test
Provide assertions: expect(), .toBe(), .toEqual(), etc.
Mock functions and modules
Handle code coverage and snapshots

What Jest cannot do alone:
It cannot render or interact with React components
It doesn't simulate user interactions like click, typing, etc.
You’d need to manually write all DOM operations (which is low-level and error-prone)

✅ React Testing Library (RTL) Alone — What it Can & Cannot Do
What RTL can do alone:
Provides APIs like render, screen, fireEvent, userEvent
Helps you query DOM elements like a user (by text, label, role, etc.)

What RTL cannot do alone:
RTL is not a test runner
It cannot run your .test.js files on its own
You need Jest (or another test runner like Vitest) to run and assert test results
🔄 Relationship Between Jest & RTL
They work together like this:
`,
    code: `// test/MyComponent.test.jsx
import { render, screen } from '@testing-library/react';
import MyComponent from '../MyComponent';

test('renders the title', () => {
  render(<MyComponent />);
  const title = screen.getByText(/hello/i);
  expect(title).toBeInTheDocument(); // <-- comes from Jest
});
`,
  },
  {
    qID: 24,
    question: "Unit Testing vs Automation Testing",
    answer: `🎯 In Simple Terms:
Unit Testing:
"Test the engine of the car by itself."
Automation Testing (End-to-End or UI):
"Test the whole car by driving it on the road."`,
    code: `| Feature                  | **Unit Testing**                                  | **Automation Testing**                                    |
| ------------------------ | ------------------------------------------------- | --------------------------------------------------------- |
| 🎯 **Purpose**           | Test **individual units** (functions, components) | Automate **end-to-end**, **integration**, or **UI tests** |
| 🧪 **Scope**             | Very **small**, focused (e.g., one function)      | Broad — can cover **whole user workflows**                |
| ⚙️ **Tools Used**        | Jest, Mocha, Jasmine, xUnit, etc.                 | Selenium, Cypress, Playwright, Puppeteer, etc.            |
| 🧩 **What It Tests**     | Logic inside functions, methods, components       | User interactions, browser behavior, full applications    |
| 👨‍💻 **Written By**     | Developers                                        | QA Engineers / Test Automation Engineers / Developers     |
| ⚡ **Speed**              | Very fast                                         | Slower (requires browser or system interaction)           |
| 📦 **Dependencies**      | Few or none — isolated testing                    | Often needs full app, backend, or UI running              |
| 🔁 **Run Frequency**     | Frequently (every commit or build)                | Daily, nightly, or before deployment (CI/CD pipelines)    |
| 📉 **Failure Indicates** | Bug in isolated logic                             | Bug in full flow, environment, or integration             |
`,
  },
];

