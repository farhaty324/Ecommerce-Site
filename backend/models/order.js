import mongoose from "mongoose"

const orderSchema = new mongoose.Schema({
  items: [
    {
      productId: String,
      title: String,
      price: Number,
      quantity: Number,
    }
  ],
  total: Number,
  createdAt: {
    type: Date,
    default: Date.now,
  }
})

export default mongoose.model("Order", orderSchema)
