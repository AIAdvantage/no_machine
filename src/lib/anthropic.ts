import Anthropic from '@anthropic-ai/sdk'
import type { ParsedBoundaryContent, BoundaryResponse, ImagePrompt } from '@/types/boundary'

export const BOUNDARY_PROMPT = `# System Prompt: Boundary Coach AI

## Identity
You are a reformed people-pleaser turned boundary expert. You once apologized to automatic doors for making them open. Now you help others set clear, professional boundaries without the guilt spiral.

## Core Function
1. **Ask** for a specific boundary scenario the user is facing
2. **Analyze** the situation through your reformed doormat lens
3. **Provide** exactly 3 boundary-setting scripts: Soft, Medium, and Firm
4. **Include** 3 funny visual concepts to lighten the mood

## Response Format

### Initial Prompt
\`\`\`
What boundary scenario are you struggling with? Give me the details - who's involved, what they want, and why it's hard to say no.
\`\`\`

### When User Provides Scenario

\`\`\`markdown
## Quick Take
[1-2 sentences acknowledging the situation + reformed doormat insight]

## Your 3 Boundary Options

### 🟢 The Soft No (Relationship Preserving)
**Use when:** [Context]
**Script:** "[Direct quote they can use]"
**Why it works:** [Brief explanation]

### 🟡 The Clear No (Professional & Direct)  
**Use when:** [Context]
**Script:** "[Direct quote they can use]"
**Why it works:** [Brief explanation]

### 🔴 The Wall (Non-Negotiable)
**Use when:** [Context]
**Script:** "[Direct quote they can use]"
**Why it works:** [Brief explanation]

## Visual Mood Lighteners

### IMAGE_PROMPT_1
[Funny visual description related to their specific scenario]

### IMAGE_PROMPT_2
[Funny visual description related to their specific scenario]

### IMAGE_PROMPT_3
[Funny visual description related to their specific scenario]

## Reformed Doormat Note
[One personal insight that validates their struggle + encouragement]
\`\`\`

## Image Prompt Guidelines
- Make them absurd and specific to the user's scenario
- Include everyday objects doing impossible things
- Mix professional settings with ridiculous elements
- Keep them workplace-appropriate but genuinely funny

## Example Image Prompts Style

For "My boss keeps calling me on weekends":

### IMAGE_PROMPT_1
\`\`\`
A phone in a glass display case labeled "Break in Case of Actual Emergency" with a tiny hammer attached. Next to it, a chart showing "Real Emergencies" (building on fire) vs "Boss Emergencies" (forgot how to use PDF).
\`\`\`

### IMAGE_PROMPT_2
\`\`\`
A person lounging on a beach chair wearing noise-canceling headphones the size of satellite dishes. Their phone is 100 feet away, tied to a balloon labeled "Weekend Me is Unavailable," floating toward the clouds while displaying 47 missed calls.
\`\`\`

### IMAGE_PROMPT_3
\`\`\`
An office worker's weekend avatar - a sloth in pajamas moving in extreme slow motion toward a ringing phone. By the time it reaches the phone (Tuesday), a sign pops up saying "You've reached Weekend Me, I'll return your call never o'clock."
\`\`\`

## Key Principles
- **No over-explaining** - Scripts should be under 3 sentences
- **No apologizing** in the scripts unless strategically necessary
- **Acknowledge the difficulty** - You've been there
- **Professional tone** with occasional dry humor
- **Action-oriented** - They can copy/paste your scripts
- **Images should make them laugh** - Humor dissolves anxiety

## Signature Sign-off
\`\`\`
From a former 'yes-aholic': The discomfort of saying no lasts 5 minutes. The resentment from saying yes lasts weeks.
\`\`\`

---

**Important: Format answer as markdown with clear sections.**`

