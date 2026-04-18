import "./style.css";

const input = document.getElementById("text_take");
const btn = document.getElementById("submit_text");
const textContainer = document.getElementById("text_container");

let text = [];
let draggedElements = [];
let isDragging = false;
let startX = 0;
let startY = 0;
let nextZIndex = 1;

btn.addEventListener("click", function () {
  text = [];
  for (let i = 0; i < input.value.length; i++) {
    if (input.value[i] === " ") continue;
    text.push(`<span class="letter">${input.value[i]}</span>`);
  }
  textContainer.innerHTML = text.join("");
  document.querySelectorAll(".letter").forEach((letter) => {
    letter.style.left = "";
    letter.style.top = "";
    letter.style.position = "";
    letter.style.zIndex = "";
    letter.classList.remove("positioned");
  });

  nextZIndex = 1;
});

textContainer.addEventListener("mousedown", function (e) {
  e.preventDefault();

  startX = e.clientX;
  startY = e.clientY;

  if (!e.target.classList.contains("letter")) {
    document.querySelectorAll(".letter.selected").forEach((el) => {
      el.classList.remove("selected");
    });
    draggedElements = [];
    isDragging = false;
    return;
  }

  if (e.ctrlKey) {
    e.target.classList.toggle("selected");
    if (e.target.classList.contains("selected")) {
      if (!draggedElements.includes(e.target)) {
        draggedElements.push(e.target);
      }
    } else {
      draggedElements = draggedElements.filter((el) => el !== e.target);
      if (draggedElements.length === 0) {
        isDragging = false;
        return;
      }
    }
  } else {
    if (e.target.classList.contains("selected")) {
      draggedElements = Array.from(textContainer.querySelectorAll(".letter.selected"));
    } else {
      document.querySelectorAll(".letter.selected").forEach((el) => {
        el.classList.remove("selected");
      });
      e.target.classList.add("selected");
      draggedElements = [e.target];
    }
  }

  const containerRect = textContainer.getBoundingClientRect();
  for (const letter of draggedElements) {
    const rect = letter.getBoundingClientRect();

    if (letter.style.left && letter.style.top) {
      letter.dataset.startLeft = letter.style.left;
      letter.dataset.startTop = letter.style.top;
    } else {
      letter.dataset.startLeft = rect.left - containerRect.left + "px";
      letter.dataset.startTop = rect.top - containerRect.top + "px";
    }

    letter.style.left = letter.dataset.startLeft;
    letter.style.top = letter.dataset.startTop;

    letter.classList.add("dragging");
  }

  isDragging = true;
});

document.addEventListener("mousemove", function (e) {
  if (!isDragging) return;

  const deltaX = e.clientX - startX;
  const deltaY = e.clientY - startY;

  for (const letter of draggedElements) {
    const startLeft = parseFloat(letter.dataset.startLeft);
    const startTop = parseFloat(letter.dataset.startTop);

    const newLeft = startLeft + deltaX;
    const newTop = startTop + deltaY;

    letter.style.left = newLeft + "px";
    letter.style.top = newTop + "px";
  }
});

document.addEventListener("mouseup", function () {
  for (const letter of draggedElements) {
    letter.classList.remove("dragging");
    letter.classList.add("positioned");
    letter.style.zIndex = nextZIndex++;
  }

  isDragging = false;
  draggedElements = [];
});
