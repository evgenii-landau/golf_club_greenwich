import { NextRequest, NextResponse } from 'next/server'
import { createLead, type LeadPayload } from '@/lib/amocrm'

export async function POST(req: NextRequest) {
  const body: unknown = await req.json()

  if (
    typeof body !== 'object' ||
    body === null ||
    typeof (body as Record<string, unknown>).name !== 'string' ||
    typeof (body as Record<string, unknown>).phone !== 'string'
  ) {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 })
  }

  const payload = body as LeadPayload

  try {
    await createLead(payload)
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'CRM error' }, { status: 500 })
  }
}
