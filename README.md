# Campus Event Manager

**Web Technologies – Practical Examination 2026/2027 · Riga Nordic University**

| | |
|---|---|
| Student name | Aykhan Dadashov |
| Assigned set | A – Campus Event Manager |
| Examination date | 9 December 2026 (practice run) |
| GitHub repository | https://github.com/Ayxan1110/campus-event-manager |
| Live website | https://ayxan1110.github.io/campus-event-manager/ |

Campus Event Manager is a university event management website where students can explore events, register for activities, manage participant information and view event statistics. It is built only with **HTML5, CSS3 and JavaScript** (no frameworks, no backend).

## How to run

- **Online:** open the GitHub Pages link of this repository.
- **Locally:** download or clone the repository and open `index.html` in any modern browser. No installation or server is needed.

## Pages

| Page | File | Content |
|---|---|---|
| Home | `index.html` | Dashboard: statistics cards, featured event cards with images, categories, weekly schedule table |
| Profile | `profile.html` | Student information and technologies used |
| Tasks | `tasks.html` | Navigation with 30 clickable task links + all 30 task sections |
| Mini Project | `mini-project.html` | Creator Hub: title, description, key facts and screenshots of all 10 presentation slides |
| About | `about.html` | Features, how to use, technologies, project structure |

## Mini project – Creator Hub

**Creator Hub** finds the creators behind every brand, in one search. It is a page inside the Adsmom dashboard that lets a brand find Instagram creators and see which brands they already work with. You type a request in plain words, an AI turns it into filters, and the filters appear as tags you can see and remove. It covers the creator market of Latvia, Lithuania and Estonia.

- Presentation: https://claude.ai/artifact/3kwLyAPU1BqD7A3p6bwHtJ
- Screenshots of every slide: [`images/mini-project/`](images/mini-project) (also shown on `mini-project.html`)
- The project's source code belongs to the company, so only the presentation is included here.

## How to use the tasks

1. Open **Tasks** in the navigation bar.
2. Click a task button (1–30) – the page scrolls to that task and highlights it.
3. Each task shows its **number and description**, an **input area**, a **button** and a **result area**.
4. Most inputs are pre-filled with an example – press the button, or type your own values.
5. Invalid input shows a red error message explaining what to fix.
6. Tasks **9, 20 and 21** use browser popups (`prompt()`).

## Task list (Set A)

| # | Task | Main JavaScript used |
|---|---|---|
| 1 | Reverse an event title | `split("")`, `reverse()`, `join("")` |
| 2 | First, middle and last characters | `charAt()`, `length`, `Math.floor()` |
| 3 | Longest word in a description | `split(/\s+/)`, loop, `replace()` |
| 4 | Uppercase / lowercase (two buttons) | `toUpperCase()`, `toLowerCase()` |
| 5 | Keyword search + starting position | `indexOf()`, `substring()` |
| 6 | Word count, character count, spaces | `split()`, `length`, `trim()` |
| 7 | Array of five events shown as a list | array literal, `forEach()` |
| 8 | Second-last event | `array[array.length - 2]` |
| 9 | Three events via popup, show the final one | `prompt()`, `push()` |
| 10 | Position of an entered event | `map()`, `indexOf()` |
| 11 | Add a €5 fee to every price | `map()` |
| 12 | Sort fees lowest → highest | `sort((a, b) => a - b)` |
| 13 | Remove a cancelled event | `splice(index, 1)` |
| 14 | Insert an event at a position | `splice(index, 0, item)` |
| 15 | Fee calculator (+ − × ÷) | `switch`, `data-*` attributes |
| 16 | Total cost for N participants | `calculateTotalCost(fee, participants)` |
| 17 | 15% discount | `calculateDiscount(fee)` returns an object |
| 18 | Capacity reached? | `hasReachedCapacity(registered, capacity)` |
| 19 | Average fee from an array | `reduce()` |
| 20 | Popup: mobile number with exactly 10 digits | `prompt()`, regex `/^\d+$/` |
| 21 | Two popups: numbers → arithmetic, strings → concatenation | `isNaN()`, `Number()` |
| 22 | Participant ID contains only numbers | regex `/^\d+$/` |
| 23 | Basic email format check | `indexOf("@")`, regex |
| 24 | Registration form with Submit and Reset | `submit` / `reset` events, `preventDefault()` |
| 25 | Submitted participants in an HTML table | array of objects → table rows |
| 26 | Participant counter that updates | `participants.length` |
| 27 | Event object (name, date, location, seats) | object literal, `JSON.stringify()` |
| 28 | Event object shown as a styled card | dot notation, `toLocaleDateString()` |
| 29 | Countdown timer: Start, Pause, Reset | `setInterval()`, `clearInterval()` |
| 30 | Double-click changes card background | `dblclick` event, `style.backgroundColor` |

