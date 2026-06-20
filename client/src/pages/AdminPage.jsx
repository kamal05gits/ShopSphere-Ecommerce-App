import { useEffect, useState } from 'react'
import api from '../services/api'
import { useToast } from '../context/ToastContext'

const AdminPage = () => {
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])
  const [users, setUsers] = useState([])
  const [form, setForm] = useState({ name: '', description: '', category: '', price: '', stock: '', image: '' })
  const { addToast } = useToast()

  const loadData = async () => {
    const [productsRes, ordersRes, usersRes] = await Promise.all([
      api.get('/products'),
      api.get('/orders/all'),
      api.get('/auth/users'),
    ])
    setProducts(productsRes.data)
    setOrders(ordersRes.data)
    setUsers(usersRes.data)
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleCreate = async (e) => {
    e.preventDefault()
    try {
      await api.post('/products', {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      })
      setForm({ name: '', description: '', category: '', price: '', stock: '', image: '' })
      addToast('Product created successfully')
      loadData()
    } catch (error) {
      addToast(error?.response?.data?.message || 'Unable to create product', 'error')
    }
  }

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/orders/${id}/status`, { status })
      addToast('Order status updated')
      loadData()
    } catch (error) {
      addToast(error?.response?.data?.message || 'Unable to update order', 'error')
    }
  }

  const updateUserRole = async (id, role) => {
    try {
      await api.put(`/auth/${id}/role`, { role })
      addToast('User role updated')
      loadData()
    } catch (error) {
      addToast(error?.response?.data?.message || 'Unable to update user role', 'error')
    }
  }

  const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0)
  const pendingOrders = orders.filter((order) => order.status === 'pending').length

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-3xl font-semibold">Admin Dashboard</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Revenue</p>
          <p className="mt-2 text-2xl font-semibold">${totalRevenue.toFixed(2)}</p>
        </div>
        <div className="rounded bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Orders</p>
          <p className="mt-2 text-2xl font-semibold">{orders.length}</p>
        </div>
        <div className="rounded bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Pending</p>
          <p className="mt-2 text-2xl font-semibold">{pendingOrders}</p>
        </div>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Add Product</h2>
          <form onSubmit={handleCreate} className="mt-4 space-y-3">
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Name" className="w-full rounded border px-4 py-2" />
            <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Description" className="w-full rounded border px-4 py-2" />
            <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Category" className="w-full rounded border px-4 py-2" />
            <input value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="Price" className="w-full rounded border px-4 py-2" />
            <input value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} placeholder="Stock" className="w-full rounded border px-4 py-2" />
            <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="Image URL" className="w-full rounded border px-4 py-2" />
            <button className="w-full rounded bg-slate-900 px-4 py-3 text-white">Create Product</button>
          </form>
        </div>
        <div className="rounded bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Products</h2>
          <div className="mt-4 space-y-2">
            {products.map((product) => (
              <div key={product._id} className="flex items-center justify-between rounded border p-3">
                <span>{product.name}</span>
                <span>{product.stock} in stock</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-8 rounded bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">Orders</h2>
        <div className="mt-4 space-y-3">
          {orders.map((order) => (
            <div key={order._id} className="rounded border p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold">{order.user?.name}</p>
                  <p className="text-sm text-slate-500">{order.user?.email}</p>
                  <p className="mt-1 text-sm">Total: ${order.totalAmount}</p>
                </div>
                <select value={order.status} onChange={(e) => updateStatus(order._id, e.target.value)} className="rounded border px-3 py-2">
                  <option value="pending">pending</option>
                  <option value="processing">processing</option>
                  <option value="shipped">shipped</option>
                  <option value="delivered">delivered</option>
                  <option value="cancelled">cancelled</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-8 rounded bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">Users</h2>
        <div className="mt-4 space-y-3">
          {users.map((user) => (
            <div key={user._id} className="flex items-center justify-between rounded border p-3">
              <div>
                <p className="font-semibold">{user.name}</p>
                <p className="text-sm text-slate-500">{user.email}</p>
              </div>
              <select value={user.role} onChange={(e) => updateUserRole(user._id, e.target.value)} className="rounded border px-3 py-2">
                <option value="user">user</option>
                <option value="admin">admin</option>
              </select>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AdminPage
