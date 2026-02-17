export const reactQuestions = [
  {
    qID: 1,
    question: "How does React rendering work internally, and how do you prevent unnecessary re-renders in a large application?",
    answer: `React follows a reconciliation process. Whenever state or props change, React creates a new Virtual DOM tree and compares it with the previous Virtual DOM using a diffing algorithm.

React then calculates the minimal set of changes and updates only the affected parts of the real DOM. This makes rendering efficient.

React rendering works in two major phases:

1️⃣ Render Phase (Reconciliation Phase)
- React builds a new Fiber tree in memory.
- It compares it with the previous Fiber tree.
- This phase is interruptible in React 18 (Concurrent Rendering).
- No DOM mutations happen here.
- React can pause, resume, or discard work.

2️⃣ Commit Phase
- React applies minimal calculated changes to the real DOM.
- This phase is synchronous and cannot be interrupted.
- Effects (useEffect) execute after commit.

React uses Fiber architecture to enable:
• Priority-based updates
• Time slicing
• Interruptible rendering
• Better responsiveness under heavy load

In React 18:
• Automatic batching applies everywhere
• Concurrent rendering improves UX
• useTransition marks low-priority updates
• Suspense can delay UI gracefully

However, React re-renders a component whenever its parent re-renders unless optimized. So to prevent unnecessary re-renders in large applications, I use:

• React.memo for functional components
• useCallback for memoizing functions
• useMemo for expensive calculations
• Proper key usage in lists
• Avoiding inline functions in JSX
• Splitting components to isolate state
• Avoiding unnecessary global state updates`,
    code: ``,
  },
  {
    qID: 2,
    question: "If parent component re-renders, will all children re-render?",
    answer: `By default, when a parent component re-renders, all its child components will also re-render.

However, re-render does not necessarily mean the DOM updates — React still performs reconciliation.

If a child component is wrapped with React.memo, it will only re-render when its props change based on shallow comparison.

To control unnecessary re-renders, I ensure:
• Props are stable (memoized if needed)
• Functions are wrapped with useCallback
• Expensive computations are memoized using useMemo
• State is kept as localized as possible`,
    code: ``,
  },
   {
    qID: 3,
    question: "Why sometimes React.memo does NOT prevent re-render?",
    answer: `Because React.memo does shallow comparison.

So if you pass below code Object is recreated every render → reference changes → re-render.

Even if content same. 

React.memo does NOT prevent re-render caused by:
• Context value changes
• Internal state update
• Parent key change
• useSelector state change
• StrictMode double render (dev)

It only memoizes props comparison.
`,
    code: `<Child data={{ name: "John" }} /> `,
  },
   {
    qID: 4,
    question: `Suppose you have a large table with 1000 rows.
Each row is a child component.
Typing in search input makes whole table re-render.
👉 How will you optimize this?`,
    answer: `If typing in search input causes whole table to re-render, I would first ensure that search state is isolated and not unnecessarily triggering re-renders.

Then I would:

• Wrap each row component in React.memo
• Ensure props passed to rows are stable (avoid inline objects/functions)
• Memoize filtered data using useMemo
• If table is very large (1000+ rows), use list virtualization like react-window
• Avoid storing entire dataset in global state if not required`,
    code: ``,
  },
   {
    qID: 5,
    question: "What is the difference between useMemo and useCallback? When would you use each?",
    answer: `Both useMemo and useCallback are optimization hooks.

• useMemo is used to memoize the result of an expensive computation so it doesn’t re-run on every render unless dependencies change.

• useCallback memoizes a function reference so that it is not recreated on every render.

The main purpose of useCallback is to maintain stable function references when passing callbacks to memoized child components.

Without useCallback, a new function is created on every render, causing React.memo to fail its shallow comparison and trigger unnecessary re-renders.`,
    code: ``,
  },
   {
    qID: 6,
    question: "When should you NOT use useMemo or useCallback?",
    answer: `I avoid using useMemo or useCallback unless there is a real performance issue.

These hooks themselves have a small overhead because React has to store and compare dependencies.

I do NOT use them:
• When computation is very lightweight
• When component is not re-rendering frequently
• When child components are not memoized
• When premature optimization adds unnecessary complexity

I first measure performance using React DevTools Profiler, then apply optimization only where needed.`,
    code: ``,
  },
   {
    qID: 7,
    question: "How do you handle error handling in a React application integrated with multiple APIs?",
    answer: `I handle error management at multiple levels in the application.

1️⃣ API Layer

I use a centralized API service layer using Axios instance.
Interceptors handle common errors like 401 (unauthorized), 403, and 500.
For 401, we trigger token refresh or logout flow.
All API calls are wrapped in try-catch with proper fallback handling.

2️⃣ UI Layer

Show user-friendly error messages.
Avoid exposing backend error details.
Maintain consistent error UI patterns (toasts, inline errors, modals).

3️⃣ Global Error Handling

Use Error Boundaries to catch rendering errors.
Log errors to monitoring systems like Sentry (if integrated).

4️⃣ User Experience

Show loading states
Provide retry option
Disable actions while request is in progress
I ensure failures are handled gracefully without breaking the application.`,
    code: ``,
  },
   {
    qID: 8,
    question: "Suppose your API starts failing intermittently in production. Users complain about random failures. How will you debug and resolve this?",
    answer: `You should always answer production issues in 4 steps:
    1️⃣ Reproduce & Observe

First, I would try to reproduce the issue and observe the network tab to understand failure patterns — whether it is 401, 500, timeout, or network-related.

Check:
Status codes
Response body
Frequency
Specific user role?

2️⃣ Analyze Logs & Monitoring

I would check browser logs, backend logs, and monitoring dashboards to identify error spikes and patterns.

Important senior line:
I focus on identifying whether it's frontend-triggered, backend failure, or network latency issue.

3️⃣ Identify Root Cause

Possibilities:
Token expiry / auth issue
Backend instability
CORS issue
Large payload timing out
Race condition in frontend
Multiple duplicate API calls
Missing dependency in useEffect

Say:
I isolate whether the issue is deterministic or random and gather logs to validate the hypothesis.

4️⃣ Fix & Stabilize

Depending on issue:
Add retry logic
Improve error handling
Add debouncing
Optimize request payload
Coordinate with backend for fix
Add proper timeout handling
And always end with:
After fixing, I ensure proper monitoring is in place to detect similar failures early.

//OR 
First, I would connect with the reporter or QA to clearly understand the steps to reproduce the issue and check if it is happening consistently or intermittently.

Then I would analyze the issue using browser DevTools:
• Check Network tab for API status codes
• Inspect response payload
• Verify request headers and tokens
• Check timing and failures pattern

Next, I would identify whether it is a frontend issue or backend issue.

If it appears to be a frontend issue, I would try to reproduce it locally, use debugger and logs to trace the root cause — such as incorrect dependency in useEffect, duplicate API calls, race condition, or stale state issue.

If it's backend-related, I would collaborate with backend team and provide error logs and request traces to help isolate the issue quickly.

After resolving, I would ensure better monitoring or retry logic is added if required, so similar issues are handled gracefully in future.
`,
    code: ``,
  },
  {
    qID: 9,
    question: "How do you design a scalable and maintainable React application for an enterprise banking platform?",
    answer: `Think:

Folder structure
State management
API layer
Security
Performance
Testing 

For an enterprise banking platform, I focus on scalability, maintainability, and security from the beginning.

1️⃣ Project Structure

Feature-based folder structure
Each feature contains its components, hooks, services, and tests
Shared folder for reusable UI components

2️⃣ State Management Strategy

Local state for component-specific logic
Redux Toolkit for global state like authentication, user roles, and shared data
Avoid unnecessary global state to prevent performance issues

3️⃣ Business Logic Separation

Custom hooks to isolate business logic from UI
Service layer for API communication
Axios instance with interceptors for centralized request handling

4️⃣ Security

JWT stored in HttpOnly cookies
Role-based access control
Avoid exposing sensitive logic on frontend
Proper error sanitization

5️⃣ Performance

Code splitting & lazy loading
Memoization strategies
Server-side pagination
Virtualized lists for large datasets

6️⃣ Error Handling

Centralized API error handling
Error boundaries
User-friendly feedback

7️⃣ Testing Strategy

Unit testing with Jest & React Testing Library
Maintain test coverage for critical flows

8️⃣ Collaboration & CI/CD

Code reviews
Linting rules
CI pipeline for quality checks

This ensures the system remains scalable and easy to maintain as the application grows.

Enterprise Considerations:

• Feature-based modular architecture
• Lazy loading + route-level splitting
• Micro-frontend via Module Federation if multi-team
• Shared design system library
• Strict TypeScript contracts for API layer
• Accessibility compliance (WCAG)
• Performance budgets & Lighthouse checks
• CI/CD enforcing lint, test coverage, bundle size limits
• SSR or Streaming if SEO/business requires
• Observability integrated from start
`,
    code: ``,
  },
  {
    qID: 10,
    question: "In a large banking application, how would you manage authentication and authorization in React?",
    answer: `In enterprise banking applications, authentication and authorization are handled using a secure token-based system, typically JWT.

🔹 Authentication Flow:

User logs in with credentials.
Backend validates and issues an access token and refresh token.
Access token is stored securely (preferably HttpOnly cookie).
Axios interceptors attach token to every request.

🔹 Token Handling:

If access token expires, refresh token is used to generate a new one.
If refresh fails, user is redirected to login.

🔹 Authorization (Role-Based Access):

Backend sends user roles/permissions.
Roles stored in global state (Redux).
Protected routes are implemented using custom PrivateRoute component.
UI elements are conditionally rendered based on roles.

🔹 Security Considerations:

Never store tokens in localStorage for banking apps.
Avoid exposing sensitive logic in frontend.
Always validate permissions on backend.
This ensures both security and controlled access.`,
    code: ``,
  },
  {
    qID: 11,
    question: `If access token expires while user is active on page, What should happen ideally in a banking app?`,
    answer: `If the access token expires while the user is active:

• The API request will return a 401 Unauthorized response.
• An Axios interceptor will intercept the 401 error.
• The interceptor will call the refresh-token API.
• If refresh is successful, a new access token is issued and the original request is retried automatically.
• If refresh token is also expired or invalid, user is redirected to login for re-authentication.`,
    code: ``,
  },
  {
    qID: 12,
    question: "What if multiple API calls fail at the same time due to expired token? How do you prevent multiple refresh calls?",
    answer: `We use:

A refresh flag (isRefreshing)
Queue pending requests
Allow only one refresh call
Retry queued requests after new token

Conceptually say:

To prevent multiple refresh calls, I maintain a refresh flag and queue pending requests until the token is refreshed. Once refreshed, all failed requests are retried with the new token.`,
    code: ``,
  },
   {
    qID: 13,
    question: "Why is storing JWT in localStorage considered insecure for banking applications?",
    answer: `Storing JWT in localStorage is considered insecure mainly because of XSS (Cross-Site Scripting) attacks.

If an attacker successfully injects malicious JavaScript into the application, they can access localStorage and steal the JWT token.
Once the token is stolen, the attacker can impersonate the user and access sensitive banking data.
In contrast, HttpOnly cookies cannot be accessed via JavaScript, which makes token theft through XSS much harder.
That’s why for highly secure applications like banking platforms, HttpOnly and Secure cookies are preferred.`,
    code: ``,
  },
   {
    qID: 14,
    question: "How do you set HttpOnly cookie in React?",
    answer: `HttpOnly cookies are set by backend through Set-Cookie headers. The frontend cannot access or set them directly. We configure Axios with withCredentials to ensure cookies are included in requests.`,
    code: `axios.defaults.withCredentials = true;
 `,
  },
   {
    qID: 15,
    question: "How does frontend know whether user is logged in or not?",
    answer: `Since HttpOnly cookies cannot be accessed by JavaScript, the frontend cannot directly read the token.

To determine if the user is logged in, the frontend usually calls a protected endpoint like /me or /profile when the app loads.
If the request succeeds (200 response), it means the cookie was valid and user is authenticated.
If the request returns 401, it means the session is invalid or expired.`,
    code: ``,
  },
   {
    qID: 16,
    question: 'If user has role "viewer", how will you prevent them from accessing "/admin" route?',
    answer: `After login, backend returns user profile along with roles/permissions.
These roles are stored in global state (like Redux).

For route protection, I create a ProtectedRoute wrapper that checks:
If user is authenticated
If user has required role to access that route
If the user does not have required role (e.g. viewer trying to access admin route), I:
Redirect them to "Unauthorized" page
Or redirect to dashboard

Additionally, I ensure backend also validates role permissions, because frontend authorization alone is not secure.`,
    code: `<Route
  path="/admin"
  element={
    user.role === "admin" ? <AdminPage /> : <Navigate to="/unauthorized" />
  }
/>
//Or via wrapper component:
<RoleBasedRoute allowedRoles={["admin"]}>
  <AdminPage />
</RoleBasedRoute>
`,
  },
  {
    qID: 17,
    question: "How do you ensure code quality and maintainability in a large React application?",
    answer: `I ensure code quality and maintainability through both architectural decisions and engineering practices.

1️⃣ Project Structure

Feature-based folder structure
Separation of UI, business logic (custom hooks), and service layer

2️⃣ Component Design

Break large components into smaller reusable components
Follow single responsibility principle
Create shared component library for consistency

3️⃣ Type Safety & Standards

Strict TypeScript usage
ESLint + Prettier for consistent code style

4️⃣ Code Reviews

Participate in peer reviews
Maintain clean and readable code

5️⃣ Testing

Unit testing with Jest and React Testing Library
Focus testing on critical business flows

6️⃣ Performance & Scalability

Avoid unnecessary re-renders
Lazy loading & code splitting

7️⃣ CI/CD & Quality Checks

Ensure code passes linting, tests, and build checks before merge
This approach ensures the application remains scalable, readable, and easy to extend over time.`,
    code: ``,
  },
  {
    qID: 18,
    question: "Tell me about a challenging production issue you handled and how you resolved it.",
    answer: `In one of our production releases, users reported that certain dynamic form field rules were not applying correctly when a specific field value changed.

🔹 Situation:
    The issue was affecting form validation logic in production for specific scenarios.

🔹 Task:
    I was responsible for identifying and resolving the issue quickly since it was impacting user workflow.

🔹 Action:
    I first connected with the reporter to understand exact reproduction steps.
    Once reproduced, I used browser DevTools and logging to trace the state updates.
    I discovered that the issue was related to missing conditional handling for FormArray updates, which caused the validation rules not to re-evaluate properly.
    I implemented the required condition and added additional checks to ensure dynamic fields re-render correctly.

🔹 Result:
    The issue was resolved and deployed in the next patch release.
    I also added extra validation safeguards to prevent similar issues in future.`,
    code: ``,
  },
  {
    qID: 19,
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
    qID: 20,
    question: "How does the React rendering lifecycle work?",
    answer: `React lifecycle has 4 main phases:
    1️⃣ Mounting (Component created)

When component first renders.

Methods:
constructor()
static getDerivedStateFromProps()
render()
componentDidMount()

Example explanation:
componentDidMount runs once after the component is added to the DOM. Commonly used for API calls.

🔹 getDerivedStateFromProps (Mount + Update)
Static method
Cannot access this
Used to sync state with props
Rarely needed in modern React

Example use case:
When component state must change based on prop updates

2️⃣ Updating (State/Props change)

Triggered when:
setState
props change

Methods:
static getDerivedStateFromProps()
shouldComponentUpdate()
render()
getSnapshotBeforeUpdate()
componentDidUpdate()

Explanation:
componentDidUpdate runs after re-render. Used to react to prop/state changes.

🔹 getSnapshotBeforeUpdate()

Runs right before DOM is updated
Captures information (like scroll position)
Value returned is passed to componentDidUpdate

Example use case:
Preserving scroll position during updates.

Senior-level line:
getSnapshotBeforeUpdate is useful when you need to capture DOM state before React updates it.

3️⃣ Unmounting (Component removed)

Method:
componentWillUnmount()

Used for:
Cleanup
Clear timers
Remove event listeners

4️⃣ Error Handling Phase
React 16+ added:
static getDerivedStateFromError()
componentDidCatch()

Used for:
Error boundaries

🟢 React Lifecycle with Hooks (Modern React)

In functional components, lifecycle is handled using:

useEffect

It combines:
componentDidMount
componentDidUpdate
componentWillUnmount

🧠 Case 1: Runs once (like componentDidMount)
useEffect(() => {
  // API call
}, []);
Empty dependency array → runs once

🧠 Case 2: Runs on dependency change (like componentDidUpdate)
useEffect(() => {
  console.log(count);
}, [count]);
Runs whenever count changes.

🧠 Case 3: Cleanup (like componentWillUnmount)
useEffect(() => {
  const timer = setInterval(() => {}, 1000);

  return () => {
    clearInterval(timer);
  };
}, []);

Cleanup runs:
Before next effect
On unmount

In modern React applications, we mostly use functional components.
The lifecycle is managed using useEffect hook.
Depending on dependency array, we control whether effect runs once, on updates, or performs cleanup.
It allows side-effect handling in a declarative way.
`,
    code: `MOUNTING PHASE                UPDATING PHASE                UNMOUNTING

    constructor                    getDrivedStateFromProps      componentWillUnmount
    getDrivedStateFromProps        shouldComponentUpdate
    render                         render
    ComponentDidMount              getSnapshotBeforeUpdate
                                   componentDidUpdate
    `,
  },
  {
    qID: 21,
    question:
      "What are React hooks? Can you explain useEffect and its dependencies in depth? Can hooks completely replace class components?",
    answer: `React Hooks are functions that let you “hook into” React state and lifecycle features in functional components. 
    They were introduced in React 16.8 to allow developers to use state and other features without writing class components.
    useState,useEffect,useRef,useMemo,useCallback,useReducer,useContext 
    
    In modern React, hooks can replace almost all functionality of class components, including state management, lifecycle methods, context, and performance optimization.
However, historically, error boundaries were only possible using class components.
But now, with improvements and libraries, even most of those cases are manageable without writing full class components.
In practice, most new enterprise applications are built entirely using functional components.`,
    code: ``,
  },
  {
    qID: 22,
    question:
      "Why did React introduce hooks when class components were already working?",
    answer: `React introduced hooks to solve several problems that existed with class components.

1️⃣ Logic reuse was difficult – In class components, sharing stateful logic required higher-order components or render props, which made the component tree complex.

2️⃣ Classes were harder to understand – Developers had to deal with this binding, lifecycle methods spread across the component, and complex patterns.

3️⃣ Better separation of concerns – Hooks allow related logic (like API call + state + cleanup) to stay together instead of being split across lifecycle methods.

4️⃣ Simpler and more functional design – Hooks encourage functional programming patterns and make components easier to read and test.

Because of these advantages, functional components with hooks became the standard for modern React development.`,
    code: ``,
  },
  {
    qID: 23,
    question: "useEffect,What problems can incorrect dependency array in useEffect cause?",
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
    return () => {}	Cleanup function runs before unmount or before the effect reruns. 
    
    Incorrect dependency arrays in useEffect can cause multiple types of issues:

1️⃣ Infinite Re-renders
If a state variable updated inside the effect is also listed as a dependency incorrectly, it can trigger continuous re-renders.

2️⃣ Stale Closures
If a dependency is missing, the effect may capture an outdated value of state or props, leading to bugs where UI doesn't reflect latest data.

3️⃣ Missed Updates
If important dependencies are not included, the effect may not re-run when expected.

4️⃣ Performance Issues
If unnecessary dependencies are included (like unstable objects or inline functions), the effect may run more frequently than needed.

That’s why it’s important to carefully manage dependencies and ensure values are stable when needed.`,
    code: `useEffect(() => {
      const timer = setInterval(() => {
        console.log('Tick');
      }, 1000);
    
      return () => {
        clearInterval(timer); // cleanup
      };
    }, []); // set up once on mount, clean up on unmount
    
    🔹 Infinite Loop Example
    useEffect(() => {
  setCount(count + 1);
}, [count]);
//This creates endless loop.

🔹 Stale Closure Example
useEffect(() => {
  const timer = setInterval(() => {
    console.log(count);
  }, 1000);
}, []);
//If count changes, interval still logs old value.
//Because dependency missing.
//That’s called stale closure.
    `,
  },
  {
    qID: 24,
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
    qID: 25,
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
    qID: 26,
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
    qID: 27,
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
    qID: 28,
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
    qID: 29,
    question:
      "What’s the difference between controlled and uncontrolled components?",
    answer: `Controlled: When you need validation, real-time feedback, conditionally disabled buttons, or complex interactivity.
    Uncontrolled: When you just need to grab the value on submit or want less code overhead.
    Controlled: React state drives inputs.Uncontrolled: use ref to access value at need.`,
    code: ``,
  },
  {
    qID: 30,
    question: "Explain reconciliation in React and how keys help.",
    answer: `When you update a component (via setState, new props, etc.), React re-renders the component and produces a new virtual DOM. 
    The reconciliation algorithm then compares the new virtual DOM with the previous one and calculates the difference (diff). 
    React then updates the real DOM only where changes occurred.
    Keys help React identify which items in a list have changed, been added, or been removed.
    When rendering lists in React (like array.map()), each item needs a unique key:`,
    code: ``,
  },
  {
    qID: 31,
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
    qID: 32,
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
    qID: 33,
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
    qID: 34,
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
    qID: 35,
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
    qID: 36,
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
    qID: 37,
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
    qID: 38,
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
    qID: 39,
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
    qID: 40,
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
  {
  qID: 41,
  question: "Explain automatic batching in React 18.",
  answer: `React 18 introduced automatic batching across all contexts.

Before React 18:
Only updates inside React event handlers were batched.

Now:
Updates inside promises, setTimeout, async calls are also batched.

This reduces unnecessary re-renders.

It improves performance especially in async-heavy apps.`,
  code: ``,
},
  {
  qID: 42,
  question: "What is Concurrent Rendering in React?",
  answer: `Concurrent rendering allows React to interrupt, pause, or resume rendering work.

It improves user experience by:
• Prioritizing urgent updates
• Keeping UI responsive
• Avoiding UI blocking

Enabled internally with createRoot in React 18.`,
  code: ``,
},
  {
  qID: 43,
  question: "What causes memory leaks in React?",
  answer: `Common causes:
• Uncleaned event listeners
• setInterval not cleared
• WebSocket not closed
• Async state update after unmount
• Large closures

Fix:
Always clean up in useEffect.
Use AbortController for fetch.
Profile memory if needed.`,
  code: ``,
},
  {
  qID: 44,
  question: "Why does React render components twice in StrictMode?",
  answer: `In development mode, StrictMode intentionally double-invokes certain lifecycle and effects.

Purpose:
• Detect unsafe side effects
• Highlight impure rendering logic
• Prepare for concurrent rendering

It does not affect production builds.`,
  code: ``,
}
];






