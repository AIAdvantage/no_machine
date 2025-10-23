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

  return (
    <div className="border border-gray-200 p-6 space-y-6">
      <div className="flex items-center space-x-2">
        <span className="text-xl">{response.emoji}</span>
        <h3 className="text-sm font-medium text-gray-900">
          {response.title}
        </h3>
      </div>

      <div className="space-y-6">
        <div>
          <p className="text-xs text-gray-500 mb-1">Use when</p>
          <p className="text-xs text-gray-900">{response.useWhen}</p>
        </div>

        <div className="border-l-2 border-gray-900 pl-4 space-y-3">
          <p className="text-xs text-gray-500">Script</p>
          <p className="text-sm text-gray-900">&quot;{response.script}&quot;</p>

          <button
            onClick={handleCopy}
            className="flex items-center space-x-1 text-xs text-gray-600 hover:text-gray-900 transition-colors"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        <div>
          <p className="text-xs text-gray-500 mb-1">Why it works</p>
          <p className="text-xs text-gray-900">{response.whyItWorks}</p>
        </div>
      </div>
    </div>
  )
}