import { useEffect, useState } from 'react'
import api from '../services/api'
import { useToast } from '../context/ToastContext'

const ProfilePage = () => {
  const [profile, setProfile] = useState({ name: '', email: '' })
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const { addToast } = useToast()

  useEffect(() => {
    const loadProfile = async () => {
      const { data } = await api.get('/auth/me')
      setProfile({ name: data?.name || '', email: data?.email || '' })
    }

    loadProfile()
  }, [])

  const handleSave = async (e) => {
    e.preventDefault()
    setIsSaving(true)

    try {
      const { data } = await api.put('/auth/profile', {
        name: profile.name,
        email: profile.email,
        currentPassword,
        newPassword,
      })
      setProfile({ name: data.name, email: data.email })
      addToast('Profile updated successfully')
      setCurrentPassword('')
      setNewPassword('')
    } catch (error) {
      addToast(error?.response?.data?.message || 'Unable to update profile', 'error')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="rounded bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-semibold">Profile</h1>
        <form onSubmit={handleSave} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium">Full Name</label>
            <input
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className="mt-2 w-full rounded border px-4 py-3"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              type="email"
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              className="mt-2 w-full rounded border px-4 py-3"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Current Password</label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="mt-2 w-full rounded border px-4 py-3"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="mt-2 w-full rounded border px-4 py-3"
            />
          </div>
          <button disabled={isSaving} className="w-full rounded bg-slate-900 px-4 py-3 text-white disabled:opacity-50">
            {isSaving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default ProfilePage
