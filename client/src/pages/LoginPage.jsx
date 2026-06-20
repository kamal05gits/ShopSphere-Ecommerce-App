import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { login } = useAuth()
  const { addToast } = useToast()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await login(email, password)
      addToast('Logged in successfully')
      navigate('/')
    } catch (error) {
      addToast(error?.response?.data?.message || 'Login failed', 'error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-xl bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-semibold">Login</h1>
        <input value={email} onChange={(e) => setEmail(e.target.value)} className="mt-4 w-full rounded border px-4 py-3" placeholder="Email" type="email" />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-3 w-full rounded border px-4 py-3" placeholder="Password" />
        <button disabled={isSubmitting} className="mt-4 w-full rounded bg-slate-900 px-4 py-3 text-white disabled:opacity-50">
          {isSubmitting ? 'Signing in...' : 'Login'}
        </button>
        <p className="mt-3 text-sm">No account? <Link to="/register" className="text-blue-600">Register</Link></p>
      </form>
    </div>
  )
}

export default LoginPage
