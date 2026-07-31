// puts "Hello from Ruby"
// console.log("Hello from JavaScript!");

// /////////
// The basic: forEach + using a defined arrow function
// /////////
const students = ["Drew", "Ayaka", "Kylie", "Twinky"];
// students.each do |student|
students.forEach((student) => {
  // console.log(student);
});

// /////////
// Iterator
// /////////
// 1. create an ordered list and put them at the bottom of my HTML page
const otherStudents = ["Yusuke", "Molika", "Gifta", "Matt"];

// select where we're going to put the list
// create an ordered list
// iterate over otherStudents and create an li
// insert the list onto the page

// 1a. Building HTML with elements
const olElement = document.createElement("ol");
otherStudents.forEach((student) => {
  const liElement = document.createElement("li");
  liElement.innerText = student;
  olElement.insertAdjacentElement("beforeend", liElement);
});
document.body.insertAdjacentElement("beforeend", olElement);

// 1b. Building HTML with strings
let liElements = "";
otherStudents.forEach((student) => {
  liElements += `<li>${student}</li>`;
});
document.body.insertAdjacentHTML("beforeend", `<ol>${liElements}</ol>`);

// 2. Add a 🤓 to the beginning of each students name
// select the <li>s in the list
const devElements = document.querySelectorAll(".dev");

// /////////
// Data attributes -> .dataset
// a way to pass information from the HTML into the JS
// /////////
// display the role of each dev from the dataset in the <li>
devElements.forEach((devElement) => {
  devElement.innerText = `${devElement.innerText} - ${devElement.dataset.role} - ${devElement.dataset.batchNo}`;
});

// /////////
// Events - click, keydown, keyup, blur, focus, scroll, mouseenter, mouseleave
// /////////
// 1. Add the "selected" class when a photo is clicked
// select the images
// iterate over the images
// add an event for the image -> click
// when clikced, we add the class selected
const imageElements = document.querySelectorAll(".student-img");
imageElements.forEach((imageElement) => {
  imageElement.addEventListener("click", (event) => {
    console.log(event);
    console.log(event.currentTarget);
    // imageElement.classList.toggle("selected");
    event.currentTarget.classList.toggle("selected");
  });
});

// document.addEventListener("keyup", (event) => {
//   console.log(event.key);
//   console.log("pressed!");
// });

// 2. Add the message "I was clicked" inside of the button link
const btnElement = document.querySelector("#link");
btnElement.addEventListener("click", (event) => {
  // prevent the default behavior of my element
  event.preventDefault(); // won't continue with the link
  event.currentTarget.innerText = "I was clicked";
});

// 3. Code a button which selects/deselects all checkboxes of our form on click ✅
let isChecked = false;
const selectAllBtn = document.querySelector("#select-all");
const checkboxes = document.querySelectorAll(".form-check-input");
selectAllBtn.addEventListener("click", (event) => {
  checkboxes.forEach((checkbox) => {
    checkbox.checked = !isChecked;
  });
  isChecked = !isChecked;
});
