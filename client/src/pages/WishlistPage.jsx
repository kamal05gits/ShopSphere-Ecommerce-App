import { Link } from 'react-router-dom'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'

const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)

const WishlistPage = () => {
  const { wishlist, removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">Saved items</p>
          <h1 className="text-3xl font-semibold">Wishlist</h1>
        </div>
        <span className="rounded bg-slate-100 px-3 py-1 text-sm">{wishlist.length} items</span>
      </div>

      {wishlist.length === 0 ? (
        <div className="mt-8 rounded bg-white p-10 text-center shadow-sm">
          <p className="text-slate-600">Your wishlist is empty right now.</p>
          <Link to="/" className="mt-4 inline-block rounded bg-slate-900 px-4 py-2 text-white">
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {wishlist.map((product) => (
            <div key={product._id} className="rounded-xl bg-white p-4 shadow-sm">
              <img
                src={product.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30'}
                alt={product.name}
                className="h-48 w-full rounded object-cover"
              />
              <h2 className="mt-3 text-lg font-semibold">{product.name}</h2>
              <p className="text-sm text-slate-500">{product.category}</p>
              <p className="mt-2 text-lg font-semibold text-slate-800">{formatCurrency(product.price)}</p>
              <div className="mt-4 flex gap-2">
                <Link to={`/product/${product._id}`} className="flex-1 rounded bg-slate-100 px-3 py-2 text-center">
                  View
                </Link>
                <button
                  onClick={() => addToCart(product)}
                  className="flex-1 rounded bg-slate-900 px-3 py-2 text-white"
                >
                  Add to Cart
                </button>
              </div>
              <button
                onClick={() => removeFromWishlist(product._id)}
                className="mt-3 w-full rounded border border-red-200 px-3 py-2 text-sm text-red-600"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default WishlistPage
