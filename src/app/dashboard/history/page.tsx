import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Calendar, MessageSquare } from 'lucide-react'

export default async function HistoryPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect('/login')
  }

  // Fetch user's boundary history
  const { data: boundaries, error: fetchError } = await supabase
    .from('boundaries')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (fetchError) {
    console.error('Error fetching boundaries:', fetchError)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text
    return text.substring(0, maxLength) + '...'
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-4">
              <Link 
                href="/dashboard"
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
                <span>Back to Generator</span>
              </Link>
              <div className="h-6 w-px bg-gray-300" />
              <h1 className="text-xl font-semibold text-gray-900">
                Boundary History
              </h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!boundaries || boundaries.length === 0 ? (
          <div className="text-center py-12">
            <MessageSquare className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              No boundaries saved yet
            </h2>
            <p className="text-gray-600 mb-6">
              Start by creating your first boundary scenario
            </p>
            <Link 
              href="/dashboard"
              className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
            >
              Generate Your First Boundary
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <p className="text-gray-600">
                {boundaries.length} saved boundar{boundaries.length === 1 ? 'y' : 'ies'}
              </p>
            </div>

            <div className="grid gap-6">
              {boundaries.map((boundary) => (
                <div key={boundary.id} className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Boundary Scenario
                      </h3>
                      <p className="text-gray-700 mb-3">
                        {truncateText(boundary.scenario, 200)}
                      </p>
                      
                      {boundary.quick_take && (
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-3">
                          <p className="text-yellow-800 text-sm font-medium mb-1">Quick Take:</p>
                          <p className="text-yellow-700 text-sm">
                            {truncateText(boundary.quick_take, 150)}
                          </p>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-2 text-sm text-gray-500 ml-4">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(boundary.created_at)}</span>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    {/* Soft Response */}
                    {boundary.soft_response && typeof boundary.soft_response === 'object' && (boundary.soft_response as { script?: string }).script && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="text-xl">🟢</span>
                          <h4 className="font-medium text-green-800">The Soft No</h4>
                        </div>
                        <p className="text-green-700 text-sm">
                          &quot;{truncateText((boundary.soft_response as { script: string }).script, 80)}&quot;
                        </p>
                      </div>
                    )}

                    {/* Medium Response */}
                    {boundary.medium_response && typeof boundary.medium_response === 'object' && (boundary.medium_response as { script?: string }).script && (
                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="text-xl">🟡</span>
                          <h4 className="font-medium text-yellow-800">The Clear No</h4>
                        </div>
                        <p className="text-yellow-700 text-sm">
                          &quot;{truncateText((boundary.medium_response as { script: string }).script, 80)}&quot;
                        </p>
                      </div>
                    )}

                    {/* Firm Response */}
                    {boundary.firm_response && typeof boundary.firm_response === 'object' && (boundary.firm_response as { script?: string }).script && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="text-xl">🔴</span>
                          <h4 className="font-medium text-red-800">The Wall</h4>
                        </div>
                        <p className="text-red-700 text-sm">
                          &quot;{truncateText((boundary.firm_response as { script: string }).script, 80)}&quot;
                        </p>
                      </div>
                    )}
                  </div>

                  {boundary.reformed_doormat_note && (
                    <div className="mt-4 bg-indigo-50 border border-indigo-200 rounded-lg p-3">
                      <p className="text-indigo-700 text-sm italic">
                        {truncateText(boundary.reformed_doormat_note, 150)}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}