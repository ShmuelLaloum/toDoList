// לוקחים אלמנטים מה-HTML
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const taskList = document.getElementById("taskList");

// נטען משימות מה-localStorage כשהדף עולה
document.addEventListener("DOMContentLoaded", loadTasks);

// מאזינים לכפתורים
addBtn.addEventListener("click", addTask);
clearBtn.addEventListener("click", clearTasks);

// ---------------- פונקציה שמוסיפה משימה חדשה ----------------
function addTask() {
    const text = taskInput.value.trim(); // מסירים רווחים מיותרים

    if (text === "") {//bgrfbgrb
        alert("אי אפשר להוסיף משימה ריקה");
        return;
    }

    addTaskToList(text, false); // מוסיף לדף, בהתחלה לא בוצעה
    saveTask(text); // שומר ב-localStorage
    taskInput.value = ""; // מנקה את השדה
}

// ---------------- פונקציה שמוסיפה את המשימה ל-UI ----------------
function addTaskToList(text, done) {
    const li = document.createElement("li");

    // אם המשימה בוצעה, מוסיפים class לסטיילינג
    if (done) li.classList.add("done");

        // צ'קבוקס
    const checkBox = document.createElement("input");
    checkBox.type = "checkbox";
    checkBox.checked = done; // אם בוצעה, מסומן
    checkBox.addEventListener("change", () => {
        // מעדכן את מצב המשימה ב-localStorage
        updateTaskStatus(text, checkBox.checked);

        // מוסיף או מסיר את הסטייל של "בוצע"
        li.classList.toggle("done", checkBox.checked);
    });
    li.appendChild(checkBox);


    // טקסט של המשימה
    const span = document.createElement("span");
    span.textContent = text;
    li.appendChild(span);

    // כפתור עריכה
    const editBtn = document.createElement("button");
    editBtn.textContent = "ערוך";
    editBtn.addEventListener("click", () => {
        const newText = prompt("ערוך את המשימה:", text);
        if (newText && newText.trim() !== "") {
            updateTaskText(text, newText.trim());
            span.textContent = newText.trim();
            text = newText.trim(); // עדכון המשתנה
        }
    });
    li.appendChild(editBtn);

    // כפתור מחיקה
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "מחק";
    deleteBtn.addEventListener("click", () => {
        li.remove();
        deleteTask(text);
    });
    li.appendChild(deleteBtn);

    // מוסיפים את ה-li לרשימה
    taskList.appendChild(li);
}

// ---------------- פונקציה ששומרת משימה ב-localStorage ----------------
function saveTask(text) {
    let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    tasks.push({ text: text, done: false }); // שמירת אובייקט עם מצב ביצוע
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ---------------- פונקציה שמטענת משימות מה-localStorage ----------------
function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    tasks.forEach(task => addTaskToList(task.text, task.done));
}

// ---------------- פונקציה שמוחקת משימה אחת מה-localStorage ----------------
function deleteTask(text) {
    let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    tasks = tasks.filter(task => task.text !== text);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ---------------- פונקציה שמעדכנת טקסט של משימה ב-localStorage ----------------
function updateTaskText(oldText, newText) {
    let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    tasks = tasks.map(task => {
        if (task.text === oldText) {
            return { text: newText, done: task.done };
        }
        return task;
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ---------------- פונקציה שמעדכנת מצב בוצע/לא בוצע ב-localStorage ----------------
function updateTaskStatus(text, done) {
    let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    tasks = tasks.map(task => {
        if (task.text === text) {
            return { text: text, done: done };
        }
        return task;
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ---------------- פונקציה שמנקה את כל הרשימה ----------------
function clearTasks() {
    taskList.innerHTML = "";
    localStorage.removeItem("tasks");
}
