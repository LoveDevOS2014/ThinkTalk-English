import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, push, onChildAdded, off, get, set } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// Firebase configuration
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

if (localStorage.getItem("pseudo")) {
  pseudoInput.value = localStorage.getItem("pseudo");
  pseudoInput.disabled = true;
  messageInput.disabled = false;
  sendBtn.disabled = false;
}

// Choose a unique nickname
async function choosePseudo() {
  const pseudo = pseudoInput.value.trim();

  if (!pseudo) {
    alert("Please enter a nickname.");
    return;
  }

  const pseudoRef = ref(db, "pseudos/" + pseudo);
  const snapshot = await get(pseudoRef);

  if (snapshot.exists()) {
    alert("This nickname is already taken.");
    return;
  }

  await set(pseudoRef, true);
  localStorage.setItem("pseudo", pseudo);

  pseudoInput.disabled = true;
  messageInput.disabled = false;
  sendBtn.disabled = false;

  alert("Nickname validated!");
}

// Load chat room messages
function loadMessages() {
  const salon = salonSelect.value;
  const messagesDiv = document.getElementById("messages");
  messagesDiv.innerHTML = "";

  if (currentListener) off(currentListener);

  const messagesRef = ref(db, "salons/" + salon);

  currentListener = onChildAdded(messagesRef, (data) => {
    const msg = data.val();
    const div = document.createElement("div");
    div.className = "msg";

    const pseudo = document.createElement("span");
    pseudo.className = "pseudo";
    pseudo.textContent = msg.pseudo;

    const text = document.createElement("span");
    text.textContent = msg.text;

    div.append(pseudo, document.createElement("br"), text);
    messagesDiv.appendChild(div);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
  });
}

// Send a message
function sendMessage() {
  const pseudo = localStorage.getItem("pseudo");
  const text = messageInput.value.trim();
  const salon = salonSelect.value;

  if (!pseudo) {
    alert("Choose a nickname first.");
    return;
  }

  if (!text) return;

  const messagesRef = ref(db, "salons/" + salon);
  push(messagesRef, { pseudo, text });

  messageInput.value = "";
}

document.getElementById("choosePseudoBtn").addEventListener("click", choosePseudo);
sendBtn.addEventListener("click", sendMessage);
salonSelect.addEventListener("change", loadMessages);

loadMessages();
