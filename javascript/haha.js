let todos = JSON.parse(localStorage.getItem("todos")) || [];

const newTask = document.getElementById("newTask");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const deleteAll = document.getElementById("deleteAll");
const clearDone = document.getElementById("clearDone");
const emptyMsg = document.getElementById("emptyMsg");
const counter = document.getElementById("counter");
const filterAll = document.getElementById("filterAll");
const filterDone = document.getElementById("filterDone");
const filterTodo = document.getElementById("filterTodo");
const modeBtn = document.getElementById("modeBtn");
const app = document.querySelector(".app");

let filter = "all";

// SIMPAN
function simpan() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// TAMPILKAN
function tampilkan() {
  todoList.innerHTML = "";

  let data = todos;
}
  if (filter === "done") data = todos.filter(t => t.done);
  if (filter === "todo") data = todos.filter(t => !t.done);

  if (todos.length === 0) {
    emptyMsg.style.display = "block";
  }
