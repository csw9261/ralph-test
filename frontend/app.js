const DJANGO_API = "http://localhost:8000";
const NODE_API = "http://localhost:3000";

let token = localStorage.getItem("token") ?? null;

// --- DOM refs ---
const authSection = document.getElementById("auth-section");
const todoSection = document.getElementById("todo-section");
const errorMsg = document.getElementById("error-msg");
const authEmail = document.getElementById("auth-email");
const authPassword = document.getElementById("auth-password");
const userEmailSpan = document.getElementById("user-email");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");

function showError(msg) {
  errorMsg.textContent = msg;
}

function clearError() {
  errorMsg.textContent = "";
}

// --- Auth ---

async function login() {
  clearError();
  const res = await fetch(`${NODE_API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: authEmail.value, password: authPassword.value }),
  });
  if (!res.ok) {
    showError("로그인 실패: 이메일 또는 비밀번호를 확인하세요.");
    return;
  }
  const data = await res.json();
  token = data.token;
  localStorage.setItem("token", token);
  await enterTodoView();
}

async function register() {
  clearError();
  const res = await fetch(`${NODE_API}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: authEmail.value, password: authPassword.value }),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    showError(body.error ?? "회원가입 실패");
    return;
  }
  showError("");
  alert("회원가입 완료! 로그인해주세요.");
}

async function getMe() {
  const res = await fetch(`${NODE_API}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) return null;
  return res.json();
}

function logout() {
  token = null;
  localStorage.removeItem("token");
  todoSection.style.display = "none";
  authSection.style.display = "block";
}

// --- Todos ---

async function fetchTodos() {
  const res = await fetch(`${DJANGO_API}/todos/`);
  return res.ok ? res.json() : [];
}

async function addTodo(title) {
  const res = await fetch(`${DJANGO_API}/todos/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  return res.ok ? res.json() : null;
}

async function toggleTodo(todo) {
  const res = await fetch(`${DJANGO_API}/todos/${todo.id}/`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed: !todo.completed }),
  });
  return res.ok ? res.json() : null;
}

async function deleteTodo(id) {
  await fetch(`${DJANGO_API}/todos/${id}/`, { method: "DELETE" });
}

function renderTodos(todos) {
  todoList.innerHTML = "";
  for (const todo of todos) {
    const li = document.createElement("li");
    if (todo.completed) li.classList.add("done");

    const span = document.createElement("span");
    span.textContent = todo.title;

    const btnToggle = document.createElement("button");
    btnToggle.className = "btn-small";
    btnToggle.textContent = todo.completed ? "취소" : "완료";
    btnToggle.onclick = async () => {
      await toggleTodo(todo);
      renderTodos(await fetchTodos());
    };

    const btnDel = document.createElement("button");
    btnDel.className = "btn-small";
    btnDel.textContent = "삭제";
    btnDel.onclick = async () => {
      await deleteTodo(todo.id);
      renderTodos(await fetchTodos());
    };

    li.append(span, btnToggle, btnDel);
    todoList.appendChild(li);
  }
}

async function enterTodoView() {
  const me = await getMe();
  if (!me) {
    logout();
    return;
  }
  userEmailSpan.textContent = me.email;
  authSection.style.display = "none";
  todoSection.style.display = "block";
  renderTodos(await fetchTodos());
}

// --- Event listeners ---

document.getElementById("btn-login").addEventListener("click", login);
document.getElementById("btn-register").addEventListener("click", register);
document.getElementById("btn-logout").addEventListener("click", logout);

document.getElementById("btn-add").addEventListener("click", async () => {
  const title = todoInput.value.trim();
  if (!title) return;
  await addTodo(title);
  todoInput.value = "";
  renderTodos(await fetchTodos());
});

todoInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") document.getElementById("btn-add").click();
});

// --- 초기 진입 ---
if (token) {
  enterTodoView();
}
