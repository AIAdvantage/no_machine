'use client'

import { useState } from 'react'
import { Send, Loader2, Heart } from 'lucide-react'
import type { BoundarySession } from '@/types/boundary'
import ResponseCard from './response-card'
import ImageGenerator from './image-generator'

export default function BoundaryGenerator() {
  const [scenario, setScenario] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [session, setSession] = useState<BoundarySession | null>(null)
  const [error, setError] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!scenario.trim()) return

    setIsGenerating(true)
    setError('')

    try {
      const response = await fetch('/api/boundaries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scenario: scenario.trim() })
      })

      if (!response.ok) {
        throw new Error('Failed to generate boundaries')
      }

      const data = await response.json()
      setSession(data)
    } catch (error) {
      console.error('Error generating boundaries:', error)
      setError('Failed to generate boundaries. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSave = async () => {
    if (!session) return

    setIsSaving(true)
    setSaveMessage('')

    try {
      const response = await fetch('/api/boundaries/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(session)
      })

      if (response.ok) {
        setSaveMessage('✅ Boundary saved to your history!')
        setTimeout(() => setSaveMessage(''), 3000)
      } else {
        setSaveMessage('❌ Failed to save boundary')
        setTimeout(() => setSaveMessage(''), 3000)
      }
    } catch (error) {
      console.error('Error saving session:', error)
      setSaveMessage('❌ Failed to save boundary')
      setTimeout(() => setSaveMessage(''), 3000)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="space-y-8">
      {/* Input Form */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="scenario" className="block text-sm font-medium text-gray-700 mb-2">
              Describe your boundary scenario
            </label>
            <textarea
              id="scenario"
              value={scenario}
              onChange={(e) => setScenario(e.target.value)}
              className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none text-gray-900 placeholder-gray-500"
              rows={4}
              placeholder="Example: My boss keeps calling me on weekends about non-urgent work issues. I want to be responsive but also protect my personal time..."
              disabled={isGenerating}
            />
          </div>
          
          {error && (
            <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">
              {error}
            </div>
          )}

          <div className="flex justify-between items-center">
            <button
              type="submit"
              disabled={!scenario.trim() || isGenerating}
              className="flex items-center space-x-2 bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Generating boundaries...</span>
                </>
              ) : (
                <>
                  <Send className="h-5 w-5" />
                  <span>Generate Boundaries</span>
                </>
              )}
            </button>

            {session && (
              <button
                type="button"
                onClick={handleSave}
                disabled={isSaving}
                className="flex items-center space-x-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSaving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Heart className="h-4 w-4" />
                )}
                <span>{isSaving ? 'Saving...' : 'Save'}</span>
              </button>
            )}
          </div>
          
          {saveMessage && (
            <div className="mt-4 p-3 rounded-lg bg-green-50 border border-green-200">
              <p className="text-green-800 text-sm font-medium">{saveMessage}</p>
            </div>
          )}
        </form>
      </div>

      {/* Results */}
      {session && (
        <div className="space-y-6">
          {/* Quick Take */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <h3 className="font-semibold text-yellow-800 mb-2">Quick Take</h3>
            <p className="text-yellow-700">{session.quickTake}</p>
          </div>

          {/* Boundary Options */}
          <div className="grid lg:grid-cols-3 gap-6">
            {session.responses.map((response, index) => (
              <ResponseCard key={index} response={response} />
            ))}
          </div>

          {/* Visual Mood Lighteners */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Visual Mood Lighteners
            </h3>
            <p className="text-gray-600 mb-6">
              Because humor dissolves anxiety (and makes boundary-setting way less scary)
            </p>
            
            <ImageGenerator imagePrompts={session.imagePrompts} />
          </div>

          {/* Reformed Doormat Note */}
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6">
            <h3 className="font-semibold text-indigo-800 mb-2">Reformed Doormat Note</h3>
            <p className="text-indigo-700 italic">{session.reformedDoormtNote}</p>
            <p className="text-indigo-600 text-sm mt-3">
              From a former &apos;yes-aholic&apos;: The discomfort of saying no lasts 5 minutes. The resentment from saying yes lasts weeks.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}