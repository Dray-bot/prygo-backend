import Delivery from "../models/Delivery.js"

export const createDelivery = async (req, res) => {
  const { packageDetails, pickupAddress, deliveryAddress } = req.body

  try {
    const delivery = await Delivery.create({
      user: req.user._id,
      packageDetails,
      pickupAddress,
      deliveryAddress
    })

    res.status(201).json(delivery)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

export const getDeliveries = async (req, res) => {
  try {
    const deliveries = await Delivery.find({ user: req.user._id })
    res.json(deliveries)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

export const updateDeliveryStatus = async (req, res) => {
  const { id } = req.params
  const { status } = req.body

  try {
    const delivery = await Delivery.findById(id)
    if (!delivery) return res.status(404).json({ error: "Delivery not found" })

    delivery.status = status || delivery.status
    await delivery.save()

    res.json(delivery)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}
