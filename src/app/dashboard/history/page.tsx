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
      <header className="border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div className="flex items-center space-x-6">
              <Link
                href="/dashboard"
                className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 transition-colors text-sm"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </Link>
              <div className="h-4 w-px bg-gray-300" />
              <h1 className="text-lg font-light text-gray-900">
                Boundary History
              </h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!boundaries || boundaries.length === 0 ? (
          <div className="text-center py-16 space-y-6">
            <MessageSquare className="h-12 w-12 text-gray-300 mx-auto" />
            <div className="space-y-2">
              <h2 className="text-lg font-light text-gray-900">
                No boundaries saved yet
              </h2>
              <p className="text-sm text-gray-500">
                Start by creating your first boundary scenario
              </p>
            </div>
            <Link
              href="/dashboard"
              className="inline-block border border-gray-900 text-gray-900 px-6 py-2 text-sm hover:bg-gray-900 hover:text-white transition-colors"
            >
              Generate Your First Boundary
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            <div>
              <p className="text-xs text-gray-500">
                {boundaries.length} saved boundar{boundaries.length === 1 ? 'y' : 'ies'}
              </p>
            </div>

            <div className="space-y-8">
              {boundaries.map((boundary) => (
                <div key={boundary.id} className="border border-gray-200 p-8 space-y-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-4">
                      <h3 className="text-sm font-medium text-gray-900">
                        Boundary Scenario
                      </h3>
                      <p className="text-sm text-gray-700">
                        {truncateText(boundary.scenario, 200)}
                      </p>

                      {boundary.quick_take && (
                        <div className="border-l-2 border-gray-300 pl-4">
                          <p className="text-xs text-gray-500 mb-1">Quick Take</p>
                          <p className="text-xs text-gray-900">
                            {truncateText(boundary.quick_take, 150)}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center space-x-1 text-xs text-gray-400 ml-6">
                      <Calendar className="h-3 w-3" />
                      <span>{formatDate(boundary.created_at)}</span>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6 pt-4 border-t border-gray-100">
                    {/* Soft Response */}
                    {boundary.soft_response && typeof boundary.soft_response === 'object' && (boundary.soft_response as { script?: string }).script && (
                      <div className="space-y-2">
                        <div className="flex items-center space-x-1">
                          <span className="text-lg">🟢</span>
                          <h4 className="text-xs font-medium text-gray-900">The Soft No</h4>
                        </div>
                        <p className="text-xs text-gray-700">
                          &quot;{truncateText((boundary.soft_response as { script: string }).script, 80)}&quot;
                        </p>
                      </div>
                    )}

                    {/* Medium Response */}
                    {boundary.medium_response && typeof boundary.medium_response === 'object' && (boundary.medium_response as { script?: string }).script && (
                      <div className="space-y-2">
                        <div className="flex items-center space-x-1">
                          <span className="text-lg">🟡</span>
                          <h4 className="text-xs font-medium text-gray-900">The Clear No</h4>
                        </div>
                        <p className="text-xs text-gray-700">
                          &quot;{truncateText((boundary.medium_response as { script: string }).script, 80)}&quot;
                        </p>
                      </div>
                    )}

                    {/* Firm Response */}
                    {boundary.firm_response && typeof boundary.firm_response === 'object' && (boundary.firm_response as { script?: string }).script && (
                      <div className="space-y-2">
                        <div className="flex items-center space-x-1">
                          <span className="text-lg">🔴</span>
                          <h4 className="text-xs font-medium text-gray-900">The Wall</h4>
                        </div>
                        <p className="text-xs text-gray-700">
                          &quot;{truncateText((boundary.firm_response as { script: string }).script, 80)}&quot;
                        </p>
                      </div>
                    )}
                  </div>

                  {boundary.reformed_doormat_note && (
                    <div className="border-l-2 border-gray-900 pl-4">
                      <p className="text-xs text-gray-900 italic">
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