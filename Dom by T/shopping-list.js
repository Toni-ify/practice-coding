const listItems = ["Apple", "Orange juice", "Oreos", "Pears", "Milk"];

const listElement = document.querySelector(".js-list");

function renderListItems() {
  let listItemsHTML = "";
  listItems.forEach((listItem) => {
    const html = ` <li class="list-item">
            ${listItem}<button class="js-remove-item remove-item">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </li>`;

    listItemsHTML += html;
  });

  listElement.innerHTML = listItemsHTML;

  const removeItemButton = document.querySelectorAll(".js-remove-item");

  removeItemButton.forEach((removeItemHtml, index) => {
    removeItemHtml.addEventListener("click", () => {
      listItems.splice(index, 1);

      renderListItems();
    });
  });
}

renderListItems();

const addButtonElement = document.querySelector(".js-add-item-button");

const enterInputElement = document.querySelector(".js-enter-item-input");

function addItem() {
  const name = enterInputElement.value;

  listItems.push(name);
  renderListItems();
  enterInputElement.value = "";
}

addButtonElement.addEventListener("click", () => {
  addItem();
});

enterInputElement.addEventListener("keyup", (event) => {
  if (event.key === "Enter") {
    addItem();
  }
  console.log(enterInputElement.value);
});

const clearButtonElement = document.querySelector(".js-clear-button");

clearButtonElement.addEventListener("click", () => {
  listElement.innerHTML = "";
});
console.log(clearButtonElement);