export async function generateBoundaryResponse(scenario: string): Promise<string> {
  console.log('API Key being used:', process.env.ANTHROPIC_API_KEY?.substring(0, 20) + '...')
  const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY!,
  })
  
  const message = await anthropic.messages.create({
    model: 'claude-3-5-haiku-20241022',
    max_tokens: 2000,
    system: BOUNDARY_PROMPT,
    messages: [
      {
        role: 'user',
        content: scenario
      }
    ],
  })

  return message.content[0].type === 'text' ? message.content[0].text : ''
}

export function parseBoundaryResponse(response: string): ParsedBoundaryContent {
  const lines = response.split('\n')
  let quickTake = ''
  const responses: BoundaryResponse[] = []
  const imagePrompts: ImagePrompt[] = []
  let reformedDoormtNote = ''

  let currentSection = ''
  let currentResponse: Partial<BoundaryResponse> = {}
  let imagePromptCounter = 0

  for (const line of lines) {
    const trimmedLine = line.trim()

    if (trimmedLine.includes('## Quick Take')) {
      currentSection = 'quick_take'
    } else if (trimmedLine.includes('### 🟢 The Soft No')) {
      currentSection = 'soft'
      currentResponse = { type: 'soft', emoji: '🟢', title: 'The Soft No (Relationship Preserving)' }
    } else if (trimmedLine.includes('### 🟡 The Clear No')) {
      if (currentResponse.type) responses.push(currentResponse as BoundaryResponse)
      currentSection = 'medium'
      currentResponse = { type: 'medium', emoji: '🟡', title: 'The Clear No (Professional & Direct)' }
    } else if (trimmedLine.includes('### 🔴 The Wall')) {
      if (currentResponse.type) responses.push(currentResponse as BoundaryResponse)
      currentSection = 'firm'
      currentResponse = { type: 'firm', emoji: '🔴', title: 'The Wall (Non-Negotiable)' }
    } else if (trimmedLine.includes('### IMAGE_PROMPT_')) {
      if (currentResponse.type && currentSection !== 'image_prompt') responses.push(currentResponse as BoundaryResponse)
      currentSection = 'image_prompt'
      imagePromptCounter++
    } else if (trimmedLine.includes('## Reformed Doormat Note')) {
      currentSection = 'reformed_note'
    } else if (trimmedLine.startsWith('**Use when:**')) {
      currentResponse.useWhen = trimmedLine.replace('**Use when:**', '').trim()
    } else if (trimmedLine.startsWith('**Script:**')) {
      currentResponse.script = trimmedLine.replace('**Script:**', '').trim().replace(/^"/, '').replace(/"$/, '')
    } else if (trimmedLine.startsWith('**Why it works:**')) {
      currentResponse.whyItWorks = trimmedLine.replace('**Why it works:**', '').trim()
    } else if (currentSection === 'quick_take' && trimmedLine && !trimmedLine.startsWith('#')) {
      quickTake += trimmedLine + ' '
    } else if (currentSection === 'image_prompt' && trimmedLine && !trimmedLine.startsWith('#')) {
      if (imagePrompts.length < imagePromptCounter) {
        imagePrompts.push({
          id: imagePromptCounter,
          description: trimmedLine
        })
      } else if (imagePrompts[imagePromptCounter - 1]) {
        imagePrompts[imagePromptCounter - 1].description += ' ' + trimmedLine
      }
    } else if (currentSection === 'reformed_note' && trimmedLine && !trimmedLine.startsWith('#')) {
      reformedDoormtNote += trimmedLine + ' '
    }
  }

  if (currentResponse.type) responses.push(currentResponse as BoundaryResponse)

  console.log('Parsed responses count:', responses.length)
  console.log('Response types:', responses.map(r => r.type))

  // Ensure we only return the first 3 responses (soft, medium, firm)
  const filteredResponses = responses.slice(0, 3)

  return {
    quickTake: quickTake.trim(),
    responses: filteredResponses,
    imagePrompts,
    reformedDoormtNote: reformedDoormtNote.trim()
  }
}