import { NextRequest, NextResponse } from 'next/server'
import { generateImage, createImagePrompt } from '@/lib/fal'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const supabase = await createClient()
    const { data: { user }, error } = await supabase.auth.getUser()

    if (error || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { prompt } = await request.json()

    if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 })
    }

    // Create enhanced prompt for Flux Realism
    const enhancedPrompt = createImagePrompt(prompt.trim())

    // Generate image using FAL.ai
    const imageUrl = await generateImage({
      prompt: enhancedPrompt,
      imageSize: 'square_hd',
      numInferenceSteps: 28,
      guidanceScale: 3.5,
      numImages: 1
    })

    return NextResponse.json({ imageUrl })

  } catch (error) {
    console.error('Error generating image:', error)
    return NextResponse.json(
      { error: 'Failed to generate image' },
      { status: 500 }
    )
  }
}