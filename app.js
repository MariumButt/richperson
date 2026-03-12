const draggable_list = document.getElementById("draggable-list");
const check = document.getElementById("check")


// const richestPeople =  [
//   "Elon Musk",
//   "Bernard Arnault",
//   "Jeff Bezos",
//   "Larry Ellison",
//   "Mark Zuckerberg",
//   "Bill Gates",
//   "Warren Buffett",
//   "Larry Page",
//   "Sergey Brin",
//   "Steve Ballmer"
// ];




const richestPeople = [
  {rank:1, name:"Elon Musk"},
  {rank:2, name:"Bernard Arnault"},
  {rank:3, name:"Jeff Bezos"},
  {rank:4, name:"Larry Ellison"},
  {rank:5, name:"Mark Zuckerberg"},
  {rank:6, name:"Bill Gates"},
  {rank:7, name:"Warren Buffett"},
  {rank:8, name:"Larry Page"},
  {rank:9, name:"Sergey Brin"},
  {rank:10, name:"Steve Ballmer"}
];






const listItems = [];
let dragStartIndex;
createList();

function createList(){
    [...richestPeople]
    .map( a=>({value:a, sort:Math.random()}))
    .sort((a,b)=>a.sort - b.sort)
    .map(a=>a.value)
    .forEach((person, index) => {
        // console.log(person);




        const listItem = document.createElement("li");
        // listItem.classList.add("right")

        listItem.setAttribute("data-index", index);
        listItem.innerHTML = `
        <span class="number">${person.rank}</span>
        <div class="draggable" draggable="true"> 
        <p class="person-name">${person.name}</p>
        </div>
        `;
        listItems.push(listItem);
        draggable_list.appendChild(listItem);

    });
    addEventListener()
}
  
check.addEventListener("click", shuffleNames);
check.addEventListener("click",checkOrder);

function shuffleNames(){
    draggable_list.innerHTML="";
    listItems.length=0;
    createList();
}


function checkOrder(){
    listItems.forEach((listItem, index) => {
        const personName = listItem
        .querySelector(".person-name").innerText.trim();
        if(personName === richestPeople[index].name){
            listItem.classList.add('right');
            listItem.classList.remove("wrong");
        }
        else{
            listItem.classList.add("wrong");
            listItem.classList.remove("right");
        }
    })
}


addEventListener();
function dragStart(){
        dragStartIndex = this.closest("li").getAttribute("data-index");
    }


function dragEnter(e){
// console.log
this.classList.add("over")

}


function dragLeave(){
    // console.log("Event" , dragleave)
    this.classList.remove ('over')

}


function dragOver(e){
    // console.log("")
    e.preventDefault();
    
}

function dragDrop(){
    // console.log("Event",)
    const dragEndIndex = +this.getAttribute("data-index")
    swapItems(dragStartIndex, dragEndIndex )
    this.classList.remove("over")
}





function swapItems(fromIndex, toIndex){
    // console.log(123);


    const itemOne = listItems[fromIndex].querySelector(".draggable");
    const itemTwo = listItems[toIndex].querySelector(".draggable");
    // console.log(itemOne, itemTwo);
    listItems[fromIndex].appendChild(itemTwo);
      listItems[toIndex].appendChild(itemOne);
}



 function addEventListener(){
    const draggables = document.querySelectorAll(".draggable")
    const dragListItems = document.querySelectorAll(".draggable-list li")


   draggables.forEach(draggable =>{
    draggable.addEventListener("dragstart", dragStart);
   });
   
   dragListItems.forEach(item =>{
    item.addEventListener("dragover", dragOver);
     item.addEventListener("drop", dragDrop);
      item.addEventListener("dragenter", dragEnter);
     item.addEventListener("dragleave", dragLeave);
    
    
   });
   
 }

 check.addEventListener("click", checkOrder);


 