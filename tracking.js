// Tracking Page JavaScript

let currentShipment = null;
let currentHistory = [];

document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const trackingNum = params.get('tracking');
    
    if (trackingNum) {
        document.getElementById('searchTracking').value = trackingNum;
        searchShipment();
    }

    // Add search event listener
    const searchBtn = document.querySelector('.search-box button');
    if (searchBtn) {
        searchBtn.addEventListener('click', searchShipment);
    }

    // Enter key on search
    const searchInput = document.getElementById('searchTracking');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') searchShipment();
        });
    }

    initializeChat();
    
    // Check if admin - show controls
    const adminToken = localStorage.getItem('adminToken');
    if (adminToken) {
        document.getElementById('controlsSection').style.display = 'block';
    }
});

function loadTrackingPage() {
    window.location.href = '/tracking';
}

async function searchShipment() {
    const trackingNumber = document.getElementById('searchTracking').value.trim();

    if (!trackingNumber) {
        alert('Please enter a tracking number');
        return;
    }

    try {
        const response = await fetch(`/api/shipments/track/${trackingNumber}`);
        const result = await response.json();

        if (result.shipment) {
            currentShipment = result.shipment;
            currentHistory = result.history || [];
            displayShipmentDetails();
            document.getElementById('shipmentDetails').style.display = 'block';

            // Scroll to details
            document.getElementById('shipmentDetails').scrollIntoView({ behavior: 'smooth' });
        } else {
            alert('Shipment not found. Please check the tracking number.');
        }
    } catch (error) {
        console.error('Error searching shipment:', error);
        alert('Error searching for shipment. Please try again.');
    }
}

function displayShipmentDetails() {
    if (!currentShipment) return;

    const s = currentShipment;

    // Sender Info
    document.getElementById('senderName').textContent = s.sender_name;
    document.getElementById('senderEmail').textContent = s.sender_email || 'N/A';
    document.getElementById('senderPhone').textContent = s.sender_phone || 'N/A';
    document.getElementById('senderAddress').textContent = s.sender_address;

    // Receiver Info
    document.getElementById('receiverName').textContent = s.receiver_name;
    document.getElementById('receiverEmail').textContent = s.receiver_email || 'N/A';
    document.getElementById('receiverPhone').textContent = s.receiver_phone || 'N/A';
    document.getElementById('receiverAddress').textContent = s.receiver_address;

    // Package Info
    document.getElementById('trackingNum').textContent = s.tracking_number;
    document.getElementById('packageWeight').textContent = s.package_weight ? s.package_weight + ' kg' : 'N/A';
    document.getElementById('packageDesc').textContent = s.package_description || 'N/A';
    document.getElementById('packageStatus').textContent = s.status.replace('_', ' ').toUpperCase();
    document.getElementById('packageStatus').className = 
        'status-badge ' + s.status.replace('_', '-');

    // Delivery Info
    document.getElementById('createdDate').textContent = new Date(s.created_at).toLocaleString();
    document.getElementById('updatedDate').textContent = new Date(s.updated_at).toLocaleString();
    document.getElementById('currentLocation').textContent = s.current_location || 'In Processing';
    document.getElementById('deliveryDays').textContent = s.preferred_delivery_days ? s.preferred_delivery_days + ' days' : 'N/A';

    // Proof of Delivery
    if (s.proof_of_delivery) {
        document.getElementById('proofSection').style.display = 'block';
        document.getElementById('proofFileName').textContent = 'File: ' + s.proof_file_name;
        document.getElementById('proofLink').href = s.proof_of_delivery;
    } else {
        document.getElementById('proofSection').style.display = 'none';
    }

    // Timeline
    displayTimeline();

    // Load chat messages
    loadSupportMessages();
}

function displayTimeline() {
    const timeline = document.getElementById('timeline');
    timeline.innerHTML = '';

    if (currentHistory.length === 0) {
        timeline.innerHTML = '<p style="color: #64748b;">No tracking history available yet.</p>';
        return;
    }

    // Add current status as first item
    const currentItem = document.createElement('div');
    currentItem.className = 'timeline-item completed';
    currentItem.innerHTML = `
        <div class="timeline-item-content">
            <div class="timeline-item-status">${currentShipment.status.replace('_', ' ').toUpperCase()}</div>
            <div class="timeline-item-location">${currentShipment.current_location || 'Processing'}</div>
            <div class="timeline-item-time">${new Date(currentShipment.updated_at).toLocaleString()}</div>
        </div>
    `;
    timeline.appendChild(currentItem);

    // Add history items
    currentHistory.forEach((history, index) => {
        const item = document.createElement('div');
        item.className = 'timeline-item';
        item.innerHTML = `
            <div class="timeline-item-content">
                <div class="timeline-item-status">${history.status.replace('_', ' ').toUpperCase()}</div>
                <div class="timeline-item-location">${history.location || 'N/A'}</div>
                ${history.notes ? '<div class="timeline-item-notes">' + history.notes + '</div>' : ''}
                <div class="timeline-item-time">${new Date(history.timestamp).toLocaleString()}</div>
            </div>
        `;
        timeline.appendChild(item);
    });
}

