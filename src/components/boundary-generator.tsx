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
    <div className="space-y-12">
      {/* Input Form */}
      <div className="border border-gray-200 p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="scenario" className="block text-xs text-gray-500 mb-3">
              Describe your boundary scenario
            </label>
            <textarea
              id="scenario"
              value={scenario}
              onChange={(e) => setScenario(e.target.value)}
              className="w-full p-3 border border-gray-300 focus:outline-none focus:border-gray-900 resize-none text-sm text-gray-900 placeholder-gray-400"
              rows={5}
              placeholder="Example: My boss keeps calling me on weekends about non-urgent work issues. I want to be responsive but also protect my personal time..."
              disabled={isGenerating}
            />
          </div>

          {error && (
            <div className="text-red-600 text-xs border-l-2 border-red-600 pl-3">
              {error}
            </div>
          )}

          <div className="flex justify-between items-center">
            <button
              type="submit"
              disabled={!scenario.trim() || isGenerating}
              className="flex items-center space-x-2 border border-gray-900 text-gray-900 px-6 py-2 text-sm hover:bg-gray-900 hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-gray-900"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Generate</span>
                </>
              )}
            </button>

            {session && (
              <button
                type="button"
                onClick={handleSave}
                disabled={isSaving}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 px-4 py-2 text-sm transition-colors disabled:opacity-30"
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
            <div className="mt-4 border-l-2 border-gray-900 pl-3">
              <p className="text-gray-900 text-xs">{saveMessage}</p>
            </div>
          )}
        </form>
      </div>

      {/* Results */}
      {session && (
        <div className="space-y-12">
          {/* Quick Take */}
          <div className="border-l-2 border-gray-300 pl-6">
            <h3 className="text-xs font-medium text-gray-500 mb-2">Quick Take</h3>
            <p className="text-sm text-gray-900">{session.quickTake}</p>
          </div>

          {/* Boundary Options */}
          <div className="grid lg:grid-cols-3 gap-8">
            {session.responses.map((response, index) => (
              <ResponseCard key={index} response={response} />
            ))}
          </div>

          {/* Visual Mood Lighteners */}
          <div className="border-t pt-12 space-y-6">
            <div>
              <h3 className="text-lg font-light text-gray-900 mb-2">
                Visual Mood Lighteners
              </h3>
              <p className="text-xs text-gray-500">
                Because humor dissolves anxiety
              </p>
            </div>

            <ImageGenerator imagePrompts={session.imagePrompts} />
          </div>

          {/* Reformed Doormat Note */}
          <div className="border-l-2 border-gray-900 pl-6 py-4">
            <h3 className="text-xs font-medium text-gray-500 mb-2">Reformed Doormat Note</h3>
            <p className="text-sm text-gray-900 italic mb-3">{session.reformedDoormtNote}</p>
            <p className="text-xs text-gray-400">
              The discomfort of saying no lasts 5 minutes. The resentment from saying yes lasts weeks.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}