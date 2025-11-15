// api.js
const path = require('path')
const Products = require('./products')
 /**
 * Handle the root route
 * @param {object} req
 * @param {object} res
*/
function handleRoot (req, res) {
  res.sendFile(path.join(__dirname, '/index.html'));
}

/**
 * List all products using Products service
 * @param {object} req
 * @param {object} req
 */
async function listProducts (req, res) {
  try {
    const productList = await Products.list();  // ← NEW: call service instead of reading file
    res.json(productList);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = {
  handleRoot,
  listProducts
}