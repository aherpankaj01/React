---

# 🌟 React JS –  Notes

## 📌 Introduction

* React is a **JavaScript library** used to build **Single Page Applications (SPA)**.
* Developed by **Jordan Walke** (2011, **Facebook**).
* Used by **Instagram** (2012).
* Open sourced in 2013.

---

## ⚡ Key Features

- **Component-Based** → UI divided into reusable parts
- **Declarative** → Describe UI, React updates it
- **Virtual DOM** → Faster updates

---

## 📄 SPA vs MPA

### 🔹 Single Page Application (SPA)

- Loads one HTML page once
- Updates content dynamically

Examples:

- **Instagram**, **Facebook**

### 🔹 Multi Page Application (MPA)

- Loads new page from server every time

Examples:

- **Amazon**, **Wikipedia**

---

## ⚙️ Installation

### 1️⃣ Vite (Recommended)

```bash
npm create vite@latest
npm install
npm run dev
```

### 2️⃣ NPX (CRA)

```bash
npx create-react-app project_name
cd project_name
npm install
npm start
```

---

## 📦 npm vs npx

- **npm** → installs packages, manages dependencies, runs scripts
- **npx** → runs packages without global install

---

## 📁 Project Structure

```
node_modules/ → dependencies
public/ → static files
src/ → main code (components)
assets/ → images/icons
.gitignore → ignore files for git
eslint.config.js → coding rules
index.html → root HTML (div#root)
package.json → project info + dependencies
package-lock.json → dependency versions
README.md → documentation
vite.config.js → vite config
```

---

## 🌐 Virtual DOM

- Lightweight copy of real DOM (stored in memory)
- React updates Virtual DOM first → then real DOM
- Improves performance

---

## 🔄 Reconciliation

- React compares:
  - Old Virtual DOM
  - New Virtual DOM

- Updates only changed parts

---

## 🔍 Diffing Algorithm

- Finds differences between old & new Virtual DOM
- Ensures minimum updates

---

## 🔗 React DOM

- Connects React with browser DOM
- Uses:

```javascript
import ReactDOM from "react-dom/client";
ReactDOM.createRoot(document.getElementById("root"));
```

---

## 🔁 React Flow

1.  App starts
2.  Virtual DOM created
3.  Real DOM rendered
4.  On change:
    - New Virtual DOM created
    - Diffing happens
    - Reconciliation updates

5.  Only changed elements update in UI

               🧑‍💻 Developer Code
                       │
                       ▼
               React Components (JSX)
                       │
                       ▼
           🧠 Virtual DOM (in Memory)
                       │
           ┌───────────┴───────────┐
           │                       │
           ▼                       ▼

    Old Virtual DOM New Virtual DOM
    │ │
    └───────🔍 Diffing Algorithm───────┘
    │
    ▼
    🔄 Reconciliation
    │
    ▼
    📦 React DOM (react-dom package)
    │
    ▼
    🌍 Real DOM (Browser UI)

           🧠 OLD VIRTUAL DOM                  🧠 NEW VIRTUAL DOM
           ------------------                 ------------------
           <html>                             <html>
             <head>                             <head>
             </head>                            </head>

             <body>                             <body>
               <div>                               <div>
                 <section>                            <section>
                   <p>Hello</p>   ❌ changed →        <p>Hello World</p>
                 </section>

                 <img src="img1.png" /> ❌ →         <img src="img2.png" />
               </div>
             </body>
           </html>


                        🔍 DIFFING ALGORITHM
           ------------------------------------------------
           - <p> text changed
           - <img> src changed


                        🔄 RECONCILIATION
           ------------------------------------------------
           Only these parts will update in Real DOM:
           ✔ <p> content
           ✔ <img> attribute


                        🌍 REAL DOM UPDATE
           ------------------------------------------------
           Instead of reloading full page,
           only changed elements are updated




           OLD DOM TREE                    NEW DOM TREE

html html
└── body └── body
└── div └── div
├── section ├── section
│ └── p: "Hello" ❌ │ └── p: "Hello World" ✅
└── img: img1.png ❌ └── img: img2.png ✅

---

# 🌟 JSX (JavaScript XML) – Complete Notes