## Project structure

```
├── index.html        Home / dashboard
├── profile.html      Student profile
├── tasks.html        30 tasks + task navigation
├── mini-project.html Mini project overview (Creator Hub)
├── about.html        About the application
├── css/style.css     All styles (variables, layout, responsive, animations)
├── js/main.js        Shared: mobile menu, back-to-top button, footer year
├── js/tasks.js       Logic for all 30 tasks
├── js/mini-project.js  Slide viewer (lightbox) on the mini project page
├── images/           SVG illustrations (logo, hero, event images, avatar)
├── images/mini-project/  Screenshots of the 10 Creator Hub slides
├── screenshots/      Screenshots of every task and page
└── README.txt        Short plain-text version of this file
```

## Design and HTML/CSS features

- Semantic HTML5: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `figure`, `time`, `table` with `caption`/`thead`/`tbody`.
- Forms with `label`s, suitable input types (`email`, `tel`, `date`, `number`, `select`) and JavaScript validation with an error message under each field.
- CSS custom properties (colour variables), Flexbox and Grid layouts, box model spacing.
- Hover effects, CSS animations (fade-in, shake on error, counter bump, highlight of the opened task) and pure-CSS tooltips (`data-tooltip`).
- Responsive design: media queries at 960px, 720px and 420px; a hamburger menu on mobile.
- Accessibility: skip link, `alt` text on images, `aria-live` result areas, keyboard focus styles, reduced-motion support.

## Screenshots

All screenshots are in the [`screenshots/`](screenshots) folder:

- `page-home.png`, `page-profile.png`, `page-about.png`, `page-task-navigation.png`, `page-mini-project.png`
- `task-01.png` … `task-30.png` – one per task, showing a real result
- `task-24-validation.png` – form validation errors
- `mobile-home.png`, `mobile-menu.png`, `mobile-tasks.png`, `mobile-mini-project.png` – mobile layout

| Home | Task navigation |
|---|---|
| ![Home page](screenshots/page-home.png) | ![Task navigation](screenshots/page-task-navigation.png) |

## Viva preparation – short answers

- **Why an array instead of separate variables?** One variable holds the whole list, so it can be looped over, sorted, searched, and changed with methods like `map()`, `sort()` and `splice()`.
- **`==` vs `===`?** `==` converts types before comparing (`"5" == 5` is `true`); `===` also compares the type (`"5" === 5` is `false`). This project uses `===`.
- **How does `map()` work here?** In Task 11 it calls a function for every price and returns a **new** array with `price + 5`; the original array is unchanged.
- **What happens with invalid data?** Each task checks its input first; if it is invalid, `showError()` shows a red message and the function stops with `return`.
- **How does the event listener work?** `element.addEventListener("click", function () { ... })` registers a function that the browser runs every time that event happens on the element.
- **How does `setInterval()` work?** In Task 29 it runs a function every 1000 ms that subtracts one second; `clearInterval(timerId)` stops it (Pause, Reset, or when it reaches 0).
- **How are object properties accessed?** With dot notation (`campusEvent.location`) or brackets (`campusEvent["location"]`).
- **HTML vs CSS vs JavaScript?** HTML is the structure/content, CSS is the presentation (colours, layout), JavaScript is the behaviour (reacting to the user, calculating, changing the page).
