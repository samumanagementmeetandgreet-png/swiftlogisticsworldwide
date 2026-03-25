const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Shipment = require('../models/Shipment');

// Admin login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password required' });
    }

    const user = await User.getUserByUsername(username);

    if (!user || user.role !== 'admin') {
      return res.status(401).json({ error: 'Invalid credentials or not an admin' });
    }

    if (!User.verifyPassword(password, user.password)) {
      return res.status(401).json({ error: 'Invalid password' });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      'swift-logistics-secret',
      { expiresIn: '24h' }
    );

    res.json({ 
      success: true, 
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        fullname: user.fullname
      }
    });
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Get admin dashboard stats
router.get('/dashboard', async (req, res) => {
  try {
    const shipments = await Shipment.getAllShipments();

    const stats = {
      total_shipments: shipments.length,
      pending: shipments.filter(s => s.status === 'pending').length,
      in_transit: shipments.filter(s => s.status === 'in_transit').length,
      delivered: shipments.filter(s => s.status === 'delivered').length,
      on_hold: shipments.filter(s => s.status === 'on_hold').length,
      customs: shipments.filter(s => s.status === 'customs_clearance').length,
      recent_shipments: shipments.slice(0, 10)
    };

    res.json(stats);
  } catch (error) {
    console.error('Error fetching dashboard:', error);
    res.status(500).json({ error: 'Failed to fetch dashboard data' });
  }
});

// Create admin user (initial setup only)
router.post('/create-admin', async (req, res) => {
  try {
    const { username, email, password, fullname } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const existingUser = await User.getUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ error: 'Email already exists' });
    }

    const result = await User.createUser({
      username,
      email,
      password,
      fullname,
      role: 'admin'
    });

    res.json({ 
      success: true, 
      message: 'Admin account created successfully',
      user_id: result.id
    });
  } catch (error) {
    console.error('Error creating admin:', error);
    res.status(500).json({ error: 'Failed to create admin account' });
  }
});

// Get all shipments with filters
router.get('/shipments', async (req, res) => {
  try {
    const shipments = await Shipment.getAllShipments();
    res.json(shipments);
  } catch (error) {
    console.error('Error fetching shipments:', error);
    res.status(500).json({ error: 'Failed to fetch shipments' });
  }
});

module.exports = router;
