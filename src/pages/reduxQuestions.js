export const reduxQuestions = [
{
  qID: 1,
  question: "How would you architect Redux state for a large-scale enterprise application?",
  answer: `
In large-scale enterprise applications, Redux state must be:

1️⃣ Domain-driven  
- Organize by business domain, not by technical type.
  ✅ userSlice
  ✅ ordersSlice
  ✅ inventorySlice
  ❌ actions.js / reducers.js dumping

2️⃣ Normalized
- Avoid deeply nested structures.
- Use entity-based modeling similar to relational DB.
- Store by id:
  {
    users: {
      byId: { 1: {...}, 2: {...} },
      allIds: [1,2]
    }
  }

3️⃣ Feature Modular
- Each feature owns:
  • slice
  • selectors
  • thunks
  • tests

4️⃣ Separation of Concerns
- UI state vs server state vs derived state

5️⃣ Scalable Folder Structure
  /features/user
    userSlice.ts
    userSelectors.ts
    userThunks.ts

6️⃣ Avoid Global God State
- Keep slices independent.

Senior Insight:
Bad state modeling creates re-render storms and performance bottlenecks.
Architecture decisions matter more than syntax.

Production Strategy:
• Use RTK
• Use createEntityAdapter
• Use memoized selectors
• Lazy load reducers when needed
`,
  code: `
const usersAdapter = createEntityAdapter()

const usersSlice = createSlice({
  name: "users",
  initialState: usersAdapter.getInitialState(),
  reducers: {
    usersLoaded: usersAdapter.setAll
  }
})
`
},

{
  qID: 2,
  question: "How do you prevent unnecessary re-renders in Redux?",
  answer: `
Unnecessary re-renders in Redux apps usually happen because:

1️⃣ Returning new object references unnecessarily
2️⃣ Using non-memoized selectors
3️⃣ Selecting large state trees
4️⃣ Inline selector functions

Solutions:

✔ Use Reselect for memoization
✔ Keep selectors granular
✔ Normalize state
✔ Use shallowEqual
✔ Avoid recreating objects in reducers unnecessarily

Important:
useSelector uses strict === comparison by default.
If reference changes → component re-renders.

Advanced Optimization:
• Split large components
• Use React.memo
• Keep computed logic inside selectors

Senior Insight:
Performance issues are 90% architecture, not Redux itself.
`,
  code: `
const selectUserById = createSelector(
  state => state.users.byId,
  (_, userId) => userId,
  (users, userId) => users[userId]
)

const user = useSelector(state => selectUserById(state, id))
`
},

{
  qID: 3,
  question: "Explain state normalization and why it is critical in Redux.",
  answer: `
State normalization prevents:

• Deep nesting
• Duplicate data
• Complex updates
• Performance degradation

Bad structure:
{
  posts: [
    {
      id: 1,
      comments: [{ id: 10, text: "hi" }]
    }
  ]
}

Good normalized structure:
{
  posts: {
    byId: { 1: { id: 1, commentIds: [10] } },
    allIds: [1]
  },
  comments: {
    byId: { 10: { id: 10, text: "hi" } },
    allIds: [10]
  }
}

Benefits:
✔ O(1) access
✔ Easier updates
✔ Avoid duplication
✔ Better memoization

Enterprise Insight:
Normalization scales better in apps with relational data like CRM, ERP, e-commerce platforms.
`,
  code: `
usersAdapter.updateOne(state, {
  id: userId,
  changes: { name: "Updated" }
})
`
},

{
  qID: 4,
  question: "How would you handle complex async workflows in Redux?",
  answer: `
Complex async workflows include:
• Multi-step transactions
• Payment flows
• Background polling
• WebSocket handling
• Cancellation & retries

Approaches:

1️⃣ createAsyncThunk
Good for:
• CRUD
• Simple API interactions

2️⃣ Redux-Saga
Best for:
• Race conditions
• Debounce/throttle
• Cancellation
• Orchestration

3️⃣ RTK Query
Best for:
• Data fetching heavy apps
• Automatic caching
• Invalidation logic

Senior Architectural Decision:
Use RTK Query for server-state-heavy apps.
Use Saga only when orchestration complexity demands it.
`,
  code: `
yield race({
  success: call(apiCall),
  timeout: delay(5000)
})
`
},

{
  qID: 5,
  question: "What are common anti-patterns in Redux?",
  answer: `
🚫 Storing derived state
🚫 Deep nesting
🚫 Mutating state directly (outside Immer)
🚫 Huge monolithic reducers
🚫 Too many global states
🚫 Dispatching inside reducers
🚫 Storing non-serializable values
🚫 Overusing Redux for local UI state

Golden Rule:
Redux is for global, shared, persistent state.
Not for modal open/close toggles everywhere.

Senior Insight:
Most Redux misuse comes from overengineering simple apps.
`,
  code: `// ❌ Anti-pattern
const state = {
  totalPrice: items.reduce(...)
}

// ✅ Compute via selector instead
`
},

{
  qID: 6,
  question: "How do you handle code splitting with Redux?",
  answer: `
In large apps with micro-frontends or route-based splitting:

Strategy:
✔ Dynamically inject reducers
✔ Use store.replaceReducer()

Why?
• Prevent loading all reducers upfront
• Improve initial bundle performance

Implementation:
- Create async reducer registry
- Inject when route loads

Enterprise Use Case:
Micro-frontend architectures frequently use dynamic reducers.
`,
  code: `
store.injectReducer = (key, reducer) => {
  asyncReducers[key] = reducer
  store.replaceReducer(combineReducers(asyncReducers))
}
`
},

{
  qID: 7,
  question: "Explain middleware internals in Redux.",
  answer: `
Middleware in Redux is essentially:

store => next => action =>

Execution Order:
dispatch(action)
 → middleware1
 → middleware2
 → reducer

Middleware can:
• Log
• Modify action
• Stop propagation
• Dispatch new actions
• Handle async logic

Important:
Middleware runs synchronously unless returning async operations.

Senior Insight:
Understanding middleware helps debug production issues effectively.
`,
  code: `
const logger = store => next => action => {
  console.log(action.type)
  return next(action)
}
`
},

{
  qID: 8,
  question: "How do you test Redux at scale?",
  answer: `
Testing Strategy:

1️⃣ Reducers
- Pure function → easy unit testing

2️⃣ Thunks
- Mock dispatch & getState

3️⃣ Sagas
- Test generator yields step-by-step

4️⃣ Integration Testing
- Render with Provider
- Use real store

Senior Strategy:
Prefer integration over over-mocking.
Test business behavior, not implementation details.
`,
  code: `
expect(reducer(initialState, action)).toEqual(newState)
`
},

{
  qID: 9,
  question: "Redux vs Context API — When to use what?",
  answer: `
Context API:
✔ Theming
✔ Auth state
✔ Small apps

Redux:
✔ Complex business logic
✔ Large scale apps
✔ Time-travel debugging
✔ Middleware ecosystem
✔ Predictable architecture

Senior Insight:
Context does not replace Redux.
Context is a transport mechanism.
Redux is a state management architecture.
`,
  code: `// Context for theme, Redux for business logic`
},

{
  qID: 10,
  question: "How would you migrate legacy Redux to Redux Toolkit?",
  answer: `
Migration Strategy:

1️⃣ Replace createStore → configureStore
2️⃣ Convert reducers → createSlice
3️⃣ Remove action type constants
4️⃣ Replace thunks with createAsyncThunk where suitable
5️⃣ Gradually normalize state

Do not rewrite everything at once.
Migrate slice by slice.

Senior Insight:
Refactor incrementally without breaking production.
`,
  code: `
const store = configureStore({
  reducer: {
    users: usersReducer
  }
})
`
}
];
