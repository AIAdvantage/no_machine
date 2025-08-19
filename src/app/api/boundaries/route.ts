import { NextRequest, NextResponse } from 'next/server'
import { generateBoundaryResponse, parseBoundaryResponse } from '@/lib/anthropic'
import { createClient } from '@/lib/supabase/server'
import type { BoundarySession } from '@/types/boundary'

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const supabase = await createClient()
    const { data: { user }, error } = await supabase.auth.getUser()

    if (error || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { scenario } = await request.json()

    if (!scenario || typeof scenario !== 'string' || scenario.trim().length === 0) {
      return NextResponse.json({ error: 'Scenario is required' }, { status: 400 })
    }

    // Generate boundary response using Anthropic
    const response = await generateBoundaryResponse(scenario.trim())
    
    // Parse the response
    const parsedContent = parseBoundaryResponse(response)

    // Create session object
    const session: BoundarySession = {
      id: crypto.randomUUID(),
      scenario: scenario.trim(),
      quickTake: parsedContent.quickTake,
      responses: parsedContent.responses,
      imagePrompts: parsedContent.imagePrompts,
      reformedDoormtNote: parsedContent.reformedDoormtNote,
      createdAt: new Date(),
      userId: user.id
    }

    return NextResponse.json(session)

  } catch (error) {
    console.error('Error generating boundaries:', error)
    return NextResponse.json(
      { error: 'Failed to generate boundaries' },
      { status: 500 }
    )
  }
}