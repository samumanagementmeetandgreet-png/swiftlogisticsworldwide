// Main JavaScript for Home Page

document.addEventListener('DOMContentLoaded', () => {
    // Initialize language manager and update UI
    if (typeof languageManager !== 'undefined') {
        languageManager.init();
        languageManager.updatePageContent();
        
        // Set language selector to current language
        const langSelect = document.getElementById('languageSelect');
        if (langSelect) {
            langSelect.value = languageManager.getCurrentLanguage();
        }
        
        // Listen for language changes
        window.addEventListener('languageChanged', (e) => {
            console.log('Language changed to:', e.detail.language);
        });
    }
    
    // Check if admin is logged in
    checkAdminStatus();

    // Listen for admin login/logout from other pages
    window.addEventListener('storage', checkAdminStatus);

    const form = document.getElementById('createShipmentForm');
    if (form) {
        form.addEventListener('submit', createShipment);
    }

    // Add file input listener for proof file
    const proofFileInput = document.getElementById('proof_file');
    if (proofFileInput) {
        proofFileInput.addEventListener('change', function(e) {
            const fileNameDisplay = document.getElementById('proof_file_name');
            if (fileNameDisplay && this.files.length > 0) {
                fileNameDisplay.textContent = '✓ ' + this.files[0].name;
                fileNameDisplay.style.display = 'block';
            } else if (fileNameDisplay) {
                fileNameDisplay.style.display = 'none';
            }
        });

        // Optional: Click file input when drag-drop area is clicked
        const uploadBox = document.querySelector('.file-upload-box');
        if (uploadBox) {
            uploadBox.addEventListener('click', () => proofFileInput.click());
            
            // Optional: Drag and drop functionality
            uploadBox.addEventListener('dragover', (e) => {
                e.preventDefault();
                uploadBox.style.backgroundColor = 'rgba(212, 175, 55, 0.15)';
            });

            uploadBox.addEventListener('dragleave', () => {
                uploadBox.style.backgroundColor = 'rgba(212, 175, 55, 0.05)';
            });

            uploadBox.addEventListener('drop', (e) => {
                e.preventDefault();
                uploadBox.style.backgroundColor = 'rgba(212, 175, 55, 0.05)';
                
                if (e.dataTransfer.files.length > 0) {
                    proofFileInput.files = e.dataTransfer.files;
                    const fileNameDisplay = document.getElementById('proof_file_name');
                    if (fileNameDisplay) {
                        fileNameDisplay.textContent = '✓ ' + e.dataTransfer.files[0].name;
                        fileNameDisplay.style.display = 'block';
                    }
                }
            });
        }
    }

    // Initialize hamburger menu
    const hamburger = document.querySelector('.hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', toggleMenu);
    }

    // Initialize chat
    initializeChat();
});

function toggleMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

// Check if admin is logged in and show/hide shipment form
function checkAdminStatus() {
    const adminToken = localStorage.getItem('adminToken');
    const adminUser = localStorage.getItem('adminUser');
    
    const loginRequired = document.getElementById('adminLoginRequired');
    const formContainer = document.getElementById('shipmentFormContainer');
    
    if (adminToken && adminUser) {
        // Admin is logged in
        if (loginRequired) loginRequired.style.display = 'none';
        if (formContainer) formContainer.style.display = 'block';
    } else {
        // Admin not logged in
        if (loginRequired) loginRequired.style.display = 'block';
        if (formContainer) formContainer.style.display = 'none';
    }
}

async function createShipment(e) {
    e.preventDefault();

    // Create FormData for multipart submission (handles file uploads)
    const formData = new FormData();
    
    formData.append('sender_name', document.getElementById('sender_name').value);
    formData.append('sender_email', document.getElementById('sender_email').value);
    formData.append('sender_phone', document.getElementById('sender_phone').value);
    formData.append('sender_address', document.getElementById('sender_address').value);
    formData.append('receiver_name', document.getElementById('receiver_name').value);
    formData.append('receiver_email', document.getElementById('receiver_email').value);
    formData.append('receiver_phone', document.getElementById('receiver_phone').value);
    formData.append('receiver_address', document.getElementById('receiver_address').value);
    formData.append('package_weight', document.getElementById('package_weight').value);
    formData.append('package_description', document.getElementById('package_description').value);
    formData.append('preferred_delivery_days', document.getElementById('preferred_delivery_days').value);
    
    // Add proof file if selected
    const proofFileInput = document.getElementById('proof_file');
    if (proofFileInput && proofFileInput.files.length > 0) {
        formData.append('proof_file', proofFileInput.files[0]);
    }

    try {
        const response = await fetch('/api/shipments/create', {
            method: 'POST',
            body: formData
            // Note: Don't set Content-Type header, browser will set it automatically with boundary
        });

        const result = await response.json();

        if (result.success) {
            // Hide form, show success message
            document.querySelector('.shipment-form').style.display = 'none';
            const successMsg = document.getElementById('successMessage');
            successMsg.style.display = 'block';
            document.getElementById('trackingNumber').textContent = 
                'Your Tracking Number: ' + result.shipment.tracking_number;

            // Reset form
            document.getElementById('createShipmentForm').reset();
            if (document.getElementById('proof_file_name')) {
                document.getElementById('proof_file_name').textContent = '';
                document.getElementById('proof_file_name').style.display = 'none';
            }

            // Show success message for 5 seconds then scroll to tracking section
            setTimeout(() => {
                document.querySelector('.shipment-form').style.display = 'block';
                successMsg.style.display = 'none';
                document.getElementById('tracking').scrollIntoView({ behavior: 'smooth' });
            }, 3000);
        } else {
            alert('Error: ' + (result.error || 'Failed to create shipment'));
        }
    } catch (error) {
        console.error('Error creating shipment:', error);
        alert('Error creating shipment. Please try again.');
    }
}

