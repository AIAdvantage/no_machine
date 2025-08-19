import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import BoundaryGenerator from '@/components/boundary-generator'
import { LogOut, History, User } from 'lucide-react'
import Link from 'next/link'

export default async function Dashboard() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/dashboard" className="text-2xl font-bold text-gray-900">
              No_Machine
            </Link>
            
            <div className="flex items-center space-x-4">
              <Link 
                href="/dashboard/history"
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <History className="h-5 w-5" />
                <span>History</span>
              </Link>
              
              <div className="flex items-center space-x-2 text-gray-600">
                <User className="h-5 w-5" />
                <span className="text-sm">{user.email}</span>
              </div>
              
              <form action="/auth/signout" method="post">
                <button
                  type="submit"
                  className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors"
                >
                  <LogOut className="h-5 w-5" />
                  <span>Sign out</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Boundary Generator
          </h1>
          <p className="text-gray-600">
            What boundary scenario are you struggling with? Give me the details - who&apos;s involved, what they want, and why it&apos;s hard to say no.
          </p>
        </div>

        <BoundaryGenerator />
      </main>
    </div>
  )
}