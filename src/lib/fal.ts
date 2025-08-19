export interface GenerateImageOptions {
  prompt: string
  imageSize?: "square_hd" | "square" | "portrait_4_3" | "portrait_16_9" | "landscape_4_3" | "landscape_16_9"
  numInferenceSteps?: number
  guidanceScale?: number
  numImages?: number
}

export async function generateImage(options: GenerateImageOptions): Promise<string> {
  if (!process.env.FAL_KEY) {
    throw new Error('FAL_KEY environment variable is required')
  }

  try {
    const response = await fetch('https://fal.run/fal-ai/flux-realism', {
      method: 'POST',
      headers: {
        'Authorization': `Key ${process.env.FAL_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt: options.prompt,
        image_size: options.imageSize || "square_hd",
        num_inference_steps: options.numInferenceSteps || 28,
        guidance_scale: options.guidanceScale || 3.5,
        num_images: options.numImages || 1,
        enable_safety_checker: true
      }),
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const result = await response.json()

    if (result.images && result.images.length > 0) {
      return result.images[0].url
    }

    throw new Error('No image generated')
  } catch (error) {
    console.error('FAL image generation error:', error)
    throw new Error('Failed to generate image')
  }
}

export function createImagePrompt(description: string): string {
  // Enhanced prompt for Flux Realism to ensure high quality and humor
  return `${description}. Professional digital illustration, clean modern style, bright colors, humorous but workplace appropriate, high quality, detailed, realistic lighting, 4K resolution`
}