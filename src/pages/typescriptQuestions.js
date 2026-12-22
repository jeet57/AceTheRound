export const typescriptQuestions = [
  {
    qID: 1,
    question: "What problems does TypeScript solve in large-scale enterprise applications?",
    answer: `
🚀 Senior-Level Definition

TypeScript introduces static typing to JavaScript, enabling compile-time safety,
predictable architecture, and large-team scalability.

--------------------------------------------------

🔥 Problems in Large JS Applications

• Silent runtime bugs
• Unsafe refactoring
• Weak API contracts
• Poor IDE intelligence
• Inconsistent data models

--------------------------------------------------

🔥 Enterprise Value

1️⃣ Compile-time Error Detection  
Prevents invalid prop usage, wrong API structures, incorrect state shapes.

2️⃣ Safe Refactoring  
Rename properties across thousands of files confidently.

3️⃣ Strong Contracts  
Enforces consistency between:
UI → State → API → Domain Layers

4️⃣ Improved Developer Productivity  
Autocomplete, type inference, intelligent navigation.

--------------------------------------------------

🎯 Senior Insight

TypeScript does not make code run faster.
It prevents incorrect code from reaching production.

In large MNC environments, this reduces:
• Regression bugs
• Production hotfixes
• Cross-team integration failures

Cross Question:
If TypeScript is erased at runtime, why does it still improve production stability?
`,
    code: `
type User = {
  id: number;
  name: string;
};

function getUserName(user: User) {
  return user.name;
}`
  },
  {
    qID: 2,
    question: "Explain the difference between interface and type in TypeScript.",
    answer: `
🚀 Senior-Level Comparison

Both define shapes, but serve different architectural roles.

--------------------------------------------------

🔥 interface

• Best for object contracts
• Supports declaration merging
• Designed for extensibility
• Preferred for public domain models

--------------------------------------------------

🔥 type

• Supports unions, primitives, tuples
• More flexible transformations
• Used for utility types
• Supports conditional types

--------------------------------------------------

🔥 Enterprise Rule

Use:
• interface → Domain models, API contracts
• type → Transformations, unions, utilities

--------------------------------------------------

⚠️ Declaration Merging Risk

Multiple interface declarations merge automatically.
In large systems this can cause namespace pollution.

Cross Question:
When would declaration merging create hidden bugs?
`,
    code: `
interface User {
  id: number;
}

interface User {
  name: string;
}

// Merged into:
{
  id: number;
  name: string;
}`
  },
  {
    qID: 3,
    question: "What are Generics and why are they critical in enterprise systems?",
    answer: `
🚀 Definition

Generics enable reusable, type-safe abstractions 
while preserving exact type information.

--------------------------------------------------

🔥 Why Critical at 10+ Years Level

Without generics:
• Type widening occurs
• any pollution spreads
• Unsafe APIs

With generics:
• Return type equals input type
• No manual casting
• Architecture-level safety

--------------------------------------------------

🔥 Real Enterprise Example

Typed API wrapper ensures UI matches backend schema.

--------------------------------------------------

🎯 Senior Insight

Generics enforce consistency across:
API → Store → UI → Utilities

They are foundational in:
Redux Toolkit
React Query
Reusable component libraries

Cross Question:
When can generics become over-engineered?
`,
    code: `
function identity<T>(value: T): T {
  return value;
}

type ApiResponse<T> = {
  data: T;
  status: number;
};`
  },
  {
    qID: 4,
    question: "What is the difference between 'any' and 'unknown'?",
    answer: `
🚀 Core Difference

'any' disables type checking.
'unknown' preserves safety and forces narrowing.

--------------------------------------------------

🔥 any

• No restrictions
• Allows unsafe operations
• Spreads through codebase silently

--------------------------------------------------

🔥 unknown

• Must narrow before use
• Prevents unsafe assumptions
• Best for untrusted input

--------------------------------------------------

🎯 Senior Rule

Use unknown for:
• API responses
• External libraries
• Dynamic parsing

Avoid any unless absolutely necessary.

Cross Question:
Why is unknown preferred in middleware layers?
`,
    code: `
function handle(data: unknown) {
  if (typeof data === "string") {
    return data.toUpperCase();
  }
}`
  },
  {
    qID: 5,
    question: "Explain Utility Types and their practical usage.",
    answer: `
🚀 Utility types transform existing types without rewriting them.

--------------------------------------------------

🔥 Most Used Utilities

• Partial<T>
• Required<T>
• Pick<T, K>
• Omit<T, K>
• Record<K, T>
• Extract<T, U>
• Exclude<T, U>
• ReturnType<T>
• Parameters<T>

--------------------------------------------------

🔥 Enterprise Usage

• Form patch updates → Partial
• Secure DTO → Omit
• Feature flags → Record
• API response mapping → Pick

--------------------------------------------------

🎯 Senior Insight

Utility types are built using:
• Mapped Types
• Conditional Types
• keyof

Understanding internals allows designing better shared libraries.

Cross Question:
How is Omit implemented internally?
`,
    code: `
type User = {
  id: number;
  name: string;
  password: string;
};

type PublicUser = Omit<User, "password">;

type UpdateUser = Partial<User>;

type UserMap = Record<string, User>;`
  },
  {
    qID: 6,
    question: "Explain Conditional Types and their architectural importance.",
    answer: `
Conditional types allow type-level branching.

Syntax:
T extends U ? X : Y

--------------------------------------------------

🚀 Enterprise Importance

Used for:
• Dynamic API return shaping
• Library design
• Generic abstraction layers
• Redux Toolkit internal typing

--------------------------------------------------

🔥 Distributive Behavior

Conditional types distribute over unions automatically.

Example:
type Check<T> = T extends string ? "yes" : "no";

Check<string | number>
= "yes" | "no"

--------------------------------------------------

🎯 Senior Insight

Conditional types are the backbone of:
ReturnType
Parameters
Extract
Exclude

Cross:
Why do conditional types distribute over union types?
`,
    code: `
type IsString<T> = T extends string ? true : false;
type Result = IsString<string | number>;`
  },
  {
    qID: 7,
    question: "Explain Mapped Types in depth.",
    answer: `
Mapped types transform properties of a type.

Syntax:
[K in keyof T]

--------------------------------------------------

🚀 Enterprise Usage

• Immutable state
• Partial updates
• Form schemas
• Backend-frontend DTO transformations

--------------------------------------------------

Senior Insight

Mapped types combined with conditional types
enable advanced domain modeling systems.

Cross:
Difference between mapped types and rewriting interfaces manually?
`,
    code: `
type Readonly<T> = {
  readonly [K in keyof T]: T[K];
};`
  },
  {
    qID: 8,
    question: "Explain keyof, typeof, and infer in advanced TypeScript.",
    answer: `
keyof → gets property names
typeof → extracts variable type
infer → extracts inner generic type

--------------------------------------------------

🔥 Real Usage

ReturnType implementation uses infer internally.

type ReturnType<T> =
  T extends (...args: any[]) => infer R ? R : any;

--------------------------------------------------

Senior Insight

infer enables extraction-based generic logic,
used heavily in advanced library design.

Cross:
Where is infer used in real-world libraries?
`,
    code: `
type MyReturn<T> =
  T extends (...args: any[]) => infer R ? R : never;`
  },
  {
    qID: 9,
    question: "What are Discriminated Unions and why critical in reducers?",
    answer: `
Discriminated unions use a common literal field
to enable safe narrowing.

--------------------------------------------------

Used in:
• Redux reducers
• Finite state machines
• API modeling

--------------------------------------------------

Senior Insight

They enforce exhaustive checks,
preventing unhandled action bugs.

Cross:
How do you enforce exhaustive switch checking?
`,
    code: `
type Action =
  | { type: "ADD"; value: number }
  | { type: "REMOVE"; value: number };

function reducer(state: number, action: Action) {
  switch (action.type) {
    case "ADD":
      return state + action.value;
    case "REMOVE":
      return state - action.value;
    default:
      const exhaustive: never = action;
      return state;
  }
}`
  },
  {
    qID: 10,
    question: "Explain Structural Typing vs Nominal Typing.",
    answer: `
TypeScript uses structural typing.
Compatibility is based on shape, not name.

--------------------------------------------------

Enterprise Impact:

• Flexible APIs
• Easy mocking
• Risk of accidental compatibility

--------------------------------------------------

Senior Insight:

Simulate nominal typing using branded types.

Cross:
Why does structural typing sometimes cause subtle bugs?
`,
    code: `
type UserID = string & { __brand: "UserID" };`
  },

  // React + TS Integration (16–25 style)

  {
    qID: 16,
    question: "How do you type React functional components properly in modern TypeScript?",
    answer: `
Avoid React.FC in large projects.

Use explicit prop typing.

Reason:
• React.FC adds implicit children
• Can restrict generics
• Harder ref usage

Senior Pattern:
function Component(props: Props) {}
`,
    code: `
type Props = {
  title: string;
};

function Header({ title }: Props) {
  return <h1>{title}</h1>;
}`
  },
  {
    qID: 17,
    question: "How do you type generic React components?",
    answer: `
Generic components enable reusable UI systems.

Common in:
• Tables
• Select components
• Forms

Senior Insight:
Preserve inference at usage level.
`,
    code: `
type TableProps<T> = {
  data: T[];
  render: (item: T) => React.ReactNode;
};

function Table<T>({ data, render }: TableProps<T>) {
  return <div>{data.map(render)}</div>;
}`
  },
  {
    qID: 18,
    question: "How do you type forwardRef in React with TypeScript?",
    answer: `
forwardRef requires explicit generics.

Common mistake:
Ref inferred as unknown.

Senior Pattern avoids implicit any.
`,
    code: `
const Input = React.forwardRef<HTMLInputElement, { label: string }>(
  ({ label }, ref) => (
    <>
      <label>{label}</label>
      <input ref={ref} />
    </>
  )
);`
  },

  // Compiler Deep Section

  {
    qID: 26,
    question: "How does TypeScript work internally?",
    answer: `
TypeScript is a transpiler.

Steps:
1. Parse -> AST
2. Type checking
3. Erase types
4. Emit JS

Types exist only at compile time.

Senior Insight:
TS does not perform runtime validation.

Cross:
Why must runtime validation tools like Zod be used?
`,
    code: `// Types erased after compilation`
  },
  {
    qID: 27,
    question: "Why are types erased at runtime?",
    answer: `
Because TypeScript is a superset of JavaScript.

It must emit pure JS.

Keeping runtime types would:
• Increase bundle size
• Change JS behavior
• Break ecosystem compatibility
`,
    code: `// After build, no type information remains`
  },
  {
    qID: 28,
    question: "What causes TypeScript performance issues in monorepos?",
    answer: `
• Deep nested generics
• Huge union types
• Circular project references
• Excessive conditional types

Senior Advice:
Optimize tsconfig,
use project references carefully.
`,
    code: `// Optimize using composite projects`
  },
  {
    qID: 29,
    question: "How should React functional components be typed in modern TypeScript applications?",
    answer: `
🚀 Senior Standard

Avoid React.FC in large applications.

Why?
• Implicit children typing
• Harder generic support
• Adds unnecessary abstraction

--------------------------------------------------

🔥 Preferred Pattern

Explicit Props typing with function declaration.

Benefits:
• Clear contracts
• Better inference
• Cleaner generics support
• More predictable behavior

--------------------------------------------------

⚠️ Problem with React.FC

React.FC<Props> automatically injects:
children?: ReactNode

This may allow unintended children.

--------------------------------------------------

🎯 Senior Rule

Use plain function components unless
specific React.FC benefits are required.

Cross Question:
Why is implicit children sometimes dangerous?
`,
    code: `
type Props = {
  title: string;
};

function Header({ title }: Props) {
  return <h1>{title}</h1>;
}`
  },

  {
    qID: 30,
    question: "How do you correctly type children in React components?",
    answer: `
🚀 Senior-Level Approach

Explicitly define children type based on use case.

--------------------------------------------------

🔥 When children required:

children: React.ReactNode

🔥 When optional:

children?: React.ReactNode

--------------------------------------------------

Avoid broad any or unknown.

--------------------------------------------------

🎯 Advanced Case

Restrict children type if component expects specific structure.

Cross:
How do you restrict children to only one ReactElement?
`,
    code: `
type Props = {
  children: React.ReactNode;
};

function Card({ children }: Props) {
  return <div>{children}</div>;
}`
  },

  {
    qID: 31,
    question: "How do you type generic React components?",
    answer: `
🚀 Enterprise Use Case

Generic components power:
• Reusable tables
• Form systems
• Select components
• Data grids

--------------------------------------------------

🔥 Key Requirement

Preserve type inference at usage level.

--------------------------------------------------

🎯 Senior Insight

Avoid over-constraining generics.
Let inference flow from props.

Cross:
What happens if we remove generic parameter at usage?
`,
    code: `
type TableProps<T> = {
  data: T[];
  renderRow: (item: T) => React.ReactNode;
};

function Table<T>({ data, renderRow }: TableProps<T>) {
  return <div>{data.map(renderRow)}</div>;
}`
  },

  {
    qID: 19,
    question: "How do you type React useState correctly in complex systems?",
    answer: `
🚀 Senior Practice

Always define explicit union when state can be nullable.

--------------------------------------------------

🔥 Common Patterns

• useState<Type | null>
• useState<UnionType>
• Lazy initializer typing

--------------------------------------------------

Avoid implicit any inference issues.

--------------------------------------------------

🎯 Advanced Insight

Use discriminated unions for complex state machines.

Cross:
Why is useState(undefined) problematic?
`,
    code: `
type User = {
  id: number;
  name: string;
};

const [user, setUser] = useState<User | null>(null);`
  },

  {
    qID: 20,
    question: "How do you type useReducer safely using discriminated unions?",
    answer: `
🚀 Enterprise-Level Pattern

Reducers must use discriminated unions
for exhaustive safety.

--------------------------------------------------

🔥 Prevents:
• Invalid payload usage
• Unhandled action types
• Silent logic failure

--------------------------------------------------

🎯 Senior Insight

Always enforce exhaustive check using never.

Cross:
Why is exhaustive reducer checking critical in large systems?
`,
    code: `
type Action =
  | { type: "ADD"; payload: number }
  | { type: "REMOVE"; payload: number };

function reducer(state: number, action: Action) {
  switch (action.type) {
    case "ADD":
      return state + action.payload;
    case "REMOVE":
      return state - action.payload;
    default:
      const _exhaustive: never = action;
      return state;
  }
}`
  },

  {
    qID: 21,
    question: "How do you type forwardRef properly in React with TypeScript?",
    answer: `
🚀 Problem

Without proper typing, ref defaults to unknown.

--------------------------------------------------

🔥 Correct Pattern

Use forwardRef<RefType, PropsType>()

--------------------------------------------------

🎯 Senior Insight

ForwardRef typing is critical in design systems,
shared component libraries, input components.

Cross:
What happens if ref type mismatches DOM element type?
`,
    code: `
const Input = React.forwardRef<HTMLInputElement, { label: string }>(
  ({ label }, ref) => (
    <>
      <label>{label}</label>
      <input ref={ref} />
    </>
  )
);`
  },

  {
    qID: 22,
    question: "How do you type custom React hooks for reusable enterprise logic?",
    answer: `
🚀 Custom hooks must expose stable typed contracts.

--------------------------------------------------

🔥 Rules

• Return explicit type
• Avoid implicit any
• Use generics when dynamic

--------------------------------------------------

🎯 Senior Insight

Hook return type becomes public API of your feature.

Cross:
Why should hooks avoid returning wide object shapes?
`,
    code: `
function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  return { data };
}`
  },

  {
    qID: 23,
    question: "How do you safely type context API in TypeScript?",
    answer: `
🚀 Problem

createContext(null) leads to unsafe access.

--------------------------------------------------

🔥 Correct Pattern

Initialize with undefined
and enforce usage inside provider.

--------------------------------------------------

🎯 Senior Insight

Avoid default placeholder values.
Throw error if used outside provider.

Cross:
Why is default empty object dangerous?
`,
    code: `
type AuthContextType = {
  user: string;
};

const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

function useAuth() {
  const context = React.useContext(AuthContext);
  if (!context) throw new Error("Must use within provider");
  return context;
}`
  },

  {
    qID: 24,
    question: "How do you type event handlers correctly in React?",
    answer: `
🚀 Common Mistake

Using generic Event instead of specific event types.

--------------------------------------------------

🔥 Correct Approach

Use React.ChangeEvent<HTMLInputElement>
or React.MouseEvent<HTMLButtonElement>

--------------------------------------------------

🎯 Senior Insight

Precise event typing prevents:
• Accessing non-existent properties
• Wrong target assumptions

Cross:
Difference between SyntheticEvent and DOM Event?
`,
    code: `
function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
  console.log(e.target.value);
}`
  },

  {
    qID: 25,
    question: "How do you manage type safety in large React + TypeScript projects?",
    answer: `
🚀 Enterprise Architecture Guidelines

1️⃣ Avoid any
2️⃣ Centralize shared types
3️⃣ Use strict mode
4️⃣ Use discriminated unions in state
5️⃣ Use generics in reusable systems
6️⃣ Separate domain types from UI types

--------------------------------------------------

🔥 Monorepo Strategy

• Shared type packages
• Project references
• DTO versioning

--------------------------------------------------

🎯 Senior Insight

TypeScript is not about typing everything.
It is about typing boundaries properly.

Cross:
Where should you intentionally relax types in enterprise apps?
`,
    code: `// Enable strict mode in tsconfig.json`
  }
];
