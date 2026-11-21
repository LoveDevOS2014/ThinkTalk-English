import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, push, onChildAdded, off, get, set } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCrgPMXzSyS6NXNajPxr0x_J-CTESOtp5w",
  authDomain: "chat-github-6abb5.firebaseapp.com",
  databaseURL: "https://chat-github-6abb5-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "chat-github-6abb5",
  storageBucket: "chat-github-6abb5.firebasestorage.app",
  messagingSenderId: "1038562300660",
  appId: "1:1038562300660:web:b57b74a7539466e16384a1",
  measurementId: "G-D91PGFZDJX"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
let currentListener = null;

const pseudoInput = document.getElementById("pseudo");
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const salonSelect = document.getElementById("salon");
const choosePseudoBtn = document.getElementById("choosePseudoBtn");
const chatForm = document.getElementById("chatForm");
const profileName = document.getElementById("profileName");

const savedPseudo = localStorage.getItem("pseudo");
if (savedPseudo) setNickname(savedPseudo);

function setNickname(pseudo) {
  pseudoInput.value = pseudo;
  pseudoInput.disabled = true;
  choosePseudoBtn.textContent = "Joined";
  choosePseudoBtn.disabled = true;
  messageInput.disabled = false;
  sendBtn.disabled = false;
  profileName.textContent = pseudo;
}

async function choosePseudo() {
  const pseudo = pseudoInput.value.trim();
  if (!pseudo) {
    pseudoInput.focus();
    return;
  }

  choosePseudoBtn.disabled = true;
  try {
    const pseudoRef = ref(db, "pseudos/" + encodeURIComponent(pseudo));
    const snapshot = await get(pseudoRef);
    if (snapshot.exists()) {
      alert("This nickname is already taken.");
      choosePseudoBtn.disabled = false;
      return;
    }
    await set(pseudoRef, true);
    localStorage.setItem("pseudo", pseudo);
    setNickname(pseudo);
  } catch (error) {
    console.error("Unable to register nickname:", error);
    alert("Unable to join the chat. Please try again.");
    choosePseudoBtn.disabled = false;
  }
}

function loadMessages() {
  const salon = salonSelect.value;
  const messagesDiv = document.getElementById("messages");
  messagesDiv.innerHTML = `<div class="welcome"><div class="welcome-icon">#</div><h1>Welcome to <span id="welcomeChannel">${salon}</span>!</h1><p>This is the beginning of the channel.</p></div>`;

  if (currentListener) off(currentListener);
  const messagesRef = ref(db, "salons/" + salon);
  currentListener = onChildAdded(messagesRef, (data) => {
    const msg = data.val();
    const div = document.createElement("article");
    div.className = "msg";

    const avatar = document.createElement("div");
    avatar.className = "msg-avatar";
    avatar.textContent = String(msg.pseudo).slice(0, 2).toUpperCase();

    const meta = document.createElement("div");
    meta.className = "msg-meta";
    const pseudo = document.createElement("span");
    pseudo.className = "pseudo";
    pseudo.textContent = msg.pseudo;

    const text = document.createElement("div");
    text.className = "msg-text";
    text.textContent = msg.text;

    meta.appendChild(pseudo);
    div.append(avatar, meta, text);
    messagesDiv.appendChild(div);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
  });

  document.getElementById("channelName").textContent = salon;
  messageInput.placeholder = `Message #${salon}`;
}

function sendMessage(event) {
  event.preventDefault();
  const pseudo = localStorage.getItem("pseudo");
  const text = messageInput.value.trim();
  const salon = salonSelect.value;

  if (!pseudo) {
    pseudoInput.focus();
    return;
  }
  if (!text) return;

  push(ref(db, "salons/" + salon), { pseudo, text });
  messageInput.value = "";
}

choosePseudoBtn.addEventListener("click", choosePseudo);
chatForm.addEventListener("submit", sendMessage);
salonSelect.addEventListener("change", loadMessages);

pseudoInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    choosePseudo();
  }
});

document.querySelectorAll(".channel").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".channel").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    salonSelect.value = button.dataset.channel;
    loadMessages();
  });
});

loadMessages();
