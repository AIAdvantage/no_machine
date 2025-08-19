'use client'

import { useState, useEffect } from 'react'
import { Loader2, Download, RefreshCw } from 'lucide-react'
import Image from 'next/image'
import type { ImagePrompt } from '@/types/boundary'

interface ImageGeneratorProps {
  imagePrompts: ImagePrompt[]
}

export default function ImageGenerator({ imagePrompts }: ImageGeneratorProps) {
  const [prompts, setPrompts] = useState<ImagePrompt[]>(imagePrompts)
  const [generatingId, setGeneratingId] = useState<number | null>(null)

  useEffect(() => {
    setPrompts(imagePrompts)
  }, [imagePrompts])

  const generateImage = async (prompt: ImagePrompt) => {
    setGeneratingId(prompt.id)
    
    try {
      const response = await fetch('/api/images', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: prompt.description })
      })

      if (!response.ok) {
        throw new Error('Failed to generate image')
      }

      const data = await response.json()
      
      setPrompts(prev => prev.map(p => 
        p.id === prompt.id 
          ? { ...p, imageUrl: data.imageUrl, isGenerating: false }
          : p
      ))
    } catch (error) {
      console.error('Error generating image:', error)
      setPrompts(prev => prev.map(p => 
        p.id === prompt.id 
          ? { ...p, isGenerating: false }
          : p
      ))
    } finally {
      setGeneratingId(null)
    }
  }

  const downloadImage = async (imageUrl: string, promptId: number) => {
    try {
      const response = await fetch(imageUrl)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `no-machine-visual-${promptId}.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Error downloading image:', error)
    }
  }

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {prompts.map((prompt, index) => (
        <div key={prompt.id} className="bg-gray-50 rounded-lg p-4">
          <div className="mb-4">
            <h4 className="font-medium text-gray-900 mb-2">
              Visual Concept #{index + 1}
            </h4>
            <p className="text-sm text-gray-600 line-clamp-3">
              {prompt.description}
            </p>
          </div>

          <div className="aspect-square bg-white rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center mb-4">
            {prompt.imageUrl ? (
              <div className="relative w-full h-full">
                <Image
                  src={prompt.imageUrl}
                  alt={`Visual concept ${index + 1}`}
                  fill
                  className="rounded-lg object-cover"
                />
              </div>
            ) : (
              <div className="text-center">
                {generatingId === prompt.id ? (
                  <div className="flex flex-col items-center space-y-2">
                    <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
                    <p className="text-sm text-gray-500">Generating...</p>
                  </div>
                ) : (
                  <div className="text-gray-400">
                    <p className="text-sm">Click to generate image</p>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex space-x-2">
            <button
              onClick={() => generateImage(prompt)}
              disabled={generatingId === prompt.id}
              className="flex-1 flex items-center justify-center space-x-2 bg-indigo-600 text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {generatingId === prompt.id ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <RefreshCw className="h-4 w-4" />
              )}
              <span>{prompt.imageUrl ? 'Regenerate' : 'Generate'}</span>
            </button>

            {prompt.imageUrl && (
              <button
                onClick={() => downloadImage(prompt.imageUrl!, prompt.id)}
                className="flex items-center justify-center bg-gray-100 text-gray-700 px-3 py-2 rounded-md hover:bg-gray-200 transition-colors"
                title="Download image"
              >
                <Download className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}