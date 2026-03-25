// Chatbot implementation using Socket.io

let socket = null;

document.addEventListener('DOMContentLoaded', () => {
    initializeSocket();
});

function initializeSocket() {
    try {
        socket = io();

        socket.on('connect', () => {
            console.log('Connected to server');
        });

        socket.on('receive_message', (data) => {
            // Handle incoming messages
            displaySocketMessage(data);
        });

        socket.on('disconnect', () => {
            console.log('Disconnected from server');
        });
    } catch (error) {
        console.log('Socket.io not available, using fallback mode');
    }
}

function displaySocketMessage(data) {
    // Find the appropriate chat container based on current page
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;

    const messageDiv = document.createElement('div');
    messageDiv.className = 'message ' + (data.type === 'bot' ? 'bot' : 'user');
    messageDiv.innerHTML = `
        <div class="message-bubble">
            <strong>${data.username}</strong>
            <p>${escapeHtml(data.message)}</p>
            <small>${new Date(data.timestamp).toLocaleTimeString()}</small>
        </div>
    `;

    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendChatViaSocket(message, username = 'Customer') {
    if (socket && socket.connected) {
        socket.emit('send_message', {
            message: message,
            username: username,
            type: 'user'
        });

        // Emit bot response after delay
        setTimeout(() => {
            socket.emit('send_message', {
                message: getBotResponse(message),
                username: 'SWIFT Bot',
                type: 'bot'
            });
        }, 1000);
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
