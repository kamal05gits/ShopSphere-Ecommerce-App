import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../services/api'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)

const ProductDetailsPage = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [isSubmittingReview, setIsSubmittingReview] = useState(false)
  const { addToCart } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()
  const { user } = useAuth()
  const { addToast } = useToast()

  useEffect(() => {
    const loadProduct = async () => {
      const { data } = await api.get(`/products/${id}`)
      setProduct(data)
    }

    loadProduct()
  }, [id])

  const handleReviewSubmit = async (e) => {
    e.preventDefault()
    if (!user) {
      addToast('Please login to submit a review', 'error')
      return
    }

    setIsSubmittingReview(true)
    try {
      const { data } = await api.post(`/products/${id}/reviews`, { rating, comment })
      setProduct(data)
      setComment('')
      setRating(5)
      addToast('Review submitted successfully')
    } catch (error) {
      addToast(error?.response?.data?.message || 'Unable to submit review', 'error')
    } finally {
      setIsSubmittingReview(false)
    }
  }

  if (!product) return <div className="p-8">Loading...</div>

  const avgRating = product.reviews?.length
    ? (
        product.reviews.reduce((sum, review) => sum + review.rating, 0) /
        product.reviews.length
      ).toFixed(1)
    : '0.0'

  const inWishlist = isInWishlist(product._id)

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="relative">
          <img src={product.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30'} alt={product.name} className="h-[500px] w-full rounded-xl object-cover" />
          <button
            onClick={() => toggleWishlist(product)}
            className={`absolute right-3 top-3 rounded-full px-3 py-2 text-sm ${
              inWishlist ? 'bg-rose-500 text-white' : 'bg-white text-slate-700'
            }`}
          >
            ♥
          </button>
        </div>
        <div>
          <h1 className="text-3xl font-semibold">{product.name}</h1>
          <p className="mt-2 text-slate-500">{product.category}</p>
          <div className="mt-2 flex items-center gap-2 text-amber-500">
            <span>★</span>
            <span>{avgRating}</span>
            <span className="text-slate-500">({product.reviews?.length || 0} reviews)</span>
          </div>
          <p className="mt-4 text-slate-700">{product.description}</p>
          <p className="mt-4 text-2xl font-bold">{formatCurrency(product.price)}</p>
          <button onClick={() => addToCart(product)} className="mt-6 rounded bg-slate-900 px-6 py-3 text-white">Add to Cart</button>
        </div>
      </div>

      <div className="mt-10 rounded bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold">Customer Feedback</h2>
        <form onSubmit={handleReviewSubmit} className="mt-4 space-y-3 rounded border p-4">
          <div>
            <label className="block text-sm font-medium">Your rating</label>
            <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="mt-2 rounded border px-3 py-2">
              <option value={5}>5 - Excellent</option>
              <option value={4}>4 - Very Good</option>
              <option value={3}>3 - Good</option>
              <option value={2}>2 - Fair</option>
              <option value={1}>1 - Poor</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium">Review</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows="3"
              className="mt-2 w-full rounded border px-3 py-2"
              placeholder="Share your experience..."
            />
          </div>
          <button disabled={isSubmittingReview} className="rounded bg-slate-900 px-4 py-2 text-white disabled:opacity-50">
            {isSubmittingReview ? 'Submitting...' : 'Submit Review'}
          </button>
        </form>
        <div className="mt-4 space-y-4">
          {(product.reviews || []).map((review, index) => (
            <div key={index} className="rounded border p-4">
              <div className="flex items-center justify-between">
                <p className="font-semibold">{review.user}</p>
                <p className="text-amber-500">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</p>
              </div>
              <p className="mt-2 text-slate-600">{review.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProductDetailsPage
