const express = require('express');
const router = express.Router();
const Address = require('../models/address');

// Add a new address for a customer
router.post('/customers/:id/addresses', (req, res) => {
  const customerId = req.params.id;
  const { address_details, city, state, pin_code } = req.body;
  
  // Validation
  if (!address_details || !city || !state || !pin_code) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  
  Address.create(customerId, { address_details, city, state, pin_code }, (err, address) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ message: 'Address added successfully', address });
  });
});

// Get all addresses for a customer
router.get('/customers/:id/addresses', (req, res) => {
  const customerId = req.params.id;
  
  Address.getByCustomerId(customerId, (err, addresses) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(addresses);
  });
});

// Update an address
router.put('/:addressId', (req, res) => {
  const addressId = req.params.addressId;
  const { address_details, city, state, pin_code } = req.body;
  
  // Validation
  if (!address_details || !city || !state || !pin_code) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  
  Address.update(addressId, { address_details, city, state, pin_code }, (err, address) => {
    if (err) {
      return res.status(400).json(err);
    }
    res.json({ message: 'Address updated successfully', address });
  });
});

// Delete an address
router.delete('/:addressId', (req, res) => {
  const addressId = req.params.addressId;
  
  Address.delete(addressId, (err) => {
    if (err) {
      return res.status(400).json(err);
    }
    res.json({ message: 'Address deleted successfully' });
  });
});

// Search addresses by city, state, or pin code
router.get('/search/:field/:value', (req, res) => {
  const { field, value } = req.params;
  
  // Validate field
  const validFields = ['city', 'state', 'pin_code'];
  if (!validFields.includes(field)) {
    return res.status(400).json({ error: 'Invalid search field' });
  }
  
  Address.searchByLocation(field, value, (err, addresses) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(addresses);
  });
});

module.exports = router;