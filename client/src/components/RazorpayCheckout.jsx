import { useState } from 'react'
import api from '../services/api'

const RazorpayCheckout = ({ amount, onSuccess, onClose }) => {
  const [isLoading, setIsLoading] = useState(false)

  const handlePayment = async () => {
    setIsLoading(true)

    try {
      const { data } = await api.post('/payment/create-order', {
        amount,
        receipt: `order_${Date.now()}`,
      })

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_demo',
        amount: data.amount,
        currency: data.currency,
        name: 'ShopSphere',
        description: 'Order Payment',
        order_id: data.id,
        handler: async (response) => {
          onSuccess(response)
        },
        prefill: {
          name: '',
          email: '',
        },
        theme: {
          color: '#0f172a',
        },
      }

      const paymentObject = new window.Razorpay(options)
      paymentObject.open()
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="mt-4 space-y-3">
      <button
        onClick={handlePayment}
        disabled={isLoading}
        className="w-full rounded bg-orange-500 px-4 py-3 text-white disabled:opacity-50"
      >
        {isLoading ? 'Processing...' : 'Pay with Razorpay'}
      </button>
      <button onClick={onClose} className="w-full rounded border px-4 py-3">
        Cancel
      </button>
    </div>
  )
}

export default RazorpayCheckout
