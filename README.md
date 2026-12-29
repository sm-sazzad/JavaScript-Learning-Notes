<div align="center">

<img src="./images/light-js.svg" alt="JavaScript Logo" width="76" height="76" />

# JavaScript Learning Notes

**A clean, zero-build, Bengali-language interactive guide for revising JavaScript from fundamentals to advanced DOM, API integration, and interview preparation.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=000)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Zero Build](https://img.shields.io/badge/Build-Zero%20Dependencies-10B981?style=for-the-badge)](#getting-started)
[![Language](https://img.shields.io/badge/Notes-বাংলা%20%2B%20English-2563EB?style=for-the-badge)](#curriculum-overview)

</div>

---

## Highlights

| Metric | Count |
| :--- | ---: |
| Topic Categories | **16** |
| Core Concept Cards | **65** |
| Interactive Accordion Items | **70** *(52 practice tasks + 18 concept/exercise cards)* |
| JavaScript Code Examples | **135** |
| HTML Code Examples | **28** |
| External Runtime Dependencies | **0** *(works fully offline)* |

---

## Features

- **Beginner-to-Advanced Bengali Explanations** — Every topic pairs concise Bengali notes with clean code examples, expected outputs, and practical tips.
- **Offline Auto Syntax Highlighting** — Built-in zero-dependency tokenizers (`highlightJS` & `highlightHTML`) highlight JavaScript and HTML blocks automatically with consistent theme colors—even over `file://`.
- **Live Search & Filter** — Instant search across topic headings, Bengali prose, and code blocks with match counter, empty state, and automatic accordion expansion/restoration.
- **Sticky Sidebar TOC & Scroll Spy** — Category and sub-topic navigation powered by `IntersectionObserver`, featuring an ultra-thin auto-hiding custom scrollbar on desktop and a slide-over drawer via a crisp hamburger icon on mobile.
- **Premium Light / Dark Theme Switch** — Animated sun/moon SVG toggle switch that respects `prefers-color-scheme` and persists user preference in `localStorage`.
- **One-Click Copy Code** — Pinned Copy button on every code block (stays fixed during horizontal scrolling) with Clipboard API + local fallback and `Copied! ✓` feedback.
- **Expand / Collapse All Toolbars** — Bulk toggle buttons above every problem and practice group.
- **Floating Back-to-Top Button** — Smoothly scrolls back to the top after scrolling down.
- **Accessible & Responsive** — Single `<h1>` document hierarchy, ARIA labels/switch roles, keyboard shortcuts, and responsive layouts across desktop, tablet, and mobile.

---

## Curriculum Overview

| # | Category | Focus Areas |
| :---: | :--- | :--- |
| 1 | **Variables & Output Display** | `let`, `const`, `console.log()` |
| 2 | **Conditional Statements** | `if`, `else if`, `else` |
| 3 | **Loops** | `for`, `while`, `do...while` |
| 4 | **String & String Methods** | Concatenation, `includes`, `startsWith`/`endsWith`, `slice`, `split`/`join`, case, `trim`, reversing strings |
| 5 | **Array & Array Methods** | `push`/`pop`/`shift`/`unshift`, `indexOf`/`includes`/`isArray`, `splice`, numeric `sort`, reversing arrays |
| 6 | **Objects & Object Methods** | Accessing/modifying, `Object.keys`/`values`/`entries`, `delete`, `for...in` |
| 7 | **Functions** | Regular functions vs arrow functions |
| 8 | **Problem Solving Exercises** | 16 foundational problems (`A-01`–`A-09`, `B-01`–`B-07`) |
| 9 | **Modern JavaScript (ES6+)** | Default params, arrow implicit return, `seal`/`freeze`/optional chaining, spread/rest, destructuring, closures, callbacks, `map`/`forEach`/`filter`/`find`/`reduce` + **36 ES6 practice tasks** (4 groups) |
| 10 | **DOM Manipulation & Events (Basic → Advanced)** | 14 step-by-step cards covering DOM tree, selection, `textContent`/`innerText`/`innerHTML`, attributes/`dataset`, `classList`, traversing, `DocumentFragment`, events, forms, bubbling/capturing, delegation, scroll/position, debounce/throttle, `IntersectionObserver` & `MutationObserver` + **10 DOM practice tasks** (Basic → Advanced) |
| 11 | **Async JavaScript** | Timers, callbacks & callback hell, Promises, `async`/`await`, `try...catch`, `fetch()` basics |
| 12 | **Browser Storage** | `localStorage`, `sessionStorage`, `JSON.stringify()` / `JSON.parse()` |
| 13 | **Core Concepts & Interview Prep** | Scope (`var`/`let`/`const`), hoisting & TDZ, `this`, Event Loop (microtask vs macrotask), `==` vs `===`, truthy/falsy, shallow vs deep copy (`structuredClone`) |
| 14 | **API + DOM Integration** | Rendering API cards safely, loading/error/empty UI states, full CRUD (`GET`/`POST`/`PATCH`/`DELETE`), `Promise.all`/`allSettled`/`race`/`any`, `AbortController`, pagination & infinite scroll |
| 15 | **Advanced Browser & DOM APIs** | `URL`/`URLSearchParams`/History API, native `<dialog>` modal & toasts, file preview (`createObjectURL`) & Clipboard API, HTML5 Drag & Drop, `CustomEvent` |
| 16 | **Advanced JavaScript (OOP, Modules & Patterns)** | ES Modules (`import`/`export`), Classes & private `#fields`, `call`/`apply`/`bind`, `Map`/`Set`, recursion/memoization/currying, custom errors & XSS security basics |

---

## Keyboard Shortcuts

| Shortcut | Action |
| :---: | :--- |
| `/` or `Ctrl + K` / `Cmd + K` | Focus the search bar |
| `Escape` | Clear active search or close mobile sidebar drawer |

---

## Project Structure

```text
JavaScript-Learning-Notes/
├── images/
│   └── light-js.svg       # Project favicon & logo
├── index.html             # All structured learning notes, HTML/JS examples & practice tasks
├── style.css              # Light/dark theme tokens, layout, custom scrollbar & responsive styles
├── script.js              # Theme switch, auto highlighter, search, TOC, copy & UI controls
└── README.md              # Project documentation
```

---

## Getting Started

No installation, bundler, or build step is required.

1. **Clone the repository**
   ```bash
   git clone https://github.com/sm-sazzad/JavaScript-Learning-Notes.git
   cd JavaScript-Learning-Notes
   ```
2. **Open in your browser**
   - Double-click `index.html`, or
   - Serve it with **VS Code Live Server** *(recommended when practicing ES Modules or `fetch()` examples)*.

> **Tip:** Open browser DevTools (`F12` → Console) while reading to experiment with any snippet directly after clicking **Copy**.

---

## Typography & Fonts

Loads `Inter`, `Noto Sans Bengali`, and `Fira Code` from Google Fonts when online, and gracefully falls back to system fonts when offline.

---

## Author

Maintained by **[Sazzad Shawon](https://github.com/sm-sazzad)** as a living revision guide for core and modern JavaScript.

---

<div align="center">

If this guide helps with your JavaScript revision, consider giving the repo a ⭐!

</div>
