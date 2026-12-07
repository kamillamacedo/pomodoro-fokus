# ⏱️ Fokus — Pomodoro Timer & Task Manager

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![REST API](https://img.shields.io/badge/REST_API-087F8C?style=for-the-badge)
![JSON Server](https://img.shields.io/badge/JSON_Server-555555?style=for-the-badge&logo=json&logoColor=white)

Fokus is a productivity application developed as part of Alura's front-end development courses, using the original course-provided interface, visual assets, and mock REST API.

Throughout development, I used the guided exercises as a foundation to explore JavaScript architecture and user experience beyond the original course requirements.

My independent contributions focused on refactoring application logic, managing interactive states, extending communication between scripts, and designing solutions for different user interaction scenarios.

🔗 **[Explore the Live Project](https://pomodoro-fokus-six.vercel.app/)**

---

## 🌐 Live Demo & Project Versions

This repository contains two versions of Fokus:

| | Main | Demo |
|---|---|---|
| Branch | [`main`](https://github.com/kamillamacedo/pomodoro-fokus/tree/main) | [`demo`](https://github.com/kamillamacedo/pomodoro-fokus/tree/demo) |
| Data persistence | REST API | localStorage |
| Backend required | Yes | No |
| Availability | Local execution | Online via Vercel |

The live demo preserves the implementation developed before the REST API integration, allowing visitors to explore the application's core features without configuring a backend server.

The main branch contains the latest implementation, including REST API integration and subsequent task status and form interaction refinements.

Unless otherwise specified, the documentation below describes the main branch.

---

## 🚀 About the Project

Fokus combines a Pomodoro timer with an integrated task manager, allowing users to organize their activities and alternate between focused work sessions and breaks.

The application provides three productivity modes:

| Mode | Duration |
|---|---|
| Focus | 25 minutes |
| Short Break | 5 minutes |
| Long Break | 15 minutes |

Users can manage their task list, associate tasks with focus sessions, control background music, and track the completion of their activities within a responsive interface.

---

## 🎯 Purpose & Learning Goals

- Strengthen JavaScript fundamentals through practical application development.
- Explore state management and data-driven configuration patterns.
- Apply event delegation and object-based action handling.
- Develop communication between independent scripts using custom events.
- Translate user experience requirements into application logic.
- Practice CRUD operations and asynchronous REST API consumption.
- Develop problem-solving and refactoring skills through incremental development.

---

## ⚙️ Key Features

### ⏱️ Pomodoro Timer

- Three timer modes with independent remaining-time states.
- Start, pause, resume, and reset controls.
- Preservation of timer progress when switching between modes.
- Dynamic backgrounds, illustrations, and titles.
- Conditional reset button visibility.
- Visual and audio feedback throughout the timer lifecycle.

### 📋 Task Management

- Creation, editing, and individual deletion of tasks.
- Selection of an active task for a focus session.
- Automatic task completion when a focus session ends.
- Manual completion and reopening of tasks.
- Visual distinction between pending and completed tasks.
- Bulk deletion of completed tasks or the entire task list.
- Task persistence through a mock REST API.

### 🔄 Integrated Timer & Task Workflow

- State-based restrictions on task switching during active sessions.
- Confirmation dialogs when changing tasks after a session has started.
- Assignment of tasks to previously unassigned sessions.
- Programmatic timer resets when required by task selection.

### 🎵 Audio Controls

- Optional background music.
- Start and pause sound effects.
- Session completion alert.
- Automatic interruption of the completion alert.

---

## 🧠 Independent Contributions & Technical Architecture

My main contributions to Fokus involved extending the original application behavior and refactoring its JavaScript architecture to support additional interaction scenarios.

### 1. Independent Timer State Management

The original course implementation used a single countdown variable that was reassigned whenever the user selected a different mode.

I introduced independent remaining-time states for each mode, allowing users to switch between focus and break sessions without losing their progress.

During subsequent refactoring, I consolidated the individual timer variables into a centralized configuration object, `contextConfigs`, containing:

- Default duration.
- Current remaining time.
- Context-specific title content.

This approach reduced repetitive conditional logic and provided a shared structure for updating, restoring, and displaying timer states.

Only one countdown runs at a time, while each mode retains its own remaining time during the current application session.

### 2. Event Delegation & Dispatch Tables

I refactored the original individual event listeners into delegated event handlers for the timer controls, task list, and task management actions.

Using native event bubbling, `Element.closest()`, and custom `data-action` attributes, user interactions are mapped to their corresponding functions through object-based dispatch tables:

- `timerActions`
- `taskActions`
- `globalActions`

**Interaction flow:**

**`User Interaction` ➔ `Event Delegation` ➔ `data-action` ➔ `Dispatch Table` ➔ `Action Handler`**

This structure separates event detection from action execution and reduces the need for individual listeners on dynamically generated elements.

### 3. Bidirectional Event-Driven Communication

The course introduced custom events to mark a selected task as completed when a focus session ended.

I extended this initial implementation into a broader communication system, allowing the timer and task manager to exchange state updates and coordinate user interactions without directly importing each other's functions.

| Custom Event | Responsibility |
|---|---|
| `timerStart` | Notify the task manager when a countdown starts. |
| `timerStop` | Notify the task manager when a countdown stops. |
| `timerLessen` | Indicate that countdown progress has occurred. |
| `timerClean` | Reset timer-related interaction states. |
| `focusEnd` | Trigger completion of the associated task. |
| `requestTimerReset` | Request a timer reset from the task manager. |

This event-driven approach supports coordination between the two scripts while keeping their feature-specific logic separate.

### 4. State-Based Task Switching

One of my main UX considerations was how the application should behave when users change tasks during different stages of a focus session.

I implemented interaction rules based on whether a session has started, whether the timer is running, and whether a task is already associated with the session.

| User scenario | Application behavior |
|---|---|
| Session has not started | Allow task selection. |
| Countdown is active with an assigned task | Restrict task switching. |
| Countdown is paused after starting | Request confirmation before resetting the timer and changing tasks. |
| Session has started without an assigned task | Request confirmation before assigning a task to the existing session. |

These rules were implemented using timer state variables, native confirmation dialogs, and custom events.

### 5. Reusable Task Form & Lifecycle Management

The original task editing behavior relied on the native `window.prompt()` dialog.

I adapted the existing course-provided task form to support both task creation and editing, introducing additional interaction behaviors:

- Context-specific form labels.
- Prepopulation of existing task descriptions.
- Cancel and form reset functionality.
- Individual task deletion.
- Manual task completion and reopening.
- Dynamic rendering of updated task states.

The implementation uses JavaScript object references to manage selected and active tasks.

### 6. Timer Lifecycle & Interface Feedback

I introduced additional controls and visual feedback to support different timer states:

- A dedicated Reset action that restores the current mode's default duration.
- Conditional Reset button visibility based on countdown progress.
- Disabled Start button when the countdown reaches zero.
- Immediate countdown update when starting a session.
- Synchronized button labels, icons, and active context states.

I also replaced the original blocking session-completion alert with time-limited audio feedback, allowing users to continue interacting with the application.

### 7. Interactive States & Accessibility Considerations

Additional refinements included:

- Native `disabled` attributes and corresponding CSS states.
- Strikethrough styling for completed task descriptions.
- Reactivation of editing controls when tasks are reopened.
- Event propagation handling for nested task actions.
- Use of the native HTML `inert` attribute when clearing and hiding the task form.

These changes focused on connecting the visual behavior of the interface with the application's internal interaction states.

---

## 🔄 Data Persistence & REST API Integration

The project progressed through two approaches to task persistence as part of Alura's guided course activities.

### Browser-Based Persistence — localStorage

Available in the `demo` branch.

The initial version stores task data directly in the browser using the Web Storage API and JSON serialization.

This approach provides persistence across browser sessions without requiring a server and is used by the publicly available demonstration.

### Server-Based Persistence — Mock REST API

Available in the `main` branch.

The latest version consumes a mock REST API provided by Alura, replacing the previous browser-based storage implementation.

The `tasks-api.js` module separates HTTP communication from the task management logic.

**Application data flow:**

**`User Action` ➔ `Task Manager` ➔ `API Module` ➔ `Mock REST API` ➔ `JSON Database`**

The application retrieves updated task data through `syncTasks()` following mutation operations.

### HTTP Operations

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/tasks` | Retrieve tasks |
| POST | `/tasks` | Create a task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

### Technical Concepts Practiced

- Fetch API.
- Asynchronous JavaScript with `async/await`.
- Promise chaining with `.then()` and `.finally()`.
- Concurrent requests using `Promise.all()`.
- JSON serialization and parsing.
- JavaScript ES Modules.
- Data synchronization following CRUD operations.

The mock server and its database structure were provided by Alura and are available in a separate repository for local execution.

🔗 **[Fokus Mock API Repository](https://github.com/kamillamacedo/fokus-mock-api)**

---

## 📂 Project Structure

The following structure represents the main branch:

```text
pomodoro-fokus/
├── images/
├── sounds/
├── index.html
├── styles.css
├── script.js
├── script-crud.js
├── tasks-api.js
└── README.md
```

| File | Responsibility |
|---|---|
| `index.html` | Application structure and interface elements. |
| `styles.css` | Responsive layouts, context themes, and visual states. |
| `script.js` | Timer logic, context configuration, audio, and timer events. |
| `script-crud.js` | Task management, rendering, forms, and interaction rules. |
| `tasks-api.js` | HTTP request functions and API communication. |

The demo branch handles persistence directly within `script-crud.js` using localStorage and does not require the `tasks-api.js` module.

---

## 📈 Development Process

The project was developed incrementally throughout July 2026, combining guided coursework with independent implementations and refactoring.

- **July 2–8:** Timer implementation, independent context states, reset controls, and audio behavior.
- **July 9–17:** Task management, browser-based persistence, reusable forms, and extended communication between scripts.
- **July 22–28:** Architectural refactoring through event delegation, dispatch tables, and centralized timer configuration.
- **July 29:** Transition from localStorage to REST API consumption as part of the guided coursework.
- **July 30:** Manual task status management, visual feedback, and form interaction refinements.

In December 2026, the pre-API implementation was preserved in a dedicated demo branch and deployed to Vercel, providing an accessible online version without a backend dependency.

Git, feature branches, pull requests, and descriptive commit messages were used to document and organize the development process.

---

## 🛠️ Technologies Used

| Technology | Application |
|---|---|
| HTML5 | Application structure, custom data attributes, forms, and interactive states |
| CSS3 | Responsive layouts, attribute selectors, themes, and visual feedback |
| JavaScript (ES6+) | Application logic, state management, DOM manipulation, and events |
| Custom Event API | Communication between scripts |
| HTML Audio API | Background music and sound effects |
| Web Storage API | Browser-based persistence in the demo branch |
| Fetch API | HTTP requests in the main branch |
| REST API | Task persistence and CRUD operations in the main branch |
| JSON Server | Course-provided mock server |
| Git & GitHub | Version control and development workflow |
| Vercel | Online demo deployment and hosting |

---

## 💻 Getting Started

### Option 1 — Online Demo

The browser-based version is available online without any installation or configuration.

🔗 **[Launch Fokus](https://pomodoro-fokus-six.vercel.app/)**

Task data is stored locally in the visitor's browser using localStorage.

### Option 2 — Run the Demo Branch Locally

Clone the repository using the demo branch:

```bash
git clone -b demo https://github.com/kamillamacedo/pomodoro-fokus.git
cd pomodoro-fokus
```

Open the project in your code editor and serve `index.html` using a local static server, such as the Live Server extension for VS Code.

No backend server or npm dependencies are required.

### Option 3 — Run the REST API Version Locally

The main branch requires both the front-end application and the course-provided mock REST API to be running locally.

**Prerequisites:**

- Node.js
- npm
- A modern web browser
- A local static server, such as Live Server

#### 1. Set Up the Mock API

Clone the complementary repository:

```bash
git clone https://github.com/kamillamacedo/fokus-mock-api.git
cd fokus-mock-api
```

Install the dependencies:

```bash
npm install
```

Start the JSON Server:

```bash
npm start
```

The API will be available at:

`http://localhost:4242/tasks`

#### 2. Set Up the Front-End Application

In a separate terminal, clone the front-end repository:

```bash
git clone -b main https://github.com/kamillamacedo/pomodoro-fokus.git
cd pomodoro-fokus
```

Open the project in your code editor and serve `index.html` using a local static server.

Keep the mock API running while using the application to enable task management and persistence.

---

## 📌 Why This Project Matters

Fokus represents an important step in my development from implementing individual JavaScript functionalities to understanding how different parts of an application interact.

The project encouraged me to approach development from the user's perspective, consider different interaction scenarios, and translate those requirements into architectural decisions.

It also reinforced my interest in application logic and the process of revisiting existing implementations as my technical knowledge grows.

---

## 👩‍💻 Author & Credits

**Front-end development, independent extensions, and refactoring:** Kamilla Macedo.

**Course foundation:** Alura — original project concept, visual design, interface templates, assets, guided JavaScript exercises, and mock REST API.

- [Original Alura Project](https://github.com/alura-cursos/fokus-local-storage/tree/aula-5)
- [Fokus Mock API](https://github.com/kamillamacedo/fokus-mock-api)
- [GitHub Profile](https://github.com/kamillamacedo)

---

*Feel free to explore the project and its implementation!*