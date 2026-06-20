import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'

const PaymentStatusPage = () => {
  const [searchParams] = useSearchParams()
  const [status, setStatus] = useState('success')

  useEffect(() => {
    const queryStatus = searchParams.get('status')
    setStatus(queryStatus === 'failed' ? 'failed' : 'success')
  }, [searchParams])

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md rounded bg-white p-8 text-center shadow-sm">
        <h1 className={`text-3xl font-semibold ${status === 'failed' ? 'text-red-600' : 'text-green-600'}`}>
          {status === 'failed' ? 'Payment Failed' : 'Payment Successful'}
        </h1>
        <p className="mt-3 text-slate-600">
          {status === 'failed'
            ? 'Your payment could not be completed. Please try again.'
            : 'Your order has been placed successfully.'}
        </p>
        <div className="mt-6 flex gap-3">
          <Link to="/orders" className="flex-1 rounded bg-slate-900 px-4 py-3 text-white">
            View Orders
          </Link>
          <Link to="/" className="flex-1 rounded border px-4 py-3">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}

export default PaymentStatusPage
