import { NextRequest, NextResponse } from 'next/server'
import { createReferralLead } from '@/lib/odoo'

// Create a referral
export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    // Validate required fields
    if (!data.referrerEmail || !data.referredName || !data.referredEmail) {
      return NextResponse.json(
        { success: false, error: 'Alle Felder sind erforderlich' },
        { status: 400 }
      )
    }

    const result = await createReferralLead({
      referrerEmail: data.referrerEmail,
      referredName: data.referredName,
      referredEmail: data.referredEmail,
      referredPhone: data.referredPhone || '',
    })

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: 'Empfehlung erfolgreich übermittelt! Vielen Dank.',
      })
    } else {
      return NextResponse.json(
        { success: false, error: result.error || 'Empfehlung konnte nicht erstellt werden' },
        { status: 500 }
      )
    }
  } catch (error) {
    console.error('Referral API error:', error)
    return NextResponse.json(
      { success: false, error: 'Serverfehler' },
      { status: 500 }
    )
  }
}
