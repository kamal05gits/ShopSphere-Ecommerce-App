import { useEffect, useState } from 'react'
import api from '../services/api'

const OrdersPage = () => {
  const [orders, setOrders] = useState([])

  useEffect(() => {
    const loadOrders = async () => {
      const { data } = await api.get('/orders')
      setOrders(data)
    }

    loadOrders()
  }, [])

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold">My Orders</h1>
      <div className="mt-6 space-y-4">
        {orders.map((order) => (
          <div key={order._id} className="rounded bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">Order #{order._id.slice(-6)}</h2>
              <span className="rounded bg-slate-100 px-2 py-1 text-sm">{order.status}</span>
            </div>
            <p className="mt-2 text-slate-500">{order.shippingAddress}</p>
            <p className="mt-2 font-semibold">Total: ${order.totalAmount}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default OrdersPage
