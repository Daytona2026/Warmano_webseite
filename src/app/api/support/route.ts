import { NextRequest, NextResponse } from 'next/server'
import { createHelpdeskTicket } from '@/lib/odoo'

// Create a support ticket
export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    // Validate required fields
    if (!data.email || !data.name || !data.subject || !data.message) {
      return NextResponse.json(
        { success: false, error: 'Alle Felder sind erforderlich' },
        { status: 400 }
      )
    }

    const result = await createHelpdeskTicket({
      partnerEmail: data.email,
      partnerName: data.name,
      subject: data.subject,
      description: data.message,
      priority: data.priority || '1',
    })

    if (result.success) {
      return NextResponse.json({
        success: true,
        ticketId: result.ticketId,
        ticketNumber: result.ticketNumber,
        message: `Ticket ${result.ticketNumber} wurde erstellt. Wir melden uns in Kürze.`,
      })
    } else {
      return NextResponse.json(
        { success: false, error: result.error || 'Ticket konnte nicht erstellt werden' },
        { status: 500 }
      )
    }
  } catch (error) {
    console.error('Support API error:', error)
    return NextResponse.json(
      { success: false, error: 'Serverfehler' },
      { status: 500 }
    )
  }
}
