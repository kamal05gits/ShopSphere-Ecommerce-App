import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

const Navbar = () => {
  const { user, logout } = useAuth()
  const { totalItems } = useCart()
  const { wishlistCount } = useWishlist()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link to="/" className="text-2xl font-bold text-slate-900">ShopSphere</Link>
        <nav className="flex items-center gap-4">
          <Link to="/" className="text-slate-600">Home</Link>
          <Link to="/wishlist" className="relative text-slate-600">Wishlist <span className="ml-1 rounded bg-rose-500 px-2 py-1 text-xs text-white">{wishlistCount}</span></Link>
          <Link to="/cart" className="relative text-slate-600">Cart <span className="ml-1 rounded bg-slate-900 px-2 py-1 text-xs text-white">{totalItems}</span></Link>
          {user && <Link to="/orders" className="text-slate-600">Orders</Link>}
          {user && <Link to="/profile" className="text-slate-600">Profile</Link>}
          {user?.role === 'admin' && <Link to="/admin" className="text-slate-600">Admin</Link>}
          {user ? (
            <button onClick={handleLogout} className="rounded bg-slate-900 px-4 py-2 text-white">Logout</button>
          ) : (
            <>
              <Link to="/login" className="text-slate-600">Login</Link>
              <Link to="/register" className="rounded bg-slate-900 px-4 py-2 text-white">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
