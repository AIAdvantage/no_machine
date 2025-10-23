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
      <header className="border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <Link href="/dashboard" className="text-lg font-light text-gray-900">
              No_Machine
            </Link>

            <div className="flex items-center space-x-6 text-sm">
              <Link
                href="/dashboard/history"
                className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <History className="h-4 w-4" />
                <span>History</span>
              </Link>

              <div className="flex items-center space-x-1 text-gray-500">
                <User className="h-4 w-4" />
                <span className="text-xs">{user.email}</span>
              </div>

              <form action="/auth/signout" method="post">
                <button
                  type="submit"
                  className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Sign out</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12 space-y-2">
          <h1 className="text-2xl font-light text-gray-900">
            Boundary Generator
          </h1>
          <p className="text-sm text-gray-500">
            Describe your scenario - who&apos;s involved, what they want, and why it&apos;s hard to say no.
          </p>
        </div>

        <BoundaryGenerator />
      </main>
    </div>
  )
}