async function quickTrack() {
    const trackingNumber = document.getElementById('quickTrackingNumber').value.trim();

    if (!trackingNumber) {
        alert('Please enter a tracking number');
        return;
    }

    try {
        const response = await fetch(`/api/shipments/track/${trackingNumber}`);
        const result = await response.json();

        const resultDiv = document.getElementById('quickTrackResult');

        if (result.shipment) {
            const shipment = result.shipment;
            const statusClass = shipment.status.replace('_', '-');

            resultDiv.innerHTML = `
                <div class="track-status ${statusClass}">
                    <h3>📦 ${trackingNumber}</h3>
                    <p><strong>Status:</strong> <span class="status-badge ${statusClass}">${shipment.status.toUpperCase()}</span></p>
                    <p><strong>From:</strong> ${shipment.sender_name} (${shipment.sender_address})</p>
                    <p><strong>To:</strong> ${shipment.receiver_name} (${shipment.receiver_address})</p>
                    <p><strong>Current Location:</strong> ${shipment.current_location || 'Processing'}</p>
                    <p><strong>Last Updated:</strong> ${new Date(shipment.updated_at).toLocaleString()}</p>
                    <button class="btn btn-primary" onclick="location.href='/tracking?tracking=${trackingNumber}'">
                        View Full Details
                    </button>
                </div>
            `;
        } else {
            resultDiv.innerHTML = `
                <div style="text-align: center; padding: 20px;">
                    <p style="color: #ef4444;">❌ Shipment not found</p>
                    <p>Please check the tracking number and try again</p>
                </div>
            `;
        }
    } catch (error) {
        console.error('Error tracking shipment:', error);
        document.getElementById('quickTrackResult').innerHTML = `
            <div style="text-align: center; padding: 20px;">
                <p style="color: #ef4444;">Error fetching tracking information</p>
            </div>
        `;
    }
}

function toggleChat() {
    const chatContainer = document.getElementById('chatContainer');
    chatContainer.style.display = chatContainer.style.display === 'none' ? 'block' : 'none';
}

function initializeChat() {
    const chatMessages = document.getElementById('chatMessages');
    if (chatMessages) {
        // Add welcome message
        const welcomeMessage = document.createElement('div');
        welcomeMessage.className = 'message bot';
        welcomeMessage.innerHTML = `
            <div class="message-bubble">
                👋 Welcome to SWIFT Support! How can we help you today?
                <br/>
                <small>Ask about tracking, shipping, or pricing information</small>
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

    // Add user message
    const userMsg = document.createElement('div');
    userMsg.className = 'message user';
    userMsg.innerHTML = `<div class="message-bubble">${escapeHtml(message)}</div>`;
    chatMessages.appendChild(userMsg);

    // Clear input
    input.value = '';

    // Auto-scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Simulate bot response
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

    if (msg.includes('track') || msg.includes('tracking')) {
        return '📍 You can track your shipment using our tracking page. Head to "Track" in the menu and enter your SWIFT tracking number!';
    } else if (msg.includes('cost') || msg.includes('price') || msg.includes('fee')) {
        return '💰 Our pricing depends on weight, destination, and delivery speed. Contact our team at support@swiftlogistics.com for a quote!';
    } else if (msg.includes('delivery') || msg.includes('when')) {
        return '⏱️ Delivery times vary: Express (1 day), Fast (3 days), Standard (7 days), Economy (14 days). Choose when creating your shipment!';
    } else if (msg.includes('support') || msg.includes('help')) {
        return '🤝 Our support team is available 24/7! Call +1 (555) 123-4567 or email support@swiftlogistics.com';
    } else if (msg.includes('hello') || msg.includes('hi')) {
        return '👋 Hello! Welcome to SWIFT International Logistics. How can we assist you today?';
    } else {
        return '✅ Thank you for your question! For more detailed assistance, please contact our support team at support@swiftlogistics.com or call +1 (555) 123-4567.';
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
