/* Exercice 5 : Carousel */
let index = 1;

function nextImage() {
  index++;
  document.getElementById("carousel").src =
    "https://picsum.photos/400/200?" + index;
}

function prevImage() {
  if (index > 1) index--;
  document.getElementById("carousel").src =
    "https://picsum.photos/400/200?" + index;
}

/* Exercice 6 : Menu */
function toggleMenu() {
  const menu = document.getElementById("menu");
  menu.style.display = menu.style.display === "block" ? "none" : "block";
}

/* Exercice 7 : Timer */
let seconds = 0;
setInterval(() => {
  seconds++;
  document.getElementById("timer").textContent = seconds;
}, 1000);

/* Exercice 8 : Souris */
const box = document.getElementById("hoverBox");
box.addEventListener("mouseover", () => {
  box.style.background = "green";
});
box.addEventListener("mouseout", () => {
  box.style.background = "#2563eb";
});

/* Exercice 9 : To-Do */
function addTask() {
  const input = document.getElementById("taskInput");
  if (input.value === "") return;

  const li = document.createElement("li");
  li.textContent = input.value;

  const doneBtn = document.createElement("button");
  doneBtn.textContent = "✔";
  doneBtn.onclick = () => li.classList.toggle("done");

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "✖";
  deleteBtn.onclick = () => li.remove();

  li.append(doneBtn, deleteBtn);
  document.getElementById("taskList").appendChild(li);
  input.value = "";
}