async function loadSupportMessages() {
    try {
        const response = await fetch(`/api/chat/messages/${currentShipment.id}`);
        const messages = await response.json();
        
        const messageContainer = document.getElementById('supportMessages');
        messageContainer.innerHTML = '';

        if (messages.length === 0) {
            messageContainer.innerHTML = '<p style="color: #64748b; text-align: center; padding: 20px;">No messages yet. Start the conversation!</p>';
            return;
        }

        messages.forEach(msg => {
            const msgDiv = document.createElement('div');
            msgDiv.className = 'message ' + (msg.is_admin ? 'bot' : 'user');
            msgDiv.innerHTML = `
                <div class="message-bubble">
                    <strong>${msg.user_name}</strong>
                    <p>${escapeHtml(msg.message)}</p>
                    <small>${new Date(msg.created_at).toLocaleTimeString()}</small>
                </div>
            `;
            messageContainer.appendChild(msgDiv);
        });

        messageContainer.scrollTop = messageContainer.scrollHeight;
    } catch (error) {
        console.error('Error loading messages:', error);
    }
}

async function sendSupportMessage() {
    if (!currentShipment) {
        alert('Please search for a shipment first');
        return;
    }

    const input = document.getElementById('supportMessage');
    const message = input.value.trim();

    if (!message) return;

    try {
        const response = await fetch('/api/chat/send', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                shipment_id: currentShipment.id,
                user_name: 'Customer',
                message: message,
                is_admin: false
            })
        });

        if (response.ok) {
            input.value = '';
            loadSupportMessages();
        }
    } catch (error) {
        console.error('Error sending message:', error);
    }
}

async function holdShipment() {
    if (!currentShipment) return;

    const reason = prompt('Why are you holding this shipment?');
    if (!reason) return;

    try {
        const response = await fetch(`/api/shipments/hold/${currentShipment.id}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ reason })
        });

        if (response.ok) {
            alert('Shipment placed on hold');
            currentShipment.status = 'on_hold';
            displayShipmentDetails();
            document.getElementById('holdBtn').style.display = 'none';
            document.getElementById('releaseBtn').style.display = 'block';
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

async function releaseShipment() {
    if (!currentShipment) return;

    try {
        const response = await fetch(`/api/shipments/release/${currentShipment.id}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        });

        if (response.ok) {
            alert('Shipment released');
            currentShipment.status = 'in_transit';
            displayShipmentDetails();
            document.getElementById('releaseBtn').style.display = 'none';
            document.getElementById('holdBtn').style.display = 'block';
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

async function moveToCustoms() {
    if (!currentShipment) return;

    const details = prompt('Customs clearance details:');
    if (!details) return;

    try {
        const response = await fetch(`/api/shipments/customs/${currentShipment.id}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ details })
        });

        if (response.ok) {
            alert('Shipment moved to customs clearance');
            currentShipment.status = 'customs_clearance';
            displayShipmentDetails();
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

async function markAsDelivered() {
    if (!currentShipment) return;

    if (!confirm('Mark this shipment as delivered?')) return;

    try {
        const response = await fetch(`/api/shipments/update/${currentShipment.id}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                status: 'delivered',
                location: currentShipment.receiver_address,
                notes: 'Package delivered to recipient'
            })
        });

        if (response.ok) {
            alert('Shipment marked as delivered');
            currentShipment.status = 'delivered';
            displayShipmentDetails();
            document.getElementById('controlsSection').style.display = 'none';
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

function toggleChat() {
    const chatContainer = document.getElementById('chatContainer');
    chatContainer.style.display = chatContainer.style.display === 'none' ? 'block' : 'none';
}

function initializeChat() {
    const chatMessages = document.getElementById('chatMessages');
    if (chatMessages && chatMessages.children.length === 0) {
        const welcomeMessage = document.createElement('div');
        welcomeMessage.className = 'message bot';
        welcomeMessage.innerHTML = `
            <div class="message-bubble">
                👋 Welcome! How can we help you with your shipment today?
            </div>
        `;
        chatMessages.appendChild(welcomeMessage);
    }
}

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();

    if (!message) return;

    const chatMessages = document.getElementById('chatMessages');

    const userMsg = document.createElement('div');
    userMsg.className = 'message user';
    userMsg.innerHTML = `<div class="message-bubble">${escapeHtml(message)}</div>`;
    chatMessages.appendChild(userMsg);

    input.value = '';
    chatMessages.scrollTop = chatMessages.scrollHeight;

    setTimeout(() => {
        const botMsg = document.createElement('div');
        botMsg.className = 'message bot';
        botMsg.innerHTML = `<div class="message-bubble">${getBotResponse(message)}</div>`;
        chatMessages.appendChild(botMsg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 500);
}

function getBotResponse(message) {
    const msg = message.toLowerCase();

    if (msg.includes('status')) {
        return '📊 You can see your shipment status above in the details section. It updates in real-time!';
    } else if (msg.includes('delivery') || msg.includes('when')) {
        return '⏱️ Check the timeline above to see when your package will arrive based on your selected delivery speed.';
    } else if (msg.includes('address')) {
        return '📍 Your delivery address is shown in the receiver information section above.';
    } else if (msg.includes('problem') || msg.includes('issue')) {
        return '⚠️ If there\'s an issue with your shipment, please contact support@swiftlogistics.com or call +1 (555) 123-4567.';
    } else {
        return '✅ Thank you for contacting us! For detailed support, please reach out to our team.';
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
