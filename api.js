const path = require('path');
const Products = require('./products');
const autoCatch = require('./lib/auto-catch');

/**
 * Handle the root route
 */
async function handleRoot(req, res) {
  res.sendFile(path.join(__dirname, '/index.html'));
}

/**
 * List all products
 */
async function listProducts(req, res) {
  const { offset = 0, limit = 25, tag } = req.query;

  res.json(
    await Products.list({
      offset: Number(offset),
      limit: Number(limit),
      tag
    })
  );
}

/**
 * Get a single product
 */
async function getProduct(req, res, next) {
  const { id } = req.params;

  const product = await Products.get(id);
  if (!product) {
    return next();
  }

  return res.json(product);
}

/**
 * Create a product
 */
async function createProduct(req, res) {
  console.log('request body:', req.body);
  res.json(req.body);
}

/**
 * Delete a product
 */
async function deleteProduct(req, res) {
  const { id } = req.params;

  console.log(`Product ${id} deleted`);

  return res.status(202).json({
    message: `Product ${id} deleted`
  });
}

/**
 * Update a product
 */
async function updateProduct(req, res) {
  const { id } = req.params;
  const updatedData = req.body;

  console.log(`Product ${id} updated with data:`, updatedData);

  return res.status(200).json({
    message: `Product ${id} updated`
  });
}

module.exports = autoCatch({
  handleRoot,
  listProducts,
  getProduct,
  createProduct,
  deleteProduct,
  updateProduct
});
