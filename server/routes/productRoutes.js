const express = require('express')
const Product = require('../models/Product')
const { protect, adminOnly } = require('../middleware/authMiddleware')

const router = express.Router()

router.get('/', async (req, res, next) => {
  try {
    const { search, category } = req.query
    const filter = {}

    if (search) {
      filter.name = { $regex: search, $options: 'i' }
    }

    if (category) {
      filter.category = category
    }

    const products = await Product.find(filter).sort({ createdAt: -1 })
    res.status(200).json(products)
  } catch (error) {
    next(error)
  }
})

router.get('/:id', async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }
    res.status(200).json(product)
  } catch (error) {
    next(error)
  }
})

router.post('/:id/reviews', protect, async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id)

    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }

    const { rating, comment } = req.body

    if (!rating || !comment) {
      return res.status(400).json({ message: 'Rating and comment are required' })
    }

    const normalizedRating = Number(rating)
    if (Number.isNaN(normalizedRating) || normalizedRating < 1 || normalizedRating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' })
    }

    product.reviews.push({
      user: req.user.name || req.user.email,
      rating: normalizedRating,
      comment,
    })

    await product.save()
    res.status(201).json(product)
  } catch (error) {
    next(error)
  }
})

router.post('/', protect, adminOnly, async (req, res, next) => {
  try {
    const product = await Product.create(req.body)
    res.status(201).json(product)
  } catch (error) {
    next(error)
  }
})

router.put('/:id', protect, adminOnly, async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })

    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }

    res.status(200).json(product)
  } catch (error) {
    next(error)
  }
})

router.delete('/:id', protect, adminOnly, async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id)

    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }

    res.status(200).json({ message: 'Product deleted successfully' })
  } catch (error) {
    next(error)
  }
})

module.exports = router
