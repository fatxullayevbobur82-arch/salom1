
const todoForm = document.getElementById("form");
const todoInput = document.getElementById("input");
const todoList = document.getElementById("list");


function renderTodo(e) {
    e.preventDefault();

    const newList = document.createElement("li");
    const inputValue = todoInput.value.trim();

    newList.className = "mt-[15px] bg-white rounded p-[10px] flex justify-between items-center shadow-md shadow-blue-500";

    newList.innerHTML =
        `
    <div class="flex items-center gap-2">

    <input type="checkbox"/>
    <h2 class="text-black">${inputValue}</h2>
    
    </div>

    <div class="flex items-center gap-2">
    <button class="btn btn-warning">Edit</button>
    <button class="btn btn-error">Edit</button>
    </div>
    
    `

    todoList.append(newList)

    todoInput.value = "";

}

todoForm.addEventListener("submit" , renderTodo)