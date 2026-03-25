const express = require('express');
const router = express.Router();
const { db } = require('../config/database');

// Submit a rating/review
router.post('/submit', (req, res) => {
  const {
    shipment_id,
    visitor_id,
    rating,
    review_title,
    review_text,
    service_quality,
    delivery_speed,
    customer_support,
    recommended
  } = req.body;

  if (!shipment_id || !visitor_id || !rating) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    const sql = `
      INSERT INTO ratings (
        shipment_id, visitor_id, rating, review_title, review_text,
        service_quality, delivery_speed, customer_support, recommended
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      shipment_id,
      visitor_id,
      rating,
      review_title || null,
      review_text || null,
      service_quality || null,
      delivery_speed || null,
      customer_support || null,
      recommended ? 1 : 0
    ];

    db.run(sql, values, function(err) {
      if (err) {
        console.error('Error submitting rating:', err);
        return res.status(500).json({ error: 'Failed to submit rating' });
      }

      res.json({
        success: true,
        rating_id: this.lastID,
        message: 'Thank you for your feedback!'
      });
    });
  } catch (error) {
    console.error('Error submitting rating:', error);
    res.status(500).json({ error: 'Failed to submit rating' });
  }
});

// Get ratings for a shipment
router.get('/shipment/:shipment_id', (req, res) => {
  const { shipment_id } = req.params;

  try {
    const sql = `
      SELECT * FROM ratings
      WHERE shipment_id = ?
      ORDER BY created_at DESC
    `;

    db.all(sql, [shipment_id], (err, ratings) => {
      if (err) {
        console.error('Error fetching ratings:', err);
        return res.status(500).json({ error: 'Failed to fetch ratings' });
      }

      res.json({
        success: true,
        ratings: ratings || []
      });
    });
  } catch (error) {
    console.error('Error fetching ratings:', error);
    res.status(500).json({ error: 'Failed to fetch ratings' });
  }
});

// Get all ratings with statistics
router.get('/statistics', (req, res) => {
  try {
    const statsSql = `
      SELECT
        COUNT(*) as total_ratings,
        AVG(rating) as average_rating,
        AVG(service_quality) as avg_service_quality,
        AVG(delivery_speed) as avg_delivery_speed,
        AVG(customer_support) as avg_customer_support,
        SUM(CASE WHEN recommended = 1 THEN 1 ELSE 0 END) as recommended_count,
        SUM(CASE WHEN rating = 5 THEN 1 ELSE 0 END) as five_star_count,
        SUM(CASE WHEN rating = 4 THEN 1 ELSE 0 END) as four_star_count,
        SUM(CASE WHEN rating = 3 THEN 1 ELSE 0 END) as three_star_count,
        SUM(CASE WHEN rating = 2 THEN 1 ELSE 0 END) as two_star_count,
        SUM(CASE WHEN rating = 1 THEN 1 ELSE 0 END) as one_star_count
      FROM ratings
    `;

    db.get(statsSql, (err, stats) => {
      if (err) {
        console.error('Error fetching statistics:', err);
        return res.status(500).json({ error: 'Failed to fetch statistics' });
      }

      res.json({
        success: true,
        stats: stats || {}
      });
    });
  } catch (error) {
    console.error('Error fetching statistics:', error);
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
});

// Get recent reviews
router.get('/recent', (req, res) => {
  try {
    const sql = `
      SELECT r.*, s.tracking_number
      FROM ratings r
      LEFT JOIN shipments s ON r.shipment_id = s.id
      WHERE r.review_text IS NOT NULL
      ORDER BY r.created_at DESC
      LIMIT 10
    `;

    db.all(sql, (err, reviews) => {
      if (err) {
        console.error('Error fetching reviews:', err);
        return res.status(500).json({ error: 'Failed to fetch reviews' });
      }

      res.json({
        success: true,
        reviews: reviews || []
      });
    });
  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

module.exports = router;
