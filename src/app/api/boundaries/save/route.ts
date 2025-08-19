import { NextRequest, NextResponse } from 'next/server'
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

    const session: BoundarySession = await request.json()

    if (!session || !session.scenario) {
      return NextResponse.json({ error: 'Invalid session data' }, { status: 400 })
    }

    // Save to database
    const { data, error: insertError } = await supabase
      .from('boundaries')
      .insert({
        user_id: user.id,
        scenario: session.scenario,
        quick_take: session.quickTake,
        soft_response: session.responses.find(r => r.type === 'soft') || {},
        medium_response: session.responses.find(r => r.type === 'medium') || {},
        firm_response: session.responses.find(r => r.type === 'firm') || {},
        image_prompts: session.imagePrompts,
        images: session.imagePrompts.map(p => ({ id: p.id, url: p.imageUrl })),
        reformed_doormat_note: session.reformedDoormtNote
      })
      .select()
      .single()

    if (insertError) {
      console.error('Database insert error:', insertError)
      return NextResponse.json({ error: 'Failed to save boundary' }, { status: 500 })
    }

    return NextResponse.json({ success: true, id: data.id })

  } catch (error) {
    console.error('Error saving boundary:', error)
    return NextResponse.json(
      { error: 'Failed to save boundary' },
      { status: 500 }
    )
  }
}