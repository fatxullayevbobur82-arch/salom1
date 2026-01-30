



const todoForm = document.getElementById("form");
const todoInput = document.getElementById("input");
const todoList = document.getElementById("list");

function renderTodo(e) {
    e.preventDefault();

    const inputValue = todoInput.value.trim();
    if (inputValue === "") {
        alert("iltimos ma'lumot kiriting");
        return;
    }

    const newList = document.createElement("li");
    newList.className =
        "bg-white p-3 rounded flex justify-between items-center shadow-md shadow-blue-500";

    newList.innerHTML = `
        <div class="flex items-center gap-2">
            <input type="checkbox">
            <h2 class="text">${inputValue}</h2>
        </div>
        <div class="flex gap-2">
            <button class="btn btn-warning edit">Edit</button>
            <button class="btn btn-error delete">delete</button>
        </div>
        `;


    const h2 = newList.querySelector(".text");
    const deleteBtn = newList.querySelector(".delete");
    const editBtn = newList.querySelector(".edit");

    const check = newList.querySelector("input[type='checkbox']");

    check.addEventListener("change", () => {
        if (check.checked) {
            h2.classList.add("line-through");
            h2.classList.add("opacity-50");
        } else {
            h2.classList.remove("line-through");
            h2.classList.remove("opacity-50");
        }
    });


    deleteBtn.addEventListener("click", () => {
        newList.remove();
    });

    editBtn.addEventListener("click", () => {
        const newText = prompt("Yangi matn kiriting", h2.textContent);
        if (newText !== null && newText.trim() !== "") {
            h2.textContent = newText.trim();
        }
    });

    todoList.append(newList);
    todoInput.value = "";
}

todoForm.addEventListener("submit", renderTodo);
