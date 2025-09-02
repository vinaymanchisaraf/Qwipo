const express = require('express');
const router = express.Router();
const Customer = require('../models/customer');
const Address = require('../models/address');

// Create a new customer
router.post('/', (req, res) => {
  const { first_name, last_name, phone_number } = req.body;
  
  // Validation
  if (!first_name || !last_name || !phone_number) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  
  Customer.create({ first_name, last_name, phone_number }, (err, customer) => {
    if (err) {
      return res.status(400).json(err);
    }
    res.status(201).json({ message: 'Customer created successfully', customer });
  });
});

// Get all customers with search, pagination, and sorting
router.get('/', (req, res) => {
  const { search, page, limit, sortBy, order } = req.query;
  
  Customer.getAll(
    search || '', 
    parseInt(page) || 1, 
    parseInt(limit) || 10, 
    sortBy || 'id', 
    order || 'ASC', 
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(result);
    }
  );
});

// Get a single customer by ID
router.get('/:id', (req, res) => {
  const customerId = req.params.id;
  
  Customer.getById(customerId, (err, customer) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!customer) {
      return res.status(404).json({ error: 'Customer not found' });
    }
    
    // Get addresses for this customer
    Address.getByCustomerId(customerId, (err, addresses) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ ...customer, addresses });
    });
  });
});

// Update a customer
router.put('/:id', (req, res) => {
  const customerId = req.params.id;
  const { first_name, last_name, phone_number } = req.body;
  
  // Validation
  if (!first_name || !last_name || !phone_number) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  
  Customer.update(customerId, { first_name, last_name, phone_number }, (err, customer) => {
    if (err) {
      return res.status(400).json(err);
    }
    res.json({ message: 'Customer updated successfully', customer });
  });
});

// Delete a customer
router.delete('/:id', (req, res) => {
  const customerId = req.params.id;
  
  Customer.delete(customerId, (err) => {
    if (err) {
      return res.status(400).json(err);
    }
    res.json({ message: 'Customer deleted successfully' });
  });
});

module.exports = router;