import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  trackingId: { type: String, required: true, unique: true },
  customer: { type: String, required: true },
  contact: { type: String, required: true },
  pickup: { type: String, required: true },
  dropoff: { type: String, required: true },
  package: { type: String, required: true },
  status: { type: String, default: "Pending" },
}, { timestamps: true });

const Order = mongoose.models.Order || mongoose.model("Order", orderSchema);
export default Order;
