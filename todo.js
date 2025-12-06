document.addEventListener("DOMContentLoaded", () => {

    const taskInput = document.getElementById("taskInput");
    const addBtn = document.getElementById("addBtn");
    const list = document.getElementById("todo-list");

    let tasks = JSON.parse(localStorage.getItem("Thetask")) || [];


    tasks.forEach(renderTask);

   
    taskInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") addBtn.click();
    });

 
    addBtn.addEventListener("click", () => {
        const text = taskInput.value.trim();
        if (!text) return alert("Enter the task");

        const newTask = {
            id: Date.now(),
            text,
            completed: false
        };

        tasks.push(newTask);
        saveTasks();
        renderTask(newTask);

        taskInput.value = "";
    });


    function renderTask(task) {
        const li = document.createElement("li");
        li.dataset.id = task.id;

        if (task.completed) li.classList.add("completed");

        li.innerHTML = `
            <span>${task.text}</span>
            <button class="delete">✖</button>
        `;

      
        li.addEventListener("click", (e) => {
            if (e.target.classList.contains("delete")) return;

            task.completed = !task.completed;
            li.classList.toggle("completed");
            saveTasks();
        });

        
        li.querySelector(".delete").addEventListener("click", (e) => {
            e.stopPropagation();

            tasks = tasks.filter(t => t.id !== task.id);
            li.remove();
            saveTasks();
        });

        list.appendChild(li);
    }

    function saveTasks() {
        localStorage.setItem("Thetask", JSON.stringify(tasks));
    }
});

