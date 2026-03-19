import Product from "../models/product.js"

// GET ALL PRODUCTS
export const getProducts = async (req, res) => {
  const products = await Product.find()
  res.json(products)
}

// GET SINGLE PRODUCT
export const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id)
  res.json(product)
}

// ADD PRODUCT (optional)
export const createProduct = async (req, res) => {
  const product = new Product(req.body)
  await product.save()
  res.json(product)
}
