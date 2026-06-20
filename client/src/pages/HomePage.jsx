import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)

const HomePage = () => {
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const { addToCart } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()

  useEffect(() => {
    const loadProducts = async () => {
      const { data } = await api.get('/products', {
        params: {
          search,
          category: category !== 'all' ? category : undefined,
        },
      })
      setProducts(data)
    }

    loadProducts()
  }, [search, category])

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <input
            placeholder="Search products"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded border px-4 py-3 md:max-w-md"
          />
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded border px-4 py-3">
            <option value="all">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
            <option value="Home">Home</option>
          </select>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {products.map((product) => {
            const avgRating = product.reviews?.length
              ? (
                  product.reviews.reduce((sum, review) => sum + review.rating, 0) /
                  product.reviews.length
                ).toFixed(1)
              : '0.0'
            const inWishlist = isInWishlist(product._id)

            return (
              <div key={product._id} className="rounded-xl bg-white p-4 shadow-sm">
                <div className="relative">
                  <img src={product.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30'} alt={product.name} className="h-48 w-full rounded object-cover" />
                  <button
                    onClick={() => toggleWishlist(product)}
                    className={`absolute right-2 top-2 rounded-full px-2 py-1 text-sm ${
                      inWishlist ? 'bg-rose-500 text-white' : 'bg-white text-slate-700'
                    }`}
                  >
                    ♥
                  </button>
                </div>
                <h2 className="mt-3 text-lg font-semibold">{product.name}</h2>
                <p className="text-sm text-slate-500">{product.category}</p>
                <div className="mt-1 flex items-center gap-1 text-sm text-amber-500">
                  <span>★</span>
                  <span>{avgRating}</span>
                  <span className="text-slate-400">({product.reviews?.length || 0} reviews)</span>
                </div>
                <p className="mt-2 text-lg font-semibold text-slate-800">{formatCurrency(product.price)}</p>
                <div className="mt-4 flex gap-2">
                  <Link to={`/product/${product._id}`} className="flex-1 rounded bg-slate-100 px-3 py-2 text-center">View</Link>
                  <button onClick={() => addToCart(product)} className="flex-1 rounded bg-slate-900 px-3 py-2 text-white">Add to Cart</button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default HomePage
