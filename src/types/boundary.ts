export interface BoundaryResponse {
  type: 'soft' | 'medium' | 'firm'
  emoji: string
  title: string
  useWhen: string
  script: string
  whyItWorks: string
}

export interface ImagePrompt {
  id: number
  description: string
  imageUrl?: string
  isGenerating?: boolean
}

export interface BoundarySession {
  id: string
  scenario: string
  quickTake: string
  responses: BoundaryResponse[]
  imagePrompts: ImagePrompt[]
  reformedDoormtNote: string
  createdAt: Date
  userId?: string
}

export interface ParsedBoundaryContent {
  quickTake: string
  responses: BoundaryResponse[]
  imagePrompts: ImagePrompt[]
  reformedDoormtNote: string
}