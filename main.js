const input = document.getElementById("input");
const listContainer = document.getElementById("listcontainer");

function addtask() {
    const text = input.value.trim();

    if (!text) {
        alert("You must write something!");
        return;
    }

    const li = document.createElement("li");
    // textContent instead of innerHTML so task text cannot inject markup.
    li.textContent = text;

    const span = document.createElement("span");
    span.textContent = "\u00d7";
    li.appendChild(span);

    listContainer.appendChild(li);
    input.value = "";
    input.focus();
}

listContainer.addEventListener("click", function (e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
    } else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
    }
});

// Allow adding a task with the Enter key.
input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        addtask();
    }
});
