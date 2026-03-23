import "/src/style.css";

const input = document.getElementById("taskInput");
const button = document.getElementById("addBtn");
const list = document.getElementById("taskList");

button.addEventListener("click", () => {
  const value = input.value;

  if (value == "") return;

  const li = document.createElement("li");
  const text = document.createElement("span");
  text.textContent = value;
  li.appendChild(text);
  const delBtn = document.createElement("button");
  delBtn.classList.add("delete-btn");
  delBtn.textContent = "X";
  delBtn.addEventListener("click", () => {
    li.remove();
  });
  li.appendChild(delBtn);
  list.appendChild(li);

  input.value = "";
});
