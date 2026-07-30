### ⏱️ Fokus - Pomodoro Timer & Task Manager

A responsive, smart, and fully interactive Pomodoro timer and task manager designed to optimize productivity, featuring dynamic context switching, a custom CRUD system, decoupled cross-script communication, and a highly polished user experience.

### 🚀 About the Project

This project was developed based on the Front-End design templates, CSS layouts, and mockup database provided by **Alura**. However, instead of just implementing the baseline guided exercises, I took full ownership of the JavaScript engine to deeply understand client-side software architecture. I entirely refactored the application logic from scratch to implement advanced state management, clean code principles, and critical usability (UX) improvements on my own.

The goal is to provide a clean and immersive environment where users can seamlessly switch between Focus, Short Break, and Long Break modes, track their intervals with real-time feedback, and **fully manage their task execution pipeline through an integrated, state-driven To-Do list.**


### 🧠 What I Practiced & Improved

*   **Event Delegation & Memory Optimization:** Refactored the entire user interaction engine within the timer component. Instead of binding individual listeners to every single button, I implemented a single event listener on the parent container (`timerCard`). This leverages native **Event Bubbling** to intercept clicks via `event.target.closest()`, drastically reducing browser memory consumption and cleaning up global DOM selector variables.
*   **Architectural Decoupling with Dispatch Tables:** Replaced old conditional execution patterns (`switch/case` and `if/else`) with a clean, object-based **Dispatch Table** (`timerActions`). Clicks are dynamically routed by extracting the HTML5 `data-action` attribute string and firing the matched named function instantly, making the core event loop highly scalable.
*   **Centralized State Management (Single Source of Truth):** Designed a unified data dictionary (`contextConfigs`) that acts as the application's local database. It encapsulates factory configurations, active UI texts, and dynamic remaining times (`currentTime`) for every single mode. This removes loose global counters and allows functions like `handleReset` to update the active state deterministically in a single line.
*   **Decoupled Event-Driven Communication:** Built a bidirectional "broadcast" system using native custom events (`CustomEvent`). The timer and the task manager live in completely isolated scripts but communicate asynchronously, dispatching events to lock/unlock task selections and update status across scripts without tight coupling.
*   **Custom CRUD Architecture by Reference:** Designed a highly dynamic task management system that handles task creation, real-time editing via custom forms (replacing native prompt behaviors), and filtering. Utilized JavaScript object references as memory pointers (`selectedTask`, `activeTask`), allowing the app to mutate specific database objects natively before syncing with the storage layer.
*   **State Lifecycle Alignment:** Resolved complex edge cases by ensuring internal states flatten to factory defaults before the UI rendering engines drive visual updates, preventing race conditions or visual desynchronization when cycles hit zero.
*   **Semantic State Control:** Migrated custom visibility toggles to the native HTML5 `:disabled` button state combined with CSS3 pseudo-selectors, ensuring the application blocks impossible user actions (like editing a completed task or switching tasks during an active countdown) while maintaining semantic accessibility.
*   **Full REST API Integration & Async Engine:** Evolved the application from synchronous local storage (`localStorage`) to a completely asynchronous ecosystem by building a dedicated abstraction layer (`tasks-api.js`). Integrated `HTTP` communication methods (`GET`, `POST`, `PUT`, `DELETE`) to securely bridge the task lifecycle with a real database server.
*   **Parallel Request Performance:** Leveraged advanced asynchronous patterns using `Promise.all()` combined with native array iterators (`.filter()` and `.map()`) to process global pipeline flushes (such as clearing all tasks or wiping out completed ones). This triggers concurrent, non-blocking network requests, minimizing API latency and keeping the interface responsive.
*   **Data Synchronization & Layout Shifts Mitigation:** Implemented a robust data pooling strategy (`syncTasks()`) that queries the API for the absolute truth of data right after mutations occur. By abstracting environments and separating backend infrastructure out of the live reload client scope, I eradicated unexpected Layout Shifts and structural page flashes, achieving fluid interface rendering.

### ⚙️ Features

*   Dynamic environment switching (Focus, Short Break, and Long Break) with automatic background, text, and asset transitions.
*   Isolated multi-timer memory that keeps track of the remaining time across different tabs independently.
*   **Complete REST CRUD Task Manager:** A dedicated client-server architecture to asynchronously add, list, edit descriptions, delete individual records, purge all completed entries, or wipe out the entire task pipeline directly from the database server.
*   **Centralized Context Configs:** A data structure that dynamically tracks user progress per mode, ensuring paused intervals are retained safely even when flipping tabs.
*   **Smart Task Switching Guard:** Blocks the user from changing focus tasks if the timer is actively counting down. If the timer is paused mid-way, it opens a window confirmation dialog allowing a programmatic timer reset upon shifting focus.
*   Native button locking (`disabled`) with elegant CSS visual feedback (`cursor: not-allowed` and custom opacity) when a session finishes or a task is archived.
*   Integrated audio system handling background focus music and non-blocking sound effects for play, pause, reset, and cycle completion with automatic sound damping (volume control).

### 🛠️ Technologies

*   HTML5 (Custom Data Attributes, modern JavaScript ES Modules integration with `type="module"`)
*   CSS3 (Pseudo-selectors, attribute selectors, and modern layout structures)
*   JavaScript (ES6+ Template Strings, Async/Await, Fetch API, Try/Catch error wrapping, Event Delegation, Dispatch Tables, Custom Event API, Array Iterators, and native Web Audio API)

### 💻 How to Run Locally

This project follows modern production patterns by strictly splitting the Front-End application from the database server layer. The mock database server was entirely provided by Alura to simulate a REST API environment. To run this project locally, you will need to launch both environments:

1. **Set Up the Alura Back-End REST API:**
   * Clone the dedicated database server repository: [fokus-mock-api](https://github.com/kamillamacedo/fokus-mock-api.git).
   * Open the repository directory in your terminal and run `npm install` to set up Node.js tree tools.
   * Start the mock JSON Server by running `npm start`. The server will boot up and listen on `http://localhost:4242/tasks`.

2. **Set Up the Front-End Application:**
   * Clone this Fokus project repository to your machine.
   * Open the project directory in your code editor.
   * Spin up a local static server extension (e.g., Live Server) to host the front-end layout.
   * Experience the unified, completely asynchronous client-server task ecosystem!


### 📌 Why This Project Matters to Me

This project represents a huge milestone in my autonomy as a developer. By questioning original implementation patterns—moving from standard event structures to an advanced event delegation architecture, designing a centralized state engine, managing bidirectional communication channels, and successfully implementing full REST API client loops—I moved from a passive student to an active software designer. Mastering how data flows asynchronously through an application and designing strict structural validations proved to me that I can think, debug, and build like an engineer.

### 📈 Next Steps

I will continue to push beyond guided exercise baselines, treating every project as an opportunity to implement clean code, strict state synchronization, and elite-level user experiences.

Feel free to check the code and share any feedback!
