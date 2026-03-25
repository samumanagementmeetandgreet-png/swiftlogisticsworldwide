const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const session = require('express-session');
const db = require('./config/database');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));
app.use(express.static(path.join(__dirname, '../frontend')));
app.use(express.static(path.join(__dirname, '../public')));

app.use(session({
  secret: 'swift-logistics-secret',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false }
}));

// Initialize database
db.initializeDatabase();

// Routes
app.use('/api/shipments', require('./routes/shipments'));
app.use('/api/chat', require('./routes/chat'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/ratings', require('./routes/ratings'));

// Socket.io for live chat
io.on('connection', (socket) => {
  console.log('New user connected:', socket.id);

  socket.on('send_message', (data) => {
    // Broadcast message to all connected clients
    io.emit('receive_message', {
      id: socket.id,
      message: data.message,
      username: data.username,
      timestamp: new Date(),
      type: data.type // 'user' or 'bot'
    });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Serve frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.get('/tracking', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/tracking.html'));
});

app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/admin.html'));
});

app.get('/chat', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/chat.html'));
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`\n🚀 SWIFT INTERNATIONAL LOGISTICS SERVER`);
  console.log(`================================`);
  console.log(`Server running on: http://localhost:${PORT}`);
  console.log(`Home Page: http://localhost:${PORT}`);
  console.log(`Tracking: http://localhost:${PORT}/tracking`);
  console.log(`Admin: http://localhost:${PORT}/admin`);
  console.log(`================================\n`);
});

module.exports = { app, io };
