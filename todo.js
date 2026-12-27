const input = document.querySelector('#task-input');

const addButton = document.querySelector('#add-button');

const list = document.querySelector("#task-list");

const counter = document.querySelector("#counter");

function updateCounter() {
    const count = list.querySelectorAll("li").length;

    counter.textContent = "Tasks: " + count;
}




function addTask() {
    const text = input.value.trim();
    console.log(text);

    if (text ==="") {
        input.focus();
        return;
    }

    const li = document.createElement('li');
    li.classList.add("task");

    const span = document.createElement("span");

    span.textContent = text;
    span.addEventListener('click', function() {
        li.classList.toggle("done");
    })

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "✕";
    deleteButton.classList.add("delete");

    li.append(span, deleteButton);
    list.append(li);
    input.value = "";
    updateCounter();

    deleteButton.addEventListener("click", function() {
        li.remove();
        updateCounter();
    }) 
}




addButton.addEventListener("click", addTask);