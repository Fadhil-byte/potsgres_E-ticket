import { useSession } from 'next-auth/react'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { signOut } from 'next-auth/react'

export default function SuperadminDashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'loading') return
    
    if (!session || session.user.role !== 'SUPERADMIN') {
      router.push('/auth/login')
      return
    }

    setLoading(false)
  }, [session, status, router])

  const handleCreateSuperadmin = async () => {
    try {
      const response = await fetch('/api/seed', {
        method: 'POST'
      })
      const data = await response.json()
      alert(data.message)
    } catch (error) {
      alert('Gagal membuat superadmin')
    }
  }

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900">
                Dashboard Superadmin
              </h1>
            </div>
            <div className="flex items-center">
              <span className="text-gray-700 mr-4">
                {session.user.email}
              </span>
              <button
                onClick={() => signOut({ callbackUrl: '/auth/login' })}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white shadow rounded-lg p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Selamat Datang, {session.user.name}!
            </h2>
            <p className="text-gray-600">
              Anda login sebagai Superadmin E-Ticket Penerbangan
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}