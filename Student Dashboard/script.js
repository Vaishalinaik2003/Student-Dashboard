let goals = JSON.parse(localStorage.getItem("goals")) || [];

function saveGoals() {
  localStorage.setItem("goals", JSON.stringify(goals));
}

function renderGoals() {
  const list = document.getElementById("goalList");
  list.innerHTML = "";

  goals.forEach((goal, index) => {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = goal.text;
    if (goal.completed) span.classList.add("completed");

    span.onclick = () => {
      goals[index].completed = !goals[index].completed;
      saveGoals();
      renderGoals();
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.onclick = () => {
      goals.splice(index, 1);
      saveGoals();
      renderGoals();
    };

    li.appendChild(span);
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
}

function addGoal() {
  const input = document.getElementById("goalInput");
  const text = input.value.trim();

  if (text === "") return;

  goals.push({ text, completed: false });
  input.value = "";

  saveGoals();
  renderGoals();
}

renderGoals();