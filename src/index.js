const popup = document.querySelector(".popup");
const popup_add = document.querySelector(".notes__add");
const popup_cancel = document.querySelector(".popup__btn-cancel");
const popup_apply = document.querySelector(".popup__btn-apply");
const input = document.getElementById("add-note-input");
const form = document.getElementById("add-note-form");
const tasksList = document.querySelector(".notes");
const deleteAll = document.querySelector(".notes__delete");
const search = document.getElementById("filters__search");
const dropdown = document.querySelector(".filters__select");
const dropdownItems = document.querySelectorAll(".dropdown__item");
const selectTitle = document.querySelector(".filters__select-btn");

let tasks = [
  { id: 1, text: "задача 1", completed: false },
  { id: 2, text: "задача 2", completed: true },
];
let tasks_filter = "";
let tasks_search = "";

renderTasks(tasks);

//
//
//функции

function popupOpen() {
  popup.classList.add("open");
  input.focus();
}

function popupClose() {
  popup.classList.remove("open");
}

function addNewTask() {
  const newTask = {
    id: Date.now(),
    text: input.value,
    completed: false,
  };

  if (newTask.text !== "") {
    tasks.push(newTask);
  }

  console.log(tasks);
  filterTasks();
  popupClose();

  input.value = "";
}

function renderTasks(tasks) {
  if (tasks.length === 0) {
    tasksList.innerHTML = `
      <div class="empty">
        <img src="../assets/empty_list.svg" class="empty__img"/>
        <span class="empty__text">Empty...</span>
      </div>
      `;
    return;
  }

  tasksList.innerHTML = tasks
    .map((task) => {
      return `
        <li data-id="${task.id}" class="notes__item">
            <input type="checkbox" ${
              task.completed ? "checked" : ""
            } class="notes__checkbox"/>
            <span style="text-decoration: ${
              task.completed ? "line-through" : "none"
            }" class="notes__text">
              ${task.text}
            </span>
            <img src="../assets/trash_disable.svg" alt="delete-button" class="notes__delete-btn"/>
        </li>
        <img src="../assets/line.svg" class="notes__line" />
      `;
    })
    .join("");
}

function filterTasks() {
  let result = [...tasks];

  if (tasks_filter === "completed") {
    result = result.filter((task) => task.completed === true);
  } else if (tasks_filter === "incompleted") {
    result = result.filter((task) => task.completed === false);
  }

  if (tasks_search) {
    result = result.filter((task) =>
      task.text.toLowerCase().includes(tasks_search.toLowerCase())
    );
  }

  renderTasks(result);
}

//
//
//слушатели

search.addEventListener("input", () => {
  tasks_search = search.value.toLowerCase();
  filterTasks();
});

popup_add.addEventListener("click", popupOpen);

popup_cancel.addEventListener("click", popupClose);

popup_apply.addEventListener("click", () => {
  addNewTask();
  popupClose();
});

popup.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === "Escape") {
    popupClose();
  }
});

tasksList.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  const taskId = Number(li.dataset.id);
  const taskIndex = tasks.findIndex((task) => task.id === taskId);

  if (e.target.tagName === "SPAN" || e.target.tagName === "INPUT") {
    console.log("click");
    tasks[taskIndex].completed = !tasks[taskIndex].completed;
    filterTasks();
  }

  if (e.target.tagName === "IMG") {
    tasks = tasks.filter((task) => {
      return task.id !== taskId;
    });
    filterTasks();
  }
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  addNewTask();
});

deleteAll.addEventListener("click", () => {
  tasks = [];
  renderTasks(tasks);
});

dropdown.addEventListener("click", (e) => {
  e.stopPropagation();
  dropdown.classList.toggle("open");
});

dropdownItems.forEach((item) => {
  item.addEventListener("click", function (e) {
    e.stopPropagation();
    const text = this.textContent;
    tasks_filter = this.getAttribute("value");

    selectTitle.textContent = text;
    dropdown.classList.remove("open");

    filterTasks();
  });
});