## 📌 What is JSX?

- **JSX (JavaScript XML)** is a **syntax extension for JavaScript** used in React.
- It allows you to **write HTML-like code inside JavaScript**.
- JSX makes UI code **more readable and easier to write**.

👉 Example:

```javascript
const element = <h1>Hello World</h1>;
```

---

## ⚡ Why JSX is Used

- Makes code **easy to understand**
- Combines **UI + Logic in one place**
- Improves **developer productivity**
- Helps React create **Virtual DOM efficiently**

---

## 🔄 How JSX Works (Behind the Scenes)

- JSX is **not directly understood by browsers**
- It is converted into JavaScript using **Babel**

👉 Example:

```javascript
// JSX
const element = <h1>Hello</h1>;

// Converted JS
const element = React.createElement("h1", null, "Hello");
```

---

## 📜 Rules of JSX

### 1️⃣ Single Parent Element (Mandatory)

- All elements must be wrapped inside **one parent element**

❌ Wrong:

```javascript
<h1>Hello</h1>
<p>World</p>
```

✅ Correct:

```javascript
<div>
  <h1>Hello</h1>
  <p>World</p>
</div>
```

---

### 2️⃣ Use `className` Instead of `class`

- `class` is a reserved keyword in JavaScript

❌ Wrong:

```javascript
<div class="box"></div>
```

✅ Correct:

```javascript
<div className="box"></div>
```

---

### 3️⃣ CamelCase for Attributes

- JSX follows **camelCase naming convention**

❌ Wrong:

```javascript
<button onclick="clickHandler()"></button>
```

✅ Correct:

```javascript
<button onClick={clickHandler}></button>
```

---

### 4️⃣ JavaScript Expressions in JSX (JSE)

- Use **curly braces `{}`** to write JavaScript inside JSX

👉 Example:

```javascript
const name = "John";

<h1>Hello {name}</h1>;
```

👉 You can use:

- Variables
- Functions
- Expressions

---

### 5️⃣ Self-Closing Tags

- All tags must be properly closed

❌ Wrong:

```javascript
<img>
```

✅ Correct:

```javascript
<img />
```

---

### 6️⃣ Inline Styling

- Written as JavaScript object

```javascript
<div style={{ color: "red", fontSize: "20px" }}>Text</div>
```

---

### 7️⃣ Comments in JSX

```javascript
{
  /* This is a comment */
}
```

---

## 🧠 JSX Example (Complete)

```javascript
function App() {
  const name = "React";

  return (
    <div className="container">
      <h1>Hello {name}</h1>
      <p>Welcome to JSX</p>
      <img src="logo.png" />
    </div>
  );
}
```

---

## 🎯 Key Points (Quick Revision)

- JSX = HTML inside JavaScript
- Must have **one parent element**
- Use **className** instead of class
- Use **camelCase** for attributes
- Use `{}` for JavaScript expressions
- Converted using **Babel**

---

## ⚡ One-Line Definition (Exam Ready)

👉 JSX is a syntax extension of JavaScript that allows writing HTML-like code inside JavaScript to create React elements.

---

---

# 🌟 React Components – Complete Notes

## 📌 What are Components?

- **Components** are the **building blocks of a React application**.
- They are **reusable pieces of code** used to create UI.

👉 Examples:

- Header Component
- Footer Component
- Home Component
- Navbar Component

📦 Instead of writing everything in one file, React allows you to **break UI into small, manageable parts**.

---

## ⚡ Key Features of Components

- **Reusable** → Write once, use multiple times
- **Independent** → Each component has its own logic
- **Composable** → Combine multiple components to build UI

---

## 🔢 Types of Components

### 1️⃣ Function Component

## 📌 Definition

- A **Function Component** is created using a **JavaScript function**.
- It returns **JSX (UI)**.

---

## 🧾 Syntax

```javascript id="3h3z9n"
function ComponentName() {
  return <h1>Hello World</h1>;
}
```

👉 Or using arrow function:

```javascript id="h7j3y0"
const ComponentName = () => {
  return <h1>Hello World</h1>;
};
```

---

## ⚡ Features of Function Components

- Simple and easy to write
- Lightweight
- Widely used in modern React

