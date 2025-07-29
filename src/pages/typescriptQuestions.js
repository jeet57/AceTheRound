export const typescriptQuestions = [
  {
    qID: 1,
    question:
      "How is TypeScript beneficial in a large-scale React application?",
    answer: `Detect errors early, robust refactorability, better IDE intelligence. Essential for SPAs in large teams.
    1. Type Safety
   Catch bugs early: TypeScript checks types at compile-time, helping catch errors (e.g. passing the wrong props) before the code runs.
   Safer refactoring: Changes to components or shared interfaces are easier to propagate and validate across the codebase.
   
   💡 2. Improved Developer Experience
   Autocompletion & IntelliSense: IDEs like VS Code offer powerful autocompletion, which increases productivity and reduces the learning curve on unfamiliar code.
   Better documentation: Types serve as a form of live documentation for components, functions, and APIs.
   
   🧩 3. Clear Component Contracts
   Typed props and state: You can define exactly what a component expects (Props) and maintains (State), reducing bugs due to incorrect data shapes.
   Strict context APIs and hooks: Enforcing types in context values, reducers, and custom hooks avoids common runtime issues.
   
   🔄 4. Easier Refactoring
   In large codebases, refactoring is common and risky. TypeScript allows you to:
   Rename components or props confidently.
   Change data structures with immediate feedback on breakages.
   
   🧱 5. Scalability
   Shared types: Types/interfaces can be reused across components, services, and even across client-server boundaries (e.g., via shared API contracts).
   Modular code organization: Helps enforce structure and boundaries between modules or features.
   
   🧪 6. Improved Testing Confidence
   Type safety reduces the need for certain tests and improves the confidence that your code behaves correctly (e.g., you won’t accidentally call a function with the wrong arguments).
   
   `,
    code: `type UserCardProps = {
      name: string;
      age: number;
      isAdmin?: boolean;
    };
    
    const UserCard: React.FC<UserCardProps> = ({ name, age, isAdmin }) => (
      <div>
        <h2>{name} ({age})</h2>
        {isAdmin && <span>Admin</span>}
      </div>
    );
    Without TypeScript, incorrect usages of UserCard wouldn’t be caught until runtime (if at all). With TypeScript, these errors are surfaced in your IDE or build.`,
  },
  {
    qID: 2,
    question:
      "Explain the difference between interface and type in TypeScript.",
    answer: `In TypeScript, both interface and type can be used to define the shape of objects, but they have some differences in capabilities and usage.
    interface - 
                Primarily used to define object shapes.
                Designed for object-oriented programming patterns (e.g., class contracts)
                
                type - 
        More general-purpose. Can define not just object shapes but also:
        
        Redefining a type with the same name causes a duplicate identifier error.

✅ Both support composition, but interface uses extends, while type uses &.

🏁 Rule of Thumb
Use interface for public object structures, especially when working with classes or needing declaration merging.
Use type for everything else, especially when working with unions, primitives, or utility types.`,
    code: `  interface User {
      name: string;
      age: number;
    }
Extends other interfaces
  interface Person {
    name: string;
  }
  interface Employee extends Person {
    employeeId: number;
  }
You can define an interface multiple times and they will merge.
interface Box {
  height: number;
}
interface Box {
  width: number;
}
// Box is now { height: number; width: number }

type User = {
  name: string;
  age: number;
};

type ID = string | number;
Uses intersections (&)
type Person = {
  name: string;
};
type Employee = Person & {
  employeeId: number;
};`,
  },
  {
    qID: 3,
    question:
      "How do you handle optional props, default values, and union types?",
    answer: `Optional props are properties that may or may not be provided. You mark them with ?:
    Union types allow a prop to accept one of several values:
    You can provide default values using:Default values with destructuring`,
    code: `type ButtonProps = {
      label: string;
      onClick?: () => void;
      disabled?: boolean;
      variant?: "primary" | "secondary";
    };
    
    const Button = ({
      label,
      onClick,
      disabled = false,
      variant = "primary"
    }: ButtonProps) => {
      const style = {
        backgroundColor: variant === "primary" ? "blue" : "gray",
        opacity: disabled ? 0.5 : 1
      };
    
      return (
        <button onClick={onClick} disabled={disabled} style={style}>
          {label}
        </button>
      );
    };`,
  },
  {
    qID: 4,
    question: "What is the difference between unknown and any?",
    answer: ``,
    code: `| Feature               | 'any'                              | 'unknown'                         |
    | --------------------- | ---------------------------------- | --------------------------------- |
    | Type safety           | ❌ Unsafe (turns off type checking) | ✅ Safe (forces type checking)     |
    | Assign to other types | ✅ Can be assigned to anything      | ❌ Can’t be directly assigned      |
    | Use in operations     | ✅ Can use immediately              | ❌ Must narrow or type-check first |
    | Purpose               | Escape hatch / legacy interop      | Safer alternative to 'any'        |
    
    Always prefer unknown over any unless you have a specific reason to disable type checking.`,
  },
  {
    qID: 5,
    question: "",
    answer: ``,
    code: ``,
  },
];
