import { NextResponse } from 'next/server'
import { AnalysisResults } from '@/store/analysis-store'

const WEBHOOK_URL = process.env.N8N_WEBHOOK_URL

export async function POST(req: Request) {
  try {
    const { idea, category } = await req.json()

    if (!idea) {
      return NextResponse.json({ error: 'Startup idea is required' }, { status: 400 })
    }

    if (!WEBHOOK_URL) {
      return NextResponse.json({ error: 'Webhook URL is not configured' }, { status: 500 })
    }

    // Forward the request to the n8n webhook
    const webhookResponse = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idea, category }),
      signal: AbortSignal.timeout(300_000), // 5 min timeout for long workflows
    })

    if (!webhookResponse.ok) {
      const text = await webhookResponse.text()
      console.error('n8n webhook error:', webhookResponse.status, text)

      if (webhookResponse.status === 524) {
        return NextResponse.json(
          { error: 'The n8n workflow took too long and the connection was closed by Cloudflare (error 524). Your workflow may need optimization — try reducing the number of sequential LLM calls or using faster models.' },
          { status: 504 }
        )
      }

      return NextResponse.json(
        { error: `Workflow failed with status ${webhookResponse.status}` },
        { status: 502 }
      )
    }

    // Read the body as text first — n8n may return an empty body
    const rawText = await webhookResponse.text()
    console.log('n8n response status:', webhookResponse.status)
    console.log('n8n response length:', rawText.length)
    console.log('n8n response preview:', rawText.substring(0, 500))

    if (!rawText || rawText.trim().length === 0) {
      return NextResponse.json(
        { error: 'The n8n workflow completed but returned no data. Check that your "Respond to Webhook" node is configured to return the analysis results.' },
        { status: 502 }
      )
    }

    let raw: any
    try {
      raw = JSON.parse(rawText)
    } catch {
      console.error('Failed to parse n8n response as JSON:', rawText.substring(0, 200))
      return NextResponse.json(
        { error: 'The n8n workflow returned invalid JSON. Check the "Respond to Webhook" node output.' },
        { status: 502 }
      )
    }

    // n8n sometimes wraps the output in an array — unwrap if needed
    const data: Record<string, string> = Array.isArray(raw) ? raw[0] : raw

    if (!data || typeof data !== 'object') {
      console.error('n8n returned unexpected shape:', raw)
      return NextResponse.json(
        { error: 'The n8n workflow returned unexpected data. Expected a JSON object.' },
        { status: 502 }
      )
    }

    // Log all keys so we can see what n8n actually sends
    console.log('n8n response keys:', Object.keys(data))

    // Normalize field names: n8n may use camelCase or snake_case keys
    const results: AnalysisResults = {
      startupIdea:       data.startupIdea        || data.startup_idea        || idea,
      ceoAnalysis:       data.ceoAnalysis         || data.ceo_analysis        || '',
      ctoAnalysis:       data.ctoAnalysis         || data.cto_analysis        || '',
      marketingAnalysis: data.marketingAnalysis   || data.marketing_analysis  || '',
      financeAnalysis:   data.financeAnalysis     || data.finance_analysis    || '',
      synthesis:         data.synthesis           || data.executive_synthesis || '',
      pitchDeck:         data.pitchDeck           || data.pitch_deck          || '',
      roadmap:           data.roadmap             || '',
      budget:            data.budget              || '',
    }

    return NextResponse.json(results)
  } catch (error: any) {
    if (error?.name === 'TimeoutError' || error?.name === 'AbortError') {
      console.error('n8n webhook timed out')
      return NextResponse.json({ error: 'The workflow timed out. Please try again.' }, { status: 504 })
    }
    console.error('API Error:', error)
    return NextResponse.json({ error: error?.message || 'Internal server error' }, { status: 500 })
  }
}
