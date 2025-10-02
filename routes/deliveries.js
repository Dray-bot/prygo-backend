import express from "express"
import { createDelivery, getDeliveries, updateDeliveryStatus } from "../controllers/deliveryController.js"
import protect from "../middleware/authMiddleware.js"

const router = express.Router()

router.post("/", protect, createDelivery)
router.get("/", protect, getDeliveries)
router.put("/:id", protect, updateDeliveryStatus)

export default router
