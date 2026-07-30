import { getTasks, createTask, updateTask, deleteTask } from "./tasks-api.js";

const tasksListCard = document.querySelector(".app__section-task-list");
const taskListButtonsCard = document.querySelector(
  ".app__section-task-header__ul",
);
const addTaskBtt = document.querySelector(".app__button--add-task");
const formAddTask = document.querySelector(".app__form-add-task");
const formTaskLabel = document.querySelector(".app__form-label");
const textareaTask = document.querySelector(".app__form-textarea");
const tasksListDisplay = document.querySelector(".app__section-task-list");
const taskDescriptionParagraph = document.querySelector(
  ".app__section-active-task-description",
);
const deleteTaskBtt = document.querySelector(
  ".app__form-footer__button--delete",
);
const cancelTaskBtt = document.querySelector(
  ".app__form-footer__button--cancel",
);

const taskActions = {
  select: selectTask,
  edit: editTask,
  complete: completeTask,
};

const globalActions = {
  "clear-all": clearAllTasks,
  "clear-completed": clearCompletedTasks,
};

let tasksList = [];

function syncTasks() {
  addTaskBtt.hidden = true;
  getTasks()
    .then((data) => {
      tasksList = data;
      renderTasksList();
    })
    .finally(() => (addTaskBtt.hidden = false));
}

let selectedTask = null;
let liSelectedTask = null;
let activeTask = null;
let isTimerRunning = false;
let isTimerLessed = false;

tasksListCard.addEventListener("click", (event) => {
  const targetTask = event.target.closest("[data-action]");
  if (targetTask === null) {
    return;
  }
  const action = targetTask.getAttribute("data-action");

  if (action === "edit" || action === "complete") {
    event.stopPropagation();
  }

  const selectedTaskElement = targetTask.closest(
    ".app__section-task-list-item",
  );
  if (selectedTaskElement === null) {
    return;
  }
  const taskIndex = selectedTaskElement.getAttribute("data-index");
  const taskData = tasksList[taskIndex];
  const execution = taskActions[action];
  if (execution) {
    execution(taskData, selectedTaskElement);
  }
});

addTaskBtt.addEventListener("click", () => {
  formAddTask.classList.toggle("hidden");
  formAddTask.inert = false;
  textareaTask.value = "";
  formTaskLabel.innerText = "Adding task:";
  selectedTask = null;
  
});

formAddTask.addEventListener("submit", async (event) => {
  event.preventDefault();

  const task = {
    description: textareaTask.value,
    completed: false,
  };
  if (selectedTask === null) {
    await createTask(task);
    syncTasks();
    clearForm();
  } else {
    selectedTask.description = textareaTask.value;
    await updateTask(selectedTask);
    syncTasks();
    clearForm();
  }
});

cancelTaskBtt.addEventListener("click", clearForm);

deleteTaskBtt.addEventListener("click", async () => {
  if (selectedTask !== null) {
    await deleteTask(selectedTask.id);
    syncTasks();
    clearForm();
  } else {
    return;
  }
});

function createTaskElement(task, index) {
  const li = document.createElement("li");
  li.classList.add("app__section-task-list-item");

  const svg = document.createElement("svg");
  svg.innerHTML = `
        <svg class="app__section-task-icon-status" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="12" fill="#FFF"></circle>
            <path d="M9 16.1719L19.5938 5.57812L21 6.98438L9 18.9844L3.42188 13.4062L4.82812 12L9 16.1719Z" fill="#01080E"></path>
        </svg>
    `;
  svg.dataset.action = "complete";

  const paragraph = document.createElement("p");
  paragraph.textContent = task.description;
  paragraph.classList.add("app__section-task-list-item-description");

  const button = document.createElement("button");
  button.classList.add("app_button-edit");

  const buttonImg = document.createElement("img");
  buttonImg.src = "./images/edit.png";

  button.append(buttonImg);
  button.dataset.action = "edit";

  li.append(svg);
  li.append(paragraph);
  li.append(button);
  li.dataset.action = "select";
  li.dataset.index = index;

  if (task.completed === true) {
    li.classList.remove("app__section-task-list-item-active");
    li.classList.add("app__section-task-list-item-complete");
    button.setAttribute("disabled", "disabled");
  } else {
    button.removeAttribute("disabled");
  }

  return li;
}

