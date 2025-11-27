// Smooth scrolling
document.querySelectorAll('nav a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// Hash routing
window.addEventListener("hashchange", () => {
  const section = document.querySelector(location.hash);
  if (section) section.scrollIntoView({ behavior: "smooth" });
});

// Dynamic assistant
const assistantLines = [
  "Welcome! Use the menu to explore the site.",
  "This project analyzes ChatGPT's efficiency.",
  "Routing, middleware, and WebSockets come in Part 1 & 2.",
  "Scroll down to view datasets and methodology!"
];

let idx = 0;
setInterval(() => {
  idx = (idx + 1) % assistantLines.length;
  document.getElementById("assistant-text").textContent = assistantLines[idx];
}, 4000);

// -------------------------
// WebSocket Client
// -------------------------
let ws;

function connectWebSocket() {
  ws = new WebSocket("ws://localhost:3000");

  ws.onopen = () => {
    document.getElementById("ws-status").textContent = "Connected";
  };

  ws.onmessage = (event) => {
    const log = document.getElementById("ws-log");
    log.innerHTML += `<p>${event.data}</p>`;
  };

  ws.onclose = () => {
    document.getElementById("ws-status").textContent = "Disconnected";
  };
}

connectWebSocket();

// Send message button
function sendWSMessage() {
  const input = document.getElementById("ws-input").value;
  ws.send(input);
}
