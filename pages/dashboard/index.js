import { useSession } from 'next-auth/react'
import { useRouter } from 'next/router'
import { useEffect } from 'react'

export default function Dashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === 'loading') return
    
    if (!session) {
      router.push('/auth/login')
      return
    }

    // Redirect berdasarkan role
    if (session.user.role === 'SUPERADMIN') {
      router.push('/dashboard/superadmin')
    } else if (session.user.role === 'MASKAPAI') {
      router.push('/dashboard/maskapai')
    }
  }, [session, status, router])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Mengarahkan ke dashboard...</p>
      </div>
    </div>
  )
}