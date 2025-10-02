import mongoose from "mongoose"

const deliverySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  packageDetails: { type: String, required: true },
  pickupAddress: { type: String, required: true },
  deliveryAddress: { type: String, required: true },
  status: { 
    type: String, 
    enum: ["Pending", "Picked Up", "In Transit", "Delivered"], 
    default: "Pending" 
  }
}, { timestamps: true })

export default mongoose.model("Delivery", deliverySchema)
