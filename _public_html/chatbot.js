// Mostrar/ocultar chat
const btn = document.getElementById("chatbot-btn");
const chat = document.getElementById("chat-window");
const sendBtn = document.getElementById("sendBtn");
const chatMessages = document.getElementById("chat-messages");

btn.onclick = () => {
    chat.style.display = (chat.style.display === "flex" ? "none" : "flex");
    if (chat.style.display === "flex") {
        document.getElementById("msg").focus();
    }
};

// Enviar mensajes
async function sendMessage() {
    const textInput = document.getElementById("msg");
    const text = textInput.value.trim();
    
    if (!text) return;

    addMessage("user", text);
    textInput.value = "";

    // Mostrar indicador de escritura
    const typingIndicator = addTypingIndicator();

    try {
        const response = await fetch("https://antiquewhite-pheasant-261110.hostingersite.com/chatbot.php", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({ message: text })
        });

        // Eliminar indicador de escritura
        typingIndicator.remove();

        const data = await response.json();
        const botReply = data.choices[0].message.content;
        
        addMessage("bot", botReply);
    } catch (error) {
        typingIndicator.remove();
        addMessage("bot", "Lo siento, hubo un error al procesar tu solicitud.");
        console.error("Error:", error);
    }
}

function addMessage(type, message) {
    const div = document.createElement("div");
    div.className = `message ${type}`;
    
    const avatar = type === 'user' 
        ? '<div class="avatar user">U</div>' 
        : '<div class="avatar bot">🤖</div>';
    
    const senderName = type === 'user' ? 'Tú' : 'Asistente Jurídico';
    
    div.innerHTML = `
        ${type === 'bot' ? avatar : ''}
        <div class="message-content">
            <div class="message-sender">${senderName}</div>
            <div class="message-text">${message}</div>
            <div class="message-time">${getCurrentTime()}</div>
        </div>
        ${type === 'user' ? avatar : ''}
    `;
    
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addTypingIndicator() {
    const div = document.createElement("div");
    div.className = "message bot typing";
    div.innerHTML = `
        <div class="avatar bot">🤖</div>
        <div class="message-content">
            <div class="message-sender">Asistente Jurídico</div>
            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return div;
}

function getCurrentTime() {
    const now = new Date();
    return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
}

sendBtn.onclick = sendMessage;

document.getElementById("msg").addEventListener("keypress", e => {
    if (e.key === "Enter") sendMessage();
});

// Efecto de aparición para el botón
setTimeout(() => {
    btn.classList.add('visible');
}, 500);