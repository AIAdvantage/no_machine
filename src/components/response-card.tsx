'use client'

import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import type { BoundaryResponse } from '@/types/boundary'

interface ResponseCardProps {
  response: BoundaryResponse
}

export default function ResponseCard({ response }: ResponseCardProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(response.script)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy text:', error)
    }
  }

  const getCardColor = () => {
    switch (response.type) {
      case 'soft':
        return 'bg-green-50 border-green-200'
      case 'medium':
        return 'bg-yellow-50 border-yellow-200'
      case 'firm':
        return 'bg-red-50 border-red-200'
      default:
        return 'bg-gray-50 border-gray-200'
    }
  }

  const getHeaderColor = () => {
    switch (response.type) {
      case 'soft':
        return 'text-green-800'
      case 'medium':
        return 'text-yellow-800'
      case 'firm':
        return 'text-red-800'
      default:
        return 'text-gray-800'
    }
  }

  const getTextColor = () => {
    switch (response.type) {
      case 'soft':
        return 'text-green-700'
      case 'medium':
        return 'text-yellow-700'
      case 'firm':
        return 'text-red-700'
      default:
        return 'text-gray-700'
    }
  }

  return (
    <div className={`rounded-lg border p-6 ${getCardColor()}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <span className="text-2xl">{response.emoji}</span>
          <h3 className={`font-semibold ${getHeaderColor()}`}>
            {response.title}
          </h3>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <p className={`text-sm font-medium ${getTextColor()}`}>Use when:</p>
          <p className={`text-sm ${getTextColor()}`}>{response.useWhen}</p>
        </div>

        <div className="bg-white rounded-lg p-4 border-l-4 border-l-current">
          <p className={`text-sm font-medium ${getTextColor()} mb-2`}>Script:</p>
          <p className="text-gray-900 font-medium">&quot;{response.script}&quot;</p>
          
          <button
            onClick={handleCopy}
            className={`mt-2 flex items-center space-x-1 text-sm ${getTextColor()} hover:opacity-75 transition-opacity`}
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>Copy script</span>
              </>
            )}
          </button>
        </div>

        <div>
          <p className={`text-sm font-medium ${getTextColor()}`}>Why it works:</p>
          <p className={`text-sm ${getTextColor()}`}>{response.whyItWorks}</p>
        </div>
      </div>
    </div>
  )
}