let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function addTask() {

    let task = document.getElementById("task").value;
    let date = document.getElementById("studyDate").value;

    if (task == "" || date == "") {
        alert("Please fill all fields");
        return;
    }

    tasks.push({
        task: task,
        date: date,
        completed: false
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));

    document.getElementById("task").value = "";
    document.getElementById("studyDate").value = "";

    displayTasks();
}

function displayTasks() {

    let list = document.getElementById("taskList");

    list.innerHTML = "";

    tasks.forEach((item, index) => {

        list.innerHTML += `

        <div class="card">

            <h3>${item.task}</h3>

            <p>Date : ${item.date}</p>

            <p>Status : ${item.completed ? "Completed ✅" : "Pending ⏳"}</p>

            <button onclick="completeTask(${index})">
                Complete
            </button>

            <button onclick="deleteTask(${index})">
                Delete
            </button>

        </div>

        <br>

        `;
    });

}

function completeTask(index) {

    tasks[index].completed = true;

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();

}

function deleteTask(index) {

    tasks.splice(index, 1);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();

}