const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Shipment = require('../models/Shipment');
const { sendShipmentConfirmation } = require('../services/emailService');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../../public/uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

// Create new shipment
router.post('/create', upload.single('proof_file'), async (req, res) => {
  try {
    const { 
      sender_name, sender_email, sender_phone, sender_address,
      receiver_name, receiver_email, receiver_phone, receiver_address,
      package_weight, package_description, preferred_delivery_days
    } = req.body;

    if (!sender_name || !receiver_name || !sender_address || !receiver_address) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    let proof_file_path = null;
    let proof_file_name = null;
    
    if (req.file) {
      proof_file_path = '/uploads/' + req.file.filename;
      proof_file_name = req.file.originalname;
    }

    const shipment = await Shipment.createShipment({
      sender_name, sender_email, sender_phone, sender_address,
      receiver_name, receiver_email, receiver_phone, receiver_address,
      package_weight, package_description, preferred_delivery_days,
      proof_file_path,
      proof_file_name
    });

    // Send confirmation email
    if (sender_email) {
      sendShipmentConfirmation({
        ...shipment,
        sender_email,
        tracking_number: shipment.tracking_number,
        status: 'Pending',
        sender_name,
        receiver_name,
        preferred_delivery_days
      }).catch(err => console.log('Email sending deferred (optional feature)'));
    }

    res.json({ 
      success: true, 
      shipment,
      message: 'Shipment created successfully. Your tracking number is: ' + shipment.tracking_number
    });
  } catch (error) {
    console.error('Error creating shipment:', error);
    res.status(500).json({ error: 'Failed to create shipment' });
  }
});

// Get shipment by tracking number
router.get('/track/:tracking_number', async (req, res) => {
  try {
    const shipment = await Shipment.getShipmentByTracking(req.params.tracking_number);
    
    if (!shipment) {
      return res.status(404).json({ error: 'Shipment not found' });
    }

    const history = await Shipment.getTrackingHistory(shipment.id);
    
    res.json({ shipment, history });
  } catch (error) {
    console.error('Error fetching shipment:', error);
    res.status(500).json({ error: 'Failed to fetch shipment' });
  }
});

// Get all shipments (admin only)
router.get('/all', async (req, res) => {
  try {
    const shipments = await Shipment.getAllShipments();
    res.json(shipments);
  } catch (error) {
    console.error('Error fetching shipments:', error);
    res.status(500).json({ error: 'Failed to fetch shipments' });
  }
});

// Update shipment status (admin)
router.post('/update/:shipment_id', async (req, res) => {
  try {
    const { status, location, notes } = req.body;
    const shipment_id = req.params.shipment_id;

    await Shipment.updateShipmentStatus(shipment_id, status, location, notes);
    
    res.json({ success: true, message: `Shipment status updated to ${status}` });
  } catch (error) {
    console.error('Error updating shipment:', error);
    res.status(500).json({ error: 'Failed to update shipment' });
  }
});

// Hold shipment
router.post('/hold/:shipment_id', async (req, res) => {
  try {
    const { reason } = req.body;
    await Shipment.holdShipment(req.params.shipment_id, reason);
    res.json({ success: true, message: 'Shipment placed on hold' });
  } catch (error) {
    console.error('Error holding shipment:', error);
    res.status(500).json({ error: 'Failed to hold shipment' });
  }
});

// Release shipment
router.post('/release/:shipment_id', async (req, res) => {
  try {
    await Shipment.releaseShipment(req.params.shipment_id);
    res.json({ success: true, message: 'Shipment released from hold' });
  } catch (error) {
    console.error('Error releasing shipment:', error);
    res.status(500).json({ error: 'Failed to release shipment' });
  }
});

// Put in customs
router.post('/customs/:shipment_id', async (req, res) => {
  try {
    const { details } = req.body;
    await Shipment.putInCustoms(req.params.shipment_id, details);
    res.json({ success: true, message: 'Shipment moved to customs clearance' });
  } catch (error) {
    console.error('Error moving to customs:', error);
    res.status(500).json({ error: 'Failed to move to customs' });
  }
});

// Upload proof of delivery
router.post('/upload-proof/:shipment_id', upload.single('proof'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const file_path = `/uploads/${req.file.filename}`;
    await Shipment.uploadProofOfDelivery(req.params.shipment_id, file_path, req.file.originalname);

    res.json({ 
      success: true, 
      file_path,
      message: 'Proof of delivery uploaded successfully'
    });
  } catch (error) {
    console.error('Error uploading proof:', error);
    res.status(500).json({ error: 'Failed to upload proof' });
  }
});

// Delete shipment
router.delete('/:shipment_id', async (req, res) => {
  try {
    await Shipment.deleteShipment(req.params.shipment_id);
    res.json({ success: true, message: 'Shipment deleted' });
  } catch (error) {
    console.error('Error deleting shipment:', error);
    res.status(500).json({ error: 'Failed to delete shipment' });
  }
});

module.exports = router;
