let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let filter = "all";
let search = "";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const counter = document.getElementById("counter");
const empty = document.getElementById("empty-state");

function saveData() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask(text) {
    let task = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(task);
    saveData();
    showTasks();
}

function showTasks() {

    list.innerHTML = "";

    let pending = 0;
    let found = false;

    for (let i = 0; i < tasks.length; i++) {

        let task = tasks[i];

        if (filter == "pending" && task.completed)
            continue;

        if (filter == "completed" && !task.completed)
            continue;

        if (search != "" &&
            !task.text.toLowerCase().includes(search.toLowerCase()))
            continue;

        found = true;

        let li = document.createElement("li");
        li.className = "task";

        if (task.completed)
            li.classList.add("completed");

        let check = document.createElement("input");
        check.type = "checkbox";
        check.checked = task.completed;
        check.onchange = function () {
            toggleTask(task.id);
        };

        let span = document.createElement("span");
        span.innerText = task.text;

        let edit = document.createElement("button");
        edit.innerText = "Edit";
        edit.className = "edit";
        edit.onclick = function () {
            editTask(task.id);
        };

        let del = document.createElement("button");
        del.innerText = "Delete";
        del.className = "delete";
        del.onclick = function () {
            deleteTask(task.id);
        };

        let btns = document.createElement("div");
        btns.appendChild(edit);
        btns.appendChild(del);

        li.appendChild(check);
        li.appendChild(span);
        li.appendChild(btns);

        list.appendChild(li);

        if (!task.completed)
            pending++;
    }

    counter.innerText = pending + " Tasks Left";

    if (found)
        empty.style.display = "none";
    else
        empty.style.display = "block";
}

form.onsubmit = function (e) {

    e.preventDefault();

    let text = input.value.trim();

    if (text == "")
        return;

    addTask(text);

    input.value = "";
};

function toggleTask(id) {

    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].id == id) {
            tasks[i].completed = !tasks[i].completed;
            break;
        }
    }

    saveData();
    showTasks();
}

function deleteTask(id) {

    let newTasks = [];

    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].id != id) {
            newTasks.push(tasks[i]);
        }
    }

    tasks = newTasks;

    saveData();
    showTasks();
}

function editTask(id) {

    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].id == id) {

            let newText = prompt("Edit Task", tasks[i].text);

            if (newText != null) {

                newText = newText.trim();

                if (newText != "") {
                    tasks[i].text = newText;
                }
            }

            break;
        }
    }

    saveData();
    showTasks();
}
const searchInput = document.getElementById("search-input");
const filterBtns = document.querySelectorAll(".filter");
const clearBtn = document.getElementById("clear-completed");

searchInput.onkeyup = function () {

    search = this.value;
    showTasks();

};

for (let i = 0; i < filterBtns.length; i++) {

    filterBtns[i].onclick = function () {

        for (let j = 0; j < filterBtns.length; j++) {
            filterBtns[j].classList.remove("active");
        }

        this.classList.add("active");

        filter = this.dataset.filter;

        showTasks();

    };

}

clearBtn.onclick = function () {

    let newTasks = [];

    for (let i = 0; i < tasks.length; i++) {

        if (!tasks[i].completed) {
            newTasks.push(tasks[i]);
        }

    }

    tasks = newTasks;

    saveData();

    showTasks();

};

showTasks();