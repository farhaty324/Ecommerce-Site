import Order from "../models/order.js"

// CREATE ORDER
export const createOrder = async (req, res) => {
  const order = new Order(req.body)
  await order.save()
  res.json({
    message: "Order placed successfully ✅",
    order
  })
}
