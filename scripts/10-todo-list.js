const todoList = [];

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
  let todoListHtml = "";
  const todoListElement = document.querySelector(".js-todo-list");
  for (let i = 0; i < todoList.length; i++) {
    if ((!todoList[i].name && !todoList[i].date) === false) {
      todoListHtml += ` 
                      <div class="todo-input">${todoList[i].name}</div>
                      <div class="todo-input">${todoList[i].date}</div>
                      <button onclick=" todoList.splice(${i}, 1); renderTodoList();" class="todo-button todo-delete-button todo-input">Delete</button>`;
    }

    todoListElement.innerHTML = todoListHtml;
  }
}
