import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const CartPage = () => {
  const { cart, updateQuantity, removeFromCart, totalPrice } = useCart()

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold">Shopping Cart</h1>
      {cart.length === 0 ? (
        <div className="mt-8 rounded bg-slate-100 p-8 text-center">Your cart is empty.</div>
      ) : (
        <div className="mt-6 grid gap-6 md:grid-cols-[2fr_1fr]">
          <div className="space-y-4">
            {cart.map((item) => (
              <div key={item._id} className="flex items-center gap-4 rounded bg-white p-4 shadow-sm">
                <img src={item.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30'} className="h-24 w-24 rounded object-cover" alt={item.name} />
                <div className="flex-1">
                  <h2 className="font-semibold">{item.name}</h2>
                  <p>${item.price}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => updateQuantity(item._id, item.quantity - 1)} className="rounded border px-2">-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item._id, item.quantity + 1)} className="rounded border px-2">+</button>
                </div>
                <button onClick={() => removeFromCart(item._id)} className="text-red-500">Remove</button>
              </div>
            ))}
          </div>
          <div className="rounded bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Order Summary</h2>
            <div className="mt-4 flex justify-between">
              <span>Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <Link to="/checkout" className="mt-4 block rounded bg-slate-900 px-4 py-3 text-center text-white">Proceed to Checkout</Link>
          </div>
        </div>
      )}
    </div>
  )
}

export default CartPage
