// 1. HTML madhle elements pakdne
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// 2. Button dablyavar kay honar
addBtn.addEventListener("click", function () {
    const taskText = taskInput.value.trim();

    // Jar box rikama asel tar alert dya
    if (taskText === "") {
        alert("Kripaya kahi tari task liha!");
        return;
    }

    // 3. Navin list item (<li>) banvne
    const li = document.createElement("li");
    li.innerHTML = `
        <span>${taskText}</span>
        <button class="delete-btn">Delete</button>
    `;

    // 4. Delete button var click kelyavar task kadhne
    li.querySelector(".delete-btn").addEventListener("click", function () {
        li.remove();
    });

    // 5. Screen var task dakhvne ani input rikama karne
    taskList.appendChild(li);
    taskInput.value = "";
});
