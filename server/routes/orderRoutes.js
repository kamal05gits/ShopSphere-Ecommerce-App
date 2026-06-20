const express = require('express')
const Order = require('../models/Order')
const Product = require('../models/Product')
const { protect, adminOnly } = require('../middleware/authMiddleware')

const router = express.Router()

router.post('/', protect, async (req, res, next) => {
  try {
    const { products, shippingAddress } = req.body

    if (!Array.isArray(products) || products.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' })
    }

    if (!shippingAddress || !shippingAddress.trim()) {
      return res.status(400).json({ message: 'Shipping address is required' })
    }

    const normalizedProducts = []
    let totalAmount = 0

    for (const item of products) {
      if (!item.product || !item.quantity || item.quantity < 1) {
        return res.status(400).json({ message: 'Each product must include a valid product id and quantity' })
      }

      const product = await Product.findById(item.product)
      if (!product) {
        return res.status(404).json({ message: `Product ${item.product} not found` })
      }
      if (product.stock < item.quantity) {
        return res.status(400).json({ message: `Not enough stock for ${product.name}` })
      }

      normalizedProducts.push({
        product: product._id,
        quantity: item.quantity,
        price: product.price,
      })
      totalAmount += product.price * item.quantity

      product.stock -= item.quantity
      await product.save()
    }

    const order = await Order.create({
      user: req.user._id,
      products: normalizedProducts,
      totalAmount,
      shippingAddress: shippingAddress.trim(),
    })

    res.status(201).json(order)
  } catch (error) {
    next(error)
  }
})

router.get('/', protect, async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('products.product')
      .sort({ createdAt: -1 })
    res.status(200).json(orders)
  } catch (error) {
    next(error)
  }
})

router.get('/all', protect, adminOnly, async (req, res, next) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email')
      .populate('products.product')
      .sort({ createdAt: -1 })
    res.status(200).json(orders)
  } catch (error) {
    next(error)
  }
})

router.get('/:id', protect, async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate('products.product')

    if (!order) {
      return res.status(404).json({ message: 'Order not found' })
    }

    if (req.user.role !== 'admin' && order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' })
    }

    res.status(200).json(order)
  } catch (error) {
    next(error)
  }
})

router.put('/:id/status', protect, adminOnly, async (req, res, next) => {
  try {
    const { status } = req.body
    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled']

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid order status' })
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )

    if (!order) {
      return res.status(404).json({ message: 'Order not found' })
    }

    res.status(200).json(order)
  } catch (error) {
    next(error)
  }
})

module.exports = router
