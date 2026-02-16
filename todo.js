const todoitemsheading = document.querySelector(".todo-items-heading");
const titleError = document.getElementById("titleError");
const detailError = document.getElementById("detailError");
const dateError = document.getElementById("dateError");
let todoItemsContainer;
let todos;

function showError(input, errorSpan, message) {
    errorSpan.textContent = message;
    errorSpan.classList.remove("hidden");
    input.classList.add("error-border");
}

function clearError(input, errorSpan) {
    errorSpan.textContent = "";
    errorSpan.classList.add("hidden");
    input.classList.remove("error-border");
}

function titleValidator(titleInput, titleError) {
    const value = titleInput.value.trim();

    if (value === "") {
        showError(titleInput, titleError, "Tittle cannot be null");
        return false;
    }

    if (/[^a-zA-Z0-9 ]/.test(value)) {
        showError(titleInput, titleError, "Special characters are not allowed");
        return false;
    }

    if (value.length < 3 || value.length > 15) {
        showError(titleInput, titleError, "Tittle length should be between 3-10");
        return false;
    }

    clearError(titleInput, titleError);
    return true;
}

function detailValidator(detailInput, detailError) {
    const value = detailInput.value.trim();

    if (value === "") {
        showError(detailInput, detailError, "Detail cannot be null");
        return false;
    }

    if (value.length < 3 || value.length > 150) {
        showError(detailInput, detailError, "Tittle length should be between 3-10");
        return false;
    }

    clearError(detailInput, detailError);
    return true;
}

function dateValidator(dateInput, dateError, today) {

    if (!dateInput.value) {
        showError(dateInput, dateError, "Date cannot be empty");
        return false;
    }

    clearError(dateInput, dateError);
    return true;
}

function goToAddPage() {
    window.location.href = "todo-form.html";
}


function getTodos() {
    return JSON.parse(localStorage.getItem("todoList")) || [];
}


function saveTodos(todos) {
    localStorage.setItem("todoList", JSON.stringify(todos));
}

function changeHeading() {
    const todolist = getTodos();
    const count = todolist.length;
    if (count == 0) {
        todoitemsheading.textContent = "No Task Available"
    } else {
        todoitemsheading.textContent = "My Tasks"
    }
}

function createAndAppendTodo(todo) {
    const li = document.createElement("li");
    li.classList.add("todo-item-container");

    const container = document.createElement("div");
    container.classList.add("label-container");

    const textContainer = document.createElement("div");
    textContainer.classList.add("text-container");

    const topic = document.createElement("h4");
    topic.textContent = todo.topic;

    const detailContainer = document.createElement("div");
    detailContainer.classList.add("text-container", "hidden");


    const details = document.createElement("p");
    details.textContent = todo.details;

    const date = document.createElement("p");
    date.textContent = todo.date;

    const buttonContainer = document.createElement("div");
    buttonContainer.classList.add("btn-container");

    const viewContainer = document.createElement("button");
    viewContainer.classList.add("delete-btn");
    const viewIcon = document.createElement("img");
    viewIcon.src = "eye_17440565.png";
    viewIcon.alt = "view";
    viewIcon.classList.add("edit-icon");
    viewContainer.appendChild(viewIcon);

    viewContainer.onclick = () => {
        detailContainer.classList.toggle("view");
    };

    const editContainer = document.createElement("button");
    editContainer.classList.add("delete-btn");
    const editIcon = document.createElement("img");
    editIcon.src = "icons8-edit-48.png";
    editIcon.alt = "edit";
    editIcon.classList.add("edit-icon");
    editContainer.appendChild(editIcon);

    editIcon.onclick = () => {
        window.location.href = `todo-form.html?id=${todo.id}`;
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn")
    const deleteImg = document.createElement("img");
    deleteImg.src = "delete.png";
    deleteImg.alt = "delete";
    deleteImg.classList.add('delete-img');
    deleteBtn.appendChild(deleteImg);

    deleteBtn.onclick = () => {
        const isConfirmed = confirm("Are you sure to delete this Task?");
        if (!isConfirmed) {
            return;
        }

        const todos = getTodos().filter(t => t.id !== todo.id);
        saveTodos(todos);
        todoItemsContainer.removeChild(li);
        changeHeading();
    };

    buttonContainer.appendChild(viewContainer);
    buttonContainer.appendChild(editContainer);
    buttonContainer.appendChild(deleteBtn);

    detailContainer.appendChild(details);
    detailContainer.appendChild(date);

    textContainer.appendChild(topic);
    textContainer.appendChild(detailContainer);

    container.append(textContainer, buttonContainer);
    li.appendChild(container);
    todoItemsContainer.appendChild(li);
}

document.addEventListener("DOMContentLoaded", function () {

    todos = getTodos();
    todoItemsContainer = document.getElementById("todoItemsContainer");
    if (todoItemsContainer) {
        todos.forEach(createAndAppendTodo);
        changeHeading();
    }


    const todoForm = document.getElementById("todoForm");
    const titleInput = document.getElementById("titleInput");
    const detailInput = document.getElementById("detailsInput");
    const dateInput = document.getElementById("dateInput");
    const submitBtn = document.getElementById("submitBtn");
    const addTaskEle = document.getElementById("addTask");

    if (dateInput) {
        const today = new Date().toISOString().split("T")[0];
        dateInput.min = today;
    }

    titleInput.addEventListener("input", () =>
        titleValidator(titleInput, titleError)
    );

    detailInput.addEventListener("input", () =>
        detailValidator(detailInput, detailError)
    );

    dateInput.addEventListener("input", () =>
        dateValidator(dateInput, dateError, today)
    );

    const params = new URLSearchParams(window.location.search);
    const editId = params.get("id");


    if (editId) {
        submitBtn.textContent = "Update";
        addTaskEle.textContent = "Edit Task"

        const todo = todos.find(t => t.id == editId);

        titleInput.value = todo.topic;
        detailInput.value = todo.details;
        dateInput.value = todo.date;
    }

    todoForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const isTitleValid = titleValidator(titleInput, titleError);
        const isDetailValid = detailValidator(detailInput, detailError);
        const isDateValid = dateValidator(dateInput, dateError);

        if (!isTitleValid || !isDetailValid || !isDateValid) {
            return;
        }

        const topic = titleInput.value.trim();
        const details = detailInput.value.trim();
        const date = dateInput.value;

        if (editId) {
            const todo = todos.find(t => t.id == editId);
            todo.topic = topic;
            todo.details = details;
            todo.date = date;
        } else {
            todos.push({
                id: todos.length + 1,
                topic,
                details,
                date
            });
        }
        localStorage.setItem("todoList", JSON.stringify(todos));
        goHome();
    });
});


function goHome() {
    window.location.href = "todo.html";
}