function selectTask(taskData, selectedTaskElement) {
  if (liSelectedTask !== null) {
    if (isTimerRunning === true) {
      return;
    }
    if (isTimerLessed === true) {
      let verificationChange = window.confirm(
        "You are changing tasks while the timer is running. Would you like to reset the timer and shift focus to another task?",
      );
      if (verificationChange === true) {
        const eventReset = new CustomEvent("requestTimerReset");
        document.dispatchEvent(eventReset);
      } else {
        return;
      }
    }
  } else {
    if (isTimerLessed === true) {
      let verificationAssign = window.confirm(
        "There is a timer currently running without a task. Would you like to assign this task to the ongoing session?",
      );
      if (verificationAssign === true) {
      } else {
        return;
      }
    }
  }

  const activeElement = document.querySelector(
    ".app__section-task-list-item-active",
  );

  if (activeElement === selectedTaskElement) {
    activeElement.classList.remove("app__section-task-list-item-active");
    taskDescriptionParagraph.textContent = "";
    liSelectedTask = null;
    activeTask = null;
    return;
  }

  if (activeElement) {
    activeElement.classList.remove("app__section-task-list-item-active");
  }
  taskDescriptionParagraph.textContent = taskData.description;
  liSelectedTask = selectedTaskElement;
  activeTask = taskData;
  selectedTaskElement.classList.add("app__section-task-list-item-active");
}

function renderTasksList() {
  tasksListDisplay.innerHTML = "";
  tasksList.forEach((task, index) => {
    const taskElement = createTaskElement(task, index);
    tasksListDisplay.append(taskElement);
  });
}

function editTask(taskData, selectedTaskElement) {
  selectTask(taskData, selectedTaskElement);
  formAddTask.inert = false;
  textareaTask.value = taskData.description;
  formAddTask.classList.remove("hidden");
  formTaskLabel.innerText = "Editing task:";
  selectedTask = taskData;
}

async function completeTask(taskData, selectedTaskElement) {
  taskData.completed = !taskData.completed;
  await updateTask(taskData);
  syncTasks();
  if(taskData === activeTask) {
    resetActiveTaskState();
  }
};

function clearForm() {
  textareaTask.value = "";
  selectedTask = null;
  formAddTask.classList.add("hidden");
  formAddTask.inert = true;
}

document.addEventListener("focusEnd", async () => {
  if (liSelectedTask) {
    activeTask.completed = true;
    await updateTask(activeTask);
    syncTasks();
    isTimerLessed = false;
  } else {
    return;
  }
});

taskListButtonsCard.addEventListener("click", (event) => {
  const targetBtt = event.target.closest("[data-action]");
  if (targetBtt === null) {
    return;
  }
  const action = targetBtt.getAttribute("data-action");

  const execution = globalActions[action];
  if (execution) {
    execution();
  }
});

async function clearCompletedTasks() {
  await Promise.all(
    tasksList.filter((t) => t.completed).map((t) => deleteTask(t.id)),
  );
  syncTasks();
  if (activeTask !== null && activeTask.completed === true) {
    resetActiveTaskState();
  }
}

async function clearAllTasks() {
  await Promise.all(tasksList.map((t) => deleteTask(t.id)));
  syncTasks();
  resetActiveTaskState();
}

function resetActiveTaskState() {
  taskDescriptionParagraph.textContent = "";
  liSelectedTask = null;
  activeTask = null;
}

document.addEventListener("timerStart", () => {
  isTimerRunning = true;
});

document.addEventListener("timerStop", () => {
  isTimerRunning = false;
});

document.addEventListener("timerLessen", () => {
  isTimerLessed = true;
});

document.addEventListener("timerClean", () => {
  isTimerRunning = false;
  isTimerLessed = false;
});

syncTasks();
