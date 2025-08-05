const billInputElement = document.querySelector(".js-bill-input");
const tipInputElement = document.querySelector(".js-tip-input");
const plusButtonElement = document.querySelector(".js-plus-button");
const minusButtonElement = document.querySelector(".js-minus-button");
const billElement = document.querySelector(".js-bill");
const personsElement = document.querySelector(".js-persons");

let person = 1;
function calculateBill(event) {
  const bill = Number(billInputElement.value);

  //   console.log(bill);

  const tip = Number(tipInputElement.value);
  personsElement.innerHTML = `${person}`;
  const persons = Number(personsElement.innerHTML);

  const tipPercent = (tip / 100) * bill;

  const totalBill = bill + tipPercent;

  const billPerPerson = totalBill / persons;
  billPerPerson;
  billElement.innerHTML = `$${billPerPerson}`;
}

function addPeople() {
  person++;
  calculateBill();
}

function removePeople() {
  if (person > 1) {
    person--;
    calculateBill();
  }
}
