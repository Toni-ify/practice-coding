// // querySelectorAll()
// // Returns a NodeList

// const listItems = document.querySelectorAll('.item');

// // Access elements by index
// console.log(listItems[1].innerText);

// // Setting a color for specific element
// listItems[1].style.color = 'red';

// // We can use forEach() on a NodeList
// listItems.forEach((item, index) => {
//   item.style.color = 'red';

//   if (index === 1) {
//     item.remove();
//   }

//   if (index === 0) {
//     item.innerHTML = ` Oranges
//     <button class="remove-item btn-link text-red">
//       <i class="fa-solid fa-xmark"></i>
//     </button>`;
//   }
// });

// // getElementsByClassName()
// // Returns an HTMLCollection

// const listItems2 = document.getElementsByClassName('item');

// console.log(listItems2[2].innerText);

// const listItemsArray = Array.from(listItems2);

// listItemsArray.forEach((item) => {
//   console.log(item.innerText);
// });

// // getElementsByTagName()

// const listItems3 = document.getElementsByTagName('li');
// console.log(listItems3[0].innerText);



/* The code above 👆 is not mine */
/*----------------------------------------------------*/
/* My code below 👇 is mine */


/*Fast way but not recommended to add a list of item to the DOM using function*/
const creatListItem = (item) =>{
  // const li = `<li>${item}</li>`;
  const li = document.createElement('li');
  li.innerHTML = `${item} <button class="remove-item btn-link text-red">
  <i class="fa-solid fa-xmark"></i>
</button>`
  document.querySelector('ul').appendChild(li);
}


/*Better way to add a list item on the DOM using function*/
const createIcon = (classes) =>{
  const i = document.createElement('i');
  i.className = classes;
  return i;
}

const createButton = (classes) => {
  const button = document.createElement('button');
  button.className = classes;
  const i = createIcon("fa-solid fa-xmark");
  button.appendChild(i);
  return button;
}


const createItem = (item) =>{
  const li = document.createElement('li');
  li.className = "item"
  li.appendChild(document.createTextNode(item))
  const button = createButton("remove-item btn-link text-red");
  li.appendChild(button); 
  document.querySelector('.items').appendChild(li)
}

// createItem('Sardine');
// createItem('pepper');

// creatListItem('Blueberry');
// creatListItem('Pineaple');




/*Remove and replace element on the DOM*/
function replaceFirstItem(item){
  const firstItem = document.querySelector('li:first-child');
  const newItem = document.createElement('li');
  newItem.appendChild(document.createTextNode(item))
  firstItem.replaceWith(newItem)
}
// replaceFirstItem('Lettuce');

function replaceSecondItem(){
  const secondItem = document.querySelector('li:nth-child(2)');
  secondItem.outerHTML = '<li>Second Item</li>';
}
// replaceSecondItem();

function replaceAll(){
  const list = document.querySelectorAll('li');
  list.forEach((item, index)=>{
    if (index === 3){
    item.innerHTML = 'Item';
    } else{
      item.innerHTML = 'Not replaced';
    }
  })
}
// replaceAll();


/*Replace childElement using parentElement*/
function replaceChildHeading(){
  const header = document.querySelector('header');
  const h1 = document.querySelector('header h1');
  const h2 = document.createElement('h2');
  h2.id = "app-title";
  h2.innerText = 'Shopping List'
  header.replaceChild(h2, h1);

}
// replaceChildHeading()

/* Remove Element from the DOM*/

function removeClearButton(){
  const clearBtn = document.querySelector('#clear');
  clearBtn.remove();
}
// removeClearButton();

/*Remove a childElement using the parentElement*/
function removeFirstChild(){
  const parentUl = document.querySelector('.items');
  const childLi = document.querySelector('li:first-child');
  parentUl.removeChild(childLi);
}
// removeFirstChild();

function removeItem(itemNumber){
  const ul = document.querySelector('ul');
  const li = document.querySelector(`li:nth-child(${itemNumber})`);
  ul.removeChild(li)
}
// removeItem()


/*------------------------------------------------------------------*/
/*Adding Event Listener*/

// const clearBtn = document.querySelector('#clear');
// clearBtn.onclick = function (){
//   alert('Clear items')
// }

// addEventListener()
// clearBtn.addEventListener('click', function (){
//   alert('Clear items using ADEL');
// })

// clearBtn.addEventListener('click', function (){
//   console.log('Clear items using ADEL')
// })

// clearBtn.addEventListener('click', onClear)


/*create an addEventListener to clearAll button*/
const clearBtn = document.querySelector('#clear');

// Way 1
// clearBtn.addEventListener('click', ()=>{
//   const itemList = document.querySelector('ul');
//   itemList.innerHTML = '';
// })

// Way 2
// clearBtn.addEventListener('click', ()=>{
//   const itemList = document.querySelector('ul');
//   // const items = itemList.querySelectorAll('li');
//   // items.forEach((item, index)=>{
//   //   item.remove()
//   // })
//   while (itemList.firstChild){
//     itemList.removeChild(itemList.firstChild)
//   }
// })

const logo = document.querySelector('img');
const onClick = ()=>{
  console.log('This is a logo')
}

const onDoubleClick = ()=>{
  if (document.body.style.backgroundColor !== 'purple'){
    document.body.style.backgroundColor = 'purple';
    document.body.style.color = 'white';
  } else{
    document.body.style.backgroundColor = 'white';
  }
}

const onRightClick = ()=>{
  console.log('Right Click Event');
}

const onMouseDown = ()=>{
  console.log('MouseDown Event');
}

const onMouseUp = ()=>{
  console.log('MouseUp Event');
}

const onMouseWheel = ()=>{
  console.log('Wheel Event');
}

const onMouseOver = ()=>{
  console.log('MouseOver Event');
}

const onMouseOut = ()=>{
  console.log('MouseOut Event');
}

const onDragStart = ()=>{
  console.log('DragStart Event');
}

const onDrag = ()=>{
  console.log('Drag Event');
}
const onDragEnd = ()=>{
  console.log('DragEnd Event');
}

// Add Event
// logo.addEventListener('click', onClick);
// logo.addEventListener('dblclick', onDoubleClick);
// logo.addEventListener('contextmenu', onRightClick);
// logo.addEventListener('mousedown', onMouseDown);
// logo.addEventListener('mouseup', onMouseUp);
// logo.addEventListener('wheel', onMouseWheel);
// logo.addEventListener('mouseover', onMouseOver);
// logo.addEventListener('mouseout', onMouseOut);
// logo.addEventListener('dragstart', onDragStart);
// logo.addEventListener('drag', onDrag);
// logo.addEventListener('dragend', onDragEnd);



/*Add Event on Keyboard*/

const itemInput = document.querySelector('#item-input');

const onKeyPress = () =>{
  console.log('Keypress Event');
}

const onKeyUp = () =>{
  console.log('Keyup Event');
}

const onKeyDown = () =>{
  console.log('Keydown Event');
}
// itemInput.addEventListener('keypress', onKeyPress);
// itemInput.addEventListener('keyup', onKeyUp);
itemInput.addEventListener('keydown', onKeyDown);