---

## 🧠 State in Function Components

- Earlier, function components were called **stateless components**
- Now, we can use **state** using **Hooks**

👉 Example using `useState`:

```javascript id="s7q5m2"
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>Click</button>
    </div>
  );
}
```

---

## 🔄 Lifecycle in Function Components

- Function components **do not have traditional lifecycle methods**
- Instead, we use **Hooks** like:
  - `useEffect()` → works like lifecycle methods

👉 Example:

```javascript id="nd9r2w"
import { useEffect } from "react";

useEffect(() => {
  console.log("Component Mounted");
}, []);
```

---

## 🎯 Key Points (Quick Revision)

- Components = reusable UI blocks
- Function components = created using JS functions
- Return JSX
- Use **Hooks** for:
  - State (`useState`)
  - Lifecycle (`useEffect`)

---

## ⚡ One-Line Definition (Exam Ready)

👉 Components are reusable building blocks of a React application used to create UI.

---

---

# 🌟 React Props + Props Drilling – One Page Notes

## 📌 Props (Properties)

- Props are used to **pass data from Parent → Child component**
- Props are **objects**
- Props are **read-only (immutable)**

👉 Simple:
➡️ Props = **Data passing mechanism in React**

---

## ⚡ Why Props?

- Make components **dynamic**
- Enable **reusability**
- Maintain **one-way data flow**

---

## 🔄 Props Flow

```
Parent Component  ➡️  Child Component
```

---

## 🧾 Example

### 👨‍👦 Parent

```javascript
import React, { useState } from "react";
import Child from "./Child";

const Parent = () => {
  const [data, setData] = useState(["html", "css", "javascript"]);

  const [mobile, setMobile] = useState({
    brand: "apple",
    ram: "8 gb",
    launch: 2025,
  });

  return (
    <>
      <h1>Parent</h1>

      <Child product={{ mobile, data }}>
        <h1>Hello child</h1>
      </Child>
    </>
  );
};

export default Parent;
```

---

### 👶 Child

```javascript
import React from "react";

const Child = (props) => {
  return (
    <div>
      <h3>Child</h3>

      {/* children */}
      {props.children}

      {/* array */}
      {props.product.data.map((ele, index) => (
        <li key={index}>{ele}</li>
      ))}

      {/* object */}
      <>
        <li>{props.product.mobile.brand}</li>
        <li>{props.product.mobile.ram}</li>
        <li>{props.product.mobile.launch}</li>
      </>
    </div>
  );
};

export default Child;
```

---

## 🧠 Understanding

```javascript
product={{ mobile, data }}
```

👉 In child:

```
props = {
  product: {
    mobile: {...},
    data: [...]
  }
}
```

---

## 🔑 Special Prop → children

```javascript
<Child>
  <h1>Hello child</h1>
</Child>
```

👉 Access:

```javascript
props.children;
```

---

## ⚡ Rules of Props

- ✅ Props are **immutable**
- ✅ Props are **read-only**
- ✅ One-way flow (**Parent → Child**)
- ✅ Used in **function & class components**

---

## 🎯 Quick Revision

- Props = data passing
- Props = object
- Cannot modify props
- `props.children` → nested content

---

## ⚡ One-Line Definition

👉 Props are read-only objects used to pass data from parent to child components.

---

# 🌟 Props Drilling

## 📌 Definition

- Passing props through **multiple nested components**

---

## 🔄 Flow

```
Parent ➡️ Child1 ➡️ Child2 ➡️ Child3
```

👉 Even if only **Child3 needs data**

---

## ⚠️ Problem

- Code becomes **complex**
- Hard to maintain
- Unnecessary passing

---

## ❌ Structure

```
Parent
 └── Child1
      └── Child2
           └── Child3 (needs data)
```

---

## ✅ Solutions

- **Context API**
- **HOC (Higher Order Components)**
- **Redux / Redux Toolkit**

---

## 🎯 Quick Revision

- Props drilling = deep passing
- Not scalable
- Use Context / Redux to avoid

---

## ⚡ One-Line Definition

👉 Props drilling is passing data through multiple nested components even when intermediate components don’t need it.

---



---
