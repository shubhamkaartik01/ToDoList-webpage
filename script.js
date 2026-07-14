
const tasksInput = document.querySelector("#inputBox");
const addTasks = document.querySelector("#addTasks");
const tasksContainer = document.querySelector("#tasksContainer");

const message = document.querySelector("#message");


let tasksArray = JSON.parse(localStorage.getItem("tasks")) || [];
let editId = null;

addTasks.addEventListener("click", () => {

  const taskText = tasksInput.value;

  if (taskText === "") return;

  if (editId !== null) {

    tasksArray = tasksArray.map((task) => {
      if (task.id === editId) {
        return {
          ...task,
          text: taskText,
        };
      }
      return task;
    });

    editId = null;
    addTasks.innerText = "+";
  } else {

    const taskObj = {
      id: Date.now(),
      text: taskText,
      completed: false,
    };

    tasksArray.push(taskObj);

      message.classList.add("show");

  setTimeout(() => {
    message.classList.remove("show");
  }, 800);
  }

  saveTasks();
  showTasks();
  tasksInput.value = "";
});


function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasksArray));
}

function showTasks() {
  tasksContainer.innerHTML = "";

  tasksArray.forEach((task) => {
    const tasksDiv = document.createElement("div");
    tasksDiv.classList.add("tasks");

    tasksDiv.innerHTML = `
        <p>${task.text}</p>
        <div class="update_delete_container">
            <button class="update" onclick = "editTask(${task.id})">
              <i class="ri-edit-2-fill"></i>
            </button>
            <button class ="delete" onclick="deleteTask(${task.id})">
                 <i class="ri-delete-bin-6-fill"></i>
            </button>
        `;
    tasksContainer.append(tasksDiv);
  });

  tasksInput.value = "";
}

showTasks();

function deleteTask(id) {
  tasksArray = tasksArray.filter((task) => task.id !== id);

  saveTasks(); 
  showTasks(); 
}

function editTask(id) {
  const taskToEdit = tasksArray.find((task) => task.id === id);

  tasksInput.value = taskToEdit.text;

  editId = id;

}
