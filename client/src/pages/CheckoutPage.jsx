import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import RazorpayCheckout from '../components/RazorpayCheckout'

const CheckoutPage = () => {
  const { cart, totalPrice, clearCart } = useCart()
  const [shippingAddress, setShippingAddress] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()
  const { addToast } = useToast()

  const createOrder = async () => {
    setIsSubmitting(true)

    try {
      const payload = {
        products: cart.map((item) => ({
          product: item._id,
          quantity: item.quantity,
        })),
        shippingAddress,
      }

      await api.post('/orders', payload)
      clearCart()
      addToast('Order placed successfully')
      navigate('/payment-status')
    } catch (error) {
      addToast(error?.response?.data?.message || 'Unable to place order', 'error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCheckout = async () => {
    if (!shippingAddress.trim()) {
      addToast('Please enter a shipping address', 'error')
      return
    }

    if (paymentMethod === 'cod') {
      await createOrder()
      return
    }
  }

  const handlePaymentSuccess = async () => {
    await createOrder()
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-semibold">Checkout</h1>
      {cart.length === 0 ? (
        <div className="mt-6 rounded bg-slate-100 p-8 text-center">Your cart is empty.</div>
      ) : (
        <div className="mt-6 grid gap-6 md:grid-cols-[2fr_1fr]">
          <div className="rounded bg-white p-6 shadow-sm">
            <label className="block text-sm font-medium">Shipping Address</label>
            <textarea value={shippingAddress} onChange={(e) => setShippingAddress(e.target.value)} className="mt-2 w-full rounded border px-4 py-3" rows="5" />

            <div className="mt-6">
              <p className="font-medium">Payment Method</p>
              <div className="mt-2 space-y-2">
                <label className="flex items-center gap-2 rounded border p-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  Cash on Delivery
                </label>
                <label className="flex items-center gap-2 rounded border p-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="razorpay"
                    checked={paymentMethod === 'razorpay'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  Razorpay
                </label>
              </div>
            </div>

            {paymentMethod === 'razorpay' && (
              <div className="mt-4 rounded border border-orange-200 bg-orange-50 p-4">
                <p className="font-medium">Pay securely</p>
                <RazorpayCheckout
                  amount={totalPrice}
                  onSuccess={handlePaymentSuccess}
                />
              </div>
            )}
          </div>
          <div className="rounded bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Order Summary</h2>
            <p className="mt-2">Items: {cart.length}</p>
            <p className="mt-1">Total: ₹{totalPrice.toFixed(2)}</p>
            <button onClick={handleCheckout} disabled={isSubmitting} className="mt-4 w-full rounded bg-slate-900 px-4 py-3 text-white disabled:opacity-50">
              {isSubmitting ? 'Placing order...' : paymentMethod === 'razorpay' ? 'Pay Now' : 'Place Order'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default CheckoutPage
