let chatBox = document.getElementById("chat-box");

// Load memory (chat history)
window.onload = () => {
    let saved = localStorage.getItem("chat");
    if (saved) chatBox.innerHTML = saved;
};

function sendMessage() {
    let input = document.getElementById("user-input");
    let message = input.value;

    if (!message.trim()) return;

    addMessage("user", message);
    input.value = "";

    getReply(message);
}

function addMessage(role, text) {
    let msg = document.createElement("p");
    msg.className = role;
    msg.innerText = text;

    chatBox.appendChild(msg);

    localStorage.setItem("chat", chatBox.innerHTML);
    chatBox.scrollTop = chatBox.scrollHeight;
}

/* 🤖 AI LOGIC (simple smart version) */
function getReply(input) {
    input = input.toLowerCase();

    let reply = "";

    if (input.includes("hi") || input.includes("hello")) {
        reply = "Hello 👋 I am Lik-Azh08 AI!";
    }
    else if (input.includes("name")) {
        reply = "I am Lik-Azh08 AI 🤖";
    }
    else if (input.includes("joke")) {
        reply = "Why did the coder quit? Because he didn't get arrays 😂";
    }
    else if (input.includes("how are you")) {
        reply = "I'm just code, but I'm running fine ⚡";
    }
    else {
        reply = "I'm learning... soon I will be smarter 🤖";
    }

    setTimeout(() => {
        addMessage("bot", reply);
        speak(reply);
    }, 500);
}

/* 🎤 Voice Input */
function startVoice() {
    let recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = "en-US";
    recognition.start();

    recognition.onresult = function(event) {
        let text = event.results[0][0].transcript;
        document.getElementById("user-input").value = text;
        sendMessage();
    };
}

/* 🔊 Voice Output */
function speak(text) {
    let speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    window.speechSynthesis.speak(speech);
}

/* 🌙 Theme Toggle */
function toggleTheme() {
    document.body.classList.toggle("light");
}