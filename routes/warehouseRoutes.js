const express = require('express');
const Warehouse = require('../models/Warehouse');
const router = express.Router();

// Create a new warehouse
router.post('/warehouses', async (req, res) => {
  try {
    const { name, location } = req.body;
    const newWarehouse = new Warehouse({ name, location });
    await newWarehouse.save();
    res.status(201).json(newWarehouse);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;