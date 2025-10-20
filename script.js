// Navigation and Tabs
function showSection(id) {
  document.querySelectorAll("section").forEach(sec => sec.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

loginTab.onclick = () => {
  loginTab.classList.add("active");
  registerTab.classList.remove("active");
  loginForm.classList.add("active");
  registerForm.classList.remove("active");
};

registerTab.onclick = () => {
  registerTab.classList.add("active");
  loginTab.classList.remove("active");
  registerForm.classList.add("active");
  loginForm.classList.remove("active");
};

// Registration/Login
registerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = regName.value.trim();
  const email = regEmail.value.trim();
  const password = regPassword.value;
  const confirm = regConfirmPassword.value;
  const regError = document.getElementById("regError");
  const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  const namePattern = /^[A-Za-z\s]+$/;

  if (!namePattern.test(name)) { regError.textContent = "Name can only contain letters and spaces."; return; }
  if (!emailPattern.test(email)) { regError.textContent = "Please enter a valid email."; return; }
  if (password !== confirm) { regError.textContent = "Passwords do not match."; return; }

  let users = JSON.parse(localStorage.getItem("users")) || [];
  if (users.some(u => u.email === email)) { regError.textContent = "Email already registered."; return; }

  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));
  regError.style.color = "green";
  regError.textContent = "Registration successful! You can now log in.";
  registerForm.reset();
});

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = loginEmail.value.trim();
  const password = loginPassword.value.trim();
  const loginError = document.getElementById("loginError");

  let users = JSON.parse(localStorage.getItem("users")) || [];
  const found = users.find(u => u.email === email && u.password === password);

  if (!found) loginError.textContent = "Invalid email or password.";
  else {
    localStorage.setItem("loggedInUser", JSON.stringify(found));
    loginError.textContent = "";
    updateUIAfterLogin();
  }
});

function updateUIAfterLogin() {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  if (user) {
    document.getElementById("welcome").style.display = "block";
    document.getElementById("welcome").textContent = `👋 Welcome, ${user.name}!`;
    document.getElementById("logoutBtn").style.display = "inline";
    document.getElementById("authLink").style.display = "none";
    showSection("homeSection");
  }
}

document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("loggedInUser");
  document.getElementById("welcome").style.display = "none";
  document.getElementById("logoutBtn").style.display = "none";
  document.getElementById("authLink").style.display = "inline";
  showSection("authSection");
});

window.onload = () => {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  if (user) updateUIAfterLogin();
  else showSection("authSection");
};

// ----------------- Calculator -----------------
document.getElementById("calculateBtn").addEventListener("click", () => {
  const numPlants = parseInt(document.getElementById("numPlants").value) || 0;
  const waterLiters = parseInt(document.getElementById("waterLiters").value) || 0;
  const fertilizerCost = parseInt(document.getElementById("fertilizerCost").value) || 0;

  const plantCost = numPlants * 10; // 10 ZAR per plant
  const waterCost = waterLiters * 2; // 2 ZAR per liter
  const total = plantCost + waterCost + fertilizerCost;

  document.getElementById("totalCost").textContent = total;
});

// ----------------- Chatbot -----------------
const messagesDiv = document.getElementById("messages");
const chatInput = document.getElementById("chatInput");
const sendBtn = document.getElementById("sendBtn");

sendBtn.addEventListener("click", sendMessage);
chatInput.addEventListener("keypress", (e) => { if(e.key==='Enter') sendMessage(); });

function sendMessage() {
  const text = chatInput.value.trim();
  if (!text) return;
  appendMessage("You", text);
  chatInput.value = "";
  
  // Simple bot responses
  let reply = "I didn't understand that. Try asking about plants, water, or fertilizer.";
  if (/plant/i.test(text)) reply = "You can add plants to your garden using the calculator above.";
  if (/water/i.test(text)) reply = "Water usage is important. The calculator can estimate weekly water costs.";
  if (/fertilizer|compost/i.test(text)) reply = "Fertilizer or compost costs can be added in the calculator.";

  setTimeout(() => appendMessage("Bot", reply), 500);
}

function appendMessage(sender, text) {
  const div = document.createElement("div");
  div.textContent = `${sender}: ${text}`;
  messagesDiv.appendChild(div);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}
