export const reduxQuestions = [
  {
    qID: 1,
    question: "Explain the Redux data flow.",
    answer: `Redux follows a unidirectional data flow, which makes state management predictable and easier to debug

    Action -  An action is a plain JavaScript object that describes what happened. It must have a type property and can carry additional data via a payload.
    const action = {
      type: 'INCREMENT',
      payload: 1
    };
    
    Dispatcher (Calling dispatch) - To send an action to the store, you call store.dispatch(action). This is the only way to trigger a state change.
      store.dispatch({ type: 'INCREMENT' });
    
    Reducer - The reducer is a pure function that takes the current state and an action, then returns the new state.
    function counterReducer(state = 0, action) {
      switch (action.type) {
        case 'INCREMENT':
          return state + 1;
        case 'DECREMENT':
          return state - 1;
        default:
          return state;
      }
    }
    
    Store - The store holds the current state tree of your app. It is created with createStore() and is the central hub through which all state updates pass.
    import { createStore } from 'redux';
    const store = createStore(counterReducer);
    
    View (UI Layer) -Your UI subscribes to the store to get the current state and re-renders when the state changes.
    import { useSelector, useDispatch } from 'react-redux';
    
    const Counter = () => {
      const count = useSelector(state => state);
      const dispatch = useDispatch();
    
      return (
        <div>
          <p>{count}</p>
          <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>
        </div>
      );
    };
    Summary Diagram
    View -> dispatch(Action) -> Reducer -> Store -> View (update)`,
    code: ``,
  },
  {
    qID: 2,
    question:
      "What are the advantages of using Redux Toolkit over traditional Redux?",
    answer: `Redux Toolkit (RTK) is the official, recommended approach for writing Redux logic. It was introduced to simplify Redux development and address common pain points developers faced with traditional Redux. Here's a breakdown of the advantages of Redux Toolkit over traditional Redux:

    Simplified Configuration - 
      RTK: Provides a configureStore method that sets up the store with good defaults (like Redux DevTools, thunk middleware).
      Traditional Redux: Requires manual setup for store, middleware, enhancers, and devtools.
      ✅ Benefit: Less boilerplate, quicker setup.
    Reduced Boilerplate - 
      RTK: Introduces createSlice, which automatically generates action creators and action types from reducers.
      Traditional Redux: You have to write action types, action creators, and reducers manually, often repeating similar code.
      ✅ Benefit: Cleaner and more maintainable code.
    Immutability Made Easy - 
      RTK: Uses Immer under the hood, allowing you to "mutate" state directly in reducers (which Immer turns into immutable updates).
      Traditional Redux: Requires manual, verbose immutable update patterns.
      ✅ Benefit: Easier to write and understand reducer logic.
    Built-in Middleware Support - 
      RTK: Includes redux-thunk by default and allows adding custom middleware easily.
      Traditional Redux: You have to add and compose middleware manually.
      ✅ Benefit: Less room for setup errors.
    Prebuilt APIs for Common Use Cases -
      RTK: Comes with APIs like createAsyncThunk for async logic and createEntityAdapter for managing normalized state.
      Traditional Redux: You’d implement these patterns manually or install additional libraries.
      ✅ Benefit: Faster and more consistent implementation of async logic and normalized data.
    Easier Testing - 
      RTK: Encourages smaller, simpler slices of state and self-contained logic, which makes unit testing reducers and thunks more straightforward.
      ✅ Benefit: Encourages modular, testable code.`,
    code: ``,
  },
  {
    qID: 3,
    question:
      "What are thunks and sagas? When would you use one over the other?",
    answer: `Thunks and Sagas are both middleware-based solutions for handling asynchronous logic (such as data fetching) in Redux.
  
  **Thunks**  
  - Thunks are functions that delay the evaluation of an action. In Redux, they are commonly used with the \`redux-thunk\` middleware.  
  - They are simple to understand and implement.  
  - A thunk is a function that returns another function: \`() => (dispatch, getState) => { ... }\`.  
  - You can directly dispatch actions within the async logic.  
  - Thunks are ideal for small to medium-sized apps or when your async logic is relatively straightforward.
  
  **Sagas**  
  - Sagas are a middleware solution offered by the \`redux-saga\` library. They use generator functions (\`function*\`) to handle complex asynchronous workflows.  
  - Provide better control over side effects like cancellation, sequencing, throttling, and debouncing.  
  - Allow a more declarative approach to handling side effects.  
  - More scalable and testable, especially suited for larger applications with more complex requirements.
  
  **Summary**  
  
  Use **thunks** if:  
  - You want a simpler approach.  
  - You're using Redux Toolkit.  
  - Your async logic is basic (e.g., simple API calls).
  
  Use **sagas** if:  
  - You need to handle complex workflows (e.g., race conditions, background polling).  
  - You prefer a more declarative, testable, and scalable approach to side effects.  
  - You're working on a large-scale or enterprise-level application.
  `,
    code: `// Thunk version
  export const fetchUser = (userId) => async (dispatch, getState) => {
    dispatch({ type: 'user/loading' });
    try {
      const response = await fetch(\`/api/users/\${userId}\`);
      if (!response.ok) {
        throw new Error(\`HTTP error! status: \${response.status}\`);
      }
      const data = await response.json();
      dispatch({ type: 'user/success', payload: data });
    } catch (error) {
      dispatch({ type: 'user/error', error: error.message || 'Unknown error' });
    }
  };
  
  // Redux-Saga version
  import { call, put, takeLatest } from 'redux-saga/effects';
  
  function* fetchUserSaga(action) {
    try {
      yield put({ type: 'user/loading' });
      const response = yield call(fetch, \`/api/users/\${action.payload}\`);
      if (!response.ok) {
        throw new Error(\`HTTP error! status: \${response.status}\`);
      }
      const data = yield call([response, 'json']);
      yield put({ type: 'user/success', payload: data });
    } catch (error) {
      yield put({ type: 'user/error', error: error.message || 'Unknown error' });
    }
  }
  
  export function* rootSaga() {
    yield takeLatest('user/fetch', fetchUserSaga);
  }
  `,
  },
  {
    qID: 4,
    question: "Optimistic UI Updates with Redux",
    answer: `Optimistically update UI immediately, dispatch backend API call, and roll back if it fails.`,
    code: `// slice
    import { createSlice } from '@reduxjs/toolkit'
    const todosSlice = createSlice({
      name: 'todos',
      initialState: { items: [], error: null },
      reducers: {
        addTodoOptimistic: (state, action) => {
          state.items.push(action.payload)
        },
        addTodoSuccess: (state, action) => { /* confirm id/map etc */ },
        addTodoFailure: (state, action) => {
          state.error = action.payload.error
          state.items = state.items.filter(t => t.tempId !== action.payload.tempId)
        },
      },
    })
    export const {
      addTodoOptimistic,
      addTodoSuccess,
      addTodoFailure,
    } = todosSlice.actions
    
    // thunk
    export const addTodo = title => async dispatch => {
      const tempId = Date.now()
      dispatch(addTodoOptimistic({ tempId, title }))
      try {
        const res = await fetch('/api/todos', {
          method: 'POST',
          body: JSON.stringify({ title }),
        })
        const data = await res.json()
        dispatch(addTodoSuccess({ tempId, savedTodo: data }))
      } catch (err) {
        dispatch(addTodoFailure({ tempId, error: err.message }))
      }
    }
    `,
  },
  {
    qID: 5,
    question: "Structuring Async Testing for Sagas",
    answer: `Use redux-saga-test-plan or just plain generator testing: advance the saga step by step to assert its yielded effects.`,
    code: `import { fetchDataSaga } from './sagas'
    import { call, put } from 'redux-saga/effects'
    
    test('fetchDataSaga success', () => {
      const gen = fetchDataSaga()
      expect(gen.next().value).toEqual(put({ type: 'data/loading' }))
      const fakeResponse = { ok: true, json: () => ({ foo: 'bar' }) }
      expect(gen.next().value).toEqual(call(fetch, '/api/data'))
      expect(gen.next(fakeResponse).value).toEqual(call([fakeResponse, 'json']))
      expect(gen.next({ foo: 'bar' }).value).toEqual(put({ type: 'data/success', payload: { foo: 'bar' } }))
      expect(gen.next().done).toBeTruthy()
    })
    `,
  },
  {
    qID: 6,
    question: "Redux Data Flow",
    answer: ` `,
    code: `🔁 Redux Data Flow Overview
    Component -> Dispatches Action
           ↓
         Middleware (optional)
           ↓
        Reducer handles Action
           ↓
        Store updates State
           ↓
      React re-renders UI
 `,
  },
  {
    qID: 7,
    question: "What Is Redux Toolkit (RTK)?",
    answer: `Redux Toolkit (RTK) is the official, recommended way to write Redux logic, introduced by the Redux team to:

    🧠 Simplify Redux usage, reduce boilerplate, and promote best practices.
    
    It provides utilities to help you write clean, concise, and scalable Redux code — without having to write everything from scratch like in traditional Redux.
    
    🧩 Why Redux Toolkit?
Traditional Redux setup can be verbose:
Manual action types
Manual action creators
Verbose switch-case reducers
Middleware setup required for async logic
RTK automates and abstracts most of that, so you can focus on business logic, not Redux plumbing.

🧰 Key Features of Redux Toolkit
| Feature               | What It Does                                 |
| --------------------- | -------------------------------------------- |
| 'configureStore()'    | Sets up store with good defaults             |
| 'createSlice()'       | Combines reducer + actions in one step       |
| 'createAsyncThunk()'  | Simplifies async logic (e.g., data fetching) |
| Built-in 'Immer'      | Allows **mutating** state in reducers safely |
| DevTools & Middleware | Automatically included in development        |

`,
    code: `// 🔧 Example: Traditional Redux vs RTK

    // 🛠️ Traditional Redux
    
    // actions.js
    const INCREMENT = 'INCREMENT';
    export const increment = () => ({ type: INCREMENT });
    
    // reducer.js
    function counterReducer(state = 0, action) {
      switch (action.type) {
        case INCREMENT:
          return state + 1;
        default:
          return state;
      }
    }
    
    // ✅ With Redux Toolkit
    import { createSlice } from '@reduxjs/toolkit';
    
    const counterSlice = createSlice({
      name: 'counter',
      initialState: 0,
      reducers: {
        increment: state => state + 1,
      }
    });
    
    export const { increment } = counterSlice.actions;
    export default counterSlice.reducer;
    
    // 📉 Less boilerplate, built-in immutability, and cleaner structure.
    
    
    // 🌐 Async Logic with createAsyncThunk
    // Handles async operations (like fetching data) with automatic action creators 
    // for pending, fulfilled, and rejected states.
    
    import { createAsyncThunk } from '@reduxjs/toolkit';
    
    export const fetchUser = createAsyncThunk('user/fetch', async (id) => {
      const response = await fetch(\`/api/users/\${id}\`);
      return await response.json();
    });
    
    // In your slice:
    const userSlice = createSlice({
      name: 'user',
      initialState: {
        user: null,
        status: 'idle'
      },
      reducers: {},
      extraReducers: builder => {
        builder
          .addCase(fetchUser.pending, state => {
            state.status = 'loading';
          })
          .addCase(fetchUser.fulfilled, (state, action) => {
            state.user = action.payload;
            state.status = 'succeeded';
          });
      }
    });
    
    export default userSlice.reducer;
    `,
  },
  {
    qID: 8,
    question: "How do you manage side-effects in Redux?",
    answer: `Managing side effects in Redux is crucial when you're dealing with things like:
    ✅ Asynchronous data fetching (API calls)
    ✅ Timers, logging, analytics
    ✅ Local storage, navigation, or other external interactions
    
    🔁 The Core Redux Principle
Redux state updates should be pure and synchronous — so side effects must be handled outside reducers, using middleware or utility libraries.

`,
    code: `🔧 Common Ways to Manage Side Effects in Redux
    1. Redux Thunk (most widely used)
    📦 Allows dispatching functions instead of plain actions.
    // actions.js
export const fetchUsers = () => async (dispatch) => {
  dispatch({ type: 'users/fetchStart' });

  try {
    const res = await fetch('/api/users');
    const data = await res.json();
    dispatch({ type: 'users/fetchSuccess', payload: data });
  } catch (error) {
    dispatch({ type: 'users/fetchFailure', error });
  }
};

🔁 Thunks allow async/await syntax inside actions.

2. Redux Toolkit’s createAsyncThunk (recommended)
✅ Built-in async handling with pending, fulfilled, and rejected action types.
import { createAsyncThunk } from '@reduxjs/toolkit';

export const fetchUser = createAsyncThunk('user/fetch', async (id) => {
  const res = await fetch(\`/api/users/\${id}\`);
  return await res.json();
});

Then handle it in your slice’s extraReducers:
extraReducers: (builder) => {
  builder
    .addCase(fetchUser.pending, (state) => {
      state.status = 'loading';
    })
    .addCase(fetchUser.fulfilled, (state, action) => {
      state.user = action.payload;
      state.status = 'succeeded';
    })
    .addCase(fetchUser.rejected, (state) => {
      state.status = 'failed';
    });
}

3. Redux Saga (for complex flows)
📦 Uses generator functions to manage declarative side effects
function* fetchUserSaga(action) {
  try {
    const response = yield call(fetch, \`/api/users/\${action.payload}\`);
    const data = yield response.json();
    yield put({ type: 'user/fetchSuccess', payload: data });
  } catch (e) {
    yield put({ type: 'user/fetchFailure', error: e.message });
  }
}
🔄 Great for complex workflows, retries, race conditions, and orchestration.

4. Custom Middleware
Create your own logic between dispatch and reducer:
const loggerMiddleware = store => next => action => {
  console.log('Dispatching:', action.type);
  return next(action);
};

Useful for logging, authentication checks, analytics, etc.

🎯 Redux Toolkit + createAsyncThunk is the modern, recommended way to manage side effects in most Redux apps.
`,
  },
  {
    qID: 9,
    question:
      "Can you describe the Redux data flow and how it interacts with React?",
    answer: `Redux follows a unidirectional data flow, which means data moves in one direction through the app — ensuring consistency and making state changes easier to track and debug.

    🧱 Step-by-Step Breakdown
    1️⃣ React Component Dispatches an Action
When a user interacts with your app (e.g., clicks a button), your component dispatches an action.
dispatch({ type: 'ADD_TODO', payload: 'Buy milk' });
🔹 Actions are plain JS objects describing what happened.
2️⃣ Redux Store Receives the Action
The action flows into the Redux store, which holds your application’s global state tree.
const store = configureStore({ reducer: rootReducer });
3️⃣ Middleware (Optional)
Before the action reaches reducers, it passes through middleware — like:

redux-thunk: for async logic
redux-logger: for logging
Custom middleware (e.g., auth, analytics)

Middleware can:
Block or modify actions
Dispatch additional actions
Handle side effects

4️⃣ Reducers Calculate New State
Reducers are pure functions that take the previous state and the action, and return the next state.
function todosReducer(state = [], action) {
  switch (action.type) {
    case 'ADD_TODO':
      return [...state, action.payload];
    default:
      return state;
  }
}
✅ State is immutable — always return a new copy.

5️⃣ React UI Re-renders Based on New State
React components use hooks like:
const todos = useSelector(state => state.todos);
const dispatch = useDispatch();

When state changes:

Redux notifies React via context
Subscribed components re-render with updated state
✅ React only re-renders components that read the changed part of the state.

User Action (Click) 
     ↓
dispatch(action)
     ↓
Redux Store
     ↓
(optional) Middleware
     ↓
Reducers → New State
     ↓
React re-renders

📦 Redux & React Integration
| Tool / Hook           | Purpose                                                  |
| --------------------- | -------------------------------------------------------- |
| 'useSelector()'       | Reads state from the Redux store                         |
| 'useDispatch()'       | Dispatches actions from components                       |
| '<Provider store={}>' | Makes the Redux store available to React                 |
| 'connect()'           | HOC version of 'useSelector'/'useDispatch' (older style) |

    `,
    code: `🧭 The 5-Step Redux Data Flow
    1️⃣ UI triggers an Action
       ↓
2️⃣ Action is dispatched to the Store
       ↓
3️⃣ Middleware (optional) processes the Action
       ↓
4️⃣ Reducers calculate the new State
       ↓
5️⃣ Store updates State → React re-renders UI
`,
  },
  {
    qID: 10,
    question: "",
    answer: ``,
    code: ``,
  },
];
