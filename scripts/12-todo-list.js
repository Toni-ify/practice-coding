const todoList = [
  { name: "make dinner", date: "2025-03-24" },
  { name: "wash dishes", date: "2025-03-25" },
];

const addButtonElement = document.querySelector(".js-todo-add-button");

addButtonElement.addEventListener("click", () => {
  addTodo();
});

function addTodo() {
  const nameInputElement = document.querySelector(".js-todo-name-input");
  const dateInputElement = document.querySelector(".js-todo-date-input");

  let name = nameInputElement.value;
  let date = dateInputElement.value;

  const todo = {
    date,
    name,
  };

  todoList.push(todo);

  nameInputElement.value = "";
  dateInputElement.value = "";

  renderTodoList();
}

function renderTodoList() {
  let html = "";
  const todoListElement = document.querySelector(".js-todo-list");

  todoList.forEach((value) => {
    if ((!value.name && !value.date) === false) {
      html += `
          <div class="todo-input">${value.name}</div>
          <div class="todo-input">${value.date}</div>
          <button  class="js-todo-delete-button todo-button todo-delete-button todo-input">Delete</button>`;
    }
    todoListElement.innerHTML = html;

    const deleteButtonElement = document.querySelectorAll(
      ".js-todo-delete-button"
    );
    deleteButtonElement.forEach((deleteButton, index) => {
      deleteButton.addEventListener("click", () => {
        todoList.splice(index, 1);
        renderTodoList();
      });
    });
  });
}
