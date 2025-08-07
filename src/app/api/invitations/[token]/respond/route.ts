import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

interface RouteParams {
  params: { token: string }
}

// Update RSVP response
export async function POST(request: Request, { params }: RouteParams) {
  try {
    const { status } = await request.json()

    if (!['ACCEPTED', 'DECLINED'].includes(status)) {
      return NextResponse.json(
        { message: 'Invalid status' },
        { status: 400 }
      )
    }

    const invitation = await prisma.invitation.update({
      where: { token: params.token },
      data: { status }
    })

    return NextResponse.json(invitation)
  } catch (error) {
    console.error('Update RSVP error:', error)
    return NextResponse.json(
      { message: 'Failed to update RSVP' },
      { status: 500 }
    )
  }
}
