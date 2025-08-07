const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  product_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product', // Links to the Product model
    required: true,
  },
  warehouse_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Warehouse', // Links to the Warehouse model
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    default: 0,
  },
});

// Ensures that for a given product_id, there is only one entry per warehouse
inventorySchema.index({ product_id: 1, warehouse_id: 1 }, { unique: true });

module.exports = mongoose.model('Inventory', inventorySchema);