const express = require('express');
const Inventory = require('../models/Inventory');
const router = express.Router();

// Add or update inventory for a product in a warehouse
router.post('/inventory', async (req, res) => {
  try {
    const { product_id, warehouse_id, quantity } = req.body;

    let inventoryItem = await Inventory.findOne({ product_id, warehouse_id });

    if (inventoryItem) {
      // If item exists, update the quantity
      inventoryItem.quantity = quantity;
      await inventoryItem.save();
      res.status(200).json(inventoryItem);
    } else {
      // If item does not exist, create a new one
      const newInventoryItem = new Inventory({ product_id, warehouse_id, quantity });
      await newInventoryItem.save();
      res.status(201).json(newInventoryItem);
    }
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get all inventory items
router.get('/inventory', async (req, res) => {
  try {
    // Use .populate() to get product and warehouse details
    const inventory = await Inventory.find({})
      .populate('product_id', 'name sku')
      .populate('warehouse_id', 'name');

    res.status(200).json(inventory);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;